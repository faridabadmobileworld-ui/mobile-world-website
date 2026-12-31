import 'server-only';
import type { PublicProduct } from './shared';
import { phoneName, optionText, type PhoneSearch } from '@/data/product-query';

// Only call with the public projection of released records. This is serialized
// into the shared header. Keep private data, proofs and held fields out.
export function phoneSearchRows(products:PublicProduct[]):Record<string,PhoneSearch> {
  return Object.fromEntries(products.filter(p=>p.verified).map(({brand,name,id,values:v,variants})=>{
    const wireless=v.spec_050?.match(/(\d+)\s*W\b/i)?.[1];
    const features=[
      v.spec_015, v.spec_017 && v.spec_017+' display screen',
      v.spec_019?.match(/\d+\s*Hz/i)?.[0], v.spec_022,
      v.spec_032 && v.spec_032+' camera',
      v.spec_037==='Yes' && 'ois', v.spec_046 && v.spec_046+' battery',
      v.spec_049 && v.spec_049+' charging', v.spec_050 && 'wireless charging',
      wireless && 'wireless'+wireless+'w',
      v.spec_067==='Yes' && 'nfc', v.spec_069==='Yes' && 'ir blaster',
      v.spec_054?.split(' ')[0], /\b5G\b/i.test(v.spec_059 || v.spec_002) && '5g',
    ].filter(Boolean).join(' ').toLowerCase().replace(/(\d)\s+(mah|hz|w|mp)\b/g,'$1$2')
      .replace(/[^a-z0-9.]+/g,' ').split(' ').filter(s=>!/^\d+$/.test(s));
    return [id,{
      name:phoneName(brand,name),
      features:[...new Set(features)].join(' '),
      colours:v.spec_006?.toLowerCase().split(/\s*[·\n]\s*/),
      options:variants.map(optionText),
    }];
  }));
}
