import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../scripts/check-phone-data.mjs';

const {queryText,phoneHit} = load('data/product-query');
const {phoneSearchRows} = load('lib/catalog/public-search');
const {searchPhoneModels} = load('data/catalog');
const {findRanges} = load('data/departments');
const {buildSearchIndex,searchIn} = load('data/search');
const {matchPhones,shelfItem} = load('app/phones/explore');
const released = load('lib/catalog/guides').publicPhoneGuides();
const items = released.map(shelfItem);
const rows = phoneSearchRows(released);
const index = buildSearchIndex([],rows);
const header = q => searchIn(index,q).filter(e=>e.phone);
const products = q => searchPhoneModels(q,rows);
const explorer = (text,filters={}) => matchPhones(items,{brand:'',text,ram:'',storage:'',lens:'all',...filters},rows);

test('Header, product catalogue and Phone Explorer agree on every released India model',()=>{
  for(const p of released){
    const h=header(p.name)[0];
    assert.ok(h.h==='/phones/'+p.slug || h.h==='/products?model='+p.id,p.id);
    assert.equal(products(p.name)[0]?.id,p.id);
    assert.equal(explorer(p.name)[0]?.id,p.id);
    for(const v of p.variants){
      const query=[p.name,v.ram,v.storage,v.colour].filter(Boolean).join(' ');
      const hit=phoneHit(rows[p.id],queryText(query).split(' '));
      assert.equal(p.variants[hit?.option]?._key,v._key,query);
      const exact=explorer(query).find(i=>i.id===p.id);
      assert.ok(exact?.options.some(o=>o.key===v._key),query);
    }
  }
});

test('Natural requests, Devanagari digits, code spacing and bounded spelling corrections',()=>{
  for(const [q,id] of [
    ['सैमसंग गैलेक्सी ए१७','samsung-galaxy-a17-5g'],
    ['samusng a 17','samsung-galaxy-a17-5g'],
    ['रेडमी नोट १७ प्रो मैक्स १२/२५६','xiaomi-redmi-note-17-pro-max'],
    ['RedmiNote17ProMax','xiaomi-redmi-note-17-pro-max'],
    ['Xioami 17 T','xiaomi-xiaomi-17t'],['रेडमी १७सी','xiaomi-redmi-17c-5g'],
    ['मुझे आईफ़ोन १८ प्रो चाहिए','apple-iphone-18-pro'],
    ['गूगल पिक्सेल १० प्रो','google-pixel-10-pro'],
    ['8 GB + 128 GB vivo v80fe green','vivo-v80-fe'],
    ['10,000 mAh वाला Phone','xiaomi-redmi-note-17-pro-max'],
    ['नथिंग फोन 3','nothing-nothing-phone-3'],
    ['redmi note 14 pro+','xiaomi-redmi-note-14-pro-plus-5g'],
  ]){
    assert.equal(products(q)[0]?.id,id,q);
    assert.equal(explorer(q)[0]?.id,id,q);
    assert.deepEqual(header(q)[0]?.phone,rows[id],q);
  }
  assert.equal(explorer('vivo v80 fe 8/128 green')[0].options[0].colour,'Mist Green');
  assert.equal(explorer('vivo v80 fe 8/128 green',{storage:'256 GB'}).length,0);
});

test('Never correct digits, invent RAM pairs, mix colours or imply a wired wattage is wireless',()=>{
  for(const q of [
    'redmi 17c 12/512','redmi note 17 pro 12GB 128GB','Samsung A17 6 GB RAM 256 GB Storage',
    'Samsung Galaxy A17 256 GB RAM','vivo v80 fe 8/128 space green','xiaomi 17 100w wireless',
    'oppo reno16c nfc','iphone 18 pro max 12gb ram','nothing phone 3 12/512','vivo v81 fe','Redmi Note 172',
  ]){
    assert.equal(header(q).length,0,q);
    assert.equal(products(q).length,0,q);
    assert.equal(explorer(q).length,0,q);
  }
  assert.equal(explorer('xiaomi 17 50W wireless')[0]?.name,'Xiaomi 17');
  assert.equal(explorer('nothing phone 3').length,1);
  assert.equal(explorer('xiaomi 17t').length,1);
});

test('Local shop language leads to supported departments and exact enquiry codes',()=>{
  for(const [q,id] of [
    ['मुझे पुराना HP लैपटॉप चाहिए','used-laptops'],['कपड़े धोने की मशीन','washers'],
    ['washing mashine','washers'],['LG फ्रिज डबल डोर','fridges'],['बिजली का बैकअप','power-backup'],
    ['rockwell rvc550','visi-coolers'],['Blue Star AC','ac'],
    ['पानी गरम करने का हीटर','electric-geysers'],
  ]){
    assert.ok(findRanges('all',q).some(r=>r.id===id),q);
    assert.ok(searchIn(index,q).some(e=>e.range===id),q);
  }
  for(const q of ['rockwell rvc55','Exide AR150TT54','HP 58 printer'])assert.equal(findRanges('all',q).length,0,q);
  assert.ok(searchIn(index,'powerbank').some(e=>e.h==='/products#accessories'));
});

test('Only public search terms are serialized. Secrets, proofs and unverified rows stay out',()=>{
  const p=released[0];
  const dirty={...p,values:{...p.values,spec_007:'PRIVATE'},sources:['SECRET'],evidence:'PROOF'};
  const projected=phoneSearchRows([dirty,{...p,id:'draft',verified:false}]);
  assert.deepEqual(Object.keys(projected),[p.id]);
  assert.doesNotMatch(JSON.stringify(projected),/PRIVATE|SECRET|PROOF|spec_007|₹/);
  assert.equal(buildSearchIndex([],rows).filter(e=>e.h.startsWith('/posts/')).length,0);
});
