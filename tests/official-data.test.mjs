import assert from 'node:assert/strict';
import {test} from 'node:test';
import {audit,load,strictJSON} from '../scripts/check-phone-data.mjs';
const {checkRecord,officialPage}=load('lib/catalog/verification');
const {referenceDraft,publicEvidence}=load('lib/catalog/references');
const {publicProduct,validatePublication}=load('lib/catalog/core');
const {offerFacts}=load('lib/catalog/offers');
const raw=name=>structuredClone(load('data/verified-products/'+name+'-india.json'));
function altered(change,name='xiaomi-17t'){
  const r=raw(name);change(r);
  assert.throws(()=>checkRecord(r),Error);
}
test('whole directory checked, all four homepage cards map to the right lens, power and typical capacity',()=>{
  const result=audit();
  assert.deepEqual(result.cards.map(c=>[c.id,c.highlight,c.charging,c.battery]),[
    ['vivo-vivo-v80-5g','ZEISS · 3× Optical Zoom','90W FlashCharge','7,200 mAh'],
    ['vivo-v80-fe','50 MP ZEISS Ultra Wide','90W FlashCharge','7,000 mAh'],
    ['xiaomi-xiaomi-17t','Leica · 5× Optical Zoom','67W HyperCharge','6,500 mAh'],
    ['oppo-f35-pro-5g','50 MP Selfie Camera','80W SUPERVOOC','8,000 mAh'],
  ]);
  assert(result.public>=4 && result.fields>0 && result.variants>0);
  for(const c of result.cards){
    const p=referenceDraft(c.id);
    const missing=structuredClone(p);
    delete missing.values.spec_049;
    assert.throws(()=>offerFacts(missing));
    missing.values.spec_049=p.values.spec_049;
    missing.values.spec_046=p.extraValues.battery_rated||'100 mAh';
    assert.throws(()=>offerFacts(missing));
  }
});
test('duplicate JSON keys including escaped keys fail before the JS loader can discard a value',()=>{
  assert.throws(()=>strictJSON('{"values":{"a":1,"\\u0061":2}}'),/duplicate/);
});
test('non-India, wrong brand, redirect, credential and lookalike origin blocked',()=>{
  for(const u of ['https://www.mi.com/uk/product/17t/','https://www.mi.com/in/product/../global/',
    'https://www.mi.com/in/product/test?redirect=https://example.com','https://www.mi.com.invalid/in/product/x/',
    'https://www.vivo.com/in/products/v80','https://me@www.mi.com/in/product/x/','https://www.91mobiles.com/xiaomi-17t-price-in-india'])
    assert.equal(officialPage('Xiaomi',u),false);
});
test('source must cover that field, model, variant, region, date and revision',()=>{
  altered(r=>delete r.evidence.fields.spec_046);
  altered(r=>r.evidence.fields.spec_046.text=' ');
  altered(r=>r.evidence.market='SG');
  altered(r=>r.verifiedAt='2099-12-31');
  altered(r=>r.sources[r.evidence.fields.spec_046.page]='https://www.mi.com/in/product/xiaomi-17-ultra/specs/');
  altered(r=>r.values.spec_046='99999 mAh');
  altered(r=>r.values.spec_036='Leica');
  altered(r=>r.values.spec_036='ZEISS','vivo-v80');
  altered(r=>r.values.spec_021='VM9','vivo-v80');
  altered(r=>r.extraValues.charging_protocol='FlashCharge');
  altered(r=>r.variants[0].ram='24 GB');
  altered(r=>delete r.evidence.options[r.variants[0]._key]);
  altered(r=>r.values.spec_007='123456');
  altered(r=>r.evidence.fields.spec_049.page=r.sources.length+1);
});
test('a disputed sensor has no live value and cannot be restored using a verified flag',()=>{
  const p=raw('redmi-note-14-se-5g');
  assert.equal(p.values.spec_036,'');
  const risk=p.evidence.conflicts.find(c=>c.field==='spec_036');
  assert.equal(new Set(risk.claims.map(c=>c.value)).size,2);
  altered(r=>{r.values.spec_036=risk.claims[0].value;r.evidence.fields.spec_036=risk.claims[0]},'redmi-note-14-se-5g');
  assert.equal(publicEvidence(p.id).fields.spec_036,undefined);
});
test('direct CMS and outage snapshots cannot introduce new facts or stale variants',()=>{
  for(const edit of [p=>p.values.spec_046='1 mAh',p=>p.description+=' 99 W',p=>p.variants[0].colour='Test',
    p=>p.extraValues.main_sensor_technology='ZEISS',p=>p.id='some-other-id']){
    const p=referenceDraft('xiaomi-xiaomi-17t');edit(p);
    assert.throws(()=>validatePublication(p));
    assert.throws(()=>publicProduct(p,'2026-12-30'));
  }
  const p=referenceDraft('xiaomi-xiaomi-17t');
  p.sources=['https://www.mi.com/in/product/xiaomi-17/'];
  assert.throws(()=>validatePublication(p));
});
test('proof notes, internal prices and disputed values never cross public product boundary',()=>{
  for(const p of load('lib/catalog/guides').publicPhoneGuides()){
    assert(!/spec_007|evidence|conflicts|sources|in-go\.buy|₹/.test(JSON.stringify(p)));
    const ev=publicEvidence(p.id);
    for(const key of [...Object.keys(p.values),...Object.keys(p.extraValues)])
      assert(officialPage(p.brand,ev.fields[key]),p.id+' '+key);
  }
});

test('a new observation cannot silently replace the stored value or clear a conflict',async()=>{
  const {compareObservations}=await import('../scripts/review-phone-claims.mjs');
  const r=raw('xiaomi-17t'), q=r.evidence.fields.spec_046;
  const row={id:r.id,market:'IN',field:'spec_046',value:r.values.spec_046,proof:q.text,url:r.sources[q.page]};
  assert.deepEqual(compareObservations([row]),[]);
  assert.deepEqual(compareObservations([row,{...row,value:'1 mAh'}]),[r.id+'/spec_046']);
  assert.throws(()=>compareObservations([{...row,url:'https://www.mi.com/in/product/xiaomi-17/specs/'}]));
  assert.throws(()=>compareObservations([{...row,market:'GB'}]));
  assert.equal(referenceDraft(r.id).values.spec_046,row.value);
});
