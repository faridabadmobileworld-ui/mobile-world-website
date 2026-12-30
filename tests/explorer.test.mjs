import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from '../scripts/check-phone-data.mjs';
const {matchPhones,shelfItem,parseLens,restorePhones}=load('app/phones/explore');
const products=load('lib/catalog/guides').publicPhoneGuides();
const items=products.map(shelfItem);
const all={lens:'all',brand:'',text:'',ram:'',storage:''};
const filter=(f)=>matchPhones(items,{...all,...f});
test('Explorer emits only selected public fields and exact variants',()=>{
  assert.ok(items.length);
  assert.equal(filter({}).length,products.length);
  for (const [i,p] of items.entries()){
    assert.deepEqual(Object.keys(p),['id','slug','name','brand','image','imageAlt','dimensions','weight','processor','screen','refresh','camera','lens','battery','power','wireless','options']);
    assert.deepEqual(p.options,products[i].variants.map(({_key,ram,storage,colour,imageVerified,image})=>({key:_key,ram,storage,colour,...(imageVerified&&image?{image}:{})})));
    assert.ok(!JSON.stringify(p).includes('spec_007'));
  }
});
test('Search supports compact names, exact memory pairs and no cross-product SKUs',()=>{
  const match=filter({text:'PHONE(3)',brand:'Nothing',ram:'12 GB',storage:'256 GB'});
  assert.equal(match.length,1);
  assert.equal(match[0].id,'nothing-nothing-phone-3');
  assert.equal(filter({text:'phone (3)',brand:'Nothing',ram:'12 GB',storage:'512 GB'}).length,0);
  for(const p of items)for(const v of p.options){
    const filtered=filter({ram:v.ram,storage:v.storage}).find(q=>q.id===p.id);
    assert.ok(filtered.options.some(o=>o.key===v.key));
    assert.ok(filtered.options.every(o=>(!v.ram||v.ram===o.ram)&&o.storage===v.storage));
  }
});
test('Sorting only uses unambiguous mm and typical capacities, ignoring missing claims',()=>{
  for(const [lens,prop,dir] of [['battery','battery',-1],['width','dimensions',1]]){
    const values=filter({lens}).map(p=>parseFloat(p[prop]));
    assert.ok(values.length>1&&values.every(Number.isFinite));
    assert.deepEqual(values,[...values].sort((a,b)=>(a-b)*dir));
    const unusual={...items[0],battery:'5000 mAh rated',dimensions:'70–72 mm'};
    assert.deepEqual(matchPhones([unusual],{...all,lens}),[]);
  }
  for(const lens of ['camera','wireless','screen']){
    assert.equal(filter({lens}).length,items.filter(p=>!!p[lens]).length);
  }
  for(const view of [undefined,'toString','__proto__',['camera','battery'],'?'])assert.equal(parseLens(view),'all');
  assert.equal(parseLens('width'),'width');
});
test('Phone selections survive Compare navigation without trusting old, missing or duplicated variants',()=>{
  const saved=items.slice(0,4).map(({id,options:[v]})=>({productId:id,variant:v.key,colour:v.colour}));
  assert.deepEqual(restorePhones(items,[{...saved[0],colour:'wrong'}, {...saved[1],variant:'invalid'}, {...saved[2],productId:'retired'}]),[]);
  assert.deepEqual(restorePhones(items,[saved[0],...saved]),saved.slice(0,3));
  const {saveChoices,readChoices}=load('components/commerce/comparisonSession');
  saveChoices(saved);
  const rows=readChoices();
  rows.pop();
  assert.deepEqual(readChoices(),saved.slice(0,3));
  saveChoices([]);
  assert.deepEqual(readChoices(),[]);
});
test('Verified colour images stay with the chosen variant and never use unverified variant media',()=>{
  const vivo=products.find(p=>p.id==='vivo-v80-fe');
  const green=vivo.variants.find(v=>v.colour==='Mist Green');
  assert.ok(green.imageVerified && green.image && green.image!==vivo.image);
  assert.equal(shelfItem(vivo).options.find(v=>v.key===green._key).image,green.image);
  const fake={...vivo,variants:[{...green,imageVerified:false}]};
  assert.equal(shelfItem(fake).options[0].image,undefined);
});
test('Shared Explorer URLs restore verified filters only, without storing free-text input',()=>{
  const {initialFilters,explorerPath}=load('app/phones/explore');
  const filters={...all,brand:'Samsung',storage:'256 GB',ram:'8 GB',lens:'width'};
  const href=explorerPath({...filters,text:'personal search'});
  assert.equal(href,'/phones?view=width&brand=Samsung&ram=8+GB&storage=256+GB');
  assert.deepEqual(initialFilters(items,Object.fromEntries(new URL(href,'https://example.org').searchParams)),filters);
  assert.deepEqual(initialFilters(items,{brand:['Samsung'],ram:'12 TB',storage:'bad',text:'secret'}),all);
  assert.equal(explorerPath(all),'/phones');
});
