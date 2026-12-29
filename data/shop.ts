/**
 * Mobile World — दुकान की सारी जानकारी सिर्फ़ इसी file में।
 *
 * नियम: किसी component या page में phone number, address या दुकान का नाम
 * दोबारा मत लिखो। हमेशा यहीं से import करो:
 *
 *     import { shop } from "@/data/shop";
 *
 * जानकारी बदलनी हो तो सिर्फ़ यह file बदलो — पूरी website अपने आप बदल जाएगी।
 */

export type Address = {
  /** "shop no 3896/661, 29, Gurudwara Rd, Block F" */
  street: string;
  /** सिर्फ़ सड़क का नाम — "Gurudwara Rd"। Short lines में काम आता है। */
  road: string;
  /** मोहल्ला — "Jawahar Colony" */
  locality: string;
  /** शहर — "Faridabad" */
  city: string;
  state: string;
  postalCode: string;
  /** ISO country code, JSON-LD schema के लिए */
  country: string;
};

export type Phone = {
  /** Screen पर दिखाने के लिए — "093152 12131" */
  display: string;
  /**
   * Tarun Gupta जी का सीधा नंबर — सिर्फ़ शिकायत (grievance) के लिए।
   *
   * ⚠️ यह दुकान का आम नंबर **नहीं** है। ग्राहक को हमेशा ऊपर वाला
   * `display` नंबर ही दिखाइए। यह सिर्फ़ Contact page के grievance
   * वाले हिस्से में आता है (owner, 1 Sep 2026)।
   */
  grievanceDisplay: string;
  grievanceTel: string;
  /** Call button के लिए — <a href={shop.phone.tel}> */
  tel: string;
  /** WhatsApp button के लिए — <a href={shop.phone.whatsapp}> */
  whatsapp: string;
};

export type Social = {
  youtube: string;
  instagram: string;
  facebook: string;
  whatsappChannel: string;
  /** Google Maps में इसी दुकान की Place ID। */
  googleMaps: string;
};

/** Map के coordinates — LocalBusiness JSON-LD schema के लिए चाहिए। */
export type Geo = {
  latitude: number;
  longitude: number;
};

/** दुकान खुलने-बंद होने का समय, एक दिन के लिए। */
export type OpeningHours = {
  /** JSON-LD schema का format — "Monday", "Tuesday", ... */
  day: string;
  /** 24-hour format — "10:00" */
  opens: string;
  /** 24-hour format — "21:00" */
  closes: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName?: string;
};

export type Brand = {
  slug: string;
  name: string;
};

export type Shop = {
  name: string;
  /**
   * दुकान के board वाला दूसरा हिस्सा — "Mobile • Laptop • Electronics • Home Appliances"।
   * Owner हर जगह (Google, Instagram, Facebook, YouTube) यही naam रख रहे हैं,
   * इसलिए website के title, header, footer और schema में भी यही जाता है।
   */
  tagline: string;
  businessCategories: string[];
  registeredName: string;
  owner: string;
  siteUrl: string;
  address: Address;
  phone: Phone;
  social: Social;
  geo: Geo | null;
  openingHours: OpeningHours[];
  /**
   * दुकान हर महीने की आख़िरी तारीख़ को बंद रहती है (28/29/30/31 — जो भी हो)।
   * कोई weekly off नहीं है।
   */
  monthlyClosure: "last-calendar-date";
  services: Services;
  /**
   * परिवार का business किस साल शुरू हुआ — 1973।
   * यह दुकान की कहानी है, Mobile World की founding date नहीं।
   * इसे schema की `foundingDate` में कभी मत डालो।
   */
  legacyStartYear: number;
  /** Cash, UPI, card, EMI — owner ने 31 Aug 2026 को confirm किया। */
  paymentMethods: readonly string[];
  /** दुकान की नींव रखने वाले — स्व. श्री बाबू लाल अग्रवाल जी। */
  founderName: string;
  /** Website के content का author — हर article के नीचे यही नाम छपता है। */
  authorName: string;
};

/**
 * ये सारी services owner ने 24 Aug 2026 को confirm कीं।
 * जो service बंद हो जाए, उसे यहाँ false कर दीजिए — website से अपने आप हट जाएगी।
 */
export type Services = {
  /**
   * Mobile repairing की सुविधा है।
   *
   * Owner ने 31 Aug 2026 को साफ़ किया: दुकान retail shop भी है और repairing
   * shop भी — दोनों। कोई पूछे "आपके यहाँ repairing होती है क्या?" तो जवाब
   * हाँ है। **पर नए phone का warranty वाला काम brand के service centre पर
   * ही होता है** — दुकान उसका दावा नहीं करती।
   *
   * ⚠️ फिर भी इसे बढ़ा-चढ़ाकर मत लिखो। Screen / battery / water damage की
   * पूरी list मत गिनाओ — वो repairing shop का इश्तिहार लगता है, retail
   * दुकान का नहीं।
   */
  repair: boolean;
  /** Cards और finance दोनों पर EMI */
  emi: boolean;
  /** पुराना फ़ोन exchange — estimate WhatsApp पर */
  exchange: boolean;
  /**
   * ⚠️ Owner ने 26 Aug 2026 को साफ़ किया: **दुकान installation या service
   * नहीं करती। सिर्फ़ सामान बेचती है।** इसे कभी true मत करो जब तक owner
   * ख़ुद न कहे।
   */
  installation: boolean;
  /**
   * बेचने के बाद ग्राहक की सुनना और मदद करना — **हाँ, यह करते हैं।**
   *
   * Owner की परिभाषा (31 Aug 2026): ग्राहक phone लेकर गया, अब उसे data
   * transfer करवाना है, settings समझनी हैं, कोई दिक़्क़त आ गई, या service
   * centre पर बात नहीं बन रही — तो वो आमने-सामने आकर बात कर सकता है।
   * "Amazon-Flipkart पर ग्राहक और service centre के बीच कोई नहीं होता।
   * यहाँ हम ख़ुद सामान देते हैं और आगे सुनते भी हैं।"
   *
   * ⚠️ इसका मतलब warranty या guarantee **नहीं** है। वो brand के service
   * centre से ही मिलती है। यह सिर्फ़ मदद है, कोई वादा नहीं।
   */
  afterSaleSupport: boolean;
};

/**
 * दुकान जो सामान बेचती है — **पूरी website की इकलौती category list**।
 *
 * `slug` URL में जाता है (/products#smartphones) और `name` screen पर
 * दिखता है — header की strip, drawer, footer, Products page और About
 * page, सब यहीं से बनते हैं।
 *
 * यहाँ कुछ जोड़ने से पहले `data/content.ts` के `items` में उसी slug का
 * कम से कम एक सामान डालिए, वरना Products page पर वो heading ख़ाली रहेगी।
 */
export const categories: Category[] = [
  { slug: "smartphones", name: "Mobiles", shortName: "Mobiles" },
  { slug: "laptops-tablets", name: "Laptops & Tablets" },
  { slug: "televisions", name: "Televisions", shortName: "TVs" },
  { slug: "air-conditioners", name: "Air Conditioners", shortName: "ACs" },
  { slug: "washing-machines", name: "Washing Machines" },
  { slug: "refrigerators", name: "Refrigerators" },
  { slug: "inverters-batteries", name: "Inverters & Batteries" },
  { slug: "audio-wearables", name: "Audio & Wearables" },
  { slug: "kitchen-appliances", name: "Kitchen & Home Appliances", shortName: "Home Appliances" },
  { slug: "accessories", name: "Accessories" },
];

/** दुकान पर मिलने वाले brands। */
export const brands: Brand[] = [
  { slug: "apple", name: "Apple" },
  { slug: "samsung", name: "Samsung" },
  { slug: "xiaomi-redmi", name: "Xiaomi / Redmi" },
  { slug: "oneplus", name: "OnePlus" },
  { slug: "vivo", name: "Vivo" },
  { slug: "oppo", name: "Oppo" },
  { slug: "motorola", name: "Motorola" },
  { slug: "nothing", name: "Nothing" },
  { slug: "iqoo", name: "iQOO" },
  { slug: "realme", name: "Realme" },
  { slug: "tecno", name: "Tecno" },
  { slug: "infinix", name: "Infinix" },
  { slug: "mivi", name: "Mivi" },
  { slug: "ai-plus", name: "Ai+" },
  { slug: "lava", name: "Lava" },
  { slug: "nokia", name: "Nokia" },
  { slug: "philips", name: "Philips" },
];

/**
 * Website का पता।
 *
 * Domain ख़रीदा जा चुका है — `www.mobileworldfaridabad.com`.
 *
 *  1. अगर Vercel में `NEXT_PUBLIC_SITE_URL` भरा है — वही
 *  2. वरना नीचे लिखा असली domain
 *
 * Vercel का अपना `.vercel.app` पता अब जान-बूझकर इस्तेमाल नहीं होता —
 * वरना Google को canonical, sitemap और schema में वही पता जाता रहता,
 * और असली domain कभी index नहीं होता।
 *
 * यह ज़रूरी क्यों है: canonical, sitemap, schema और share वाली तस्वीर —
 * सब इसी पते से बनते हैं। ग़लत पता होगा तो Google ऐसी जगह ढूँढ़ेगा जो है ही नहीं।
 */
/** Domain owner ने 30 Aug 2026 को ख़रीद लिया। यही website का असली पता है। */
const SITE_URL = "https://www.mobileworldfaridabad.com";

function resolveSiteUrl(): string {
  // Vercel में `NEXT_PUBLIC_SITE_URL` भरा हो तो वही — domain बदलने पर
  // सिर्फ़ वही एक जगह बदलनी पड़ेगी, code छूना नहीं पड़ेगा।
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  return SITE_URL;
}

export const googlePlaceId = "ChIJw6bWIk_dDDkRR9Rx0-q8xVE";
export const writeReviewUrl = "https://search.google.com/local/writereview?placeid=" + googlePlaceId;
export const shopMapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.8852224093707!2d77.2879336!3d28.362319499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdd4f22d6a6c3%3A0x51c5bcead371d447!2sMOBILE%20WORLD!5e0!3m2!1sen!2sin!4v1798558257867!5m2!1sen!2sin";
export const readReviewsUrl = "https://www.google.com/maps/place//data=!4m4!3m3!1s0x390cdd4f22d6a6c3:0x51c5bcead371d447!9m1!1b1";

export const shop: Shop = {
  /** Public नाम — website पर हर जगह यही। Owner ने 27 Aug 2026 को final किया। */
  name: "MOBILE WORLD",
  /** Board वाला दूसरा हिस्सा। Title और header में naam के साथ जाता है। */
  tagline: "Mobile • Laptop • Electronics • Home Appliances",
  businessCategories: ["Cell phone store", "Appliance store", "Electronics store"],
  /** Registered नाम — सिर्फ़ legal/footer के लिए। */
  registeredName: "Aggarwal Kiryana And Communication",
  owner: "Tarun Gupta",

  siteUrl: resolveSiteUrl(),

  address: {
    street: "shop no 3896/661, 29, Gurudwara Rd, Block F",
    road: "Gurudwara Rd",
    locality: "Jawahar Colony",
    city: "Faridabad",
    state: "Haryana",
    postalCode: "121005",
    country: "IN",
  },

  // तीनों एक ही नंबर के अलग-अलग रूप हैं: 093152 12131
  // (owner ने 24 Aug 2026 को confirm किया — यही चालू नंबर है)
  phone: {
    display: "093152 12131",
    tel: "tel:+919315212131",
    grievanceDisplay: "+91 99533 35535",
    grievanceTel: "tel:+919953335535",
    whatsapp: "https://wa.me/919315212131",
  },

  social: {
    whatsappChannel: "https://whatsapp.com/channel/0029Vb8e4Al7oQhhXlcodY3P",
    youtube: "https://youtube.com/@mobileworldfaridabad",
    instagram: "https://www.instagram.com/mobileworldfaridabad",
    facebook: "https://www.facebook.com/mobileworldfaridabad/",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=MOBILE+WORLD+Faridabad&query_place_id=" + googlePlaceId,
  },

  // Google Maps India listing, checked 28 December 2026.
  geo: {
    latitude: 28.3623195,
    longitude: 77.2879336,
  },

  legacyStartYear: 1973,

  /**
   * दुकान की नींव किसने रखी — स्व. श्री बाबू लाल अग्रवाल जी (owner के पिताजी)।
   * Owner: Mr. Tarun Gupta S/O Lt. Shri Babu Lal Aggarwal.
   */
  founderName: "स्व. श्री बाबू लाल जी",
  /** Website का content कौन लिखता है — हर article के नीचे यही नाम जाता है। */
  authorName: "Sachin",

  services: {
    repair: true,
    emi: true,
    exchange: true,
    installation: false,
    afterSaleSupport: true,
  },

  /**
   * Owner ने 31 Aug 2026 को confirm किया — ये पाँचों तरीक़े दुकान पर चलते हैं।
   * इससे पहले यह list मानकर लिखी गई थी। अब पूछकर लिखी है।
   * Schema और page — दोनों यहीं से बनते हैं, दोबारा कहीं मत लिखना।
   */
  paymentMethods: ["Cash", "UPI", "Credit Card", "Debit Card", "EMI"],

  // Owner ने 24 Aug 2026 को confirm किया: रोज़ 10 AM – 10 PM, सातों दिन।
  openingHours: [
    { day: "Monday", opens: "10:00", closes: "22:00" },
    { day: "Tuesday", opens: "10:00", closes: "22:00" },
    { day: "Wednesday", opens: "10:00", closes: "22:00" },
    { day: "Thursday", opens: "10:00", closes: "22:00" },
    { day: "Friday", opens: "10:00", closes: "22:00" },
    { day: "Saturday", opens: "10:00", closes: "22:00" },
    { day: "Sunday", opens: "10:00", closes: "22:00" },
  ],

  // साप्ताहिक छुट्टी नहीं है। दुकान हर महीने की आख़िरी तारीख़ को बंद रहती है —
  // वो 28, 29, 30 या 31 जो भी हो। बाक़ी सारे दिन खुली।
  monthlyClosure: "last-calendar-date",
};

/**
 * पता एक लाइन में — footer और JSON-LD schema के काम आएगा।
 */
export const fullAddress = [
  shop.address.street,
  shop.address.locality,
  shop.address.city,
  `${shop.address.state} ${shop.address.postalCode}`,
].join(", ");

/**
 * परिवार के business के चार पड़ाव। आख़िरी पड़ाव में आज की दुकान दिखाएँ।
 * सिर्फ़ परिवार के business की शुरुआत का साल बताना है।
 *
 * "Mobile World 1973 में शुरू हुई" या "Aggarwal Kiryana & Communication
 * 1973 में खुली" — दोनों ग़लत हैं। दुकान 1973 से इसी पते पर है, ये भी
 * owner ने confirm नहीं किया, इसलिए ये भी मत लिखो।
 */
export type Milestone = {
  year: string;
  /** उस वक़्त दुकान का नाम — owner के अपने शब्दों में */
  name: string;
  /** छोटी सी पंक्ति — owner के अपने brand graphic से */
  tag: string;
  body: string;
};

export const legacy: Milestone[] = [
  {
    year: "1973",
    name: "Aggarwal Kiryana Store",
    tag: "शुरुआत एक भरोसे की",
    body: "छोटी सी किराना दुकान, बड़ा सपना, सच्ची मेहनत।",
  },
  {
    year: "1996",
    name: "अगली पीढ़ी ने कमान सँभाली",
    tag: "पिताजी के साथ, क़दम से क़दम",
    body: "Tarun Gupta जी ने अपने आदरणीय पिताजी के साथ इस business को सँभाला और आगे बढ़ाया।",
  },
  {
    year: "2006",
    name: "Aggarwal Kiryana & Communication",
    tag: "ज़रूरत बदली, हमने साथ बढ़ाया",
    body: "किराने के साथ जुड़ी communication सेवाएँ — आपकी हर ज़रूरत, एक ही जगह।",
  },
  {
    year: "आज",
    name: "MOBILE WORLD",
    tag: "विरासत वही, सोच नई, सेवा बेहतर",
    body: "आज हमारी team आपको Phone, Laptop और Home Appliances चुनने में मदद करती है।",
  },
];

/**
 * दुकान किन बातों पर चलती है — owner के अपने brand graphics से उठाई गई।
 *
 * ⚠️ यहाँ सिर्फ़ वही बात आती है जो customer ख़ुद जाँच सके।
 * Owner के graphic में "BEST PRICES GUARANTEED", "100% GENUINE" और
 * "best brands" भी लिखा था — तीनों जान-बूझकर नहीं लाए गए, क्योंकि owner
 * का अपना standard (docs/BRAND-VOICE.md §4) ऐसे दावों को मना करता है।
 * उनकी जगह पक्का GST Bill और Brand Warranty लिखा है, जो साबित हो सकते हैं।
 */
export type Value = {
  title: string;
  body: string;
};

export const values: Value[] = [
  { title: "लेने के बाद भी साथ", body: "Data transfer, settings या कोई दिक़्क़त — दुकान पर आकर पूछ लीजिए।" },
  { title: "भरोसा और साफ़ बात", body: "ईमानदार सौदा और पूरी जानकारी, हर बार।" },
  { title: "Genuine Products", body: "GST Bill और अपने model की warranty के बारे में पूछिए।" },
  { title: "सही Guidance", body: "आपकी असल ज़रूरत के हिसाब से सही product चुनने में मदद।" },
  { title: "एक ही पता", body: "कोई branch नहीं, कोई franchise नहीं।" },
];
