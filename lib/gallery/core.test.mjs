import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import ts from 'typescript';

function compile(filename,mocks={}) {
  const code=ts.transpileModule(readFileSync(new URL(filename,import.meta.url),'utf8'),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
  }).outputText;
  const output={};
  new Function('exports','require',code)(output,id=>{
    assert.ok(Object.hasOwn(mocks,id),id);
    return mocks[id];
  });
  return output;
}
const {initialGallery, originalMedia}=compile('collection.ts',{'@/data/shop':{shop:{name:'Shop',address:{}}}});
const core=compile('core.ts',{
  './media-rules':compile('media-rules.ts'),
  '../catalog/public-price':compile('../catalog/public-price.ts'),
});
const {validatePost,applyPost,publishedPosts,mediaSources,browse}=core;
const text={id:'',status:'draft',revision:0,title:'News',caption:'आज का update',media:[]};
const now='2026-12-24T10:00:00Z';
const later='2026-12-24T12:00:00Z';

test('All initial posts are editable, local and refer to files in the site',()=>{
  const state=initialGallery();
  assert.equal(new Set(state.posts.map(p=>p.id)).size,state.posts.length);
  for(const p of state.posts){
    assert.equal(validatePost(p,originalMedia).title,p.title);
    for(const path of mediaSources(p.media)) assert.ok(existsSync('public'+path),path);
  }
});
test('Draft → publish → archive → restore respects versions, publish date and public boundary',()=>{
  const state=initialGallery();
  const draft=applyPost(state,validatePost({...text,privateData:'do not leak'},originalMedia),'new',now);
  assert.ok(!('privateData' in draft));
  assert.ok(!publishedPosts(state).includes(draft));
  const pub=applyPost(state,{...draft,status:'published'},'new',later);
  assert.equal(pub.publishedAt,later);
  assert.equal(publishedPosts(state)[0].id,'new');
  assert.throws(()=>applyPost(state,draft,'new',later));
  const archived=applyPost(state,{...pub,status:'archived'},'new',later);
  assert.ok(!publishedPosts(state).some(p=>p.id==='new'));
  const restored=applyPost(state,{...archived,status:'published'},'new',later);
  assert.equal(restored.publishedAt,later);
  assert.equal(restored.revision,4);
  assert.equal(state.posts.filter(p=>p.id==='new').length,1);
});
test('Reject unexpected file references, type confusion and malformed posts',()=>{
  const post=change=>validatePost({...text,...change},originalMedia);
  for(const change of [{id:'../x'},{revision:-1},{title:'  '},{caption:''},{title:'x'.repeat(111)},{status:'other'}]) assert.throws(()=>post(change));
  for (const src of ['javascript:bad','https://example.org','/api/gallery/media/../ledger','/admin','/api/gallery/media/'+'1'.repeat(32)+'.mp4',null]) {
    assert.throws(()=>post({media:[{kind:'photo',src}]}));
  }
  const media={kind:'video',src:'/api/gallery/media/'+'1'.repeat(32)+'.mp4',poster:'/api/gallery/media/'+'2'.repeat(32)+'.jpg'};
  assert.throws(()=>post({media:[{...media,poster:'/admin'}]}));
  assert.throws(()=>post({media:Array(9).fill(media)}));
  assert.equal(post({media:[media],caption:''}).media[0].alt,'News');
});
test('Filter by caption and format, paginate without leaking drafts',()=>{
  const state=initialGallery();
  for (let i=0;i<27;i++) applyPost(state,{...text,status:i?'published':'draft'},'p'+i,now);
  for(const [page,n] of [[1,12],[2,12],[3,2]]) {
    const result=browse(publishedPosts(state),'updates','UPDATE आज',page);
    assert.equal(result.items.length,n);
    assert.equal(result.total,26);
    assert.ok(!result.items.some(p=>p.id==='p0'));
  }
  assert.equal(browse(publishedPosts(state),'videos','',1).items[0].id,'our-story');
});

test('Price checks cover literal titles, captions and all media descriptions only on publish',()=>{
  const photo = { kind:'photo', src:'/api/gallery/media/'+'c'.repeat(32)+'.jpg', alt:'Phone' };
  for (const [change, label] of [
    [{title:'Offer ₹२९,९९९'},/title/],
    [{title:'Model <₹19999>'},/title/],
    [{caption:'MOP 49999'},/caption/],
    [{media:[photo,{...photo,alt:'मूल्य 45,990'}]},/item 2/],
  ]) {
    const candidate={...text,...change};
    assert.throws(()=>validatePost({...candidate,status:'published'}, originalMedia),label);
    for (const status of ['draft','archived']) {
      assert.deepEqual(validatePost({...candidate,status}, originalMedia),{...candidate,status});
    }
  }
  assert.equal(validatePost({...text, status:'published', caption:'10,000 mAh · 120 Hz · 5G'}, originalMedia).status, 'published');
});

test('Legacy price-bearing posts disappear from listing and media permission checks without changing owner data', async t=>{
  const src='/api/gallery/media/'+'a'.repeat(32)+'.mp4';
  const poster='/api/gallery/media/'+'b'.repeat(32)+'.jpg';
  const media=[{kind:'video',src,poster,alt:'₹12,499'}];
  const hidden={...text,id:'price',status:'published',media};
  const safe={...text,id:'price-free',status:'published'};
  const state={posts:[hidden,safe]};
  const snapshot=structuredClone(state);
  const previous = process.env.BLOB_STORE_ID;
  t.after(()=>{
    if (previous === undefined) delete process.env.BLOB_STORE_ID;
    else process.env.BLOB_STORE_ID=previous;
  });
  process.env.BLOB_STORE_ID='mock-store';
  const {publicGallery,isPublishedMedia}=compile('store.ts',{
    'server-only':{}, react:{cache:fn=>fn}, './collection':{initialGallery}, './core':core,
    '@/app/spin-store':{readPrivate:async()=>({value:state})},
  });
  assert.deepEqual(await publicGallery(), [safe]);
  assert.equal(browse(await publicGallery(),'videos','12,499',1).total,0);
  assert.equal(await isPublishedMedia(src),false);
  assert.equal(await isPublishedMedia(poster),false);
  assert.deepEqual(state,snapshot);
  state.posts[0].media[0].alt='Phone display';
  assert.equal(await isPublishedMedia(src),true);
  assert.equal(await isPublishedMedia(poster),true);
});

test('A storage outage never restores archived gallery posts or authorizes private media', async t=>{
  const before = process.env.BLOB_STORE_ID;
  t.after(()=>{
    if (before === undefined) delete process.env.BLOB_STORE_ID;
    else process.env.BLOB_STORE_ID=before;
  });
  process.env.BLOB_STORE_ID='mock-store';
  let blocked=true;
  const store=compile('store.ts',{
    'server-only':{}, react:{cache:fn=>fn}, './collection':{initialGallery}, './core':core,
    '@/app/spin-store':{readPrivate:async()=>{
      if (blocked) throw new Error('Storage unavailable');
      return {value:{posts:[]}};
    }},
  });
  assert.equal(await store.galleryForDisplay(),null);
  await assert.rejects(store.isPublishedMedia('/private.jpg'),/Storage unavailable/);
  await assert.rejects(store.readGallery(),/Storage unavailable/);
  blocked=false;
  assert.deepEqual(await store.galleryForDisplay(),[]);
});

test('Outage highlights use separate public files, keep filters usable and never replace owner data',()=>{
  const {galleryView,galleryDetail}=compile('highlights.ts',{'@/data/shop':compile('../../data/shop.ts')});
  const {posts,showingHighlights}=galleryView(null);
  assert.equal(showingHighlights,true);
  const seeds=initialGallery().posts;
  assert.equal(new Set(posts.map(p=>p.id)).size,posts.length);
  for (const p of posts) {
    assert.ok(p.id.startsWith('site-'));
    assert.ok(!seeds.some(row=>row.id===p.id || row.caption===p.caption));
    assert.equal(core.galleryPriceIssue(p),'');
    for (const file of mediaSources(p.media)) {
      assert.match(file,/^\/(images\/|videos\/|shop-exterior\.webp$)/);
      assert.ok(!originalMedia.has('photo:'+file) && !originalMedia.has('video:'+file));
      assert.ok(existsSync('public'+file),file);
    }
    const detail=galleryDetail(null,p.id);
    assert.equal(detail.post,p);
    assert.ok(detail.more.href);
    assert.equal(galleryDetail([],p.id),'gallery');
  }
  for (const filter of ['photos','videos','updates']) assert.ok(browse(posts,filter,'',1).total);
  assert.equal(browse(posts,'videos','Pulse 2',1).total,1);
  assert.equal(galleryDetail(null,'our-story'),'gallery');
  assert.equal(galleryDetail([], 'our-story'),'missing');
  assert.deepEqual(galleryView([]),{posts:[],showingHighlights:false});
  const managed=[seeds[0]];
  assert.equal(galleryView(managed).posts,managed);
  assert.equal(galleryDetail(managed,managed[0].id).more,undefined);
});
