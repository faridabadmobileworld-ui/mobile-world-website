import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { isDeepStrictEqual } from 'node:util';
import { BlobNotFoundError } from '@vercel/blob';

// No network, credentials or writes to the owner's store.
function load(filename, mocks, fetchStub) {
  const file = fileURLToPath(new URL(filename, import.meta.url));
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const result = {};
  const getMock = id => {
    assert.ok(Object.hasOwn(mocks, id), id);
    return mocks[id];
  };
  new Function('exports', 'require', 'fetch', outputText)(result, getMock, fetchStub);
  return result;
}
const rules = load('media-rules.ts', {});
const id = 'f'.repeat(32) + '.mp4';
const src = '/api/gallery/media/' + id;
const path = 'gallery/media/' + id;
const origin = 'https://gallery.example';
const video = Buffer.from('0000ftypisom1234567890');

test('Browser uploads use private single PUT through 8 MiB, then multipart with the same scoped grant', async () => {
  const { signal } = new AbortController();
  const calls = [], grants = [];
  const { uploadMedia } = load('upload.ts', {
    './media-rules': rules,
    '@vercel/blob/client': {
      put: async (key, file, options) => {
        calls.push({ key, file, options });
        options.onUploadProgress({ percentage: 42 });
      },
    },
  }, async (url, init) => {
    assert.equal(url, '/api/gallery/upload');
    assert.equal(init.method, 'POST');
    assert.equal(init.signal, signal);
    grants.push(JSON.parse(init.body));
    return Response.json({ pathname: path, token: 'scoped' });
  });
  const mib = 1024 * 1024;
  for (const size of [5*mib, 5*mib+1, 6*mib, 8*mib, 8*mib+1, 100*mib]) {
    const file = { size, type: 'video/mp4', slice: () => new Blob([video]) };
    const progress = [];
    assert.equal(await uploadMedia(file, n => progress.push(n), signal), src);
    assert.equal(calls.length, 1);
    const {key, file: original, options} = calls.pop();
    assert.equal(key, path);
    assert.equal(original, file);
    assert.equal(options.multipart, size > 8*mib);
    assert.equal(options.token, 'scoped');
    assert.equal(options.access, 'private');
    assert.equal(options.abortSignal, signal);
    assert.deepEqual(grants.pop(), {type:'video/mp4',size});
    assert.deepEqual(progress, [0,42,100]);
  }
  await assert.rejects(uploadMedia({type:'video/mp4',size:100*mib+1}, () => {}));
  assert.deepEqual(grants, []);
  assert.deepEqual(calls, []);
});

function fixture({ published = false, owner = false, type = 'video/mp4', bytes = video } = {}) {
  const tokens = [], reads = [], accessChecks = [];
  const mocks = {
    'server-only': {},
    'node:crypto': { randomUUID: () => 'f'.repeat(32) },
    '@/app/spin-admin-actions': {
      requireOwnerAccess: async () => { accessChecks.push('session'); if (!owner) throw new Error('private'); },
    },
    '@/lib/gallery/store': { isPublishedMedia: async url => published && url === src },
    './media-rules': rules,
    '@/lib/gallery/media-rules': rules,
    '@vercel/blob/client': {
      generateClientTokenFromReadWriteToken: async options => { tokens.push(options); return 'scoped-token'; },
    },
    '@vercel/blob': {
      BlobNotFoundError,
      head: async key => {
        reads.push(key);
        return { size: bytes.length, pathname: key, contentType: type };
      },
      get: async (key, options) => {
        assert.equal(options.access, 'private');
        reads.push(key);
        let body = bytes;
        const headers = new Headers();
        if (options.headers.Range) {
          const [start, end] = options.headers.Range.slice(6).split('-').map(Number);
          body = bytes.subarray(start, end + 1);
          headers.set('content-range', 'bytes ' + start + '-' + (start + body.length - 1) + '/' + bytes.length);
        }
        headers.set('content-length', String(body.length));
        return { stream: new Response(body).body, headers, blob: { pathname: key, contentType: type, size: body.length } };
      },
    },
  };
  const { POST } = load('../../app/api/gallery/upload/route.ts', mocks);
  const { GET, HEAD } = load('../../app/api/gallery/media/[filename]/route.ts', mocks);
  const { verifyMedia } = load('media.ts', mocks);
  return {
    tokens, reads, verifyMedia, accessChecks,
    token: (body, from = origin) => POST(new Request(origin + '/api/gallery/upload', {
      method: 'POST', headers: { origin: from, 'content-type': 'application/json' }, body: JSON.stringify(body),
    })),
    fetch: (range, filename = id, method = 'GET') => (method === 'GET' ? GET : HEAD)(
      new Request(origin + src, { method, headers: range ? { Range: range } : {} }),
      { params: Promise.resolve({ filename }) },
    ),
  };
}

test('Gallery upload is same-origin, owner-only, type and size bounded, write-once and path-bound', async () => {
  const info = { type: 'video/mp4', size: 100 * 1024 * 1024, pathname: 'spin/ledger-v2.json' };
  assert.equal((await fixture().token(info)).status, 401);
  const owner = fixture({ owner: true });
  assert.equal((await owner.token(info, 'https://other.example')).status, 403);
  assert.equal((await owner.token({ ...info, size: info.size + 1 })).status, 400);
  assert.equal((await owner.token({ type: 'image/jpeg', size: 10 * 1024 * 1024 + 1 })).status, 400);
  assert.equal((await owner.token({ type: 'image/svg+xml', size: 128 })).status, 400);
  const res = await owner.token(info);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('cache-control'), /no-store/);
  assert.equal(owner.tokens.length, 1);
  const [grant] = owner.tokens;
  assert.equal(grant.pathname, path);
  assert.deepEqual(grant.allowedContentTypes, ['video/mp4']);
  assert.equal(grant.maximumSizeInBytes, info.size);
  assert.equal(grant.allowOverwrite, false);
  assert.ok(grant.validUntil <= Date.now() + 900000);
});

test('Private drafts and unrelated blob paths cannot be read by visitors', async () => {
  const guest = fixture();
  assert.equal((await guest.fetch()).status, 404);
  assert.equal((await guest.fetch(null, id, 'HEAD')).status, 404);
  assert.equal((await guest.fetch('bytes=0-')).status, 404);
  assert.deepEqual(guest.reads, []);
  assert.deepEqual(guest.accessChecks, ['session','session','session']);
  const owner = fixture({ owner: true });
  assert.equal((await owner.fetch(null, '../spin/ledger.json')).status, 404);
  assert.equal(await owner.verifyMedia('https://example.org/' + id), false);
  assert.deepEqual(owner.reads, []);
  assert.equal((await owner.fetch()).status, 200);
  assert.deepEqual(owner.reads, [path]);
});

test('Publishing checks actual file headers as well as MIME and suffix', async () => {
  const short = fixture();
  assert.equal(await short.verifyMedia(src), true);
  assert.deepEqual(short.reads, [path]);
  assert.equal(await fixture({ type: 'image/png' }).verifyMedia(src), false);
  assert.equal(await fixture({ bytes: Buffer.from('<html>') }).verifyMedia(src), false);
  for (const [type, header] of [
    ['video/webm', '1a45dfa3'], ['image/webp', '524946460000000057454250'],
    ['image/jpeg', 'ffd8ffe0'], ['image/png', '89504e470d0a1a0a'],
  ]) assert.ok(rules.matchesHeader(type, Buffer.from(header, 'hex')));
});

test('Video supports play, HEAD, byte ranges, suffix seeks and unsatisfiable requests', async () => {
  const post = fixture({ published: true });
  const full = await post.fetch();
  assert.deepEqual(post.accessChecks, []);
  assert.equal(full.headers.get('cache-control'), 'private, no-store');
  assert.equal(full.status, 200);
  assert.equal(full.headers.get('content-type'), 'video/mp4');
  assert.deepEqual(Buffer.from(await full.arrayBuffer()), video);
  const meta = await post.fetch(null, id, 'HEAD');
  assert.equal(meta.body, null);
  assert.equal(meta.headers.get('content-length'), String(video.length));
  for (const [range, start, end] of [['0-1', 0, 1], ['10-', 10, 21], ['-5', 17, 21], ['18-1000', 18, 21]]) {
    const partial = await post.fetch('bytes=' + range);
    assert.equal(partial.status, 206);
    assert.equal(partial.headers.get('content-range'), 'bytes ' + start + '-' + end + '/22');
    assert.deepEqual(Buffer.from(await partial.arrayBuffer()), video.subarray(start, end + 1));
  }
  for (const invalid of ['bytes=4-1', 'bytes=22-', 'bytes=-0', 'bytes=0-4,6-9']) {
    const res = await post.fetch(invalid);
    assert.equal(res.status, 416);
    assert.equal(res.headers.get('content-range'), 'bytes */22');
  }
});

// A partial response can be 32 bytes even when the object is over 100 MB.
// The SDK reports statusCode 200 for both complete and partial responses.
async function probe({
  range = 'bytes 0-31/256', length = '32', total = 256, pathname = path,
  etag = 'version1', body = Buffer.concat([video, Buffer.alloc(10)]),
  truncated = false, metadata = {}, missing = false, headFailure = false,
} = {}) {
  const calls = [];
  let cancelled = false;
  const { verifyMedia } = load('media.ts', {
    'server-only': {}, './media-rules': rules, '@vercel/blob': {
      get: async (key, options) => {
        calls.push(['get', key, options]);
        if (missing) return null;
        const headers = new Headers();
        if (range !== null) headers.set('content-range', range);
        if (length !== null) headers.set('content-length', length);
        const stream = new ReadableStream({
          start(control) {
            control.enqueue(body.subarray(0, 4));
            control.enqueue(body.subarray(4));
            if (truncated) control.close();
          },
          cancel() { cancelled = true; },
        });
        return { statusCode: 200, headers, stream,
          blob: { pathname, contentType: 'video/mp4', size: Number(length), etag } };
      },
      head: async key => {
        calls.push(['head', key]);
        if (headFailure) throw new Error('unavailable');
        return { pathname: key, contentType: 'video/mp4', size: total, etag: 'version1', ...metadata };
      },
    },
  });
  const ok = await verifyMedia(src);
  assert.deepEqual(calls[0], ['get', path, {
    access: 'private', useCache: false, headers: { Range: 'bytes=0-31', 'accept-encoding': 'identity' },
  }]);
  if (!missing && !truncated) assert.equal(cancelled, true);
  if (calls.length > 1) assert.deepEqual(calls.slice(1), [['head', path]]);
  return [ok, calls.length];
}

test('A single private range GET verifies the total and fails closed on inconsistent metadata or bytes', async () => {
  assert.deepEqual(await probe(), [true, 1]);
  assert.deepEqual(await probe({ range: 'bytes 0-31/104857600', length: null }), [true, 1]);
  for (const range of ['bytes 0-31/104857601','bytes 0-31/0','bytes 0-31/15',
    'bytes 1-32/400','bytes 0-30/400','bytes 0-31/9007199254740993','bytes */42',
    'bytes 0-31/20x', 'bytes 0-31/40, bytes 0-31/99', '']) {
    assert.deepEqual(await probe({ range }), [false, 1], range);
  }
  for (const options of [{length:'31'}, {length:'32x'}, {pathname:'spin/ledger-v2.json'},
    {body:video, truncated:true}, {missing:true}, {body:Buffer.alloc(32)}]) {
    assert.deepEqual(await probe(options), [false, 1]);
  }
});

test('A missing total uses HEAD only as fallback and still checks metadata, size and signature', async () => {
  assert.deepEqual(await probe({ range: null, length:'256', body: Buffer.concat([video, Buffer.alloc(234)]) }), [true, 2]);
  assert.deepEqual(await probe({ range: 'bytes 0-31/*' }), [true, 2]);
  for (const options of [{total:104857601}, {metadata:{contentType:'image/jpeg'}}, {etag:'other'},
    {metadata:{pathname:'different'}}, {headFailure:true}, {body: Buffer.alloc(32)}]) {
    assert.deepEqual(await probe({ range:null, ...options }), [false, 2]);
  }
});

function saveFixture({ owner = true, invalid = '' } = {}) {
  const state = { posts: [] }, verified = [], writes = [], invalidations = [];
  const { saveGalleryPost } = load('../../app/admin/gallery/actions.ts', {
    'node:crypto': { randomUUID: () => 'new-post' }, 'node:util': { isDeepStrictEqual },
    'next/cache': { revalidatePath: value => invalidations.push(value) }, 'next/navigation': {},
    '@/app/spin-admin-actions': { requireOwnerAccess: async () => { if (!owner) throw Error('private'); } },
    '@/lib/gallery/core': load('core.ts', { './media-rules': rules, '../catalog/public-price': load('../catalog/public-price.ts', {}) }),
    '@/lib/gallery/collection': { initialGallery: () => state, originalMedia: new Set(['photo:/images/logo.jpg']) },
    '@/lib/gallery/store': { galleryPath: 'website/gallery-v1.json' },
    '@/lib/gallery/media': { verifyMedia: async value => { verified.push(value); return value !== invalid; } },
    '@/app/spin-store': {
      transactPrivate: async (key, _initial, update) => {
        const copy = structuredClone(state);
        const result = update(copy);
        if (result.changed) { writes.push(key); state.posts = copy.posts; }
        return result.value;
      },
    },
  });
  return { save: saveGalleryPost, verified, writes, invalidations };
}

const poster = '/api/gallery/media/' + 'b'.repeat(32) + '.jpg';
const draft = {
  id:'', revision:0, status:'draft', title:'Visit', caption:'',
  media: [
    {kind:'video',src,poster,alt:'Clip'}, {kind:'photo',src:poster,alt:'Cover'},
    {kind:'video',src,poster,alt:'Replay'}, {kind:'photo',src:'/images/logo.jpg',alt:'Shop'},
  ],
};
test('Verify unique URLs per save without dropping media, bypassing auth or caching across requests', async () => {
  const guest = saveFixture({owner:false});
  assert.equal((await guest.save(draft)).ok, false);
  assert.deepEqual(guest.verified, []);
  const failed = saveFixture({invalid:poster});
  assert.equal((await failed.save(draft)).ok, false);
  assert.deepEqual(failed.writes, []);
  const f = saveFixture();
  const first = await f.save(draft);
  assert.equal(first.ok, true);
  assert.deepEqual(first.post.media, draft.media);
  assert.deepEqual(f.verified, [src, poster]);
  assert.equal(f.writes.length, 1);
  assert.equal(f.invalidations.length, 4);
  const unchanged = await f.save({ ...first.post, title:' Visit ' });
  assert.deepEqual(unchanged, first);
  assert.deepEqual(f.verified, [src, poster, src, poster]);
  assert.equal(f.writes.length, 1);
  assert.equal(f.invalidations.length, 4);
  const beforePublish = f.verified.length;
  assert.equal((await f.save({ ...first.post, status:'published' })).ok, false);
  assert.equal((await f.save({ ...first.post, status:'published' }, 'true')).ok, false);
  assert.equal(f.verified.length, beforePublish);
  assert.equal(f.writes.length, 1);
  const pub = await f.save({ ...first.post, status:'published' }, true);
  assert.equal(pub.post.revision, 2);
  assert.equal((await f.save({ ...pub.post, revision:1 }, true)).ok, false);
  const edited = await f.save({ ...pub.post, media:pub.post.media.toReversed() }, true);
  assert.equal(edited.post.revision, 3);
  assert.equal((await f.save({ ...edited.post, status:'archived' })).post.status, 'archived');
  assert.equal(f.writes.length, 4);
});

test('No media probes or writes for price-bearing publish requests, including when owner confirms privacy', async () => {
  const fixture = saveFixture();
  const priced = { ...draft, caption:'Phone price Rs. 14999' };
  assert.equal((await fixture.save({ ...priced, status:'published' },true)).ok,false);
  assert.deepEqual(fixture.verified, []);
  assert.deepEqual(fixture.writes, []);
  const saved = await fixture.save(priced);
  assert.equal(saved.ok,true);
  assert.equal(saved.post.caption,priced.caption);
  const clean = { ...saved.post, status:'published', caption:'Phone features' };
  assert.equal((await fixture.save(clean)).ok,false);
  assert.equal((await fixture.save(clean,true)).ok,true);
});
