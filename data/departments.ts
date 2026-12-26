/** Store-confirmed enquiry ranges. These are not per-model inventory or brand affiliations. */
export type Range = {
  id: string;
  category: string;
  name: string;
  brands: readonly string[];
  keywords: string;
  tip: string;
  card?: string;
};

const laptops = ['HP', 'Dell', 'ASUS', 'Lenovo', 'Acer'];
const largeAppliances = ['Whirlpool', 'Godrej', 'LG', 'Lloyd', 'Panasonic', 'IFB', 'Midea', 'Haier', 'Voltas', 'Samsung'];
const ovens = ['INALSA', 'Bajaj', 'Midea', 'Voltas', 'Whirlpool', 'Samsung', 'Forbes', 'IFB'];

export const ranges: Range[] = [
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
    id:'smart-tv', category:'televisions', card:'category-smart-televisions', name:'Smart TVs',
    brands:['Sony', 'Mi / Xiaomi', 'LG', 'Samsung', 'Lloyd', 'Challenger', 'Mi Ultra'],
    keywords:'tv led television smart टीवी टेलीविजन 4k screen',
    tip:'दीवार की चौड़ाई और TV से बैठने की दूरी बताइए। Mi / Xiaomi और Mi Ultra अलग-अलग brands हैं।',
  },
  {
    id:'ac', category:'air-conditioners', card:'category-air-conditioners', name:'Air conditioners',
    brands:['Daikin', 'Blue Star', 'Mitsubishi', 'O General', 'LG', 'Samsung', 'Voltas', 'Lloyd', 'Midea', 'Carrier', 'TCL', 'Godrej', 'Panasonic'],
    keywords:'ac एसी ए सी split window air conditioner ton टन कूलिंग',
    tip:'कमरे का size, धूप और मंज़िल बताइए। AC की capacity, बिजली की खपत और fitting के बारे में पूछिए।',
  },
  {
    id:'fridges', category:'refrigerators', card:'category-refrigerators', name:'Refrigerators',
    brands:largeAppliances, keywords:'fridge refrigerator freezer फ्रिज फ़्रिज फ्रीज रेफ्रिजरेटर double door single door लिटर litre',
    tip:'Fridge की जगह नापते समय दरवाज़ा खोलने की जगह भी छोड़िए। परिवार के हिसाब से capacity पूछिए।',
  },
  {
    id:'washers', category:'washing-machines', card:'category-washing-machines', name:'Washing machines',
    brands:largeAppliances, keywords:'washing machine washer front load top load automatic semi वाशिंग मशीन कपड़े',
    tip:'आप एक बार में कितने कपड़े धोते हैं? पानी का connection और जगह देखकर top load या front load चुनिए।',
  },
  {
    id:'power-backup', category:'inverters-batteries', card:'category-power-backup', name:'Inverters & batteries',
    brands:['Luminous', 'Microtek', 'Exide', 'Amaron', 'Su-Kam', 'Livguard'],
    keywords:'inverter battery batteries इन्वर्टर इनवर्टर बैटरी बिजली power backup',
    tip:'बिजली जाने पर कितने पंखे, lights और दूसरे उपकरण चलाने हैं? Inverter का load और कितनी देर backup चाहिए, दोनों बताइए।',
  },
  {
    id:'speakers', category:'audio-wearables', card:'category-bluetooth-speakers', name:'Speakers',
    brands:['Sony', 'Philips', 'JBL', 'HD Diamond', 'Infinity', 'Samsung', 'Swiss Military', 'KVI', 'Zebronics', 'UBON', 'King Sound', 'Movie Stars'],
    keywords:'speaker bluetooth audio sound music party स्पीकर साउंड म्यूजिक',
    tip:'Speaker TV से जोड़ना है या Phone से? कमरे का size बताइए और देखिए कि Bluetooth चाहिए या cable।',
  },
  {
    id:'home-appliances', category:'kitchen-appliances', card:'category-kitchen-appliances', name:'Home appliances',
    brands:['LG', 'Whirlpool', 'Godrej', 'Lloyd', 'Sony', 'IFB', 'Panasonic', 'Havells'],
    keywords:'ha home appliance घर घरेलू उपकरण electronics',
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
    id:'mixer-grinders', category:'kitchen-appliances', name:'Mixer grinders',
    brands:['Sujata', 'Havells', 'INALSA', 'Philips', 'Crompton', 'Prestige', 'Nutan', 'Skyline', 'Singer'],
    keywords:'mixer grinder mixie mixi मिक्सर ग्राइंडर मिक्सी मसाला kitchen रसोई',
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
];

// Normalize only for discovery. Keep the store's distinct brands and visible names.
const aliases: Record<string, string> = {
  'Mi / Xiaomi':'mi tv', 'Mi Ultra':'miultra', 'Blue Star':'bluestar', 'O General':'ogeneral',
  'Su-Kam':'sukam', 'Livguard':'liveguard', 'INALSA':'analsa इनाल्सा', 'IFB':'ibf',
  'Zebronics':'jebronics जेब्रो ज़ेब्रॉनिक्स जेब्रोनिक्स', 'Philips':'phillips phillibs', 'Whirlpool':'whirpool whirlpoo',
  'Mitsubishi':'mitshubishi', 'Challenger':'chalenger', 'Haier':'heier heiyer',
  'Atlantis':'atlante', 'Swiss Military':'swissmilitary swiss militery militry',
  'Eureka Forbes':'eurekaforbes', 'HD Diamond':'hddiamond', 'King Sound':'kingsound', 'Movie Stars':'moviestar',
};
export function words(value:string) {
  return value.normalize('NFKC').toLowerCase().replace(/[-_/&.,()]+/g, ' ').replace(/\s+/g, ' ').trim();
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
  return word.length < 3 ? (' ' + text + ' ').includes(' ' + word + ' ') : text.includes(word);
}
// Match all brand words within ONE brand, e.g. Xiaomi Ultra must not mix
// Xiaomi and Mi Ultra. A general category match keeps the whole range.
export function findRanges(category:string, query:string, brand = ''): Range[] {
  const terms = words(query).split(' ').filter(Boolean);
  return ranges.flatMap(range => {
    if (category !== 'all' && category !== range.category) return [];
    const label = rangeWords(range);
    const missing = terms.filter(w => !matchesWord(label, w));
    const choices = range.brands.filter(name => {
      if (brand && name !== brand) return false;
      // Plain Mi TV means Xiaomi. Customers can still ask for Mi Ultra explicitly.
      if (!brand && name === 'Mi Ultra' && missing.length === 1 && missing[0] === 'mi') return false;
      return missing.every(w => matchesWord(brandWords(name), w));
    });
    if ((brand || missing.length) && !choices.length) return [];
    return [{ ...range, brands: choices }];
  });
}
