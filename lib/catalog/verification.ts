import 'server-only';
import { createHash } from 'node:crypto';
import approvals from '@/data/phone-approvals.json';
import { normalizeProduct, specificationFields, extraSpecificationFields, type ProductDraft } from './shared';
import { containsPublicPrice } from './public-price';

type Proof = { page: number; text: string };
type Dispute = { field: string; claims: (Proof & {value:string})[] };
export type ReviewedPhone = ProductDraft & {
  evidence: { market: string; fields: Record<string, Proof>; options: Record<string, Proof>; conflicts: Dispute[] };
};
const ownerPaths: Record<string, RegExp> = {
  Xiaomi: /^www\.mi\.com\/in\/product\//,
  'Xiaomi Redmi': /^www\.mi\.com\/in\/product\//,
  Apple: /^(www\.apple\.com\/in\/|support\.apple\.com\/en-in\/)/,
  Google: /^store\.google\.com\/in\/product\//,
  Nothing: /^in\.nothing\.tech\/(products|pages)\//,
  Samsung: /^(www\.samsung\.com\/in\/|news\.samsung\.com\/in\/)/,
  vivo: /^(www\.vivo\.com\/in\/products\/|shop\.vivo\.com\/in\/product\/|vivonewsroom\.in\/press-release\/)/,
  OPPO: /^www\.oppo\.com\/in\/(smartphones|articles)\//,
};
const miSku = 'https://in-go.buy.mi.com/in/search/product-list?version=v4&cacheable=1&page_size=15&type=2&page_index=1&category_tag=redmi&from=widescreen';
export function officialPage(brand: string, raw: string, sku = false) {
  if (brand === 'Xiaomi Redmi' && sku && raw === miSku) return true;
  if (brand === 'Xiaomi' && sku && raw === miSku.replace('category_tag=redmi','category_tag=mi')) return true;
  try {
    const u = new URL(raw);
    if (u.href !== raw || u.protocol !== 'https:' || u.username || u.password || u.port || u.hash ||
        /%2f|%5c|%2e|\/\//i.test(u.pathname) || !Object.hasOwn(ownerPaths,brand) ||
        !ownerPaths[brand].test(u.host + u.pathname)) return false;
    return !u.search || (u.hostname === 'store.google.com' && u.search === '?hl=en-IN') ||
      (u.hostname === 'shop.vivo.com' && /^\?skuId=\d+$/.test(u.search));
  } catch { return false; }
}
// Review signs off on one exact model, all of its fields, source bindings and
// colour/memory pairs together. The build has no operation to renew approval.
function ordered(x: unknown): unknown {
  if (Array.isArray(x)) return x.map(ordered);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>[k,ordered(v)]));
  return x;
}
export function fingerprint(x: unknown) {
  return createHash('sha256').update(JSON.stringify(ordered(x))).digest('hex');
}
const core = new Set(specificationFields.map(f => f.key));
const extra = new Set(extraSpecificationFields.map(f => f.key));
const approved = approvals as Record<string, string>;
function fail(id:string, key:string): never {
  throw new Error(id+' · '+key+' की India source से पुष्टि नहीं हुई। पहले record जाँचें।');
}
export function checkRecord(raw: ReviewedPhone) {
  const {id, evidence:e, sources, values, extraValues = {}} = raw;
  const p = normalizeProduct(raw);
  if (!e || e.market!=='IN' || !p.verified || !p.imageVerified || !p.verifiedAt ||
      p.verifiedAt > new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}) ||
      p.brand!==values.spec_001 || p.name!==values.spec_002 || p.id!==id || p.slug!==raw.slug ||
      values.spec_007!=='' || Object.keys(values).length!==core.size ||
      sources.length!==p.sources.length || !sources.length) fail(id,'model');
  const used=new Set<number>();
  const proof=(field:string, q:Proof, sku=false) => {
    if (!q || !Number.isInteger(q.page) || !officialPage(p.brand,sources[q.page],sku) ||
      typeof q.text!=='string' || !q.text.trim() || q.text.length>1200 || /^(?:unknown|pending|n\/a|[-—])$/i.test(q.text.trim())) fail(id,field);
    used.add(q.page);
  };
  const fields:Record<string,string> = {};
  for (const [items,keys] of [[values,core],[extraValues,extra]] as const) {
    for (const [field,value] of Object.entries(items)) {
      if (!keys.has(field) || typeof value!=='string' || value.trim()!==value || containsPublicPrice(value)) fail(id,field);
      if (!value) continue;
      proof(field,e.fields[field]);
      fields[field]=value;
    }
  }
  if (Object.keys(e.fields).some(k=>!Object.hasOwn(fields,k))) fail(id,'बिना value का source');
  if (/Leica|ZEISS|Hasselblad/i.test(fields.spec_036||'')) fail(id,'sensor');
  const blocked=new Set<string>();
  for (const {field,claims} of e.conflicts) {
    if ((!core.has(field)&&!extra.has(field)) || blocked.has(field) || field==='spec_007' || fields[field] ||
        claims.length<2 || new Set(claims.map(c=>c.value.trim().toLowerCase())).size<2) fail(id,field+' conflict');
    for (const c of claims) { if(!c.value.trim())fail(id,field); proof(field,c); }
    blocked.add(field);
  }
  if (Object.keys(e.options).length!==p.variants.length) fail(id,'variant');
  for (const v of p.variants) {
    proof(v._key,e.options[v._key],true);
    if ((v.ram&&blocked.has('spec_026')) || (v.storage&&blocked.has('spec_028')&&sources[e.options[v._key].page]!==miSku.replace('category_tag=redmi','category_tag=mi')) ||
        (v.colour&&blocked.has('spec_006')) || (v.image&&!v.imageVerified) ||
        [v.ram,v.storage,v.colour].some(containsPublicPrice)) fail(id,v._key);
  }
  if (used.size!==sources.length || !Object.hasOwn(approved,id) || approved[id]!==fingerprint(raw)) fail(id,'review');
  return p;
}

// A CMS flag, pasted link, client proof or cached projection cannot grant approval.
export function compareCopy(p:ProductDraft, ref:ProductDraft, publishing:boolean) {
  for (const key of ['id','slug','brand','name','series','description','image','imageAlt','verifiedAt','verified','imageVerified'] as const)
    if(p[key]!==ref[key])fail(p.id,key);
  if (publishing && fingerprint(p.sources)!==fingerprint(ref.sources)) fail(p.id,'sources');
  for (const key of ['values','extraValues'] as const) {
    const values = p[key] || {}, reference = ref[key] || {};
    for (const k of new Set([...Object.keys(values),...Object.keys(reference)])) {
      if (k==='spec_007' && key==='values') continue;
      if ((values[k]??'')!==(reference[k]??'')) fail(p.id,k);
    }
  }
  if (fingerprint(p.variants)!==fingerprint(ref.variants)) fail(p.id,'variant');
}
