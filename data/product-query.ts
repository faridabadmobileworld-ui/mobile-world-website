// Local search only. Resolve everyday phrasing against a small vocabulary rather
// than changing an unknown model code to whichever product looks most similar.
const equivalents: Record<string, string> = {
  सैमसंग:'samsung', गैलेक्सी:'galaxy', गैलेक्सि:'galaxy',
  शाओमी:'xiaomi', शाओमि:'xiaomi', एमआई:'mi', रेडमी:'redmi', रेडमि:'redmi', नोट:'note',
  आइफोन:'iphone', आईफोन:'iphone', एप्पल:'apple', एपल:'apple',
  गूगल:'google', पिक्सल:'pixel', पिक्सेल:'pixel', वीवो:'vivo', विवो:'vivo', ओप्पो:'oppo',
  रेनो:'reno', नथिंग:'nothing', वनप्लस:'oneplus', मोटोरोला:'motorola', मोटो:'motorola',
  रियलमी:'realme', पोको:'poco', टेक्नो:'tecno', इन्फिनिक्स:'infinix', इंफिनिक्स:'infinix',
  प्रो:'pro', मैक्स:'max', प्लस:'plus', अल्ट्रा:'ultra', एसई:'se', एफई:'fe', मिनी:'mini',
  फोन:'phone', मोबाइल:'mobile', स्मार्टफोन:'smartphone', phones:'phone', mobiles:'mobile',
  रैम:'ram', स्टोरेज:'storage', जीबी:'gb', टीबी:'tb', कैमरा:'camera', बैटरी:'battery',
  डिस्प्ले:'display', चार्जिंग:'charging', वायरलेस:'wireless', काला:'black', सफेद:'white',
  नीला:'blue', लाल:'red', हरा:'green', ब्लैक:'black', ब्लू:'blue', व्हाइट:'white',
  एलजी:'lg', एचपी:'hp', डेल:'dell', लेनोवो:'lenovo', एलईडी:'led', टीवी:'tv', एसी:'ac',
  लैपटॉप:'laptop', लैपटाप:'laptop', वाशिंग:'washing', वॉशिंग:'washing', मशीन:'machine',
  फ्रिज:'fridge', फ्रीज:'fridge', मिक्सी:'mixer', प्रेस:'iron', पंखा:'fan', पंखे:'fan',
  पुराना:'used', पुराने:'used', पुरानी:'used', नया:'new', नई:'new', नए:'new',
  चार्जर:'charger', केबल:'cable', कवर:'cover', स्पीकर:'speaker', घडी:'watch',
  डबल:'double', सिंगल:'single', डोर:'door', फ्रंट:'front', लोड:'load', टॉप:'top',
  पावर:'power', बैंक:'bank', टेम्पर्ड:'tempered', ग्लास:'glass', हीटर:'heater',
  purana:'used', purani:'used', purane:'used', naya:'new', redme:'redmi', realmi:'realme',
  samsungg:'samsung', samsng:'samsung', xiomi:'xiaomi', motorolla:'motorola',
  laptap:'laptop', frige:'fridge', refridgerator:'refrigerator', earbud:'earbuds',
};
const filler = new Set(('मुझे मेरे वाली वाला वाले की का के में है हैं कोई एक चाहिए चाहिये दिखाइए दिखाओ दिखाएं बताइए बताओ लेना खरीदना लिए मिल मिलेगा मिलेगी क्या पास भी आप आपके '+
  'mujhe chahiye chahie dikhao wala wali wale ka ki ke hai milega please show me want need with for').split(' '));
const spelling = ('samsung galaxy xiaomi redmi apple iphone google pixel motorola oneplus realme nothing vivo oppo '+
  'laptop lenovo asus tablet wireless camera display storage phone mobile smartphone charging charger battery '+
  'washing machine fridge refrigerator freezer cooler inverter purifier speaker earbuds mixer oven microwave printer heater television geyser').split(' ');

// One insertion, deletion, substitution or adjacent transposition, Latin words only.
// The dictionary deliberately excludes numbers and short tokens like AC, Mi, SE.
function near(a:string,b:string) {
  if (Math.abs(a.length-b.length)>1) return false;
  if (a.length>b.length) return near(b,a);
  let i=0;
  while (i<a.length && a[i]===b[i]) i++;
  if (a.length<b.length) return a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1) ||
    (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
}
function resolve(word:string) {
  if (Object.hasOwn(equivalents, word)) return equivalents[word];
  if (!/^[a-z]{5,16}$/.test(word) || spelling.includes(word)) return word;
  const candidates=spelling.filter(known=>known.length>=5 && near(word,known));
  return candidates.length===1 ? candidates[0] : word;
}

export function queryText(input:string) {
  const text=input.normalize('NFKC').toLowerCase()
    .replace(/[०-९]/g,c=>String(c.charCodeAt(0)-0x966)).replace(/[\u200b-\u200d\u093c]/g,'')
    .replace(/(\d),(?=\d{3}\b)/g,'$1')
    .replace(/(\d)\s*(जीबी|टीबी|जी)(?=\s|$)/g,(_,n,u)=>n+({जीबी:'gb',टीबी:'tb',जी:'g'} as Record<string,string>)[u])
    .replace(/(?:^|\s)(ए|वी|एस|एफ|टी)\s*(?=\d)/g,(_,letter)=>' '+({ए:'a',वी:'v',एस:'s',एफ:'f',टी:'t'} as Record<string,string>)[letter])
    .replace(/(\d)\s*(सी|टी|ए)(?=\s|$)/g,(_,n,suffix)=>n+({सी:'c',टी:'t',ए:'a'} as Record<string,string>)[suffix])
    .replace(/कपडे\s+धोने(?:\s+(?:की|वाली))?(?:\s+मशीन)?|कपडे\s+वाली\s+मशीन|kapde dhone (?:ki )?machine/gu,'washing machine')
    .replace(/(?:पानी गर्म|गर्म पानी|पानी गरम|गरम पानी) (?:करने का |करने की |वाला )?(?:हीटर|गीजर|मशीन)/g,'water heater')
    .replace(/बिजली जाने पर|बिजली का बैकअप/g,'power backup')
    .replace(/(?:\bone\s+plus\b|वन प्लस)/g,'oneplus').replace(/\bi\s+phone\b|आई फोन/g,'iphone')
    .replace(/\bpowerbank\b/g,'power bank').replace(/\bdouble\s*door\b/g,'double door')
    .replace(/pro\s*\+|प्रो\s*\+/g,'pro plus ').replace(/\bai\s*\+/g,'ai plus ')
    .replace(/\b(\d{1,2})\s*(?:gb)?\s*[/+]\s*(\d{2,4})(?:\s*gb)?\b/g,'$1gb $2gb')
    .replace(/\b(4|6|8|12|16|24) (64|128|256|512)\b/g,'$1gb $2gb')
    .replace(/\b(\d{1,2})\s+ram\b/g,'$1gb ram')
    .replace(/\b(samsung|redmi|oppo|google|apple|nothing)(?=galaxy|note|reno|pixel|iphone|phone)/g,'$1 ')
    .replace(/(\d)\s+(gb|tb|hz|mah|mp|w|g)\b/g,'$1$2')
    .replace(/\b(iphone|redmi|xiaomi|samsung|note|pixel|phone|oppo|vivo|reno|galaxy)(?=\d|[asvf]\d|note\d|reno\d)/g,'$1 ')
    .replace(/(\d)(?=pro|max|ultra|fe\b|se\b)/g,'$1 ').replace(/\bpromax\b/g,'pro max')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
  const terms=text.split(/\s+/).map(resolve).filter(w=>!filler.has(w));
  return terms.join(' ').replace(/\b([asvf]) (\d{2,3})\b/g,'$1$2')
    .replace(/\b(\d{2}) (t|c)\b/g,'$1$2').replace(/\b(\d+) (gb|tb)\b/g,'$1$2')
    .replace(/\b(\d+(?:gb|tb)) (ram|storage|rom)\b/g,'$2$1');
}

export type PhoneSearch = {
  name: string;
  features?: string;
  colours?: string[];
  options?: string[];
};
export type MemoryOption = {ram:string;storage:string;colour:string};
export function optionText(v:MemoryOption){
  const ram=v.ram.replace(/\s/g,''), storage=v.storage.replace(/\s/g,'');
  return [ram && ram+' ram ram'+ram,storage && storage+' storage rom storage'+storage+' rom'+storage,v.colour]
    .filter(Boolean).join(' ').toLowerCase();
}

// Use the same identity normalization on both sides. Suffixes stay attached to
// numbers: 17T, 17C and 17 must never stand in for one another.
export function phoneName(brand:string,name:string) {
  const label=queryText(name);
  const prefix=queryText(brand);
  return label.startsWith(prefix+' ') || (prefix.endsWith(' redmi') && label.startsWith('redmi ')) ? label : prefix+' '+label;
}
function matchTerm(words:string[],term:string) {
  return words.some(w=> w===term || (term.length>=3 && !/\d/.test(term) && w.startsWith(term)));
}

export function phoneHit(row:PhoneSearch, terms:string[]) {
  const name=row.name.split(' ');
  const features=(row.features || '').split(' ');
  const remaining=terms.filter(w=>{
    if (['phone','mobile','smartphone'].includes(w)) return false;
    if (w==='a' && terms.includes('galaxy') && name.some(n=>/^a\d+$/.test(n))) return false;
    if (w==='mi' && name.some(n=>n==='xiaomi'||n==='redmi')) return false;
    if (w==='xiaomi' && name.includes('redmi') && (terms.includes('redmi') || terms.includes('note') || !terms.some(t=>/^\d/.test(t)))) return false;
    if (terms.includes('wireless') && /^\d+w$/.test(w)) return !features.includes('wireless'+w);
    return !matchTerm(name,w) && !features.includes(w);
  });
  const variants=remaining.length ? row.options?.flatMap((v,i)=>{
    const tokens=v.split(' ');
    return remaining.every(w=>tokens.includes(w)) ? [i] : [];
  }) : undefined;
  const option=variants?.[0] ?? -1;
  if (remaining.length) {
    // Model colours are preferences only. Never pair an independent colour
    // with an arbitrary memory row and present the combination as verified.
    if (option<0 && !row.colours?.some(c=>remaining.every(w=>c.split(' ').includes(w)))) return null;
  }
  const query=terms.filter(w=>name.includes(w)).join(' ');
  const core=row.name.replace(/ (?:4g|5g)$/,'');
  const rank=!query ? 2 : row.name===query || core===query ? 0 :
    row.name.endsWith(' '+query) || core.endsWith(' '+query) ? 1 : 2;
  return {option,variants,rank};
}
