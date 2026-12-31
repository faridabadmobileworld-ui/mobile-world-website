import { queryText } from './product-query';
import { departmentOptions, type RangeOption } from './enquiry-options';

/** Store-confirmed enquiry ranges. These are not per-model inventory or brand affiliations. */
export type Range = {
  id: string;
  category: string;
  name: string;
  brands: readonly string[];
  keywords: string;
  tip: string;
  card?: string;
  options?: readonly RangeOption[];
  matchedOption?: boolean;
};

const laptops = ['HP', 'Dell', 'ASUS', 'Lenovo', 'Acer'];
const largeAppliances = ['Whirlpool', 'Godrej', 'LG', 'Lloyd', 'Panasonic', 'IFB', 'Midea', 'Haier', 'Voltas', 'Samsung'];
const ovens = ['INALSA', 'Bajaj', 'Midea', 'Voltas', 'Whirlpool', 'Samsung', 'Forbes', 'IFB'];

const baseRanges: Range[] = [
  {
    id:'new-laptops', category:'laptops-tablets', card:'category-laptops', name:'New laptops',
    brands:laptops, keywords:'नए नया नये लैपटॉप laptop notebook study office',
    tip:'पढ़ाई या office के लिए कौन से apps चलाने हैं? उसी हिसाब से RAM, SSD और screen size पूछिए।',
  },
  {
    id:'used-laptops', category:'laptops-tablets', name:'Used laptops',
    brands:laptops, keywords:'old second hand secondhand pre owned preowned used purana purane पुराने पुराना सेकंड हैंड लैपटॉप laptop notebook',
    tip:'पुराना Laptop लेने से पहले battery, screen, ports और charger जाँचिए। Warranty कितनी बची है, यह भी पूछ लीजिए।',
  },
  {
    id:'smart-tv', category:'televisions', card:'category-smart-televisions', name:'LED & Smart TVs',
    brands:['Sony', 'Mi / Xiaomi', 'LG', 'Samsung', 'Lloyd', 'Challenger', 'Mi Ultra'],
    keywords:'tv led television smart टीवी टेलीविजन 4k screen',
    tip:'दीवार की चौड़ाई और TV से बैठने की दूरी बताइए। Mi / Xiaomi और Mi Ultra अलग-अलग brands हैं।',
  },
  {
    id:'ac', category:'air-conditioners', card:'category-air-conditioners', name:'Split AC',
    brands:['Daikin', 'Blue Star', 'Mitsubishi', 'O General', 'LG', 'Samsung', 'Voltas', 'Lloyd', 'Midea', 'Carrier', 'TCL', 'Godrej', 'Panasonic'],
    keywords:'ac एसी ए सी split air conditioner ton टन कूलिंग',
    tip:'कमरे का size, धूप और मंज़िल बताइए। AC की capacity, बिजली की खपत और fitting के बारे में पूछिए।',
  },
  {
    id:'fridges', category:'refrigerators', card:'category-refrigerators', name:'Refrigerators',
    brands:largeAppliances, keywords:'fridge refrigerator freezer फ्रिज फ़्रिज फ्रीज रेफ्रिजरेटर double door single door लिटर litre',
    tip:'Fridge की जगह नापते समय दरवाज़ा खोलने की जगह भी छोड़िए। परिवार के हिसाब से capacity पूछिए।',
  },
  {
    id:'washers', category:'washing-machines', card:'category-washing-machines', name:'Washing machines',
    brands:largeAppliances, keywords:'washing machine washer वाशिंग मशीन कपड़े',
    tip:'आप एक बार में कितने कपड़े धोते हैं? पानी का connection और जगह देखकर top load या front load चुनिए।',
  },
  {
    id:'power-backup', category:'inverters-batteries', card:'category-power-backup', name:'Inverter batteries',
    brands:['Luminous', 'Microtek', 'Exide', 'Amaron', 'Su-Kam', 'Livguard'],
    keywords:'inverter battery batteries इन्वर्टर इनवर्टर बैटरी बिजली power backup',
    tip:'बिजली जाने पर कितने पंखे, lights और दूसरे उपकरण चलाने हैं? Inverter का load और कितनी देर backup चाहिए, दोनों बताइए।',
  },
  {
    id:'speakers', category:'audio-wearables', card:'category-bluetooth-speakers', name:'Speakers, home theatres & soundbars',
    brands:['Sony', 'Philips', 'JBL', 'HD Diamond', 'Infinity', 'Samsung', 'Swiss Military', 'KVI', 'Zebronics', 'UBON', 'King Sound', 'Movie Stars'],
    keywords:'speaker bluetooth audio sound music party home theater theatre soundbar sound bar होम थिएटर स्पीकर साउंड म्यूजिक',
    tip:'Speaker TV से जोड़ना है या Phone से? कमरे का size बताइए और देखिए कि Bluetooth चाहिए या cable।',
  },
  {
    id:'home-appliances', category:'kitchen-appliances', card:'category-kitchen-appliances', name:'Home & utility appliances',
    brands:['LG', 'Whirlpool', 'Godrej', 'Lloyd', 'Sony', 'IFB', 'Panasonic', 'Havells'],
    keywords:'ha home appliance घर घरेलू उपकरण electronics vacuum cleaner वैक्यूम आटा चक्की',
    tip:'घर के लिए कौन सा appliance देख रहे हैं? अपनी ज़रूरत बताइए और पसंद के brand की range देखिए।',
  },
  {
    id:'cooktops', category:'kitchen-appliances', name:'Gas stoves, hobs & cooktops',
    brands:['KAFF', 'Elica', 'Prestige', 'Sunflame', 'Havells'],
    keywords:'gas chulha choola chulla hob cooktop cook top stove kitchen गैस चूल्हा चुल्हा हॉब रसोई',
    tip:'कितने burners चाहिए और कौन सी गैस इस्तेमाल करते हैं? Counter की चौड़ाई और built-in hob के लिए cutout नाप लीजिए।',
  },
  {
    id:'otg', category:'kitchen-appliances', name:'OTGs',
    brands:ovens, keywords:'otg oven toaster grill ओटीजी बेकिंग kitchen रसोई',
    tip:'Cake, toast या grill के लिए अपनी tray का size बताइए। एक बार में कितना बनाते हैं, उससे सही OTG चुनना आसान होगा।',
  },
  {
    id:'ovens', category:'kitchen-appliances', name:'Ovens & microwaves',
    brands:ovens, keywords:'oven microwave convection ओवन माइक्रोवेव kitchen रसोई',
    tip:'खाना गर्म करना है या bake भी करना है? अपनी ज़रूरत बताकर सही mode और capacity पूछिए।',
  },
  {
    id:'mixer-grinders', category:'kitchen-appliances', name:'Juicers & mixer grinders',
    brands:['Sujata', 'Havells', 'INALSA', 'Philips', 'Crompton', 'Prestige', 'Nutan', 'Skyline', 'Singer'],
    keywords:'mixer grinder mixie mixi jmg mg juicer जूसर मिक्सर ग्राइंडर मिक्सी मसाला kitchen रसोई',
    tip:'चटनी बनाते हैं, मसाले पीसते हैं या batter तैयार करते हैं? उसी हिसाब से jars की संख्या, size और motor की ताक़त पूछिए।',
  },
  {
    id:'air-fryers', category:'kitchen-appliances', name:'Air fryers',
    brands:['INALSA', 'Havells', 'Skyline', 'Hotline'],
    keywords:'air fryer airfryer एयर फ्रायर kitchen रसोई',
    tip:'एक बार में कितने लोगों का खाना बनाना है? Basket का size देखिए और पूछिए कि इसे साफ़ कैसे करेंगे।',
  },
  {
    id:'air-purifiers', category:'kitchen-appliances', name:'Air purifiers',
    brands:['Xiaomi', 'Havells', 'Eureka Forbes'],
    keywords:'air purifier airpurifier pollution aqi एयर प्यूरीफायर प्यूरीफ़ायर हवा फिल्टर',
    tip:'कमरे का size बताकर purifier की coverage पूछिए। Filter बदलने का समय आए तो नया कहाँ मिलेगा, ये भी जान लीजिए।',
  },
  {
    id:'water-dispensers', category:'kitchen-appliances', name:'Water dispensers',
    brands:['Blue Star', 'Voltas', 'Haier', 'Havells', 'Atlantis'],
    keywords:'water dispensor waterdispenser वाटर वॉटर डिस्पेंसर डिस्पेन्सर पानी',
    tip:'घर या office में गर्म, सामान्य या ठंडा पानी चाहिए? जगह और रोज़ की ज़रूरत बताकर सही model पूछिए।',
  },
  {
    id:'printers', category:'laptops-tablets', name:'Printers',
    brands:[], keywords:'printing scanner printout printer प्रिंटर प्रिन्टर ink tank laser',
    tip:'घर के काम के लिए Printer चाहिए या दुकान पर रोज़ कई print निकलते हैं? Colour, scan और Wi-Fi की ज़रूरत भी बताइए।',
  },
  {
    id:'tv-services', category:'televisions', name:'DTH',
    brands:[], keywords:'dth dish tv set top box डिश टीवी',
    tip:'TV का model बताइए और पूछिए कि कौन सा set-top box उसके साथ चलेगा।',
  },
  {
    id:'window-ac', category:'air-conditioners', name:'Window AC',
    brands:[], keywords:'window air conditioner विंडो खिड़की एसी ac',
    tip:'खिड़की की चौड़ाई और ऊँचाई नाप लीजिए। Window AC की fitting और बाहर हवा निकलने की जगह पहले जाँचिए।',
  },
  {
    id:'air-coolers', category:'air-conditioners', name:'Air coolers',
    brands:[], keywords:'cooler aircooler desert personal room कूलर कूलिंग',
    tip:'Cooler खिड़की के पास रखेंगे या कमरे के अंदर? खुली जगह और पानी भरने की सुविधा के हिसाब से चुनिए।',
  },
  {
    id:'fans', category:'air-conditioners', name:'Fans',
    brands:[], keywords:'fan पंखा पंखे फैन ceiling table pedestal exhaust',
    tip:'बिस्तर तक हवा चाहिए या पूरे कमरे में? छत की ऊँचाई और कमरे का size बताइए।',
  },
  {
    id:'deep-freezers', category:'refrigerators', name:'Deep freezers',
    brands:[], keywords:'deep freezer deepfreeze ice cream डीप फ्रीज़र फ्रीजर',
    tip:'दुकान में जमी हुई चीज़ें रखनी हैं? सबसे बड़े डिब्बे की नाप और ढक्कन खोलने की जगह देख लें।',
  },
  {
    id:'visi-coolers', category:'refrigerators', name:'Visi coolers',
    brands:[], keywords:'visi visicooler cooler display glass door bottle विज़ी विजी कूलर',
    tip:'दुकान में कितनी bottles ठंडी रखनी हैं? Shelf की ऊँचाई और दरवाज़ा खोलने की जगह भी देखिए।',
  },
  {
    id:'water-coolers', category:'refrigerators', name:'Water coolers',
    brands:[], keywords:'watercooler water cooler वाटर वॉटर कूलर ठंडा पानी',
    tip:'एक साथ कितने लोग पानी पीते हैं? Tank का size और एक घंटे में कितना पानी ठंडा होता है, दोनों पूछिए।',
  },
  {
    id:'ups', category:'inverters-batteries', name:'UPS & inverters',
    brands:[], keywords:'ups hups inverter इन्वर्टर इनवर्टर यूपीएस backup sine wave',
    tip:'बिजली जाते ही Computer बंद हो जाता है? अपना load और ज़रूरी backup time बताइए।',
  },
  {
    id:'stabilizers', category:'inverters-batteries', name:'Stabilizers',
    brands:[], keywords:'voltage stabilizer stabiliser स्टेबलाइजर स्टैबिलाइज़र वोल्टेज',
    tip:'AC, TV या Fridge के लिए Stabilizer चाहिए? उसका model और बिजली की दिक्कत बताइए।',
  },
  {
    id:'chimneys', category:'kitchen-appliances', name:'Kitchen chimneys',
    brands:[], keywords:'chimney kitchen चिमनी रसोई',
    tip:'Gas stove की चौड़ाई और बाहर तक pipe का रास्ता नाप लीजिए। Filter कैसे साफ़ होता है, ये भी पूछिए।',
  },
  {
    id:'choppers', category:'kitchen-appliances', name:'Choppers',
    brands:[], keywords:'chopper vegetable chop चॉपर सब्ज़ी',
    tip:'प्याज़ काटने हैं या सलाद बनाना है? एक बार में कितनी सब्ज़ी काटते हैं, उससे bowl का size तय कीजिए।',
  },
  {
    id:'coffee-makers', category:'kitchen-appliances', name:'Coffee makers',
    brands:[], keywords:'coffee maker machine espresso कॉफी कॉफ़ी',
    tip:'घर में सुबह कितने cup बनते हैं? Black coffee और दूध वाली coffee के लिए अलग विकल्प देखिए।',
  },
  {
    id:'blenders', category:'kitchen-appliances', name:'Blenders',
    brands:[], keywords:'blender hand beater हैंड ब्लेंडर लस्सी',
    tip:'लस्सी बनानी है या cake का batter मिलाना है? अपने काम के हिसाब से blade या beater के बारे में पूछिए।',
  },
  {
    id:'induction', category:'kitchen-appliances', name:'Induction & tadka pans',
    brands:[], keywords:'induction cooktop infrared tadka pan tawa इंडक्शन तड़का पैन',
    tip:'अपने बर्तन का base देखिए। Induction पर कौन से बर्तन चलेंगे, खरीदने से पहले पूछ लीजिए।',
  },
  {
    id:'toasters', category:'kitchen-appliances', name:'Toasters & grills',
    brands:[], keywords:'toaster toster sandwich maker griller सैंडविच टोस्टर',
    tip:'सिर्फ़ bread सेंकनी है या भरी हुई sandwich बनानी है? Pop-up toaster और grill का फ़र्क़ देखिए।',
  },
  {
    id:'sandwich-makers', category:'kitchen-appliances', name:'Sandwich makers',
    brands:[], keywords:'sandwich maker grill सैंडविच मेकर',
    tip:'आप कौन सी bread लेते हैं? उसी के हिसाब से plate का size देखिए।',
  },
  {
    id:'water-purifiers', category:'kitchen-appliances', name:'RO & water purifiers',
    brands:[], keywords:'ro water purifier uv uf आरओ आर ओ पानी वाटर प्यूरीफायर फ़िल्टर',
    tip:'घर में पानी कहाँ से आता है? Water test की report हो तो साथ रखिए और filter बदलने का खर्च पूछिए।',
  },
  {
    id:'electric-geysers', category:'kitchen-appliances', name:'Electric geysers',
    brands:[], keywords:'electric geyser water heater गीजर गीज़र गर्म पानी',
    tip:'बाल्टी भरनी है या shower लेना है? कितने लोग एक के बाद एक नहाते हैं, उससे capacity चुनने में मदद मिलेगी।',
  },
  {
    id:'gas-geysers', category:'kitchen-appliances', name:'Gas geysers',
    brands:[], keywords:'gas geyser water heater गैस गीजर गीज़र',
    tip:'Gas geyser की जगह और ventilation किसी trained installer से पहले जँचवाइए।',
  },
  {
    id:'immersion-heaters', category:'kitchen-appliances', name:'Immersion heaters',
    brands:[], keywords:'immersion heater rod इमर्शन हीटर रॉड पानी',
    tip:'पानी गर्म करने के लिए immersion heater चाहिए? सही socket और safety के बारे में पहले पूछिए।',
  },
  {
    id:'electric-rods', category:'kitchen-appliances', name:'Electric rods',
    brands:[], keywords:'electric rod immersion रॉड बिजली पानी',
    tip:'Electric rod लेते समय bucket की गहराई और socket की rating जाँच लीजिए।',
  },
  {
    id:'room-heaters', category:'kitchen-appliances', name:'Room heaters',
    brands:[], keywords:'room heater blower heat convector quartz halogen ofr हीटर ब्लोअर कमरा',
    tip:'आपको काम की मेज़ के पास गर्मी चाहिए या पूरे कमरे में? जगह के हिसाब से heater चुनिए।',
  },
  {
    id:'irons', category:'kitchen-appliances', name:'Irons & garment steamers',
    brands:[], keywords:'iron garment steamer press इस्त्री आयरन प्रेस',
    tip:'School uniform के लिए dry iron चाहिए या नाज़ुक कपड़ों के लिए steamer? कपड़े के हिसाब से चुनिए।',
  },
  {
    id:'sewing-machines', category:'kitchen-appliances', name:'Sewing machines',
    brands:[], keywords:'sewing machine stitch सिलाई मशीन',
    tip:'घर की सिलाई के लिए कौन से stitches चाहिए? जिस कपड़े की सिलाई करनी है, उसका छोटा sample साथ लाइए।',
  },
  {
    id:'personal-care', category:'kitchen-appliances', name:'Personal care',
    brands:[], keywords:'trimmer hair dryer straightener ट्रिमर ड्रायर बाल',
    tip:'Trimmer की comb length या hair dryer की heat settings चाहिए? अपना रोज़ का काम बताइए।',
  },
  {
    id:'home-sets', category:'kitchen-appliances', name:'Home & gift sets',
    brands:[], keywords:' set gifts lunch office breakfast combo गिफ्ट सेट',
    tip:'घर के लिए set लेना है या किसी को gift देना है? किस set में क्या आता है, हमारी team से पूछ लीजिए।',
  },
];

// Enquiry options complement existing owner-approved ranges and never create SKUs.
export const ranges: Range[] = baseRanges.map(range => {
  const entries = departmentOptions[range.id] ?? [];
  const brands = [...new Set([...range.brands, ...entries.map(([brand]) => brand).filter(Boolean)])];
  return { ...range, brands, options: entries.filter(([,label]) => label) };
});

// Normalize only for discovery. Keep the store's distinct brands and visible names.
const aliases: Record<string, string> = {
  'Mi / Xiaomi':'mi', 'Mi Ultra':'miultra', 'Blue Star':'bluestar', 'O General':'ogeneral',
  'V-Guard':'vguard vgaurd', 'A. O. Smith':'aosmith ao smith', 'Microtek':'microteck', 'Luminous':'luminious', 'Trontek':'tron tek', 'Mtek':'m tek', 'Su-Kam':'sukam', 'Livguard':'liveguard', 'INALSA':'analsa इनाल्सा', 'IFB':'ibf',
  'Zebronics':'jebronics जेब्रो ज़ेब्रॉनिक्स जेब्रोनिक्स', 'Philips':'phillips phillibs', 'Whirlpool':'whirpool whirlpoo',
  'Mitsubishi':'mitshubishi', 'Challenger':'chalenger', 'Haier':'heier heiyer',
  'Atlantis':'atlante', 'Swiss Military':'swissmilitary swiss militery militry',
  'Eureka Forbes':'eurekaforbes', 'HD Diamond':'hddiamond', 'King Sound':'kingsound', 'Movie Stars':'moviestar',
};
export function words(value:string) {
  return value.normalize('NFKC').toLowerCase().replace(/[’']/g, '').replace(/[-_/&.,()]+/g, ' ').replace(/\s+/g, ' ').trim();
}
export function brandWords(brand:string) {
  return words(brand + ' ' + (aliases[brand] || ''));
}
export const rangeBrands = [...new Set(ranges.flatMap(group => group.brands))].sort((a,b) => a.localeCompare(b, 'en-IN'));
export const rangeHref = (range:Range) => '/products/' + range.category + '#' + range.id;
export function rangeWords(range:Range) {
  return words(range.name + ' ' + range.keywords);
}
export function matchesWord(text:string, word:string) {
  // Never turn a partial code or shorter capacity into a different model.
  if (/^\d+$/.test(word)) return new RegExp('(?:^| )' + word + '(?: |$)').test(text);
  if (/^[a-z]+\d+[a-z0-9]*$/.test(word)) return (' ' + text + ' ').includes(' ' + word + ' ');
  if (/^\d+[a-z]+$/.test(word)) return new RegExp('(?:^|[^0-9])' + word + '(?![a-z])').test(text);
  return word.length < 3 ? (' ' + text + ' ').includes(' ' + word + ' ') : text.includes(word);
}
// Search each label separately, so a brand and a model from two different
// rows cannot form an apparent match. Keep code spacing and units flexible.
function labelKey(brand: string, label: string) {
  const text = words(label);
  const compact = text.replaceAll(' ', '');
  const separated = text.replace(/([0-9])([a-z])/g, '$1 $2').replace(/([a-z])([0-9])/g, '$1 $2');
  return [brandWords(brand), text, separated, compact, text.replace(/([a-z]+) (\d+)/g, '$1$2'), text.replace(/(\d) (ah|kw|mm|va|l|w|v)\b/g, '$1$2')].join(' ');
}
const lookup = ranges.map(range => ({
  range,
  title: rangeWords(range),
  brands: range.brands.map(name => ({name, key:brandWords(name)})),
  options: (range.options ?? []).map(pair => ({ pair, key:labelKey(...pair) })),
}));

export function findRanges(category:string, query:string, brand = ''): Range[] {
  const terms = (queryText(query) || words(query)).split(' ').filter(Boolean);
  return lookup.flatMap(({range, title, brands, options}) => {
    if (category !== 'all' && category !== range.category) return [];
    if (brand && !range.brands.includes(brand)) return [];
    if (!terms.length && !brand) return [range];
    const missing = terms.filter(w => !matchesWord(title, w));
    const choices = new Set(brands.filter(({name, key}) => {
      if (brand && name !== brand) return false;
      if (!brand && name === 'Mi Ultra' && missing.length === 1 && missing[0] === 'mi') return false;
      return missing.every(w => matchesWord(key,w));
    }).map(b => b.name));
    const selected = options.filter(({pair, key}) => {
      if (brand && brand !== pair[0]) return false;
      if (pair[0] && choices.has(pair[0])) return true;
      if (range.id === 'ac' && missing.includes('inverter') && !missing.includes('non') && key.includes('non inverter')) return false;
      return missing.every(w => matchesWord(key,w));
    });
    const matchedOption = missing.length > 0 && !choices.size && selected.length > 0;
    if ((brand || missing.length) && !choices.size && !selected.length) return [];
    for (const {pair} of selected) if (pair[0]) choices.add(pair[0]);
    return [{ ...range, brands:[...choices], options:selected.map(s => s.pair), matchedOption }];
  });
}
