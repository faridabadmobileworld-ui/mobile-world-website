import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { BlobNotFoundError } from '@vercel/blob';

// No network, credentials or writes to the owner's store.
function load(filename, mocks) {
  const file = fileURLToPath(new URL(filename, import.meta.url));
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const result = {};
  const getMock = id => {
    assert.ok(Object.hasOwn(mocks, id), id);
    return mocks[id];
  };
  new Function('exports', 'require', outputText)(result, getMock);
  return result;
}
const rules = load('media-rules.ts', {});
const id = 'f'.repeat(32) + '.mp4';
const src = '/api/gallery/media/' + id;
const path = 'gallery/media/' + id;
const origin = 'https://gallery.example';
const video = Buffer.from('0000ftypisom1234567890');
function fixture({ published = false, owner = false, type = 'video/mp4', bytes = video } = {}) {
  const tokens = [], reads = [];
  const mocks = {
    'server-only': {},
    'node:crypto': { randomUUID: () => 'f'.repeat(32) },
    '@/app/spin-admin-actions': {
      requireOwnerAccess: async () => { if (!owner) throw new Error('private'); },
      ownerAccess: async () => owner ? 'ready' : 'login',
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
        return { stream: new Response(body).body, headers, blob: { contentType: type, size: body.length } };
      },
    },
  };
  const { POST } = load('../../app/api/gallery/upload/route.ts', mocks);
  const { GET, HEAD } = load('../../app/api/gallery/media/[filename]/route.ts', mocks);
  const { verifyMedia } = load('media.ts', mocks);
  return {
    tokens, reads, verifyMedia,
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
  const owner = fixture({ owner: true });
  assert.equal((await owner.fetch(null, '../spin/ledger.json')).status, 404);
  assert.equal(await owner.verifyMedia('https://example.org/' + id), false);
  assert.deepEqual(owner.reads, []);
  assert.equal((await owner.fetch()).status, 200);
  assert.deepEqual(owner.reads, [path]);
});

test('Publishing checks actual file headers as well as MIME and suffix', async () => {
  assert.equal(await fixture().verifyMedia(src), true);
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
