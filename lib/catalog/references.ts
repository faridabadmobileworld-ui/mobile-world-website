import 'server-only';
import xiaomi17t from '@/data/verified-products/xiaomi-17t-india.json';
import xiaomi17 from '@/data/verified-products/xiaomi-17-india.json';
import xiaomi17Ultra from '@/data/verified-products/xiaomi-17-ultra-india.json';
import redmiNote14ProPlus from '@/data/verified-products/redmi-note-14-pro-plus-5g-india.json';
import redmiNote14 from '@/data/verified-products/redmi-note-14-5g-india.json';
import redmiNote14Se from '@/data/verified-products/redmi-note-14-se-5g-india.json';
import redmiNote17 from '@/data/verified-products/redmi-note-17-5g-india.json';
import redmiNote17ProMax from '@/data/verified-products/redmi-note-17-pro-max-5g-india.json';
import redmiNote17Pro from '@/data/verified-products/redmi-note-17-pro-5g-india.json';
import redmi17 from '@/data/verified-products/redmi-17-5g-india.json';
import redmi17c from '@/data/verified-products/redmi-17c-5g-india.json';
import iphone18Pro from '@/data/verified-products/iphone-18-pro-india.json';
import iphone18ProMax from '@/data/verified-products/iphone-18-pro-max-india.json';
import pixel10Pro from '@/data/verified-products/pixel-10-pro-india.json';
import pixel10ProXL from '@/data/verified-products/pixel-10-pro-xl-india.json';
import nothingPhone3 from '@/data/verified-products/nothing-phone-3-india.json';
import nothingPhone3a from '@/data/verified-products/nothing-phone-3a-india.json';
import samsungA57 from '@/data/verified-products/samsung-galaxy-a57-india.json';
import samsungA37 from '@/data/verified-products/samsung-galaxy-a37-india.json';
import samsungA27 from '@/data/verified-products/samsung-galaxy-a27-india.json';
import samsungA17 from '@/data/verified-products/samsung-galaxy-a17-india.json';
import samsungA08 from '@/data/verified-products/samsung-galaxy-a08-india.json';
import samsungA07 from '@/data/verified-products/samsung-galaxy-a07-india.json';
import oppoF35Pro from '@/data/verified-products/oppo-f35-pro-india.json';
import oppoReno16 from '@/data/verified-products/oppo-reno16-india.json';
import oppoReno16c from '@/data/verified-products/oppo-reno16c-india.json';
import vivoV80 from '@/data/verified-products/vivo-v80-india.json';
import vivoV80Fe from '@/data/verified-products/vivo-v80-fe-india.json';
import { normalizeProduct, type ProductDraft } from './shared';
import { checkRecord, compareCopy, type ReviewedPhone } from './verification';

const references: ReviewedPhone[] = [xiaomi17t, xiaomi17, xiaomi17Ultra, redmiNote17, redmiNote17ProMax, redmiNote17Pro, redmi17, redmi17c, iphone18Pro, iphone18ProMax, pixel10Pro, pixel10ProXL, nothingPhone3, nothingPhone3a, samsungA57, samsungA37, samsungA27, samsungA17, samsungA08, samsungA07, oppoF35Pro, oppoReno16, oppoReno16c, vivoV80, vivoV80Fe, redmiNote14ProPlus, redmiNote14, redmiNote14Se];

const checked = new Map<string,{ raw:ReviewedPhone; draft:ProductDraft }>();
for (const raw of references) {
  if (checked.has(raw.id) || [...checked.values()].some(x => x.raw.slug===raw.slug)) throw new Error('Duplicate phone: '+raw.id);
  checked.set(raw.id,{raw,draft:checkRecord(raw)});
}
export function referenceDraft(id: string) {
  const item=checked.get(id);
  return item ? normalizeProduct(item.draft) : null;
}
export function assertApprovedCopy(candidate:ProductDraft, publishing:boolean) {
  const item=checked.get(candidate.id);
  if (!item) throw new Error('इस model का जाँचा हुआ India record अभी नहीं है। Draft सुरक्षित रख सकते हैं।');
  compareCopy(candidate,item.draft,publishing);
}

// Only expose links for approved facts, never raw verification notes or held claims.
export function publicEvidence(id:string) {
  const raw=checked.get(id)?.raw;
  if(!raw) return;
  const links=(items:Record<string,{page:number}>)=>Object.fromEntries(
    Object.entries(items).flatMap(([key,q]) => {
      const url=raw.sources[q.page];
      // Internal store inventory endpoints are review evidence, not customer links.
      return new URL(url).hostname==='in-go.buy.mi.com'?[]:[[key,url]];
    }));
  return {fields:links(raw.evidence.fields),options:links(raw.evidence.options),date:raw.verifiedAt};
}
