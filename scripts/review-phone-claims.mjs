// Read only. A proposed observation can block a release, never sign itself off.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {load,strictJSON} from './check-phone-data.mjs';
import assert from 'node:assert/strict';
const {referenceDraft}=load('lib/catalog/references');
const {officialPage}=load('lib/catalog/verification');

export function compareObservations(input) {
  assert(Array.isArray(input)&&input.length>0,'Review requires observations');
  const conflicts=[],seen=new Map();
  for(const row of input) {
    const {id,field,value,market,url,proof}=row;
    const model=referenceDraft(id);
    assert(model&&market==='IN'&&officialPage(model.brand,url)&&model.sources.includes(url),'Wrong model or India source');
    assert(typeof field==='string'&&field!=='spec_007'&&typeof value==='string'&&value.trim()&&typeof proof==='string'&&proof.trim(),'Invalid observation');
    const key=id+'/'+field;
    const active=Object.hasOwn(model.values,field)?model.values[field]:model.extraValues?.[field];
    if(!active || value.trim()!==active || (seen.has(key)&&seen.get(key)!==value.trim())) conflicts.push(key);
    seen.set(key,value.trim());
  }
  return [...new Set(conflicts)];
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const file=process.argv[2];assert(file,'Pass a private JSON observations file');
  const issues=compareObservations(strictJSON(readFileSync(file,'utf8'),file));
  if(issues.length){console.error('रोकें। इन fields की अलग जाँच ज़रूरी है।',issues);process.exitCode=1;}
  else console.log('दर्ज values मिलीं। Page का संदर्भ, SKU और तारीख़ भी जाँचें। कोई approval नहीं बदला।');
}
