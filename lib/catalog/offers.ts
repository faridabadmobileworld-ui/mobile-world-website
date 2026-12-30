import 'server-only';
import type {PublicProduct} from './shared';

// Editorial choice of lens, never a second copy of a phone's specifications.
const focus = new Map([
  ['vivo-vivo-v80-5g','zoom'], ['vivo-v80-fe','wide'],
  ['xiaomi-xiaomi-17t','zoom'], ['oppo-f35-pro-5g','selfie'],
]);
export function offerFacts(product:PublicProduct) {
  const v=product.values, x=product.extraValues||{}, kind=focus.get(product.id);
  const highlight=kind==='zoom' && v.spec_040 && x.camera_lens_brand ? x.camera_lens_brand+' · '+v.spec_040+' Optical Zoom'
    :kind==='wide' && v.spec_033 && x.camera_lens_brand ? v.spec_033+' '+x.camera_lens_brand+' Ultra Wide'
    :kind==='selfie' && v.spec_035 ? v.spec_035+' Selfie Camera' : '';
  const capacity=v.spec_046?.match(/^([\d,]+) mAh \(?typical\)?$/i);
  const power=v.spec_049?.match(/^(?:Up to )?(\d+) W$/i);
  if (!highlight || !capacity || !power || !x.charging_protocol) throw new Error(product.slug+' · Homepage की जानकारी अधूरी है।');
  const protocol=x.charging_protocol.replace(/^(vivo|Xiaomi) /,'');
  return {highlight,charging:power[1]+'W '+protocol,battery:Number(capacity[1].replaceAll(',','')).toLocaleString('en-IN')+' mAh'};
}
