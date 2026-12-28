import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { BlobError, BlobPreconditionFailedError } from '@vercel/blob';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = new Map(), cache = new Map(), cookies = new Map();
let writes = 0, storageFailure = false, writeFailure = false;
const blob = {
  BlobError, BlobPreconditionFailedError,
  async get(key, options) { assert.equal(options.access, 'private'); assert.equal(options.useCache, false); if (storageFailure) throw new Error('Provider unavailable'); const v = files.get(key); return v ? {statusCode:200, stream:new Response(v.text).body,blob:{etag:v.etag}} : null; },
  async put(key, text, options) { if(writeFailure) throw new Error('provider-internal-diagnostic-must-stay-private'); assert.equal(options.access,'private'); await new Promise(resolve => setTimeout(resolve,2)); const old = files.get(key); if (old && (!options.allowOverwrite || options.ifMatch !== old.etag)) {throw options.allowOverwrite ? new BlobPreconditionFailedError() : new BlobError('This blob already exists.');} files.set(key,{text,etag:String(++writes)});return {}; },
  async list({prefix}) { return {blobs:[...files.keys()].filter(p=>p.startsWith(prefix)).map(pathname=>({pathname,url:'https://test.invalid/'+pathname})),hasMore:false}; },
  async del(urls) {for (const url of urls) files.delete(url.slice('https://test.invalid/'.length));},
};
function load(filename) {
  filename = path.resolve(root, filename.endsWith('.ts') ? filename : filename+'.ts');
  if (cache.has(filename)) return cache.get(filename).exports;
  const mod = new Module(filename), native = createRequire(filename); mod.filename = filename;cache.set(filename,mod);
  mod.require = id => {
    if (id === 'server-only') return {};
    if (id === '@vercel/blob') return blob;
    if (id === 'next/cache') return {unstable_cache:fn=>fn,updateTag(){},revalidatePath(){}};
    if (id === 'next/server') return {after(){}};
    if (id === 'next/headers') return {headers:async()=>new Headers({'x-forwarded-for':'test-only'}),cookies:async()=>({get:name=>cookies.get(name),set:(name,value)=>cookies.set(name,{value}),delete:name=>cookies.delete(name)})};
    if (id.startsWith('@/')) return load(id.slice(2));
    if (id.startsWith('.')) return load(path.resolve(path.dirname(filename),id));
    return native(id);
  };
  mod._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
  return mod.exports;
}
process.env.NODE_ENV='production';process.env.SPIN_WHEEL_SECRET='isolated-analytics-test-secret-not-a-production-credential';process.env.BLOB_READ_WRITE_TOKEN='mock-provider';
const setupKey='isolated-test-setup';process.env.SPIN_ADMIN_SETUP_HASH=crypto.createHash('sha256').update(setupKey).digest('hex');
const core=load('lib/analytics/core'),store=load('lib/analytics/store'),route=load('app/api/analytics/collect/route'),admin=load('app/spin-admin-actions'),actions=load('app/admin/analytics/actions');
const today=core.istDay(), now=Date.now();
const input=(extra={})=>({id:crypto.randomUUID(),visitor:crypto.randomUUID(),session:crypto.randomUUID(),path:'/products',started:now-20000,active:10,depth:30,source:'direct',medium:'none',campaign:'none',device:'mobile',sections:{catalogue:10},counts:{'call|Call store':1},events:[],...extra});
const request=(body,headers={})=>new Request('https://www.mobileworldfaridabad.com/api/analytics/collect',{method:'POST',headers:{origin:'https://www.mobileworldfaridabad.com','user-agent':'MW-Integration-Tests','content-type':'application/json',...headers},body:typeof body==='string'?body:JSON.stringify(body)});

test('Reject private routes and malformed IDs; scrub searches and contact details',()=>{
 assert.equal(core.normalizeVisit(input({path:'/admin/analytics'})),null);
 assert.equal(core.normalizeVisit(input({id:'bad'})),null);
 const v=core.normalizeVisit(input({path:'/products?q=private',source:'someone@example.com',counts:{'search|Ravi 9999900000 iphone 18 pro':2},active:99999,depth:999}));
 assert.equal(v.path,'/products');assert.equal(v.source.includes('example.com'),false);assert.deepEqual(v.counts,{'search|iphone 18 pro':2});assert.ok(v.active<=22);assert.equal(v.depth,100);
 assert.throws(()=>core.rangeDays('2026-02-30',today));assert.throws(()=>core.rangeDays(today,'2099-01-01'));
});
test('Concurrent snapshots persist once and identifiers/IP remain hashed',async()=>{
 const raw=input(),visit=core.normalizeVisit(raw);
 await Promise.all([store.saveVisit(visit,'203.0.113.7'),store.saveVisit({...visit,active:18,counts:{'call|Call store':2}},'203.0.113.7'),store.saveVisit(visit,'203.0.113.7')]);
 const report=await store.report(today,today);assert.equal(report.pageViews,1);assert.equal(report.sessions,1);assert.equal(report.active,18);assert.equal(report.totals.call,2);
 const serialized=[...files.values()].map(v=>v.text).join('');for(const secret of [raw.id,raw.visitor,raw.session,'203.0.113.7']) assert.equal(serialized.includes(secret),false);
});
test('Collector enforces origin, privacy signals, body limits and reports persistence failures',async()=>{
 assert.equal((await route.POST(request(input(),{origin:'https://untrusted.example'}))).status,403);
 const before=writes;assert.equal((await route.POST(request(input(),{dnt:'1'}))).status,204);assert.equal(writes,before);
 assert.equal((await route.POST(request('x'.repeat(33000)))).status,413);assert.equal((await route.POST(request('bad-json'))).status,400);
 assert.equal((await route.POST(request(input()))).status,204);
 storageFailure=true;assert.equal((await route.POST(request(input()))).status,503);storageFailure=false;
});
test('Anonymous users cannot read reports or edit campaigns',async()=>{
 await assert.rejects(actions.analyticsReport(today,today),/owner login/);
 await assert.rejects(load('app/admin/campaigns/actions').saveCampaigns({},0),/owner login/);
});
test('Featured model links have independent visibility with saved and older offer settings', async () => {
  const { defaultCampaigns, featuredModelIds, isFeaturedModel, validateCampaigns } = load('lib/campaigns/core');
  const { CAMPAIGN_PATH, readCampaigns, publicCampaigns } = load('lib/campaigns/store');
  const legacy = defaultCampaigns(false);
  for (const id of featuredModelIds) delete legacy.items[id];
  legacy.items.redmi.note = 'Expired promotion';
  const original = files.get(CAMPAIGN_PATH);
  files.set(CAMPAIGN_PATH, { text: JSON.stringify(legacy), etag: 'legacy-test' });
  try {
    const { items } = await readCampaigns();
    for (const id of featuredModelIds) assert.deepEqual(items[id], { enabled: true, start: '', end: '', note: '' });
    assert.deepEqual(items.redmi, legacy.items.redmi);
    items[featuredModelIds[0]].enabled = false;
    assert.deepEqual(validateCampaigns(legacy.items, items), items);
    storageFailure = true;
    const fallback = await publicCampaigns(true);
    for (const [id, slot] of Object.entries(fallback.items)) assert.equal(slot.enabled, isFeaturedModel(id));
    assert.equal(fallback.settingsUnavailable, true);
    assert.equal(fallback.items.vivo.note, '');
  } finally {
    storageFailure = false;
    if (original) files.set(CAMPAIGN_PATH, original);
    else files.delete(CAMPAIGN_PATH);
  }
});
test('Owner login unlocks reports; campaign expiry is enforced without invalidating issued codes',async()=>{
 assert.equal((await admin.setupAdmin(setupKey,'test-password-for-owner-only')).ok,true);
 const report=await actions.analyticsReport(today,today);assert.equal(report.pageViews,2);
 const camp=load('lib/campaigns/core');let config=camp.defaultCampaigns();
 const { CAMPAIGN_PATH, readCampaigns } = load('lib/campaigns/store');
 const previous = camp.defaultCampaigns();
 previous.items.diwali = { enabled:true, start:'', end:'', note:'private archive' };
 files.set(CAMPAIGN_PATH, { text:JSON.stringify(previous), etag:'owner-fixture' });
 // A stale owner tab can still send an enabled row from a previous release.
 config.items.diwali={...previous.items.diwali,note:'outdated form'};
 config.items.gifts={...previous.items.diwali};
 config.items.spin={enabled:true,start:'',end:'',note:'retired'};
 config=await load('app/admin/campaigns/actions').saveCampaigns(config.items,0);assert.equal(config.revision,1);
 await assert.rejects(load('app/admin/campaigns/actions').saveCampaigns(config.items,0),/दूसरे tab/);
 const archived = JSON.parse(files.get(CAMPAIGN_PATH).text).items;
 assert.deepEqual(archived.diwali,previous.items.diwali);
 assert.equal(Object.hasOwn(archived,'gifts'),false);
 for (const items of [config.items,(await readCampaigns()).items]) {
   for (const id of ['spin','diwali','gifts']) assert.equal(Object.hasOwn(items,id),false);
 }
 const code='MW26-8AFED6-C62487-6B48F7-12C6EE'; // Signed with this test's isolated fixture key.
 assert.equal((await admin.inspectAdminCoupon(code,'9999900000')).ok,true);
 assert.equal(camp.campaignIsLive({enabled:true,start:'2026-10-24',end:'2026-10-24',note:''},Date.parse('2026-10-24T23:59:59.999+05:30')),true);
 assert.equal(camp.campaignIsLive({enabled:true,start:'2026-10-24',end:'2026-10-24',note:''},Date.parse('2026-10-25T00:00:00+05:30')),false);
 await admin.adminLogout();await assert.rejects(actions.analyticsReport(today,today));
});
test('Retention cleanup deletes only expired analytics files',async()=>{
 const expired='analytics/v1/2020-01-01/0.json';files.set(expired,{text:'{}',etag:'x'});files.set('spin/preserved.json',{text:'{}',etag:'y'});
 await store.pruneAnalytics();assert.equal(files.has(expired),false);assert.equal(files.has('spin/preserved.json'),true);assert.ok((await store.report(today,today)).pageViews>0);
});

test('Marked release checks do not inflate business metrics',()=>{
 const check=core.normalizeVisit(input({source:'internal-verification'}));
 const report=core.summarize([check],[today]);assert.equal(report.sessions,0);assert.equal(report.pageViews,0);assert.equal(report.active,0);
});

test('Hindi labels and search topics retain vowel marks without retaining private details',()=>{
 const label='आपको क्या चाहिए?';
 assert.equal(core.safeLabel(label),'आपको क्या चाहिए');
 assert.equal(core.searchTopic('रवि मोबाइल फ़ोन लैपटॉप 9999900000'),'मोबाइल फ़ोन लैपटॉप');
 const visit=core.normalizeVisit(input({sections:{'आपको क्या चाहिए':4,'आपक कय चहए':3,'empty-section':0},counts:{'search|रवि मोबाइल 9999900000':1}}));
 assert.deepEqual(visit.counts,{'search|मोबाइल':1});
 const report=core.summarize([visit],[today]);
 assert.deepEqual(report.sections,[{label:'/products · Product categories',active:4,views:1}]);
 const legacy=core.normalizeVisit(input({counts:{'click|ढढए':2,'whatsapp|इस model क बर म पछए':1}}));
 const oldReport=core.summarize([legacy],[today]);
 assert.deepEqual(oldReport.topics,[{type:'click',label:'ढूँढ़िए',count:2},{type:'whatsapp',label:'इस model के बारे में पूछिए',count:1}]);
});

test('Daily archive contains totals but no individual journey identifiers; failed archive preserves raw visits',async()=>{
 const archive=load('lib/analytics/archive');
 await archive.archiveDay(today,[core.normalizeVisit(input())]);
 const stored=JSON.parse(files.get(`analytics/archive/v1/${today}.json`).text);
 assert.equal(stored.pageViews,1);assert.equal('journeys' in stored,false);assert.equal('events' in stored,false);
 const expired='analytics/v1/2020-02-01/0.json';files.set(expired,{text:JSON.stringify(core.emptyDay()),etag:'test'});
 storageFailure=true;await assert.rejects(store.pruneAnalytics());storageFailure=false;assert.equal(files.has(expired),true);
 await store.pruneAnalytics();assert.equal(files.has(expired),false);assert.equal(files.has('analytics/archive/v1/2020-02-01.json'),true);
 const past='2020-03-01';await archive.archiveDay(past,[core.normalizeVisit(input())],true);
 const before=files.get(`analytics/archive/v1/${past}.json`).text;await archive.archiveDay(past,[],true);
 assert.equal(files.get(`analytics/archive/v1/${past}.json`).text,before);
});
test('Unchanged daily summaries keep their timestamp and ETag while late changes and finalization still persist', async () => {
  const { archiveDay } = load('lib/analytics/archive');
  const day = '2020-04-01', key = `analytics/archive/v1/${day}.json`;
  const visit = core.normalizeVisit(input());
  const before = writes;
  await archiveDay(day, [visit]);
  assert.equal(writes, before + 1);

  // Simulate yesterday's snapshot so the test does not depend on wall-clock resolution.
  const old = { ...JSON.parse(files.get(key).text), savedAt: now - 86_400_000 };
  files.set(key, { text: JSON.stringify(old), etag: 'unchanged' });
  assert.deepEqual(await archiveDay(day, [visit]), old);
  assert.equal(files.get(key).etag, 'unchanged');
  assert.equal(writes, before + 1);

  const updated = { ...visit, counts: { 'call|Call store': 2 } };
  await archiveDay(day, [updated]);
  assert.equal(JSON.parse(files.get(key).text).totals.call, 2);
  const changedPage = { ...updated, path: '/visit' };
  await archiveDay(day, [changedPage]);
  assert.equal(JSON.parse(files.get(key).text).pages[0].label, '/visit');
  assert.equal(writes, before + 3);
  await archiveDay(day, [changedPage], true);
  assert.equal(JSON.parse(files.get(key).text).finalized, true);
  await archiveDay(day, []);
  assert.equal(JSON.parse(files.get(key).text).pageViews, 1);
  assert.equal(writes, before + 4);
});

test('Concurrent identical archive creation retries against the winner without a second committed write', async () => {
  const { archiveDay } = load('lib/analytics/archive');
  const day = '2020-04-02', before = writes;
  const [first, second] = await Promise.all([archiveDay(day, []), archiveDay(day, [])]);
  assert.deepEqual(first, second);
  assert.equal(writes, before + 1);
  assert.equal(JSON.parse(files.get(`analytics/archive/v1/${day}.json`).text).pageViews, 0);
});

test('Business actions require owner; register validates PII, amounts and stale edits',async()=>{
 const business=businessActions(), bc=load('lib/business/core');
 await assert.rejects(business.businessReport(),/owner login/);
 await assert.rejects(business.updateEnquiry(crypto.randomUUID(),{},0),/owner login/);
 await assert.rejects(business.configureWindsor('not-a-real-credential'),/owner login/);
 const entry={day:today,source:'Website',topic:'Samsung phone exchange',stage:'Sold',amount:'199.99'};
 assert.equal(bc.normalizeEnquiry(entry,today).amount,199.99);
 assert.throws(()=>bc.normalizeEnquiry({...entry,topic:'Call 9999900000'},today));
 assert.throws(()=>bc.normalizeEnquiry({...entry,stage:'Quoted'},today));
 assert.throws(()=>bc.normalizeEnquiry({...entry,day:'2026-02-30'},today));
 assert.throws(()=>bc.normalizeEnquiry({...entry,amount:'-1'},today));
 assert.equal((await admin.adminLogin('test-password-for-owner-only')).ok,true);
 const id=crypto.randomUUID();const saved=await business.updateEnquiry(id,entry,0);assert.equal(saved.revision,1);
 await assert.rejects(business.updateEnquiry(id,{...entry,stage:'Lost',amount:null},0),/दूसरे tab/);
 const edited=await business.updateEnquiry(id,{...entry,stage:'Lost',amount:null},1);assert.equal(edited.amount,null);assert.equal(edited.revision,2);
 assert.equal((await business.businessReport()).entries.length,1);
 await admin.adminLogout();
});
test('Google report validation preserves last good report and never mixes source dimensions',async()=>{
 const bs=load('lib/business/store');
 const report={version:1,from:today,to:today,fetchedAt:Date.now(),search:[{date:today,clicks:3,impressions:40,position:8}],pages:[{page:'https://www.mobileworldfaridabad.com/',clicks:3,impressions:40,position:8}],queries:[],business:[{date:today,impressions:50,call_clicks:4,website_clicks:2,direction_requests:5}]};
 await bs.saveGoogle(report);
 await assert.rejects(bs.saveGoogle({...report,search:[]}));
 await assert.rejects(bs.saveGoogle({...report,business:[{...report.business[0],call_clicks:null}]}));
 assert.deepEqual(await bs.googleReport(),report);
});
test('Daily maintenance requires a strong cron credential and never returns private business data',async()=>{
 const daily=load('app/api/business/daily/route');delete process.env.CRON_SECRET;
 assert.equal((await daily.GET(new Request('https://test.invalid/api/business/daily'))).status,401);
 process.env.CRON_SECRET='mock-cron-secret-for-tests-only-123456';
 assert.equal((await daily.GET(new Request('https://test.invalid/api/business/daily',{headers:{authorization:'Bearer wrong'}}))).status,401);
 const response=await daily.GET(new Request('https://test.invalid/api/business/daily',{headers:{authorization:'Bearer '+process.env.CRON_SECRET}}));
 assert.equal(response.status,200);assert.deepEqual(await response.json(),{archived:true,google:{synced:false,reason:'key-required'}});
 delete process.env.CRON_SECRET;
});

test('Enquiry archive and restore preserve content, reject stale edits and keep tests out of revenue',async()=>{
 const business=businessActions(),bc=load('lib/business/core');
 const id=crypto.randomUUID();
 await assert.rejects(business.archiveEnquiry(id,0,true),/owner login/);
 await admin.adminLogin('test-password-for-owner-only');
 const input={day:today,source:'Other',topic:'Release verification TEST',stage:'Enquiry',amount:null,isTest:true};
 let row=await business.updateEnquiry(id,input,0);
 for(const stage of ['Quoted','Visited','Sold']) row=await business.updateEnquiry(id,{...input,stage,amount:stage==='Sold'?'1.00':null},row.revision);
 assert.equal(bc.selectEnquiries([row],today,today).length,0);
 assert.equal(bc.selectEnquiries([row],today,today,'tests').length,1);
 await assert.rejects(business.updateEnquiry(id,{...input,isTest:false},row.revision),/Test status/);
 const original={...row};
 row=await business.archiveEnquiry(id,row.revision,true);
 assert.ok(row.archivedAt);assert.equal(row.amount,original.amount);assert.equal(row.stage,'Sold');
 await assert.rejects(business.updateEnquiry(id,input,row.revision),/Restore/);
 await assert.rejects(business.archiveEnquiry(id,original.revision,false),/दूसरे tab/);
 row=await business.archiveEnquiry(id,row.revision,false);
 assert.equal(row.archivedAt,null);assert.equal(row.topic,original.topic);assert.equal(row.createdAt,original.createdAt);assert.equal(row.isTest,true);
 assert.equal(bc.selectEnquiries([row],today,today).length,0);
 const outcomes=await Promise.allSettled([business.archiveEnquiry(id,row.revision,true),business.updateEnquiry(id,{...input,stage:'Lost'},row.revision)]);
 assert.equal(outcomes.filter(r=>r.status==='fulfilled').length,1);
 assert.equal(outcomes.filter(r=>r.status==='rejected').length,1);
 await assert.rejects(business.archiveEnquiry(id,-1,true),/reference/);
 await assert.rejects(business.archiveEnquiry(id,row.revision,'true'),/action/);
 const legacy={...original,id:crypto.randomUUID()};delete legacy.isTest;
 const real=await business.updateEnquiry(legacy.id,{...input,isTest:false,stage:'Sold',amount:'20.00'},0);
 assert.equal(bc.selectEnquiries([real],today,today).length,1);
 const archived=await business.archiveEnquiry(real.id,real.revision,true);
 assert.equal(bc.selectEnquiries([archived],today,today).length,0);
 assert.equal(bc.selectEnquiries([archived],today,today,'archived').length,1);
 const restored=await business.archiveEnquiry(real.id,archived.revision,false);
 assert.equal(bc.selectEnquiries([restored],today,today)[0].amount,20);
 await admin.adminLogout();
});

function businessActions() {
 const actions=load('app/admin/business/actions'), {businessResult}=load('lib/business/result');
 return {...actions,...Object.fromEntries(['updateEnquiry','archiveEnquiry','downloadArchiveBackup','previewArchiveRestore','restoreDailyArchive'].map(name=>[name,async(...args)=>businessResult(await actions[name](...args))]))};
}
const archiveRow=day=>({version:1,day,savedAt:now,pageViews:3,sessions:2,visitors:1,active:12.5,engagedSessions:1,totals:{call:1,whatsapp:2},pages:[{label:'/products',views:3,active:12.5}]});
const backupText=rows=>JSON.stringify({version:1,kind:'mobile-world-daily-archive',site:'www.mobileworldfaridabad.com',exportedAt:now,rows});
test('Archive recovery requires owner and validates the entire backup before writing',async()=>{
 const business=businessActions();
 const text=backupText([archiveRow('2026-01-20')]);
 await assert.rejects(business.downloadArchiveBackup('2026-01-20','2026-01-20'),/owner login/);
 await assert.rejects(business.previewArchiveRestore(text),/owner login/);
 await assert.rejects(business.restoreDailyArchive(text),/owner login/);
 await admin.adminLogin('test-password-for-owner-only');
 const before=writes;
 for(const bad of ['bad json','x'.repeat(900001),text.replace('www.mobileworldfaridabad.com','other.example'),backupText([archiveRow(today)]),backupText([archiveRow('2026-01-20'),archiveRow('2026-01-20')]),backupText([{...archiveRow('2026-01-20'),visitor:'private-id'}]),backupText([{...archiveRow('2026-01-20'),pageViews:-1}]),backupText([{...archiveRow('2026-01-20'),totals:{password:1}}]),backupText([archiveRow('2026-01-20'),{...archiveRow('2026-01-21'),pages:[{label:'/admin/analytics',views:1,active:1}]}])]) {
  await assert.rejects(business.restoreDailyArchive(bad));
 }
 assert.equal(writes,before);
 assert.deepEqual(await business.previewArchiveRestore(text),{days:1,from:'2026-01-20',to:'2026-01-20',existing:0,missing:1});
 assert.equal(writes,before);
 await admin.adminLogout();
});
test('Archive recovery is private, concurrent-safe and retryable without overwriting existing days',async()=>{
 const business=businessActions();
 await admin.adminLogin('test-password-for-owner-only');
 const row=archiveRow('2026-01-20'),text=backupText([row]);
 const result=await Promise.all([business.restoreDailyArchive(text),business.restoreDailyArchive(text)]);
 assert.equal(result.reduce((n,r)=>n+r.restored,0),1);assert.equal(result.reduce((n,r)=>n+r.skipped,0),1);
 const key='analytics/archive/v1/2026-01-20.json',saved=files.get(key).text;
 assert.equal(JSON.parse(saved).finalized,true);
 const changed=backupText([{...row,pageViews:999}]);
 assert.deepEqual(await business.restoreDailyArchive(changed),{restored:0,skipped:1,failed:0});
 assert.equal(files.get(key).text,saved);
 await load('lib/analytics/archive').archiveDay(row.day,[],true);
 assert.equal(files.get(key).text,saved);
 const exported=await business.downloadArchiveBackup(row.day,row.day);
 assert.equal(JSON.parse(exported).rows.length,1);assert.equal(JSON.parse(exported).rows[0].pageViews,3);
 for(const privateField of ['visitor','sessionId','journeys','encryptedKey']) assert.equal(exported.includes('"'+privateField+'"'),false);
 const next=backupText([archiveRow('2026-01-21')]);
 storageFailure=true;const failed=await load('lib/analytics/backup').restoreArchiveBackup(next);storageFailure=false;assert.deepEqual(failed,{restored:0,skipped:0,failed:1});
 assert.deepEqual(await business.restoreDailyArchive(next),{restored:1,skipped:0,failed:0});
 assert.deepEqual(await business.restoreDailyArchive(next),{restored:0,skipped:1,failed:0});
 await admin.adminLogout();
});

test('Recovery validation reaches the client without leaking provider failures',async()=>{
 const business=load('app/admin/business/actions');
 await admin.adminLogin('test-password-for-owner-only');
 const invalid=await business.previewArchiveRestore('invalid-json');
 assert.equal(invalid.ok,false);assert.match(invalid.error,/Original JSON/);
 const row={day:today,source:'Other',topic:'Release test',stage:'Enquiry',amount:null};
 const result=await business.updateEnquiry(crypto.randomUUID(),{...row,day:'2026-99-99'},0);
 assert.equal(result.ok,false);assert.match(result.error,/तारीख़/);
 const backup=await business.downloadArchiveBackup('2026-99-99',today);
 assert.equal(backup.ok,false);assert.match(backup.error,/अवधि/);
 writeFailure=true;const unavailable=await business.updateEnquiry(crypto.randomUUID(),row,0);writeFailure=false;
 assert.equal(unavailable.ok,false);assert.match(unavailable.error,/retry/);assert.equal(unavailable.error.includes('provider-internal'),false);
 await admin.adminLogout();
});

test('A paused Blob gets a real 503 with finite backoff, rate limits stay distinct', async t => {
  let time = now, attempts = 0;
  t.mock.method(Date, 'now', () => time);
  const log = t.mock.method(console, 'error', () => {});
  t.mock.method(store, 'saveVisit', async () => {
    attempts++;
    if (attempts === 1) throw new Error('Vercel Blob: Failed to fetch blob: 403 Forbidden');
    return attempts > 2;
  });
  const send = () => route.POST(request(input()));
  const paused = await send();
  assert.equal(paused.status, 503);
  assert.equal(paused.headers.get('Retry-After'), '300');
  assert.equal(log.mock.calls.length, 1);
  time += 90_000;
  const blocked = await send();
  assert.equal(blocked.status, 503);
  assert.equal(blocked.headers.get('Retry-After'), '210');
  assert.equal(attempts, 1);
  assert.equal((await route.POST(request(input(), {origin:'https://wrong.example'}))).status,403);
  time += 210_000;
  const limited = await send();
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '60');
  assert.equal((await send()).status, 204);
  assert.equal(attempts, 3);
});

test('Retry-After handles dates and bounds invalid or excessively long delays', () => {
  const {retryDelay} = load('lib/analytics/delivery');
  assert.equal(retryDelay(429, null, now), 60_000);
  assert.equal(retryDelay(503, 'invalid', now), 300_000);
  assert.equal(retryDelay(503, '9999999', now), 3600_000);
  assert.equal(retryDelay(503, new Date(123000).toUTCString(), 3000), 120_000);
});

// Exercise the real component effect with isolated timers, storage and network.
function client() {
  let time = Date.parse('2026-12-15T11:00:00+05:30'), effect, pulse;
  const requests = [], replies = [], items = new Map();
  const storage = {getItem:k => items.get(k) ?? null,setItem:(k,v) => items.set(k,v),removeItem:k => items.delete(k)};
  const window = Object.assign(new EventTarget(), {location:{href:'https://example.test/products'},innerHeight:800,scrollY:0});
  const document = Object.assign(new EventTarget(), {hasFocus:()=>true,querySelectorAll:()=>[],documentElement:{scrollHeight:1500},hidden:false,visibilityState:'visible'});
  const context = {window, document, crypto, localStorage:storage, sessionStorage:storage, URL,
    Date:class extends Date { static now() {return time;} }, performance:{now:()=>time}, navigator:{userAgent:'test'},
    clearInterval(){},clearTimeout(){},setInterval:fn=>{pulse=fn;},CustomEvent,
    fetch:async (url,options) => {
      requests.push({url,keepalive:options.keepalive,body:JSON.parse(options.body)});
      return replies.shift() ?? new Response(null,{status:204});
    },
    require(id) {
      if (id === 'react') return {useEffect:fn=>{effect=fn;},useSyncExternalStore:(_,get)=>get()};
      if (id === 'next/navigation') return {usePathname:()=>'/products'};
      if (id === '@/lib/analytics/core') return core;
      if (id === '@/lib/analytics/delivery') return delivery;
      return createRequire(import.meta.url)(id);
    },
  };
  function compile(filename) {
    const exports = {};
    const compiled = ts.transpileModule(fs.readFileSync(path.join(root,filename),'utf8'), {compilerOptions:{
      target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,
    }}).outputText;
    runInNewContext(compiled,{...context,exports});
    return exports;
  }
  let delivery = compile('lib/analytics/delivery.ts');
  const analytics = compile('components/WebsiteAnalytics.tsx');
  return {
    mount() {analytics.WebsiteAnalytics();return effect();},
    reload() {delivery = compile('lib/analytics/delivery.ts');const next = compile('components/WebsiteAnalytics.tsx');next.WebsiteAnalytics();return effect();},
    advance(ms) {time+=ms;pulse();},
    use:analytics.trackAction,
    hide() {document.hidden=true;document.visibilityState='hidden';document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('pagehide'));},
    items,replies,requests,
  };
}
test('Clicks coalesce and leaving via hide, pagehide and unmount delivers one final snapshot', () => {
  const c=client(), leave=c.mount();
  c.advance(2000);c.use('call','Call');c.advance(3000);c.use('whatsapp','WhatsApp');
  c.advance(2000);
  assert.equal(c.requests.length,0);
  c.hide();leave();
  assert.equal(c.requests.length,1);
  assert.equal(c.requests[0].keepalive,true);
  assert.deepEqual(c.requests[0].body.counts,{'call|Call':1,'whatsapp|WhatsApp':1});
});
test('A paused collector backs off across page views and a reload without queueing visit data on disk', async () => {
  const c=client(), leave=c.mount();
  c.replies.push(new Response(null,{status:503,headers:{'Retry-After':'300'}}));
  c.advance(16000);
  await new Promise(resolve=>setImmediate(resolve));
  c.use('product','First model');leave();
  const next=c.reload();
  c.use('product','Next model');c.advance(299000);
  assert.equal(c.requests.length,1);
  assert.equal(JSON.stringify([...c.items]).includes('model'),false);
  c.advance(1000);
  assert.equal(c.requests.length,2);
  assert.equal(c.requests[1].body.counts['product|Next model'],1);
  c.items.set('mw-analytics-optout','1');
  next();
  assert.equal(c.requests.length,2);
});
test('After inactivity a new session preserves the first visit on rollover and the second on exit', () => {
  const c=client(), leave=c.mount();
  c.use('category','Phones');
  c.advance(31*60_000);
  c.use('category','Appliances');
  leave();
  assert.equal(c.requests.length,2);
  const [a,b]=c.requests.map(r=>r.body);
  assert.notEqual(a.session,b.session);
  assert.deepEqual(a.counts,{'category|Phones':1});
  assert.deepEqual(b.counts,{'category|Appliances':1});
});
