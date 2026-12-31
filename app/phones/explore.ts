import { phoneHit, phoneName, queryText, optionText, type PhoneSearch } from '@/data/product-query';
import { modelListing } from '@/lib/commerce/model';
import type { Choice } from '@/lib/commerce/core';
import type { PublicProduct } from '@/lib/catalog/shared';

export const lenses = {
  all: 'सभी', width: 'चौड़ाई', camera: 'Optical Zoom', battery: 'Battery', screen: 'Display', wireless: 'Wireless Charging',
} as const;
export type Lens = keyof typeof lenses;
export function parseLens(value?: string | string[]): Lens {
  return typeof value === 'string' && Object.hasOwn(lenses,value) ? value as Lens : 'all';
}

// Pass only fields used in this view. The server has already applied publication and evidence checks.
export function shelfItem(phone: PublicProduct) {
  const {id,slug,name,brand,image,imageAlt,values:v} = phone;
  return {
    id,slug,name,brand,image,imageAlt,
    dimensions: v.spec_009 || '', weight: v.spec_011 || '',
    processor: v.spec_022 || '', screen: v.spec_017 || '', refresh: v.spec_019 || '',
    camera:v.spec_040 || '', lens:v.spec_034 || '',
    battery:v.spec_046 || '', power:v.spec_049 || '', wireless:v.spec_050 || '',
    options:modelListing(phone,'/phones/'+slug).variants,
  };
}
export type Item = ReturnType<typeof shelfItem>;
export type Filters = {brand:string; storage:string; ram:string; text:string; lens:Lens};
const width = (i:Item)=> /^\d+(?:\.\d+)? mm$/.test(i.dimensions) ? parseFloat(i.dimensions) : 0;
const typical = (i:Item)=> /^(\d+) mAh (?:typical|\(typical\))$/i.test(i.battery) ? parseInt(i.battery,10) : 0;

export function matchPhones(items:Item[],f:Filters, rows:Record<string,PhoneSearch> = {}) {
  const terms = (queryText(f.text) || f.text.trim()).split(/\s+/).filter(Boolean);
  const ranks = new Map<string,number>();
  const list=items.flatMap(phone=>{
    if (f.brand && phone.brand!==f.brand) return [];
    const hit=phoneHit(rows[phone.id] ?? {
      name:phoneName(phone.brand,phone.name), options:phone.options.map(optionText),
    },terms);
    if (!hit) return [];
    ranks.set(phone.id,hit.rank);
    if (f.lens==='width' && !width(phone)) return [];
    if (f.lens==='battery' && !typical(phone)) return [];
    if (f.lens==='camera' && !phone.camera) return [];
    if (f.lens==='screen' && !phone.screen) return [];
    if (f.lens==='wireless' && !phone.wireless) return [];
    const options=phone.options.filter((v,i)=>(hit.option<0||hit.variants?.includes(i))&&(!f.storage||v.storage===f.storage)&&(!f.ram||v.ram===f.ram));
    if (!options.length && (f.storage||f.ram)) return [];
    return [{...phone, options}];
  });
  if (terms.length) list.sort((a,b)=>(ranks.get(a.id) ?? 2)-(ranks.get(b.id) ?? 2));
  if(f.lens==='width')list.sort((a,b)=>width(a)-width(b));
  if(f.lens==='battery')list.sort((a,b)=>typical(b)-typical(a));
  return list;
}

export function highlights(p:Item,lens:Lens) {
  switch(lens){
    case 'width': return [['चौड़ाई',p.dimensions],['वज़न',p.weight]];
    case 'camera': return [['Optical Zoom',p.camera],['Telephoto',p.lens]];
    case 'battery': return [['Battery',p.battery],['Wired',p.power]];
    case 'screen': return [['Display',p.screen],['Refresh rate',p.refresh]];
    case 'wireless': return [['Wireless',p.wireless],['Wired',p.power]];
    default:return [['Processor',p.processor],['Display',p.screen]];
  }
}


export function restorePhones(items:Item[], saved:Choice[]) {
  const ids=new Set<string>();
  return saved.filter(c=>{
    const item=items.find(p=>p.id===c.productId);
    if(!item || ids.has(c.productId))return false;
    const option=item.options.find(o=>o.key===c.variant);
    if(item.options.length ? !option || option.colour!==c.colour : c.variant||c.colour)return false;
    ids.add(c.productId);
    return true;
  }).slice(0,3);
}

// Only catalogue filters are shareable. Free text remains on the device.
export function initialFilters(items:Item[],query:Record<string,string|string[]|undefined>):Filters {
  const valid=(value:string|string[]|undefined,list:string[])=>typeof value==='string'&&list.includes(value)?value:'';
  const variants=items.flatMap(p=>p.options);
  return {
    lens:parseLens(query.view), text:'',
    brand:valid(query.brand,items.map(p=>p.brand)),
    ram:valid(query.ram,variants.map(v=>v.ram)),
    storage:valid(query.storage,variants.map(v=>v.storage)),
  };
}

export function explorerPath(f:Filters){
  const params=new URLSearchParams();
  if(f.lens!=='all')params.set('view',f.lens);
  for(const field of ['brand','ram','storage'] as const)if(f[field])params.set(field,f[field]);
  return '/phones'+(params.size?'?'+params:'');
}
