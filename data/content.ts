/**
 * Website का सारा दिखने वाला content — एक ही जगह।
 *
 * Owner को कुछ बदलना हो तो यहीं बदलेगा। किसी component में text
 * hardcode मत करो।
 *
 * दुकान की जानकारी (phone, पता, timings) यहाँ नहीं — वो `data/shop.ts`
 * में है। दोनों को मिलाओ मत।
 */

import { shop, categories } from "@/data/shop";
import { redmiNote17Post } from "./redmiNote17Post";
import { redmi17CPost, vivoV80Post, oppoF35ProPost } from "./phoneLaunchPosts";

/** WhatsApp पर सवाल भेजने का link। Text हमेशा encode होकर जाता है। */
export function ask(topic: string): string {
  return `${shop.phone.whatsapp}?text=${encodeURIComponent(
    `नमस्ते Mobile World! मुझे ${topic} के बारे में जानना है।`,
  )}`;
}

export const whatsappGeneral = `${shop.phone.whatsapp}?text=${encodeURIComponent(
  "नमस्ते Mobile World! मुझे एक product के बारे में जानकारी चाहिए।",
)}`;

/**
 * Text देवनागरी में है या नहीं।
 *
 * ज़रूरत क्यों: kicker और heading पर हमने चौड़ी letter-spacing और UPPERCASE
 * रखी है — English में अच्छी लगती है, पर देवनागरी में मात्राएँ अक्षर से
 * दूर हो जाती हैं और पढ़ने में दिक़्क़त होती है। ऐसे text पर `.dev` class
 * लगती है, जो दोनों बंद कर देती है।
 */
export const hasDevanagari = (text: string): boolean => /[\u0900-\u097F]/.test(text);

/**
 * Header, drawer, footer और Products page की category list।
 *
 * यह अपनी अलग list नहीं है — सीधे `data/shop.ts` की `categories` से बनती
 * है। पहले दो list थीं और दोनों अलग हो गई थीं (About page पर Refrigerators
 * ग़ायब थे)। अब category जोड़नी या हटानी हो तो सिर्फ़ `shop.ts` बदलिए।
 */
export type NavCategory = { label: string; slug: string; image?: string };

// Each reviewed image becomes visible in its own deployment as soon as uploaded.
const completedProductImages = new Set<string>(JSON.parse(process.env.NEXT_PUBLIC_PRODUCT_IMAGE_IDS ?? "[]"));
const productImage = (id: string, fallback = ""): string => completedProductImages.has(id)
  ? `/images/mw-product-${id}.webp`
  : fallback;

/**
 * Category tile पर दिखने वाली तस्वीर।
 *
 * जिस category की तस्वीर यहाँ नहीं है, उसके tile पर code वाली SVG
 * drawing लग जाती है — कोई डिब्बा कभी ख़ाली नहीं दिखता।
 */
const categoryImages: Record<string, string> = {
  smartphones: "/images/mw-studio-xiaomi-redmi-17c-5g.webp",
  "laptops-tablets": "/images/laptop-for-study-and-office-a146b020.webp",
  televisions: "/images/smart-television-on-white-4b38b4f8.webp",
  "air-conditioners": productImage("air-conditioners", "/images/split-air-conditioner-indoor-unit-24422a50.webp"),
  "washing-machines": "/images/semi-and-front-load-washing-machines-28ae1060.webp",
  refrigerators: "/images/double-door-refrigerator-8c144446.webp",
  "inverters-batteries": "/images/inverter-and-battery-fbb02fc5.webp",
  "audio-wearables": "/images/wireless-earbuds-0e160569.webp",
  "kitchen-appliances": productImage("kitchen-appliances", "/images/kitchen-appliances-on-the-counter-a35bd84a.webp"),
  accessories: productImage("power-bank-cable", "/images/fast-charger-and-cable-93b9db0d.webp"),
};

export const navCategories: NavCategory[] = categories.map((c) => ({
  label: c.name,
  slug: c.slug,
  image: categoryImages[c.slug],
}));

/**
 * जिस category की photo नहीं है, उसके लिए code वाली SVG drawing।
 *
 * Header का drawer और home page के tiles — दोनों यही इस्तेमाल करते हैं,
 * ताकि icon दोनों जगह एक जैसा रहे।
 */
export function artForCategory(slug: string): string {
  const m: Record<string, string> = {
    smartphones: "a-phone", "laptops-tablets": "a-laptop", televisions: "a-tv",
    "air-conditioners": "a-ac", "washing-machines": "a-wash", refrigerators: "a-fridge",
    "inverters-batteries": "a-inverter", "audio-wearables": "a-speaker",
    "kitchen-appliances": "a-kitchen", accessories: "a-accessory",
  };
  return m[slug] ?? "a-accessory";
}

/**
 * एक product card। `image` हो तो असली photo लगती है, वरना code वाली
 * SVG drawing (`art`) — ताकि कोई खाली डिब्बा कभी न दिखे।
 */
export type Item = {
  id: string;
  kicker: string;
  title: string;
  tags: string[];
  /** `/images/...` की file, अगर असली photo है */
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** SVG symbol id जैसे `a-phone` — जब photo नहीं है */
  art?: string;
  /** किस category page पर दिखे */
  category: string;
};

export const items: Item[] = [
  {
    id: "category-5g-smartphones",
    category: "smartphones",
    kicker: "Smartphones",
    title: "हर बड़े brand के 5G Smartphones",
    tags: ["5G", "सभी brands", "Exchange"],
    image: "/images/mw-studio-xiaomi-xiaomi-17-ultra.webp",
    imageAlt: "Xiaomi 17 Ultra — category में दिखाया गया model",
    imageCaption: "तस्वीर: Xiaomi 17 Ultra",
  },
  {
    id: "category-flagship-phones",
    category: "smartphones",
    kicker: "Smartphones",
    title: "Flagship phones — Apple और Samsung",
    tags: ["Genuine", "Brand Warranty"],
    image: "/images/mw-studio-apple-iphone-18-pro-max.webp",
    imageAlt: "iPhone 18 Pro Max Burgundy — category में दिखाया गया model",
    imageCaption: "तस्वीर: iPhone 18 Pro Max",
  },
  {
    id: "category-everyday-phones",
    category: "smartphones",
    kicker: "Smartphones",
    title: "रोज़ के इस्तेमाल के लिए 5G phones",
    tags: ["Camera", "Battery", "Display"],
    image: "/images/mw-studio-xiaomi-redmi-17c-5g.webp",
    imageAlt: "REDMI 17C 5G — category में दिखाया गया model",
    imageCaption: "तस्वीर: REDMI 17C 5G",
  },
  {
    id: "category-laptops",
    category: "laptops-tablets",
    kicker: "Laptops",
    title: "पढ़ाई, office और रोज़ के Laptops",
    tags: ["सभी brands"],
    image: "/images/laptop-for-study-and-office-a146b020.webp",
  },
  {
    id: "category-tablets",
    category: "laptops-tablets",
    kicker: "Tablets",
    title: "पढ़ाई और काम के लिए Tablets",
    tags: ["Size और model पूछिए"],
    image: "/images/tablets-in-four-colours-9b68921c.webp",
  },
  {
    id: "category-monitors",
    category: "laptops-tablets",
    kicker: "Monitors",
    title: "Office और gaming के Monitors",
    tags: ["Size और model पूछिए"],
    image: "/images/computer-monitor-579cd6b9.webp",
  },
  {
    id: "category-smart-televisions",
    category: "televisions",
    kicker: "Televisions",
    title: "32″ से 75″ तक Smart TV",
    tags: ["4K", "32″ से 75″"],
    image: "/images/smart-television-on-white-4b38b4f8.webp",
  },
  {
    id: "category-air-conditioners",
    category: "air-conditioners",
    kicker: "Air Conditioners",
    title: "Split और Window AC",
    tags: ["Capacity और model पूछिए"],
    image: productImage("air-conditioners", "/images/split-air-conditioner-indoor-unit-24422a50.webp"),
  },
  {
    id: "category-washing-machines",
    category: "washing-machines",
    kicker: "Washing Machines",
    title: "Semi, Top Load और Front Load",
    tags: ["6–8 kg", "Semi और Front Load"],
    image: "/images/semi-and-front-load-washing-machines-28ae1060.webp",
  },
  {
    id: "category-refrigerators",
    category: "refrigerators",
    kicker: "Refrigerators",
    title: "Single door, Double door, Frost-free",
    tags: ["Single, Double door"],
    image: "/images/double-door-refrigerator-8c144446.webp",
  },
  {
    id: "category-power-backup",
    category: "inverters-batteries",
    kicker: "Inverters & Batteries",
    title: "Inverter, Battery और Stabilizer",
    tags: ["Inverter + Battery"],
    image: "/images/inverter-and-battery-fbb02fc5.webp",
  },
  {
    id: "category-audio-wearables",
    category: "audio-wearables",
    kicker: "Audio & Wearables",
    title: "Earbuds, Speakers और Smart Watches",
    tags: ["Features की जानकारी पूछिए"],
    image: "/images/wireless-earbuds-0e160569.webp",
  },
  {
    id: "category-bluetooth-speakers",
    category: "audio-wearables",
    kicker: "Audio",
    title: "Bluetooth Speakers",
    tags: ["दुकान पर सुनकर देखिए"],
    art: "a-speaker",
    image: productImage("bluetooth-speakers"),
  },
  {
    id: "category-watches-bands",
    category: "audio-wearables",
    kicker: "Wearables",
    title: "Smart Watches और Bands",
    tags: ["सभी brands"],
    art: "a-watch",
    image: productImage("smart-watches-bands"),
  },
  {
    id: "category-headphones-earbuds",
    category: "audio-wearables",
    kicker: "Audio",
    title: "Headphones और Earbuds",
    tags: ["ANC वाले भी"],
    art: "a-buds",
    image: productImage("headphones-earbuds"),
  },
  {
    id: "category-kitchen-appliances",
    category: "kitchen-appliances",
    kicker: "Kitchen",
    title: "Air Fryer, Microwave, Mixer",
    tags: ["Stock में"],
    image: productImage("kitchen-appliances", "/images/kitchen-appliances-on-the-counter-a35bd84a.webp"),
  },
  {
    id: "category-vacuum-cleaners",
    category: "kitchen-appliances",
    kicker: "Home Appliances",
    title: "Vacuum Cleaner",
    tags: ["Cordless भी"],
    image: "/images/cordless-vacuum-cleaner-d6335ad5.webp",
  },
  {
    id: "category-purifiers-geysers",
    category: "kitchen-appliances",
    kicker: "Home Appliances",
    title: "Water Purifier और Geyser",
    tags: ["हर brand"],
    image: productImage("water-purifier-geyser", "/images/home-appliances-at-mobile-world-0f587ac6.webp"),
  },
  {
    id: "category-mobile-accessories",
    category: "accessories",
    kicker: "Accessories",
    title: "Cover, Tempered Glass, Charger",
    tags: ["हर model का"],
    image: productImage("mobile-accessories", "/images/mobile-accessories-at-mobile-world-55dedbfe.webp"),
  },
  {
    id: "category-chargers-cables",
    category: "accessories",
    kicker: "Accessories",
    title: "Power Bank और Cable",
    tags: ["Fast charge"],
    image: productImage("power-bank-cable", "/images/fast-charger-and-cable-93b9db0d.webp"),
  },
];

/** Home page का hero slider। */
export type Slide = {
  kicker: string;
  heading: string;
  body: string;
  image: string;
  alt: string;
  /** Text पीछे न घुल जाए, इसलिए हर slide के पीछे अपना रंग रहता है। */
  bg: string;
  /**
   * Tasveer poore box mein भरती है, इसलिए ऊपर-नीचे थोड़ा कट जाता है।
   * यह बताता है कि कौन सा हिस्सा ज़रूर दिखना चाहिए (CSS object-position)।
   */
  focus?: string;
};

export const slides: Slide[] = [
  {
    kicker: "Mobile World",
    heading: "हर बड़ा brand,\nएक ही counter",
    body: `Smartphone, Laptop, TV, AC, Refrigerator, Washing Machine और घर का बाक़ी सामान — सब ${shop.address.road} पर।`,
    image: "/images/hero-showroom-e594f39c.webp",
    alt: "Mobile World की दुकान के अंदर — mobile, laptop, TV, AC, fridge और washing machine",
    bg: "#141428",
    focus: "center 62%",
  },
  {
    kicker: "गर्मी का मौसम",
    heading: "Air Conditioners\n1 ton से 2 ton तक",
    body: "कौन सा AC आपके कमरे के लिए ठीक रहेगा — धूप, floor और कमरे की हालत देखकर दुकान पर बता देंगे।",
    image: "/images/hero-air-conditioner-d24b9473.webp",
    alt: "कमरे में लगा हुआ split air conditioner",
    bg: "#1B2436",
    focus: "center 55%",
  },
  {
    kicker: "हमारा सफ़र",
    heading: "हर सफ़र की शुरुआत\nएक भरोसे से होती है",
    body: `${shop.legacyStartYear} में Aggarwal Kiryana Store से शुरू हुआ परिवार का business सफ़र, और ${shop.foundingYear} से Mobile World।`,
    image: "/images/hero-hamara-safar-bffea417.webp",
    alt: "1973 Aggarwal Kiryana, 2006 Aggarwal Kiryana & Communication, 2016 Mobile World",
    bg: "#2A1E12",
    focus: "center 58%",
  },
  {
    kicker: "एक ही पता",
    heading: "हाथ में लेकर\nदेखिए, फिर लीजिए",
    body: "Display, वज़न और पकड़ — ये photo में पूरी तरह समझ नहीं आते। दुकान पर आइए और ख़ुद देख लीजिए।",
    image: "/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp",
    alt: `${shop.name} के counter पर phones का display`,
    bg: "#101018",
    focus: "center 32%",
  },
];

/** दुकान की असली photos। */
export const storePhotos = [
  {
    src: "/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp",
    w: 772,
    h: 1524,
    alt: `${shop.name} के counter पर iPhone का display`,
    title: "Counter",
    caption: "जहाँ से हर सामान आपके हाथ में जाता है।",
  },
  {
    src: "/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp",
    w: 720,
    h: 340,
    alt: `Mobile World storefront on ${shop.address.road}, ${shop.address.locality}, lit up at night`,
    title: "दुकान",
    caption: `${shop.address.road}, ${shop.address.locality} — रात 10 बजे तक खुली।`,
  },
  {
    src: "/images/customers-with-the-mobile-world-thank-you-bo-8f346a1e.webp",
    w: 1000,
    h: 1000,
    alt: "Customers with the Mobile World thank-you board",
    title: "Counter",
    caption: `${shop.address.road} की दुकान के अंदर — staff और ग्राहक।`,
  },
  {
    src: "/images/a-family-collecting-their-purchase-at-mobile-4e86f3cb.webp",
    w: 900,
    h: 1125,
    alt: `A family collecting their purchase at Mobile World, ${shop.address.locality}`,
    title: "हमारे ग्राहक",
    caption: `${shop.address.locality} और पूरे ${shop.address.city} से आने वाले परिवार।`,
  },
  {
    src: "/images/mobile-world-team-handing-over-a-purchase-to-b3645f82.webp",
    w: 900,
    h: 1125,
    alt: "Mobile World team handing over a purchase to customers",
    title: "हमारी टीम",
    caption: "वही लोग, जो आपके दोबारा आने पर भी यहीं मिलेंगे।",
  },
];

/** Repair, EMI, exchange वग़ैरह — जो `shop.services` में true है वही दिखेगा। */
export const serviceCards = [
  {
    key: "repair" as const,
    kicker: "Repair",
    title: "Mobile Repairing",
    body: "Repairing की सुविधा भी दुकान पर है।",
    cta: "Repairing के बारे में पूछिए",
    topic: "repair",
    tone: "mint",
  },
  {
    key: "exchange" as const,
    kicker: "Exchange",
    title: "पुराना phone Exchange कीजिए",
    body: "Phone देखकर उसकी हालत के हिसाब से value लगती है, और वो नए के दाम में से कम हो जाती है। Bill या original डिब्बा — दोनों में से एक होना ज़रूरी है।",
    cta: "Exchange का अंदाज़ा लीजिए",
    topic: "पुराने phone के Exchange",
    tone: "sand",
  },
  {
    key: "delivery" as const,
    kicker: "Delivery",
    title: `${shop.address.city.replace("NIT ", "")} में Delivery`,
    body: "सामान घर तक पहुँचाने का इंतज़ाम हम करवा देते हैं। भाड़ा ग्राहक को देना होता है — delivery मुफ़्त नहीं है।",
    cta: "Delivery के बारे में पूछिए",
    topic: "Delivery",
    tone: "sky",
  },
  {
    key: "emi" as const,
    kicker: "EMI",
    title: "Cards और finance पर EMI",
    body: "कौन सा plan मिलेगा और कितना approval होगा, यह आपका bank तय करता है — दुकान नहीं।",
    cta: "EMI के बारे में पूछिए",
    topic: "EMI",
    tone: "lav",
  },
];

/**
 * Instagram वाली पट्टी के लिए तस्वीरें।
 *
 * ⚠️ ये दुकान की **अपनी photos** हैं, Instagram से अपने आप आने वाली post नहीं।
 * असली live feed के लिए या तो Meta का script लगाना पड़ता है (वो ग्राहक को
 * track करता है — हमारी Privacy Policy में लिखा है कि हम tracking नहीं चलाते),
 * या Instagram का API token चाहिए। दोनों में से जो owner चाहें, तब लगेगा।
 * इसलिए यहाँ कहीं यह नहीं लिखा कि "ये हमारी latest post हैं"।
 *
 * Banner वाली तस्वीरें यहाँ जान-बूझकर नहीं लीं — उनके अंदर छपे दावे और पुराना
 * नंबर अब भी ठीक नहीं हुए हैं (CLAUDE.md का तस्वीरों वाला नियम)।
 */
export const instaTiles = [
  { src: "/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp", w: 720, h: 340,
    alt: `${shop.name} की दुकान — ${shop.address.road}, ${shop.address.locality}` },
  { src: "/images/inside-the-mobile-world-showroom-bright-4a8926d5.webp", w: 1400, h: 933,
    alt: `${shop.name} के showroom के अंदर` },
  { src: "/images/mobile-world-team-handing-over-a-purchase-to-b3645f82.webp", w: 900, h: 1125,
    alt: `${shop.name} की team ग्राहकों को सामान देते हुए` },
  { src: "/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp", w: 772, h: 1524,
    alt: `${shop.name} के counter पर phone का display` },
  { src: "/images/a-family-collecting-their-purchase-at-mobile-4e86f3cb.webp", w: 900, h: 1125,
    alt: `${shop.name} से सामान लेता हुआ एक परिवार` },
  { src: "/images/home-appliances-at-mobile-world-0f587ac6.webp", w: 900, h: 900,
    alt: `घर का सामान — ${shop.name}` },
];

/** Blog posts. `body` सीधे HTML है — यही owner बाद में edit करेगा। */
export type Post = {
  slug: string;
  kicker: string;
  date: string;
  dateISO: string;
  updatedISO?: string;
  /** A later campaign can have its own note, but cannot renew historical terms. */
  launchArchive?: { model: string; notice: string };
  /**
   * Post कब से दिखनी चाहिए (ISO, +05:30 के साथ)।
   *
   * न लिखो तो post पहले से live है — पुरानी सारी posts ऐसी ही हैं।
   * लिखा हो तो `livePosts()` उसे तभी दिखाती है जब वो वक़्त निकल चुका हो।
   *
   * ⚠️ यह जाँच **build के वक़्त** होती है, page खुलने के वक़्त नहीं — site
   * static है (Next.js का ISR यहाँ चलता ही नहीं, `output: export` उसे
   * मना करता है)। इसलिए तय समय पर site का एक **rebuild** होना ज़रूरी है,
   * वरना post अपने आप live नहीं होगी।
   */
  publishAt?: string;
  /**
   * Article के सबसे ऊपर तस्वीर की जगह चलती हुई video।
   *
   * `poster` वही तस्वीर है जो video में दिखती है — इसलिए autoplay बंद हो,
   * video न चले, या अभी उतरी न हो, तब भी वही चीज़ दिखती रहती है।
   * `image` फिर भी ज़रूरी है: WhatsApp और Facebook पर link भेजने पर वही
   * तस्वीर जाती है (video वहाँ नहीं चलती)।
   */
  /** Article के ऊपर चलने वाली video। `srcSm` छोटी screen के लिए हल्की file
   *  है — बिना उसके phone पर पूरी बड़ी file उतरती है (Redmi वाली 1.7 MB थी)। */
  heroVideo?: { src: string; srcSm?: string; poster: string };
  title: string;
  excerpt: string;
  image: string;
  imageW: number;
  imageH: number;
  imageFit?: "contain" | "cover";
  gallery?: { src: string; alt: string }[];
  alt: string;
  body: string;
};

/**
 * जो posts अभी दिखनी चाहिए।
 *
 * `publishAt` वाली post तय वक़्त से पहले हर जगह से ग़ायब रहती है —
 * hub, home page, sitemap, "और भी पढ़िए", और उसका अपना URL भी।
 * इसीलिए Google को अधूरी post कभी नहीं मिलती।
 *
 * **सारी जगहें `livePosts()` ही इस्तेमाल करें, सीधे `posts` नहीं।**
 */
/**
 * Articles को हिस्सों में बाँटना — 11 Sep 2026
 *
 * Owner: *"sabhi blogs ko categorised karo with all the headings lables etc
 * jo b professionally banna chahiye banao."*
 *
 * बँटवारा हर post के अपने `kicker` से होता है — कोई नई जानकारी दोबारा नहीं
 * लिखी गई। नया hissa चाहिए तो नीचे वाली list में एक line जोड़िए और post का
 * `kicker` वही रख दीजिए।
 *
 * ⚠️ जिस post का `kicker` किसी हिस्से से नहीं मिलता, वो चुपचाप छूटती नहीं —
 * वो आख़िरी हिस्से ("और भी") में चली जाती है। इसलिए कोई article कभी ग़ायब
 * नहीं होता।
 */
export type PostGroup = {
  /** heading पर लगने वाली id — TOC इसी से जुड़ती है */
  id: string;
  name: string;
  note: string;
  /** कौन-कौन से `kicker` इस हिस्से में आते हैं */
  kickers: readonly string[];
  posts: Post[];
};

const GROUPS: ReadonlyArray<Omit<PostGroup, "posts">> = [
  { id: "tech-updates", name: "फ़ोन और उनके launch — Tech Updates",
    note: "हर लेख के साथ प्रकाशन की तारीख़ दी गई है। पुराने launch के दाम और offers आज बदल सकते हैं।",
    kickers: ["Tech Update"] },
  { id: "buying-guides", name: "ख़रीदने से पहले — Buying Guides",
    note: "कौन सा model आपके काम का रहेगा — बिना उलझाए, सीधी बात।",
    kickers: ["Buying Guide", "ख़रीदने से पहले"] },
  { id: "store-updates", name: "दुकान की ख़बरें — Store Updates",
    note: "छुट्टी, समय और दुकान से जुड़ी बाक़ी जानकारी।",
    kickers: ["Store Update"] },
];

/** जो articles अभी दिख रहे हैं, हिस्सों में बँटे हुए। ख़ाली हिस्सा नहीं लौटता। */
export function postGroups(): PostGroup[] {
  const live = livePosts();
  const liye = new Set<string>();

  const out: PostGroup[] = GROUPS.map((g) => {
    const posts = live.filter((p) => g.kickers.includes(p.kicker));
    posts.forEach((p) => liye.add(p.slug));
    return { ...g, posts };
  }).filter((g) => g.posts.length > 0);

  const bache = live.filter((p) => !liye.has(p.slug));
  if (bache.length) {
    out.push({ id: "aur-bhi", name: "और भी पढ़िए", kickers: [],
      note: "बाक़ी बातें जो जानने लायक़ हैं।", posts: bache });
  }
  return out;
}

/**
 * `publishAt` में लिखा हुआ वक़्त, पढ़ने लायक़ रूप में — "सुबह 10:00 बजे"।
 *
 * ⚠️ यहाँ `Date` और `toLocaleTimeString` जान-बूझकर इस्तेमाल नहीं किए।
 * वो build करने वाली मशीन के समय-क्षेत्र पर निर्भर करते हैं, और Vercel की
 * मशीन UTC पर चलती है — वहाँ "सुबह 10 बजे" का जवाब "सुबह 4:30" आता।
 * `publishAt` में offset पहले से लिखा होता है (`+05:30`), इसलिए सीधे उसी
 * लिखे हुए घंटे-मिनट को उठा लेना ही इकलौता पक्का तरीक़ा है।
 */
export function publishTimeLabel(publishAt?: string): string | undefined {
  if (!publishAt) return undefined;
  const m = publishAt.match(/T(\d{2}):(\d{2})/);
  if (!m) return undefined;
  const h = Number(m[1]);
  const pahar = h < 4 ? "रात" : h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 20 ? "शाम" : "रात";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${pahar} ${h12}:${m[2]} बजे`;
}

export function livePosts(now: Date = new Date()): Post[] {
  return posts.filter((p) => !p.publishAt || new Date(p.publishAt) <= now);
}

export const posts: Post[] = [
  {
    slug: "mobile-world-faridabad-official-rap-song",
    kicker: "Store Update",
    date: "16 October 2026",
    dateISO: "2026-10-16",
    title: "Mobile World Faridabad Rap Song | 1973 से आज तक भरोसे का सफ़र",
    excerpt: "1973 में Aggarwal Kiryana Store से शुरू हुआ परिवार का सफ़र, 2016 में Mobile World की शुरुआत और आपके भरोसे की कहानी—अब हमारे Official Rap Song में। Video इसी page पर देखिए।",
    image: "/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp",
    imageW: 720,
    imageH: 340,
    alt: "Gurudwara Road, Jawahar Colony पर Mobile World की दुकान",
    body: `
<p class="lead">हर सफ़र की शुरुआत एक भरोसे से होती है। हमारे परिवार के business की कहानी अब एक गाने में है। <strong>Mobile World Faridabad का Official Rap Song</strong> परिवार की मेहनत, अपने काम के प्रति सम्मान और वर्षों से हमारे साथ जुड़े ग्राहकों को समर्पित है।</p>

<h2 id="official-rap">Official Rap Song यहीं देखिए</h2>
<p>नीचे YouTube player में Play दबाइए। गाना इसी website पर चलेगा। अगर player में Premiere का समय दिखे, तो video उस समय से उपलब्ध होगा।</p>
<div class="mw-rap-embed">
<iframe src="https://www.youtube-nocookie.com/embed/OhNIewPYwuY?rel=0&amp;playsinline=1" title="Mobile World Faridabad Official Rap Song" width="1280" height="720" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<h2 id="family-journey">इस कहानी के चार पड़ाव</h2>
<ul>
<li><strong>1973:</strong> स्व. श्री बाबू लाल जी ने Aggarwal Kiryana Store की नींव रखी। यह हमारे परिवार के business की शुरुआत थी।</li>
<li><strong>1996:</strong> Tarun Gupta जी अपने आदरणीय पिताजी के साथ इस पारिवारिक व्यापार से जुड़े और उसे आगे बढ़ाया।</li>
<li><strong>2006:</strong> यह सफ़र Aggarwal Kiryana &amp; Communication के रूप में आगे बढ़ा।</li>
<li><strong>2016:</strong> इसी विरासत को आगे बढ़ाते हुए Mobile World की शुरुआत हुई।</li>
</ul>
<p>नाम और products बदलते गए, लेकिन अपने ग्राहकों के साथ रिश्ता इस सफ़र का हिस्सा बना रहा। आज Mobile World में Mobile, Laptop, Electronics और Home Appliances के लिए आप हमसे मिल सकते हैं।</p>

<h2 id="thank-you">यह गाना आप सबके नाम</h2>
<p>हमारे साथ जुड़े हर ग्राहक और परिवार का दिल से धन्यवाद। आपका भरोसा, आपकी सलाह और दुकान पर होने वाली छोटी-छोटी मुलाक़ातें हमारी कहानी को आगे बढ़ाती हैं। इस Rap के ज़रिए हम उसी रिश्ते को याद कर रहे हैं।</p>
<p>गाना सुनिए और अपने परिवार के साथ हमारी कहानी साझा कीजिए। पूरे सफ़र के बारे में <a href="/about">हमारी कहानी</a> पढ़िए, या <a href="/visit">दुकान पर मिलने आइए</a>।</p>
`,
  },
  oppoF35ProPost,
  redmi17CPost,
  vivoV80Post,
  redmiNote17Post,
  {
    slug: "redmi-17-5g-price-specs-pre-booking-faridabad",
    kicker: "Tech Update",
    date: "7 September 2026",
    dateISO: "2026-09-07",
    // 7 Sep 2026, सुबह 10 बजे से दिखेगी। उससे पहले पूरी site पर कहीं नहीं।
    publishAt: "2026-09-07T10:00:00+05:30",
    updatedISO: "2026-12-25",
    launchArchive: { model: "Redmi 17 5G", notice: "कीमतें और pre-booking का विवरण September 2026 के launch के समय के हैं।" },
    title: "Redmi 17 5G की खूबियाँ और launch की कीमतें · September 2026",
    excerpt:
      "Redmi 17 5G की 7,900mAh battery, Snapdragon 4 Gen 5, 50MP camera और RAM विकल्प जानिए। कीमतें September 2026 के पुराने लेख की हैं।",
    image: "/images/mw-studio-xiaomi-redmi-17.webp",
    imageW: 837,
    imageH: 630,
    imageFit: "contain",
    alt: "Redmi 17 5G के तीनों रंग — Eternal Orange, Endless Blue और Absolute Black",
    body: `
<p>7 September 2026 को इस लेख में <strong>Redmi 17 5G</strong> की pre-booking की जानकारी दी गई थी। उस समय भारत में sale की घोषित तारीख़ <strong>10 September 2026</strong> थी।</p>
<p>इस model में 7,900mAh battery, 120Hz तक का display और 50MP camera मिलता है। नीचे launch के समय बताई गई खूबियाँ और कीमतें पढ़िए।</p>

<div class="specs">
<div class="spec"><span class="spec-k">Battery</span><b class="spec-v">7,900<em>mAh</em></b></div>
<div class="spec"><span class="spec-k">Display</span><b class="spec-v">120<em>Hz</em></b></div>
<div class="spec"><span class="spec-k">Camera</span><b class="spec-v">50<em>MP</em></b></div>
<div class="spec"><span class="spec-k">Charging</span><b class="spec-v">45<em>W</em></b></div>
</div>



<h2 id="battery"><span class="hn">01</span>Battery और Charging</h2>
<ul>
<li><strong>7,900mAh battery</strong> के लिए launch के समय सामान्य इस्तेमाल में ढाई दिन तक का अनुमान बताया गया था।</li>
<li>Music के लिए <strong>146 घंटे</strong> तक और video के लिए <strong>20+ घंटे</strong> का ज़िक्र था। असली backup screen की brightness, network और इस्तेमाल पर निर्भर करेगा।</li>
<li><strong>45W Turbo Charging</strong> के साथ 100% charge के लिए <strong>96 मिनट</strong> का अनुमान था। समय charger, तापमान और इस्तेमाल के अनुसार बदल सकता है। Box में मिलने वाले charger की पुष्टि खरीद से पहले कीजिए।</li>
<li><strong>22.5W तक wired reverse charging</strong> से आप सही cable लगाकर compatible earbuds या दूसरा phone charge कर सकते हैं।</li>
</ul>

<h2 id="display"><span class="hn">02</span>Display और Screen Quality</h2>
<ul>
<li><strong>17.53cm (6.9 इंच)</strong> के HD+ display पर video देखने और पढ़ने के लिए बड़ी screen मिलती है।</li>
<li><strong>120Hz तक AdaptiveSync</strong> के साथ refresh rate इस्तेमाल के अनुसार बदल सकता है।</li>
<li>Screen पर <strong>Corning Gorilla Glass 7i</strong> है। गिरने पर फिर भी शीशा टूट सकता है।</li>
</ul>

<h2 id="performance"><span class="hn">03</span>Performance और Processor</h2>
<ul>
<li>इसमें <strong>Snapdragon 4 Gen 5</strong> है। यह 4nm का octa-core processor है जिसकी speed 2.4GHz तक है।</li>
<li>एक साथ 10 apps चलाने या gaming का अनुभव settings और apps के हिसाब से बदल सकता है।</li>
<li><strong>6GB और 8GB RAM</strong> के विकल्प हैं। Launch के समय बताई गई <strong>16GB तक</strong> की क्षमता में Memory Extension शामिल है। यह सुविधा phone के storage का एक हिस्सा इस्तेमाल करती है।</li>
</ul>

<h2 id="camera"><span class="hn">04</span>Camera और Style</h2>
<ul>
<li>पीछे <strong>50MP main camera</strong> और सामने <strong>8MP selfie camera</strong> है। कम रोशनी में Night Mode आज़मा सकते हैं।</li>
<li>Launch में <strong>RGB ring light</strong> के 8 रंगों का ज़िक्र था। Notifications और gaming के लिए इस light की settings देखिए।</li>
</ul>

<h2 id="sound"><span class="hn">05</span>Durability और Sound</h2>
<ul>
<li><strong>300% Volume Boost</strong> का ज़िक्र launch के समय किया गया था। तेज़ शोर में आवाज़ कितनी सुनाई देगी, यह आसपास के माहौल पर निर्भर करता है।</li>
<li><strong>IP64 rating</strong> धूल और पानी के छींटों से सीमित सुरक्षा देती है। Phone को पानी में न डुबोएँ।</li>
</ul>

<h2 id="colours"><span class="hn">06</span>Colours, storage और launch के समय की कीमतें</h2>
<p>Xiaomi ने इस model में तीन रंग और दो RAM विकल्प दिए थे।</p>

<figure class="rvid">
<span><img src="/images/mw-studio-xiaomi-redmi-17.webp" alt="Redmi 17 5G के तीनों रंग — Eternal Orange, Endless Blue और Absolute Black" width="837" height="630" loading="lazy" decoding="async" /></span>
<figcaption>तीनों रंग एक साथ — Eternal Orange, Endless Blue और Absolute Black।</figcaption>
</figure>

<h3>तीन रंग</h3>
<div class="swz">
<div class="sw"><span class="sw-d" style="--a:#F2814F;--b:#BE441C"></span><b>Eternal Orange</b></div>
<div class="sw"><span class="sw-d" style="--a:#3E7BE4;--b:#152F8C"></span><b>Endless Blue</b></div>
<div class="sw"><span class="sw-d" style="--a:#4A4A52;--b:#111114"></span><b>Absolute Black</b></div>
</div>

<h3>Storage और 7 September 2026 के लेख में दर्ज कीमतें</h3>
<p>ये उस समय की कीमतें थीं। आज की खरीद के लिए दुकान से नया दाम पूछिए।</p>
<div class="tiers" data-nosnippet>
<div class="tier">
<span class="tier-k">7 Sep 2026 · Variant 1</span>
<b class="tier-s">6 GB <i>RAM</i> <s>+</s> 128 GB <i>Storage</i></b>
<span class="tier-p">₹23,999</span>
</div>
<div class="tier">
<span class="tier-k">7 Sep 2026 · Variant 2</span>
<b class="tier-s">8 GB <i>RAM</i> <s>+</s> 128 GB <i>Storage</i></b>
<span class="tier-p">₹26,999</span>
</div>
</div>
<p>कौन सा variant आपके लिए सही रहेगा — 6 GB या 8 GB — यह दुकान पर बैठकर आराम से तय कर लीजिए।</p>

<h2 id="pre-booking"><span class="hn">07</span>पुरानी pre-booking और आज की उपलब्धता</h2>
<p>September 2026 की pre-booking का ज़िक्र उस समय के launch से जुड़ा था। अपने पसंदीदा colour और RAM की आज की उपलब्धता और दाम के लिए नीचे WhatsApp पर पूछिए।</p>
<p>किश्तों पर लेना हो तो <a href="/finance">Finance की शर्तें</a> समझिए। पुराना phone देना हो तो <a href="/posts/phone-exchange-guide">exchange की प्रक्रिया</a> पढ़िए और ये चीज़ें साथ लाइए।</p>
<ul>
<li><strong>पुराना phone</strong> — उसका charger और डिब्बे का बाक़ी सामान साथ हो तो और अच्छा।</li>
<li><strong>Bill या original डिब्बा</strong> — दोनों में से जो भी हो।</li>
<li><strong>अपना Aadhaar</strong>।</li>
</ul>

<h2 id="dukaan-se"><span class="hn">08</span>दुकान से लेने पर क्या फ़र्क़ पड़ता है</h2>
<p>अगर demo उपलब्ध है, तो phone का size, वज़न और रंग देखकर चुनिए। नए phone का GST bill सँभालकर रखिए। Data transfer के लिए पहले backup ले लें। कौन-सी files और apps transfer होंगी, यह दोनों phones पर निर्भर करता है।</p>
<p>बाद में कुछ समझना हो या कोई दिक़्क़त आए, तो आमने-सामने कभी भी मिल सकते हैं, या call और message पर बात कर सकते हैं — ज़्यादा जानकारी के लिए <a href="/after-sales-support">After Sales Support</a> या <a href="/after-sales-support#warranty">warranty</a> वाला हिस्सा भी पढ़ सकते हैं।</p>
<p>हमारे परिवार का कारोबार 1973 में शुरू हुआ। 2016 में हमने Mobile World की शुरुआत की।</p>
<p><a href="/phones/redmi-17-5g">Redmi 17 5G की पूरी specifications देखिए</a> या <a href="/visit">दुकान का रास्ता और समय जानिए</a>।</p>`,
  },
  {
    slug: "phone-exchange-guide",
    kicker: "Buying Guide",
    date: "1 September 2026",
    dateISO: "2026-09-01",
    updatedISO: "2026-12-25",
    title: "Faridabad में पुराना phone exchange कैसे करें? कीमत, EMI और दस्तावेज़",
    excerpt:
      "Jawahar Colony, Faridabad में phone exchange की value कैसे तय होती है? चल रही EMI, टूटी screen, ज़रूरी documents और data backup के बारे में जानिए।",
    image: "/images/purana-aur-naya-phone-counter-par.webp",
    imageW: 1200,
    imageH: 800,
    alt: "दुकान के counter पर पुराना phone और उसके बग़ल में नया phone",
    body: `
<p><strong>Faridabad में पुराना phone exchange करना है?</strong> Mobile World, Jawahar Colony पर phone की हालत देखकर exchange value बताई जाती है। सौदा तय होने पर यह value नए phone की कीमत से कम होती है; बाकी रकम आप देते हैं। Website पर अनुमानित exchange price को पक्के दाम की तरह नहीं दिखाया जाता।</p>
<p><a href="${shop.phone.whatsapp}?text=${encodeURIComponent('नमस्ते Mobile World, phone exchange के बारे में जानना है। मेरा पुराना model: __। RAM/storage: __। हालत: __। नया phone: __। Website की exchange guide से आया हूँ।')}">अपने model के बारे में WhatsApp पर पूछिए</a> · <a href="${shop.phone.tel}">दुकान पर call कीजिए</a></p>
<p>Model, storage और phone की हालत बताने से बातचीत शुरू हो जाती है। Final exchange value phone की जाँच के बाद ही तय होगी।</p>
<h2 id="value-kaise">Value कैसे तय होती है</h2>
<p>Phone आपके सामने counter पर ही चेक होता है — screen, battery, चलने की हालत, सब। उसी हालत के हिसाब से value बनती है और वहीं बता दी जाती है।</p>
<p>इसीलिए हम website पर exchange का कोई दाम नहीं लिखते। हर phone की हालत अलग होती है, और अंदाज़े से बताया गया दाम बाद में बदलना पड़े — यह हमें ठीक नहीं लगता।</p>
<h2 id="saath-kya">साथ में क्या लाना है</h2>
<ul>
<li><strong>Bill या original डिब्बा — दोनों में से एक ज़रूरी है।</strong> दोनों में से कुछ भी न हो तो हम phone नहीं ले पाएँगे।</li>
<li><strong>अपना Aadhaar</strong> — पुराना सामान लेते समय पहचान पत्र ज़रूरी होता है।</li>
<li><strong>Original charger और बाक़ी सामान</strong> — साथ हो तो साथ रखिए, पूरा सामान होने पर हालत बेहतर मानी जाती है।</li>
</ul>
<h2 id="active-emi">पुराने phone की EMI अभी चल रही है तो क्या करें?</h2>
<p><strong>Phone exchange करने से पुराना loan अपने आप बंद नहीं होता।</strong> सबसे पहले अपने bank या finance company से बकाया रकम और transfer की शर्तें पूछिए।</p>
<ol>
<li>पता कीजिए कि exchange से पहले पूरा भुगतान, लिखित अनुमति या NOC ज़रूरी है या नहीं। जल्दी loan बंद करने पर कोई charge हो तो उसकी रकम भी पूछिए।</li>
<li>अगर phone पर finance lock है तो उसे हटाने की प्रक्रिया lender से समझिए। उसकी अनुमति और दुकान से exchange की पुष्टि मिलने तक phone अपने पास रखिए।</li>
<li>पुराने loan की बकाया रकम, exchange value और नए phone की कीमत अलग-अलग समझिए। पुराने loan के बंद होने की पुष्टि मिलने तक देय किस्तें समय पर भरते रहिए।</li>
</ol>
<p>दुकान से शुरुआती जानकारी लेने के लिए model और हालत बताना काफ़ी है। WhatsApp पर Aadhaar, loan statement, OTP या PIN न भेजें। नए phone के लिए <a href="/finance">EMI की जानकारी यहाँ देखें</a>।</p>
<h2 id="data">पहले data, फिर format</h2>
<p>दुकान पर data transfer और settings समझने में मदद मिलती है। कौन-सा data transfer हो सकेगा, यह दोनों phones, apps और backup की स्थिति पर निर्भर है। हर app या file के अपने आप transfer होने का वादा नहीं है।</p>
<ol><li>आने से पहले photos, contacts और ज़रूरी files का backup रखिए। WhatsApp और authenticator apps की transfer/backup settings भी जाँचिए।</li><li>नए phone में ज़रूरी data खुल रहा है, यह अपने सामने देखिए। Password और OTP खुद डालिए; message में मत भेजिए।</li><li>Account sign-out, device lock और reset की प्रक्रिया अपने सामने पूरी कराइए। Data की पुष्टि किए बिना पुराना phone reset मत कीजिए।</li><li>SIM और memory card निकालना न भूलिए; eSIM हो तो transfer की व्यवस्था पहले समझिए।</li></ol>
<h2 id="kaise-hoga">दुकान पर exchange के चार कदम</h2>
<ol><li>पुराना phone, bill या original box और पहचान पत्र साथ लाइए।</li><li>Phone की हालत की जाँच और बताई गई value समझिए।</li><li>नए model का आज का price, उपलब्धता और बाकी भुगतान स्पष्ट कर लीजिए।</li><li>Data और account की तैयारी पूरी करने के बाद ही पुराना phone दीजिए।</li></ol>
<h2 id="sawal">Exchange के आम सवाल</h2>
<h3>मेरे phone की कितनी value मिलेगी?</h3><p>सिर्फ़ model के नाम से पक्का दाम नहीं बताया जा सकता। Screen, battery और काम करने की हालत देखकर value तय होती है।</p>
<h3>टूटी screen या खराब phone लिया जाएगा?</h3><p>ऐसे phone की eligibility पहले दुकान से पूछिए। सभी हालत और सभी models के लिए exchange का वादा नहीं है।</p>
<h3>Bill और box दोनों नहीं हैं तो?</h3><p>दुकान के नियम के अनुसार bill या original box में से एक ज़रूरी है। दोनों में से कुछ भी न हो तो phone नहीं लिया जा सकेगा।</p>
<h3>दुकान कहाँ है और कब आ सकते हैं?</h3><p>Mobile World, Gurudwara Road, Jawahar Colony, NIT Faridabad में है। समय सुबह 10 बजे से रात 10 बजे तक; हर महीने की आख़िरी तारीख़ को छुट्टी रहती है। <a href="/visit">पूरा पता और रास्ता देखिए</a>।</p>
<h2 id="niyam">पूरे नियम कहाँ लिखे हैं</h2>
<p>Exchange, return और refund की पूरी शर्तें <a href="/returns">Return और Exchange</a> वाले page पर एक जगह लिखी हैं।</p>
<p>अपना पुराना phone लेकर आ जाइए। हालत देखकर उसी वक़्त बता देंगे कि कितनी value बनती है।</p>`,
  },
  {
    slug: "best-laptops-students",
    kicker: "Buying Guide",
    date: "1 September 2026",
    dateISO: "2026-09-01",
    title: "पढ़ाई के लिए laptop — इन चार बातों पर ध्यान दीजिए",
    excerpt:
      "Processor, RAM, storage और battery — बच्चे की पढ़ाई के लिए laptop लेते समय असल में यही चार बातें मायने रखती हैं।",
    image: "/images/laptop-for-study-and-office-a146b020.webp",
    imageW: 900,
    imageH: 900,
    alt: "पढ़ाई और office के काम आने वाला laptop",
    body: `
<p>School के project हों या college की पढ़ाई — laptop अब ज़रूरत बन चुका है। पर online पर लिखी लंबी-चौड़ी specifications देखकर ज़्यादातर लोग उलझ जाते हैं।</p>
<p>असल में देखने वाली बातें सिर्फ़ चार हैं।</p>
<h2 id="processor">Processor — laptop की जान</h2>
<p>सिर्फ़ typing, notes, presentation और internet का काम है, तो Core i3 या Ryzen 3 वाला laptop पूरा पड़ जाता है। Coding, editing या भारी software चलाना है, तो i5 या Ryzen 5 से नीचे मत जाइए।</p>
<h2 id="ram-storage">RAM और storage</h2>
<p>कम से कम 8GB RAM लीजिए। 4GB वाला laptop आज सस्ता लगता है, पर दो-तीन tab और एक software एक साथ चलते ही अटकने लगता है।</p>
<p>Storage में SSD देखिए, hard disk नहीं। 512GB SSD आजकल का ठीक-ठाक हिसाब है — laptop चालू होने में सेकंड लगते हैं, मिनट नहीं।</p>
<h2 id="battery">Battery और वज़न</h2>
<p>Laptop रोज़ बस्ते में जाएगा, इसलिए वज़न और battery दोनों देखिए। एक-डेढ़ किलो का laptop और अच्छी battery — यही रोज़ काम आती है।</p>
<h2 id="screen">Screen कैसी हो</h2>
<p>घंटों पढ़ाई करनी है तो screen ठीक होनी चाहिए। कम से कम Full HD और matte (चमक कम करने वाली) screen आँखों पर हल्की पड़ती है।</p>
<h2 id="dukaan-par">दुकान पर आकर देखना क्यों बेहतर है</h2>
<p>Keyboard कैसा लगता है, screen कितनी साफ़ है, laptop कितना गरम होता है — ये तीनों बातें photo में कभी पता नहीं चलतीं। दुकान पर आकर चलाकर देखिए, और अपने बजट और काम के हिसाब से हमसे सलाह ले लीजिए।</p>
<p>किश्तों में लेना हो तो <a href="/finance">Finance और EMI</a> वाला page पढ़ लीजिए — वहाँ पूरी शर्तें साफ़ लिखी हैं। नया laptop पहली बार चालू करके, basic settings समझाकर ही हम आपको देते हैं।</p>`,
  },
  {
    slug: "smart-tv-guide",
    kicker: "Buying Guide",
    date: "1 September 2026",
    dateISO: "2026-09-01",
    title: "Smart TV लेने से पहले — size, picture और software",
    excerpt:
      "32, 43 या 55 inch? 4K लें या Full HD? और TV का software क्यों मायने रखता है — तीनों बातें आसान भाषा में।",
    image: "/images/smart-television-on-white-4b38b4f8.webp",
    imageW: 900,
    imageH: 900,
    alt: "Smart television",
    body: `
<p>पूरे परिवार के साथ बड़ी screen पर देखने का मज़ा अलग है। पर 4K, QLED, Android, WebOS — इतने शब्द सुनकर उलझन हो जाती है। तीन बातें समझ लीजिए, बाक़ी अपने आप आसान हो जाएगा।</p>
<h2 id="size">Size — कमरे की दूरी से तय होता है</h2>
<p>TV का size कमरे के हिसाब से चुना जाता है, शौक़ से नहीं। मोटा-मोटी हिसाब यह है:</p>
<table class="spectbl">
<tbody>
<tr><th>4 से 6 फ़ीट की दूरी</th><td>32 inch</td></tr>
<tr><th>6 से 8 फ़ीट की दूरी</th><td>43 inch</td></tr>
<tr><th>8 फ़ीट से ज़्यादा</th><td>50 या 55 inch</td></tr>
</tbody>
</table>
<p>छोटे कमरे में बहुत बड़ा TV लगवाने पर आँखें थकती हैं, और बड़े कमरे में छोटा TV लेने पर बाद में अफ़सोस होता है।</p>
<h2 id="picture">Picture — 4K कब ज़रूरी है</h2>
<p>43 inch या उससे बड़ा TV ले रहे हैं तो <strong>4K</strong> ही लीजिए — इतनी बड़ी screen पर कम resolution साफ़ दिखता है। 32 inch में HD Ready या Full HD ठीक काम करता है।</p>
<h2 id="software">Software — रोज़ का फ़र्क़ यहीं पड़ता है</h2>
<p>Android या Google TV वाले set में Play Store मिलता है, यानी अपनी पसंद की app डाल सकते हैं। कुछ companies अपना ख़ुद का software देती हैं — उनमें app कम मिलती हैं, पर चलने में हल्के और तेज़ रहते हैं।</p>
<p>जो app आप रोज़ देखते हैं, वो TV में पहले से है या नहीं — दुकान पर यही एक चीज़ चेक करवा लीजिए।</p>
<h2 id="dekh-kar">देखकर लीजिए</h2>
<p>Picture और आवाज़ — दोनों photo में कभी समझ नहीं आते। दुकान पर चलाकर देखिए, अपनी आँखों से मिलाइए, फिर तय कीजिए।</p>
<p>किश्तों में लेना हो तो शर्तें <a href="/finance">Finance और EMI</a> पर लिखी हैं। TV दुकान से मिल जाएगा; घर तक पहुँचाने का इंतज़ाम भी करवा देते हैं (भाड़ा आपका), पर <strong>दीवार पर लगाने का काम हम नहीं करते</strong> — वो आपको अपनी तरफ़ से करवाना होता है।</p>`,
  },
  {
    slug: "inverter-vs-non-inverter-ac",
    kicker: "Buying Guide",
    date: "1 September 2026",
    dateISO: "2026-09-01",
    title: "Inverter AC और normal AC में फ़र्क़ क्या है?",
    excerpt:
      "नाम से लगता है कि यह घर के inverter पर चलेगा — ऐसा नहीं है। फ़र्क़ compressor का है, और उसी से बिजली का बिल तय होता है।",
    image: productImage("air-conditioners", "/images/split-air-conditioner-indoor-unit-24422a50.webp"),
    imageFit: "contain",
    imageW: 900,
    imageH: 900,
    alt: "Split और Window AC — category की सांकेतिक तस्वीर",
    body: `
<p>पहले एक ग़लतफ़हमी दूर कर लीजिए — <strong>Inverter AC का मतलब यह नहीं कि वो घर के inverter (battery) पर चलेगा।</strong> यह नाम उसके compressor की वजह से है।</p>
<h2 id="normal-ac">Normal (non-inverter) AC कैसे चलता है</h2>
<p>इसका compressor दो ही हाल जानता है — या तो पूरी ताक़त से चालू, या बिलकुल बंद। कमरा ठंडा हुआ, बंद; थोड़ी गर्मी बढ़ी, फिर पूरी ताक़त से चालू। बार-बार चालू होने में ही बिजली सबसे ज़्यादा लगती है।</p>
<h2 id="inverter-ac">Inverter AC में क्या अलग है</h2>
<p>इसका compressor गाड़ी के accelerator की तरह काम करता है। कमरा ठंडा होने पर बंद नहीं होता, बस धीमा हो जाता है। इसलिए ठंडक एक जैसी बनी रहती है, आवाज़ कम आती है और बिजली भी कम लगती है।</p>
<h2 id="kaunsa-lein">आपके लिए कौन सा ठीक रहेगा</h2>
<ul>
<li>AC दिन में सिर्फ़ दो-तीन घंटे चलता है — normal AC से भी काम चल जाता है, और वो सस्ता पड़ता है।</li>
<li>AC रात भर या रोज़ पाँच-छह घंटे से ज़्यादा चलता है — inverter ही लीजिए। शुरू में महँगा लगता है, पर बिजली के बिल में वो फ़र्क़ धीरे-धीरे वापस आ जाता है।</li>
</ul>
<p>कितनी बचत होगी, यह आपके इस्तेमाल, कमरे और बिजली की दर पर तय होता है — इसलिए कोई पक्का आँकड़ा हम नहीं लिखते।</p>
<h2 id="tonnage">Tonnage भी उतना ही ज़रूरी है</h2>
<p>Inverter हो या normal, अगर AC कमरे के हिसाब से छोटा या बड़ा है तो दोनों में दिक़्क़त आएगी। कमरे के हिसाब से सही tonnage निकालने का तरीक़ा <a href="/posts/ac-tonnage">इस guide</a> में लिखा है।</p>
<h2 id="dukaan-se">दुकान से लेने पर क्या-क्या होता है</h2>
<p>AC दुकान पर देखकर, समझकर लीजिए। घर तक पहुँचाने का इंतज़ाम हम करवा देते हैं, भाड़ा आपका होता है। <strong>AC लगाने (installation) का काम हम नहीं करते</strong> — वो brand के आदमी या अपने किसी mistri से करवाना होता है। यह बात हम पहले ही साफ़ बता देते हैं, ताकि बाद में इंतज़ार न करना पड़े।</p>`,
  },
  {
    slug: "ac-tonnage",
    kicker: "Buying Guide",
    date: "20 August 2026",
    dateISO: "2026-08-20",
    updatedISO: "2026-12-25",
    title: "कमरे के लिए AC कितने ton का लें? 12 × 14 फुट का उदाहरण",
    excerpt:
      "कमरे की लंबाई और चौड़ाई से square feet निकालें। 1, 1.5 और 2 ton की तुलना करें और जानें कि धूप व छत की ऊँचाई से ज़रूरत कैसे बदलती है।",
    image: productImage("air-conditioners", "/images/split-air-conditioner-indoor-unit-24422a50.webp"),
    imageFit: "contain",
    imageW: 1200,
    imageH: 675,
    alt: "Split और Window AC — category की सांकेतिक तस्वीर",
    body: `
<p>कमरे की ज़रूरत से बड़ी क्षमता वाला AC जल्दी-जल्दी बंद और चालू हो सकता है, जिससे नमी बनी रह सकती है। कम क्षमता वाले AC को तेज़ गर्मी में कमरा ठंडा करने में ज़्यादा समय लग सकता है।</p>
<h2 id="ton-ka-matlab">'Ton' का मतलब वज़न नहीं होता</h2>
<p>AC में ton उसके वज़न का नहीं, उसकी ठंडा करने की ताक़त (cooling capacity) का नाप है। इसलिए tonnage कमरे के हिसाब से चुना जाता है।</p>
<h2 id="hisaab">कमरे के हिसाब से tonnage</h2>
<p>लंबाई और चौड़ाई फुट में नापकर गुणा कीजिए। नीचे की तालिका से शुरुआती अंदाज़ा मिलेगा।</p>
<table class="spectbl">
<tbody>
<tr><th>120 square feet तक</th><td>1 ton</td></tr>
<tr><th>121 से 180 square feet</th><td>1.5 ton</td></tr>
<tr><th>181 से 240 square feet</th><td>2 ton</td></tr>
</tbody>
</table>
<h2 id="aur-baatein">सिर्फ़ size से बात नहीं बनती</h2>
<p>सबसे ऊपर की मंज़िल, छत या खिड़की पर सीधी धूप, ऊँची छत और एक साथ कई लोगों के बैठने से ज़रूरत बढ़ सकती है। इन बातों को बताकर cooling load का आकलन कराइए।</p>
<h2 id="room-example">12 × 14 फुट के कमरे के लिए कितने ton का AC लें?</h2>
<p>मान लीजिए आपके कमरे की लंबाई 14 फुट और चौड़ाई 12 फुट है। दोनों को गुणा करने पर <strong>14 × 12 = 168 square feet</strong> मिलता है। ऊपर की तालिका के हिसाब से शुरुआत <strong>1.5 ton</strong> से करें।</p>
<p>अब इसी नाप के दो कमरों की तुलना कीजिए। एक बीच की मंज़िल पर है और दिन में छाया रहती है। दूसरा खुली छत के ठीक नीचे है और उसमें दोपहर की धूप आती है। दूसरे कमरे के लिए क्षमता चुनने से पहले खिड़की का आकार, धूप के घंटे और छत की ऊँचाई भी बताइए। सिर्फ़ नाप देखकर दोनों के लिए एक जैसा AC तय करना मुश्किल है।</p>
<h2 id="kya-lekar-aaiye">दुकान पर क्या नाप कर लाइए</h2>
<p>कमरे की लंबाई, चौड़ाई और छत की ऊँचाई नाप कर आइए, और यह भी बता दीजिए कि कौन सी मंज़िल है और मुख्य दीवार किस दिशा में है। हम आपके सामने हिसाब लगाकर बताएँगे, अंदाज़े से नहीं।</p>
<p>Inverter और normal AC में क्या फ़र्क़ है, यह <a href="/posts/inverter-vs-non-inverter-ac">इस guide</a> में लिखा है।</p>`,
  },
  {
    slug: "new-phones",
    kicker: "ख़रीदने से पहले",
    date: "14 August 2026",
    dateISO: "2026-08-14",
    title: "नया Smartphone लेना है? पहले ये तीन बातें देख लीजिए",
    excerpt:
      "Stock हर हफ़्ते बदलता है, इसलिए model के नाम गिनाने की जगह यह समझिए कि लोग असल में किन तीन तरह के phones लेते हैं।",
    image: "/images/a-customer-collecting-a-redmi-note-17-at-mob-c8b22cc4.webp",
    imageW: 900,
    imageH: 1125,
    alt: "Mobile World पर नया phone लेते हुए एक ग्राहक",
    body: `
<p>Stock हर हफ़्ते बदलता है। इसलिए ऐसे model के नाम गिनाने का कोई फ़ायदा नहीं जो अगले हफ़्ते बदल जाएँ। इसकी जगह यह समझ लीजिए कि लोग असल में किन तीन तरह के phones में से चुनते हैं।</p>
<h2 id="pehla-phone">पहला phone या पढ़ाई के लिए</h2>
<p>पहला phone हो, या बच्चे की पढ़ाई के लिए हो — तो battery और screen डिब्बे पर छपे camera के megapixel से कहीं ज़्यादा मायने रखते हैं। जो phone पूरा दिन चल जाए और धूप में भी साफ़ दिखे, वो रोज़ ज़्यादा अच्छा लगेगा, चाहे उसका camera कितने भी megapixel का हो।</p>
<h2 id="teen-chaar-saal">तीन-चार साल चलाना है तो</h2>
<p>अगर phone तीन-चार साल चलाने का इरादा है तो processor देखिए, और यह भी कि company कितने साल software update देने का वादा कर रही है। साल तीन में phone अच्छा लगेगा या नहीं — फ़र्क़ बस यही एक बात डालती है।</p>
<h2 id="gaming">Gaming के लिए</h2>
<p>Gaming के लिए सिर्फ़ RAM मत देखिए। Processor और cooling भी उतने ही important हैं।</p>
<h2 id="haath-mein">हाथ में लेकर देखिए</h2>
<p>वज़न, पकड़ और screen की brightness — ये तीनों photo में कभी पूरी तरह समझ नहीं आते। दुकान पर आकर phone हाथ में लीजिए, camera चलाकर देखिए, फिर तय कीजिए।</p>
<h2 id="lene-ke-baad">लेने के बाद क्या-क्या होता है</h2>
<p>हर phone seal-pack, पक्के GST bill और brand की अपनी warranty के साथ मिलता है। पुराने phone का data — contacts, photos, WhatsApp — नए में डालकर ही आपको दिया जाता है।</p>
<p>Exchange में पुराना phone देना हो तो <a href="/posts/phone-exchange-guide">यह guide</a> पढ़ लीजिए, और किश्तों की शर्तें <a href="/finance">Finance और EMI</a> पर लिखी हैं।</p>
<p>Model का नाम WhatsApp कर दीजिए। चलने से पहले हम बता देंगे कि वो आज shelf पर है या नहीं।</p>`,
  },
  {
    slug: "monthly-closure",
    kicker: "Store Update",
    date: "1 August 2026",
    dateISO: "2026-08-01",
    title: "हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है",
    excerpt:
      "यानी 28, 29, 30 या 31 — जो भी उस महीने की आख़िरी हो। बाक़ी हर दिन हम 10 से 10 खुले हैं।",
    image: "/images/customers-at-the-mobile-world-counter-aa76e06b.webp",
    imageW: 800,
    imageH: 450,
    alt: "Mobile World के counter पर ग्राहक",
    body: `
<p>दुकान और आस-पास का पूरा बाज़ार हर महीने की आख़िरी तारीख़ को बंद रहता है। यानी 28, 29, 30 या 31 — जो भी उस महीने की आख़िरी तारीख़ हो।</p>
<h2 id="live-status">Website ख़ुद बता देती है</h2>
<p>इस website पर ऊपर जो live status दिखता है, वो यह ख़ुद गिन लेता है — इसलिए अगली छुट्टी की तारीख़ हमेशा सही दिखेगी।</p>
<h2 id="baaki-din">बाक़ी हर दिन</h2>
<p>साल के बाक़ी हर दिन हम सुबह 10 बजे से रात 10 बजे तक खुले रहते हैं, रविवार को भी।</p>
<h2 id="band-ke-din">बंद वाले दिन भी WhatsApp चालू रहता है</h2>
<p>शटर गिरा हो, तब भी message का जवाब मिल जाता है। किसी चीज़ का stock पूछना हो, EMI की बात करनी हो या यह जानना हो कि कल किस समय आना ठीक रहेगा — WhatsApp कर दीजिए, हम बता देंगे।</p>
<p>अगर आप ${shop.address.locality} से बाहर से आ रहे हैं तो निकलने से पहले एक message कर दीजिए। हम दोनों बातें confirm कर देंगे — दुकान खुली है, और जो चाहिए वो मौजूद है।</p>`,
  },
];

/**
 * "काम की बातें" — home page का बायाँ panel।
 *
 * Icon owner के अपने design से आए हैं (26 Aug 2026)। हर line WhatsApp
 * पर उसी विषय का सवाल खोलती है।
 */
export const helpPoints = [
  {
    icon: "/images/icon-guidance-0e26ba46.webp",
    title: "सही Product चुनने में मदद",
    body: "आपकी ज़रूरत और budget के हिसाब से सुझाव।",
    topic: "सही product चुनने",
  },
  {
    icon: "/images/icon-info-cd0b739c.webp",
    title: "पूरी जानकारी, पहले ही",
    body: "Features, Warranty और Offers — सब ख़रीदने से पहले।",
    topic: "features और warranty",
  },
  {
    icon: "/images/icon-savings-aeb79a07.webp",
    title: "पैसे की बचत, बेहतर फ़ैसला",
    body: "कौन सा model आपके काम का है और कौन सा नहीं — साफ़ बताते हैं।",
    topic: "सही Deal चुनने",
  },
];

/**
 * "आपके काम की services" — home page का दायाँ panel।
 *
 * ⚠️ Owner के design में आख़िरी line "100% Genuine — Original Products
 * की गारंटी" थी। "100%" और "गारंटी" जैसे दावे उनके अपने standard
 * (docs/BRAND-VOICE.md §4) में मना हैं, इसलिए यहाँ वही बात उस रूप में
 * लिखी है जो customer ख़ुद जाँच सके — GST Bill और Brand Warranty।
 * Icon owner का ही है।
 */
export const serviceList = [
  {
    icon: "/images/icon-repair-56383a67.webp",
    title: "Mobile Repairing",
    body: "Repairing की सुविधा भी दुकान पर है।",
    topic: "repairing",
  },
  {
    icon: "/images/icon-exchange-bc53d7d0.webp",
    title: "Exchange",
    body: "पुराने phone की value लगाकर नए के दाम में से कम।",
    topic: "पुराने phone के Exchange",
  },
  {
    icon: "/images/icon-emi-e6aad705.webp",
    title: "Card & EMI Finance",
    body: "Cards और finance दोनों पर EMI।",
    topic: "EMI",
  },
  {
    icon: "/images/icon-gst-fbdd378a.webp",
    title: "GST Bill",
    body: "हर ख़रीद पर पक्का GST Bill।",
    topic: "GST Bill",
  },
  {
    icon: "/images/icon-support-0ba4e4a1.webp",
    title: "सीधे दुकान से बात",
    body: "किसी भी जानकारी के लिए हमसे सीधे संपर्क कीजिए।",
    topic: "एक product",
  },
  {
    icon: "/images/icon-genuine-d7ae5712.webp",
    title: "Genuine Products",
    body: "Original सामान, पूरी Brand Warranty के साथ।",
    topic: "genuine products और warranty",
  },
];

/**
 * Repair, Exchange और EMI के बड़े poster — home page पर।
 * ये अभी sample हैं, owner की असली तस्वीरें बाद में आएँगी।
 */
export const serviceBanners = [
  {
    key: "repair" as const,
    src: "/images/repairing-mez-par-khula-phone-aur-auzaar.webp",
    alt: "Repairing की मेज़ पर खुला phone, screwdriver और tweezers",
    topic: "repair",
  },
  {
    key: "exchange" as const,
    src: "/images/purana-aur-naya-phone-counter-par.webp",
    alt: "पुराना phone और नया phone — counter पर साथ रखे हुए",
    topic: "पुराने phone के Exchange",
  },
  {
    key: "emi" as const,
    src: "/images/card-machine-dukaan-ke-counter-par.webp",
    alt: "दुकान के counter पर card वाली machine और एक card",
    topic: "EMI",
  },
];
