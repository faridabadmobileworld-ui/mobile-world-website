// Frozen observations for this article. A shop URL can change after a check.
const sources = {
  "x300": "https://vivonewsroom.in/press-release/vivo-unveils-x300-fe-launches-with-zeiss-telephoto-extender-gen-2-and-snapdragon-8-gen-5/",
  "x300Sale": "https://vivonewsroom.in/press-release/vivos-latest-compact-flagship-x300-fe-goes-on-sale-with-exciting-launch-offers/",
  "x300Base": "https://shop.vivo.com/in/product/10349?skuId=19432",
  "x300Plus": "https://shop.vivo.com/in/product/10349?skuId=19435",
  "aiplus0": "https://www.newsvoir.com/release/ai-smartphone-nova-2-goes-on-sale-on-flipkart-starting-april-14-35307.html",
  "aiplus1": "https://www.newsvoir.com/release/price-reset-hits-ai-smartphone-lineup-36543.html",
  "aiplus2": "https://www.newsvoir.com/release/ai-smartphone-brings-forward-november-15-price-hike-to-november-11-now-is-the-best-time-to-buy-37360.html",
  "aiplus3": "https://www.newsvoir.com/release/ai-smartphone-unveils-pulse-2-at-5999-with-50mp-ai-camera-with-the-slimmest-6000mah-battery-in-this-category-sale-from-11th-march-at-12-pm-34814.html/",
  "apple0": "https://www.apple.com/in/newsroom/2026/03/apple-introduces-iphone-17e/",
  "apple1": "https://www.apple.com/in/shop/buy-iphone/iphone-17e",
  "apple2": "https://www.apple.com/in/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/",
  "apple3": "https://www.apple.com/in/shop/buy-mac",
  "apple4": "https://www.apple.com/in/newsroom/2026/03/say-hello-to-macbook-neo/",
  "apple5": "https://www.apple.com/in/newsroom/2026/09/apple-unveils-iphone-duo/",
  "apple6": "https://www.apple.com/in/shop/buy-iphone/iphone-duo",
  "apple7": "https://www.apple.com/in/shop/buy-iphone/iphone-18-pro/6.9%22-display-256gb-black",
  "apple8": "https://www.apple.com/in/shop/buy-iphone/iphone-18-pro/6.3%22-display-256gb-black",
  "vivo0": "https://vivonewsroom.in/press-release/vivo-x200t-launches-in-india-zeiss-imaging-excellence-meets-everyday-flagship-performance/",
  "vivo1": "https://vivonewsroom.in/press-release/vivos-all-rounder-flagship-x200t-goes-on-sale-with-exciting-offers-cashbacks-bank-discounts-and-emi-options/",
  "vivo2": "https://shop.vivo.com/in/product/10332",
  "vivo3": "https://shop.vivo.com/in/product/10332?skuId=19332",
  "vivo4": "https://vivonewsroom.in/press-release/vivo-unveils-v70-v70-elite-featuring-elevated-design-flagship-performance-50mp-zeiss-telephoto-camera-and-ai-imaging-starting-inr-45999/",
  "vivo5": "https://vivonewsroom.in/press-release/vivo-v70-and-v70-elite-go-on-sale-with-exciting-launch-offers-cashback-benefits-bank-discounts-and-emi-options/",
  "vivo6": "https://shop.vivo.com/in/product/10335",
  "vivo7": "https://shop.vivo.com/in/product/10335?skuId=19364",
  "vivo8": "https://shop.vivo.com/in/product/10337",
  "vivo9": "https://shop.vivo.com/in/product/10337?skuId=19378",
  "vivo10": "https://vivonewsroom.in/press-release/vivo-unveils-v70-fe-with-200mp-ultra-clear-imaging-advanced-ai-photography-suite-vivos-first-darkness-glow-technology1-starting-inr-37999/",
  "vivo11": "https://vivonewsroom.in/press-release/vivo-v70-fe-200mp-imaging-power-meets-premium-design-now-available-with-exclusive-offers/",
  "vivo12": "https://shop.vivo.com/in/product/10343",
  "vivo13": "https://vivonewsroom.in/press-release/vivo-launches-t5-with-powerful-performance-premium-design-and-intelligent-ai-experiences-starting-inr-34999/",
  "vivo14": "https://shop.vivo.com/in/product/10366",
  "vivo15": "https://vivonewsroom.in/press-release/vivo-unveils-v80-making-everyday-content-creation-more-cinematic-with-4k-cinematic-video1-zeiss-co-engineered-imaging-system5-and-ai-styles/",
  "vivo16": "https://vivonewsroom.in/press-release/vivo-v80-with-4k-cinematic-video1-zeiss-co-engineered-imaging5-and-ai-creativity15-now-on-sale/",
  "vivo17": "https://shop.vivo.com/in/product/10373",
  "vivo18": "https://shop.vivo.com/in/product/10373?skuId=19585",
  "samsung0": "https://news.samsung.com/in/samsung-india-launches-its-most-advanced-ai-phone-the-galaxy-s26-series-pre-order-now-for-exciting-offers",
  "samsung1": "https://news.samsung.com/in/samsung-announces-early-deliveries-of-galaxy-s26-series-in-india",
  "samsung2": "https://news.samsung.com/in/samsung-launches-galaxy-book6-in-india-with-cutting-edge-performance-and-ai-driven-productivity",
  "samsung3": "https://news.samsung.com/in/samsung-showcases-p9-and-p7-ssds-featuring-usb4-at-gamescom-2026",
  "samsung4": "https://news.samsung.com/in/samsung-makes-its-ai-enabled-laptop-series-more-accessible-with-the-latest-additions-to-its-galaxy-book6-lineup-in-india",
  "xiaomi0": "https://www.youtube.com/watch?v=vaO8r-303gY",
  "xiaomi1": "https://store.mi.com/in/products/448-0-10-0-0-0-1",
  "redmi0": "https://www.youtube.com/watch?v=Y5TABksEvng",
  "redmi1": "https://www.youtube.com/watch?v=mdZvSctClsM",
  "redmi2": "https://store.mi.com/in/products/448-0-0-0-0",
  "oppo0": "https://www.oppo.com/in/newsroom/press/oppo-india-launches-all-new-reno-15-series/",
  "oppo1": "https://www.oppo.com/in/newsroom/press/oppo-india-elevates-photography-reno-16-series-aipotraitcamera/",
  "oppo2": "https://www.oppo.com/in/articles/reno16-series/reno16-details/",
  "oppo3": "https://www.oppo.com/in/articles/reno16-series/reno16c-details/",
  "google0": "https://blog.google/intl/en-in/products/hardware/pixel-10a-everything-you-need-at-a-price-youll-love/",
  "google1": "https://store.google.com/in/config/pixel_10a?hl=en-IN&sku=_pixel_10a_lavender_256gb_unlocked",
  "google2": "https://blog.google/intl/en-in/products/hardware/the-pixel-11-series-your-most-personal-pixel-yet/",
  "google3": "https://store.google.com/in/config/pixel_11?hl=en-IN&sku=_pixel_11_frost_256gb_unlocked",
  "google4": "https://store.google.com/in/config/pixel_11_pro?hl=en-IN",
  "google5": "https://store.google.com/in/config/pixel_10_pro?hl=en-IN",
  "sony0": "https://www.sony.co.in/microsite/di-leaflet/feb2026.pdf#page=11",
  "sony1": "https://www.sony.co.in/microsite/di-leaflet/apr2026.pdf#page=11",
  "sony2": "https://www.sony.co.in/electronics/sd-cards/sf-gt-series/specifications",
  "asus0": "https://www.asus.com/in/news/asus-launches-zenbook-14-with-ceraluminum-three-distinctive-colours-and-ai-powered-performance/",
  "asus1": "https://in.store.asus.com/asus-zenbook-14-ux3480ka-amd-ryzen-ai-laptop.html",
  "motorola0": "https://www.businesswireindia.com/motorola-announces-unbeatable-republic-day-deals-motorola-edge-60-pro-edge-60-fusion-moto-g96-5g-moto-g67-power-moto-g57-power-more-as-flipkart-republic-day-sale-begins-today-98418.html",
  "motorola1": "https://www.businesswireindia.com/motorola-elevates-the-flagship-segment-in-india-with-motorola-signature-featuring-one-of-the-world%27s-best-cameras-certified-by-dxomark-india%27s-first-24x7-privilege-services-with-signature-club-luxurious-finishes-and-98533.html",
  "motorola2": "https://www.businesswireindia.com/motorola-announces-bigbillionmotodeals-as-part-of-its-it%27s-the-time-to-moto-campaign-bringing-unbeatable-festive-offers-on-its-latest-smartphones-during-flipkart%27s-big-billion-days-sale-2026-now-live-since-september-101929.html",
  "motorola3": "https://www.businesswireindia.com/motorola-sets-a-new-flagship-standard-with-launch-of-motorola-signature-27-featuring-its-most-advanced-camera-system-next-generation-agentic-ai-via-gemini-intelligence-and-the-brightest-display-available-in-a-smartphon-103086.html",
  "nothing0": "https://nothing.community/d/53744",
  "nothing1": "https://nothing.community/d/53745",
  "oneplus0": "https://www.oneplus.in/launch/oneplus-nord-6",
  "oneplus1": "https://www.oneplus.in/launch/oneplus-15r",
  "realme0": "https://www.youtube.com/watch?v=VeScRhMa7wk",
  "realme1": "https://event.realme.com/in/realme-christmas-sale-2026",
  "iqoo0": "https://community.iqoo.com/in/thread/141931",
  "iqoo1": "https://community.iqoo.com/in/thread/185566",
  "iqoo2": "https://shop.iqoo.com/in/product/2068",
  "iqoo3": "https://shop.iqoo.com/in/product/2068?skuId=8421",
  "poco0": "https://www.youtube.com/watch?v=TMi6E34dKSE",
  "infinix0": "https://www.youtube.com/watch?v=7E2x_DJ36EA",
  "infinix1": "https://infinixmobiles.in/products/launch-note-60-pro",
  "tecno0": "https://bizwireexpress.com/showstorybwi.php?storyid=53381",
  "tecno1": "https://www.bizwireexpress.com/showstorybwi.php?storyid=54681",
  "lava0": "https://www.youtube.com/watch?v=3BhwftKkryg",
  "lava1": "https://www.youtube.com/watch?v=9tvof9P7_GM",
  "lava2": "https://www.newsvoir.com/release/lava-expands-bold-series-with-the-launch-of-bold-n4-pro-5g-on-amazon-36826.html",
  "mivi0": "https://www.youtube.com/watch?v=vTiOX7R1gcE",
  "hmd0": "https://www.hmd.com/en_in/hmd-rise-4g",
  "nokia0": "https://www.hmd.com/en_in/nokia-210-4g"
} as const;

const kinds = {
  launch: "घोषणा", price: "दर्ज भाव", starting: "शुरुआती दाम", offer: "ऑफ़र",
  announce: "घोषणा", sale: "पहली बिक्री", promo: "शुरुआती ऑफ़र",
  archived: "सहेजा भाव", previous: "सूची में पुराना", revised: "इस दिन से",
  until: "इस दिन तक", listed: "कंपनी की सूची", mrp: "MRP", srp: "SRP",
};
type Point = [date: string, rupees: number, kind: keyof typeof kinds, source: keyof typeof sources, note?: string];
type Brand = { brand: string; hint: string; note?: string; rows: [model: string, variant: string, observations: Point[]][] };

const history: Brand[] = [
  { brand: "Ai+", hint: "Nova 2, Pulse 2, NovaFlip", note: "22 अगस्त की सूची में कंपनी ने पुराना और नया भाव साथ छापा था। नवंबर की सूची में कुछ पुराने भाव अगस्त के नए भाव से भी कम हैं। बीच का बदलाव कब और किन शर्तों पर हुआ, इसकी पूरी जानकारी नहीं है।", rows: [
    ["Nova 2 5G", "4 GB + 64 GB", [
      ["2026-04-14", 8999, "launch", "aiplus0", "पहली बिक्री के लिए कंपनी का घोषित भाव।"],
      ["2026-08-22", 12999, "previous", "aiplus1"],
      ["2026-08-22", 13999, "revised", "aiplus1"],
      ["2026-11-10", 11999, "until", "aiplus2"],
      ["2026-11-11", 13999, "revised", "aiplus2"]
    ]],
    ["Nova 2 5G", "6 GB + 128 GB", [
      ["2026-04-14", 10999, "launch", "aiplus0", "पहली बिक्री के लिए कंपनी का घोषित भाव।"],
      ["2026-08-22", 14999, "previous", "aiplus1"],
      ["2026-08-22", 15999, "revised", "aiplus1"],
      ["2026-11-10", 13999, "until", "aiplus2"],
      ["2026-11-11", 14999, "revised", "aiplus2"]
    ]],
    ["Pulse 2", "4 GB + 64 GB", [
      ["2026-03-11", 5999, "offer", "aiplus3", "11 मार्च की पहली बिक्री में सिर्फ़ 24 घंटे की विशेष पेशकश।"],
      ["2026-08-22", 9999, "previous", "aiplus1"],
      ["2026-08-22", 10999, "revised", "aiplus1"],
      ["2026-11-10", 8999, "until", "aiplus2"],
      ["2026-11-11", 10999, "revised", "aiplus2"]
    ]],
    ["Pulse 2", "6 GB + 128 GB", [
      ["2026-03-11", 7999, "offer", "aiplus3", "11 मार्च की पहली बिक्री में सिर्फ़ 24 घंटे की विशेष पेशकश।"],
      ["2026-08-22", 11999, "previous", "aiplus1"],
      ["2026-08-22", 11999, "revised", "aiplus1"],
      ["2026-11-10", 10999, "until", "aiplus2"],
      ["2026-11-11", 11999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Ultra 5G", "8 GB + 128 GB", [
      ["2026-08-22", 20999, "previous", "aiplus1"],
      ["2026-08-22", 22999, "revised", "aiplus1"],
      ["2026-11-10", 19999, "until", "aiplus2"],
      ["2026-11-11", 22999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Neo 5G", "4 GB + 128 GB", [
      ["2026-08-22", 14999, "previous", "aiplus1"],
      ["2026-08-22", 15999, "revised", "aiplus1"],
      ["2026-11-10", 12999, "until", "aiplus2"],
      ["2026-11-11", 15999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Pro 5G", "8 GB + 128 GB", [
      ["2026-08-22", 17999, "previous", "aiplus1"],
      ["2026-08-22", 19999, "revised", "aiplus1"],
      ["2026-11-10", 17999, "until", "aiplus2"],
      ["2026-11-11", 19999, "revised", "aiplus2"]
    ]],
    ["NovaFlip 5G", "8 GB + 256 GB", [
      ["2026-11-10", 49999, "until", "aiplus2"],
      ["2026-11-11", 49999, "revised", "aiplus2"]
    ]],
    ["Pulse 2 FE", "4 GB + 64 GB", [
      ["2026-11-10", 8999, "until", "aiplus2"],
      ["2026-11-11", 10999, "revised", "aiplus2"]
    ]],
    ["Pulse 2", "4 GB + 128 GB", [
      ["2026-08-22", 10999, "previous", "aiplus1"],
      ["2026-08-22", 11499, "revised", "aiplus1"],
      ["2026-11-10", 9999, "until", "aiplus2"],
      ["2026-11-11", 11499, "revised", "aiplus2"]
    ]],
    ["Nova 2 5G", "4 GB + 128 GB", [
      ["2026-08-22", 13999, "previous", "aiplus1"],
      ["2026-08-22", 14999, "revised", "aiplus1"],
      ["2026-11-10", 12999, "until", "aiplus2"],
      ["2026-11-11", 14499, "revised", "aiplus2"]
    ]],
    ["Nova 2 Neo 5G", "4 GB + 64 GB", [
      ["2026-08-22", 13999, "previous", "aiplus1"],
      ["2026-08-22", 14999, "revised", "aiplus1"],
      ["2026-11-10", 12499, "until", "aiplus2"],
      ["2026-11-11", 14999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Neo 5G", "6 GB + 128 GB", [
      ["2026-08-22", 15999, "previous", "aiplus1"],
      ["2026-08-22", 16999, "revised", "aiplus1"],
      ["2026-11-10", 14999, "until", "aiplus2"],
      ["2026-11-11", 16999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Pro 5G", "6 GB + 128 GB", [
      ["2026-08-22", 15999, "previous", "aiplus1"],
      ["2026-08-22", 17999, "revised", "aiplus1"],
      ["2026-11-10", 16999, "until", "aiplus2"],
      ["2026-11-11", 17999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Ultra 5G", "6 GB + 128 GB", [
      ["2026-08-22", 18999, "previous", "aiplus1"],
      ["2026-08-22", 20999, "revised", "aiplus1"],
      ["2026-11-10", 18999, "until", "aiplus2"],
      ["2026-11-11", 20999, "revised", "aiplus2"]
    ]],
    ["Nova 2 Power 5G", "6 GB + 128 GB", [
      ["2026-11-10", 15999, "until", "aiplus2", "बैंक ऑफ़र सहित।"],
      ["2026-11-11", 16999, "revised", "aiplus2", "बैंक ऑफ़र सहित।"]
    ]],
    ["Nova 2 Power 5G", "8 GB + 128 GB", [
      ["2026-11-10", 16999, "until", "aiplus2", "बैंक ऑफ़र सहित।"],
      ["2026-11-11", 18999, "revised", "aiplus2", "बैंक ऑफ़र सहित।"]
    ]]
  ] },
  { brand: "Apple", hint: "iPhone, MacBook", note: "iPhone में Storage का विकल्प मिलाएँ। MacBook के आँकड़े सीरीज़ की शुरुआती कीमतें हैं।", rows: [
    ["iPhone 17e", "256 GB", [
      ["2026-03-02", 64900, "launch", "apple0", "घोषणा 2 मार्च को हुई। बिक्री 11 मार्च से शुरू हुई।"],
      ["2026-12-30", 79900, "price", "apple1", "Apple India Store पर 256 GB का दाम, Cashback से पहले।"]
    ]],
    ["MacBook Air", "शुरुआती कीमत", [
      ["2026-03-03", 119900, "starting", "apple2", "M5 मॉडल। शिक्षा की छूट अलग।"],
      ["2026-12-30", 149900, "starting", "apple3", "पूरी Air सीरीज़ का शुरुआती दाम।"]
    ]],
    ["MacBook Neo", "शुरुआती कीमत", [
      ["2026-03-04", 69900, "starting", "apple4", "आम ख़रीदार की शुरुआती कीमत। शिक्षा वाली छूट अलग है।"],
      ["2026-12-30", 79900, "starting", "apple3", "सामान्य शुरुआती दाम।"]
    ]],
    ["iPhone Duo", "256 GB", [
      ["2026-09-09", 299900, "launch", "apple5", "256 GB की शुरुआती घोषित कीमत।"],
      ["2026-12-30", 299900, "price", "apple6", "Apple India Store के दोनों रंगों का भाव।"]
    ]],
    ["iPhone 18 Pro Max", "256 GB", [
      ["2026-11-25", 179900, "archived", "apple7", "Black"],
      ["2026-12-30", 179900, "price", "apple7", "Black"]
    ]],
    ["iPhone 18 Pro", "256 GB", [
      ["2026-11-25", 164900, "archived", "apple8", "Black"],
      ["2026-12-30", 164900, "price", "apple8", "Black"]
    ]]
  ] },
  { brand: "vivo", hint: "X200T, X300 FE, V70, T5, V80", note: "जिन विकल्पों के साथ स्टॉक ख़त्म होने का ज़िक्र है, वहाँ रकम सिर्फ़ सूची में दिखी थी।", rows: [
    ["X200T", "12 GB + 256 GB", [
      ["2026-01-27", 59999, "launch", "vivo0", "टैक्स सहित।"],
      ["2026-02-03", 59999, "sale", "vivo1"],
      ["2026-12-30", 59999, "price", "vivo2", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["X200T", "12 GB + 512 GB", [
      ["2026-01-27", 69999, "launch", "vivo0", "टैक्स सहित।"],
      ["2026-02-03", 69999, "sale", "vivo1"],
      ["2026-12-30", 69999, "price", "vivo3", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["V70", "8 GB + 256 GB", [
      ["2026-02-19", 45999, "launch", "vivo4", "टैक्स सहित।"],
      ["2026-02-26", 45999, "sale", "vivo5"],
      ["2026-12-30", 59999, "price", "vivo6", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["V70", "12 GB + 256 GB", [
      ["2026-02-19", 49999, "launch", "vivo4", "टैक्स सहित।"],
      ["2026-02-26", 49999, "sale", "vivo5"],
      ["2026-12-30", 64999, "price", "vivo7", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["V70 Elite", "8 GB + 256 GB", [
      ["2026-02-19", 51999, "launch", "vivo4", "टैक्स सहित।"],
      ["2026-02-26", 51999, "sale", "vivo5"],
      ["2026-12-30", 66999, "price", "vivo8", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["V70 Elite", "12 GB + 256 GB", [
      ["2026-02-19", 56999, "launch", "vivo4", "टैक्स सहित।"],
      ["2026-02-26", 56999, "sale", "vivo5"],
      ["2026-12-30", 71999, "price", "vivo9", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["V70 Elite", "12 GB + 512 GB", [
      ["2026-02-19", 61999, "launch", "vivo4", "टैक्स सहित।"],
      ["2026-02-26", 61999, "sale", "vivo5"]
    ]],
    ["V70 FE", "8 GB + 128 GB", [
      ["2026-04-02", 37999, "launch", "vivo10", "टैक्स सहित।"],
      ["2026-04-09", 37999, "sale", "vivo11"],
      ["2026-12-30", 44999, "price", "vivo12", "यह विकल्प स्टॉक में नहीं दिखा।"]
    ]],
    ["X300 FE", "12 GB + 256 GB", [
      ["2026-05-06", 79999, "launch", "x300"],
      ["2026-05-14", 79999, "sale", "x300Sale"],
      ["2026-12-30", 94999, "price", "x300Base", "Noir Black, स्टॉक में नहीं दिखा।"]
    ]],
    ["X300 FE", "12 GB + 512 GB", [
      ["2026-05-06", 89999, "launch", "x300"],
      ["2026-05-14", 89999, "sale", "x300Sale"],
      ["2026-12-30", 99999, "price", "x300Plus", "Noir Black, स्टॉक में नहीं दिखा।"]
    ]],
    ["T5 5G", "12 GB + 256 GB", [
      ["2026-09-02", 49999, "launch", "vivo13", "टैक्स सहित।"],
      ["2026-12-30", 49999, "price", "vivo14", "कंपनी के ऑनलाइन स्टोर पर जाँच के समय दर्ज भाव।"]
    ]],
    ["V80", "8 GB + 256 GB", [
      ["2026-10-06", 69999, "launch", "vivo15", "कंपनी की घोषणा, सभी टैक्स शामिल।"],
      ["2026-10-13", 69999, "sale", "vivo16"],
      ["2026-12-30", 69999, "price", "vivo17", "Stellar Black का ऑनलाइन स्टोर पर दर्ज भाव।"]
    ]],
    ["V80", "8 GB + 128 GB", [
      ["2026-11-25", 62999, "archived", "vivo18", "Sunrise Anthem"],
      ["2026-12-30", 62999, "price", "vivo18", "Sunrise Anthem"]
    ]]
  ] },
  { brand: "Samsung", hint: "Galaxy S26, Book6, P7, P9", note: "Galaxy S26 के लिए फ़रवरी और मार्च के दाम मिले। मार्च और दिसंबर के Galaxy Book6 में Processor अलग हैं। P7 और P9 बाहर से लगने वाली SSD हैं।", rows: [
    ["Galaxy S26", "12 GB + 256 GB", [
      ["2026-02-26", 87999, "launch", "samsung0", "Samsung India की शुरुआती कीमत।"],
      ["2026-03-06", 87999, "starting", "samsung1", "मार्च के बाद इसी विकल्प का भाव नहीं मिला।"]
    ]],
    ["Galaxy S26+", "12 GB + 256 GB", [
      ["2026-02-26", 119999, "launch", "samsung0", "Samsung India की शुरुआती कीमत।"],
      ["2026-03-06", 119999, "starting", "samsung1", "मार्च के बाद इसी विकल्प का भाव नहीं मिला।"]
    ]],
    ["Galaxy S26 Ultra", "12 GB + 256 GB", [
      ["2026-02-26", 139999, "launch", "samsung0", "Samsung India की शुरुआती कीमत।"],
      ["2026-03-06", 139999, "starting", "samsung1", "मार्च के बाद इसी विकल्प का भाव नहीं मिला।"]
    ]],
    ["Galaxy Book6", "Intel Core Ultra", [
      ["2026-03-27", 127990, "starting", "samsung2"]
    ]],
    ["Galaxy Book6 Pro", "Intel Core Ultra", [
      ["2026-03-27", 178990, "starting", "samsung2"]
    ]],
    ["Galaxy Book6 Ultra", "Intel Core Ultra", [
      ["2026-03-27", 242990, "starting", "samsung2"]
    ]],
    ["P7 Portable SSD", "1 TB · USB4", [
      ["2026-08-27", 27839, "launch", "samsung3"]
    ]],
    ["P7 Portable SSD", "2 TB · USB4", [
      ["2026-08-27", 52799, "launch", "samsung3"]
    ]],
    ["P7 Portable SSD", "4 TB · USB4", [
      ["2026-08-27", 110399, "launch", "samsung3"]
    ]],
    ["P7 Portable SSD", "8 TB · USB4", [
      ["2026-08-27", 219839, "launch", "samsung3"]
    ]],
    ["P9 Portable SSD", "1 TB · USB4", [
      ["2026-08-27", 32639, "launch", "samsung3"]
    ]],
    ["P9 Portable SSD", "2 TB · USB4", [
      ["2026-08-27", 62399, "launch", "samsung3"]
    ]],
    ["P9 Portable SSD", "4 TB · USB4", [
      ["2026-08-27", 129599, "launch", "samsung3"]
    ]],
    ["P9 Portable SSD", "8 TB · USB4", [
      ["2026-08-27", 259199, "launch", "samsung3"]
    ]],
    ["Galaxy Book6 14″", "Core 3 304 · 8 GB + 256 GB", [
      ["2026-12-01", 74990, "promo", "samsung4", "GST सहित, बिक्री शुरू होने पर।"]
    ]],
    ["Galaxy Book6 14″", "Core 5 315 · 8 GB + 512 GB", [
      ["2026-12-01", 88990, "promo", "samsung4", "GST सहित, बिक्री शुरू होने पर।"]
    ]],
    ["Galaxy Book6 14″", "Core 5 315 · 16 GB + 512 GB", [
      ["2026-12-01", 100990, "promo", "samsung4", "GST सहित, बिक्री शुरू होने पर।"]
    ]]
  ] },
  { brand: "Xiaomi", hint: "17T, 17 Ultra", note: "जून के विज्ञापन में शर्तों के साथ शुरुआती भाव है। नवंबर और दिसंबर के विकल्प साथ पढ़ें।", rows: [
    ["17T", "शुरुआती ऑफ़र और 12 GB + 256 GB", [
      ["2026-06-08", 54999, "promo", "xiaomi0", "कंपनी के प्रचार में शर्तों के साथ शुरुआती दाम। बिक्री 10 जून से। क्षमता स्पष्ट नहीं।"],
      ["2026-11-24", 69999, "archived", "xiaomi1", "Violet"],
      ["2026-12-30", 69999, "price", "xiaomi1", "Violet"]
    ]],
    ["17 Ultra", "16 GB + 512 GB", [
      ["2026-11-24", 139999, "archived", "xiaomi1", "White"],
      ["2026-12-30", 139999, "price", "xiaomi1", "White, स्टॉक में नहीं दिखा।"]
    ]]
  ] },
  { brand: "Redmi", hint: "15A, 17, 17C, Note 15 और 17", note: "जनवरी और मार्च के विज्ञापनों वाले मॉडल साल के आख़िर की Note 17 सीरीज़ से अलग हैं।", rows: [
    ["Note 15 5G", "शुरुआती दाम", [
      ["2026-01-08", 19999, "promo", "redmi0", "Redmi India का प्रचार, शर्तें लागू। मॉडल की RAM और Storage का ज़िक्र नहीं।"]
    ]],
    ["15A 5G", "शुरुआती ऑफ़र और 4 GB + 64 GB", [
      ["2026-03-26", 12999, "offer", "redmi1", "कंपनी के प्रचार में सीमित अवधि की शुरुआती पेशकश। बिक्री 3 अप्रैल से। क्षमता स्पष्ट नहीं।"],
      ["2026-12-30", 18499, "price", "redmi2", "Awesome Blue, 4 GB + 64 GB।"]
    ]],
    ["Note 17 Pro Max 5G", "8 GB + 256 GB", [
      ["2026-11-24", 52999, "archived", "xiaomi1", "Secret Sunrise"],
      ["2026-12-30", 52999, "price", "xiaomi1", "Secret Sunrise"]
    ]],
    ["Note 17 Pro 5G", "8 GB + 128 GB", [
      ["2026-11-24", 40999, "archived", "xiaomi1", "Cloud Blue"],
      ["2026-12-30", 40999, "price", "xiaomi1", "Cloud Blue"]
    ]],
    ["Note 17 5G", "6 GB + 128 GB", [
      ["2026-11-24", 30999, "archived", "xiaomi1", "Arctic Blue"],
      ["2026-12-30", 30999, "price", "xiaomi1", "Arctic Blue"]
    ]],
    ["17 5G", "6 GB + 128 GB", [
      ["2026-11-24", 25999, "archived", "xiaomi1", "Eternal Orange"],
      ["2026-12-30", 25999, "price", "xiaomi1", "Eternal Orange"]
    ]],
    ["17C 5G", "4 GB + 128 GB", [
      ["2026-11-24", 21999, "archived", "xiaomi1", "Coffee Brew"],
      ["2026-12-30", 21999, "price", "xiaomi1", "Coffee Brew"]
    ]]
  ] },
  { brand: "OPPO", hint: "Reno15 और Reno16", note: "एक सीरीज़ की तुलना उसी मॉडल, RAM और Storage से करें। Reno16 की पाँचों जोड़ियों का फ़र्क आगे भी दिया है।", rows: [
    ["Reno15", "8 GB + 256 GB", [
      ["2026-01-08", 45999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15", "12 GB + 256 GB", [
      ["2026-01-08", 48999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15", "12 GB + 512 GB", [
      ["2026-01-08", 53999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15 Pro", "12 GB + 256 GB", [
      ["2026-01-08", 67999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15 Pro", "12 GB + 512 GB", [
      ["2026-01-08", 72999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15 Pro Mini", "12 GB + 256 GB", [
      ["2026-01-08", 59999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15 Pro Mini", "12 GB + 512 GB", [
      ["2026-01-08", 64999, "launch", "oppo0", "बिक्री 13 जनवरी से।"]
    ]],
    ["Reno15c", "8 GB + 256 GB", [
      ["2026-01-08", 34999, "launch", "oppo0", "बिक्री 2 फ़रवरी से।"]
    ]],
    ["Reno15c", "12 GB + 256 GB", [
      ["2026-01-08", 37999, "launch", "oppo0", "बिक्री 2 फ़रवरी से।"]
    ]],
    ["Reno16 5G", "8 GB + 256 GB", [
      ["2026-07-02", 61999, "launch", "oppo1"],
      ["2026-12-01", 72999, "listed", "oppo2", "टैक्स सहित, बैंक की छूट से पहले।"]
    ]],
    ["Reno16 5G", "12 GB + 256 GB", [
      ["2026-07-02", 67999, "launch", "oppo1"],
      ["2026-12-01", 79999, "listed", "oppo2", "टैक्स सहित, बैंक की छूट से पहले।"]
    ]],
    ["Reno16c 5G", "8 GB + 128 GB", [
      ["2026-07-02", 46999, "launch", "oppo1"],
      ["2026-12-01", 52999, "listed", "oppo3", "टैक्स सहित, बैंक की छूट से पहले।"]
    ]],
    ["Reno16c 5G", "8 GB + 256 GB", [
      ["2026-07-02", 49999, "launch", "oppo1"],
      ["2026-12-01", 57999, "listed", "oppo3", "टैक्स सहित, बैंक की छूट से पहले।"]
    ]],
    ["Reno16c 5G", "12 GB + 256 GB", [
      ["2026-07-02", 55999, "launch", "oppo1"],
      ["2026-12-01", 62999, "listed", "oppo3", "टैक्स सहित, बैंक की छूट से पहले।"]
    ]]
  ] },
  { brand: "Google", hint: "Pixel 10a, 10 Pro, 11", note: "Pixel 10a के फ़रवरी वाले ऐलान में Storage नहीं लिखी थी। Pixel 11 के शुरुआती दामों पर बैंक की छूट अलग थी।", rows: [
    ["Pixel 10a", "शुरुआती भाव और 256 GB", [
      ["2026-02-18", 49999, "starting", "google0", "6 मार्च से बिक्री। घोषणा में क्षमता अलग से दर्ज नहीं है।"],
      ["2026-12-30", 55999, "price", "google1", "Google Store India पर 256 GB का भाव।"]
    ]],
    ["Pixel 11", "शुरुआती कीमत", [
      ["2026-08-12", 89999, "starting", "google2", "भारत में शुरुआती कीमत। बिक्री 20 अगस्त से।"],
      ["2026-12-30", 89999, "starting", "google3", "Google Store India पर शुरुआती कीमत, Cashback से पहले।"]
    ]],
    ["Pixel 11 Pro", "शुरुआती कीमत", [
      ["2026-08-12", 119999, "starting", "google2", "भारत में शुरुआती कीमत। बिक्री 20 अगस्त से।"],
      ["2026-12-30", 119999, "starting", "google4", "Google Store India पर शुरुआती कीमत, Cashback से पहले।"]
    ]],
    ["Pixel 11 Pro XL", "शुरुआती कीमत", [
      ["2026-08-12", 134999, "starting", "google2", "भारत में शुरुआती कीमत। बिक्री 20 अगस्त से।"],
      ["2026-12-30", 134999, "starting", "google4", "Google Store India पर शुरुआती कीमत, Cashback से पहले।"]
    ]],
    ["Pixel 10 Pro", "256 GB", [
      ["2026-11-25", 109999, "archived", "google5"],
      ["2026-12-30", 109999, "price", "google5"]
    ]],
    ["Pixel 10 Pro XL", "256 GB", [
      ["2026-11-25", 124999, "archived", "google5"],
      ["2026-12-30", 124999, "price", "google5"]
    ]]
  ] },
  { brand: "Sony", hint: "कैमरे के SD Cards", note: "ये अधिकतम खुदरा कीमतें हैं। पुस्तिकाओं में महीना दिया गया है। किसी बदलाव के लिए दिन तय नहीं है।", rows: [
    ["SF-G64T", "SD Card · 64 GB", [
      ["2026-02", 14340, "mrp", "sony0"],
      ["2026-04", 22290, "mrp", "sony1"],
      ["2026-12-30", 25990, "mrp", "sony2"]
    ]],
    ["SF-G128T", "SD Card · 128 GB", [
      ["2026-02", 26670, "mrp", "sony0"],
      ["2026-04", 41490, "mrp", "sony1"],
      ["2026-12-30", 44490, "mrp", "sony2"]
    ]],
    ["SF-G256T", "SD Card · 256 GB", [
      ["2026-02", 50500, "mrp", "sony0"],
      ["2026-04", 73290, "mrp", "sony1"],
      ["2026-12-30", 79990, "mrp", "sony2"]
    ]],
    ["SF-E64", "SD Card · 64 GB", [
      ["2026-02", 3130, "mrp", "sony0"],
      ["2026-04", 6190, "mrp", "sony1"]
    ]],
    ["SF-E128", "SD Card · 128 GB", [
      ["2026-02", 6550, "mrp", "sony0"],
      ["2026-04", 12990, "mrp", "sony1"]
    ]]
  ] },
  { brand: "ASUS", hint: "Zenbook 14", note: "SRP कंपनी की सुझाई कीमत है। दिसंबर में Store ने अलग ऑफ़र दिखाया।", rows: [
    ["Zenbook 14", "UX3480AA", [
      ["2026-11-05", 167990, "srp", "asus0"]
    ]],
    ["Zenbook 14", "UX3480KA", [
      ["2026-11-05", 156990, "srp", "asus0"],
      ["2026-12-30", 150990, "offer", "asus1", "Special Price। MRP 2,27,990 रुपये थी।"]
    ]],
    ["Zenbook 14", "UX3480QA", [
      ["2026-11-05", 136990, "srp", "asus0"]
    ]]
  ] },
  { brand: "Motorola", hint: "Signature और Edge 60 Pro", note: "Signature 27 अलग मॉडल है। जनवरी की Republic Day Sale में एक ही दिन के दो दाम देखिए।", rows: [
    ["Edge 60 Pro", "8 GB + 256 GB", [
      ["2026-01-16", 29999, "price", "motorola0", "कंपनी की Republic Day सूची में सामान्य दाम।"],
      ["2026-01-16", 25999, "offer", "motorola0", "Republic Day Sale का शर्तों सहित प्रभावी दाम।"]
    ]],
    ["Signature", "12 GB + 256 GB", [
      ["2026-01-23", 59999, "launch", "motorola1", "भारत में घोषित सामान्य दाम। बिक्री 30 जनवरी से।"],
      ["2026-10-09", 57499, "offer", "motorola2", "Big Billion Days में बैंक, अग्रिम भुगतान या Exchange की शर्तों वाला ऑफ़र।"]
    ]],
    ["Signature", "16 GB + 512 GB", [
      ["2026-01-23", 64999, "launch", "motorola1", "भारत में घोषित सामान्य दाम। बिक्री 30 जनवरी से।"],
      ["2026-10-09", 62499, "offer", "motorola2", "Big Billion Days में बैंक, अग्रिम भुगतान या Exchange की शर्तों वाला ऑफ़र।"]
    ]],
    ["Signature 27", "12 GB + 256 GB", [
      ["2026-12-09", 134999, "launch", "motorola3", "16 दिसंबर से बिक्री। 1,24,999 रुपये वाला भाव बैंक या Exchange लाभ के बाद था।"]
    ]]
  ] },
  { brand: "Nothing", hint: "Phone (4a) और (4a) Pro", note: "भारत के घोषित दाम। तारीख़ें वैश्विक Pre-order की हैं। दिसंबर का तुलनीय भाव नहीं मिला।", rows: [
    ["Phone (4a)", "8 GB + 128 GB", [
      ["2026-03-05", 31999, "announce", "nothing0"]
    ]],
    ["Phone (4a)", "8 GB + 256 GB", [
      ["2026-03-05", 34999, "announce", "nothing0"]
    ]],
    ["Phone (4a)", "12 GB + 256 GB", [
      ["2026-03-05", 37999, "announce", "nothing0"]
    ]],
    ["Phone (4a) Pro", "8 GB + 128 GB", [
      ["2026-03-13", 39999, "announce", "nothing1"]
    ]],
    ["Phone (4a) Pro", "8 GB + 256 GB", [
      ["2026-03-13", 42999, "announce", "nothing1"]
    ]],
    ["Phone (4a) Pro", "12 GB + 256 GB", [
      ["2026-03-13", 45999, "announce", "nothing1"]
    ]]
  ] },
  { brand: "OnePlus", hint: "Nord 6 और 15R", note: "इस जाँच में दिसंबर के भाव मिले। इनसे पूरे साल की बढ़त नहीं निकाली जा सकती।", rows: [
    ["Nord 6", "8 GB + 256 GB", [
      ["2026-12-30", 48999, "price", "oneplus0", "Fresh Mint में OnePlus India की लिस्टिंग। MRP 52,999 अलग है।"]
    ]],
    ["15R", "12 GB + 256 GB", [
      ["2026-12-30", 59999, "offer", "oneplus1", "Mint Breeze का सीमित अवधि का दाम। MRP 61,999 अलग है।"]
    ]]
  ] },
  { brand: "realme", hint: "P4R 5G", note: "दोनों विज्ञापनों में एक ही RAM और Storage की पुष्टि नहीं हुई।", rows: [
    ["P4R 5G", "RAM और Storage की पुष्टि नहीं", [
      ["2026-06-10", 16999, "promo", "realme0", "realme India का शुरुआती प्रचार, शर्तें लागू। बिक्री 17 जून से।"],
      ["2026-12-30", 20999, "offer", "realme1", "दिसंबर की Christmas Sale पर दर्ज दाम। अलग से बैंक ऑफ़र का ज़िक्र था।"]
    ]]
  ] },
  { brand: "iQOO", hint: "15R", note: "फ़रवरी और दिसंबर के ऑफ़र की शर्तें अलग हैं।", rows: [
    ["15R", "12 GB + 256 GB", [
      ["2026-02-24", 43999, "offer", "iqoo0", "प्री-बुकिंग में HDFC या Axis Bank की 4,000 रुपये की छूट वाला प्रचार। बिक्री 3 मार्च से।"],
      ["2026-12-04", 56999, "offer", "iqoo1", "Flagship Days के विज्ञापन का दाम, 5,000 रुपये तक का Exchange Bonus अलग।"],
      ["2026-12-30", 69999, "price", "iqoo2", "Dark Knight, iQOO स्टोर का भाव।"]
    ]],
    ["15R", "8 GB + 256 GB", [
      ["2026-02-24", 40999, "offer", "iqoo0", "प्री-बुकिंग के साथ कार्ड की छूट वाला प्रचार।"],
      ["2026-12-30", 61999, "price", "iqoo3", "Triumph Silver, iQOO स्टोर का भाव।"]
    ]]
  ] },
  { brand: "POCO", hint: "M8 5G", rows: [
    ["M8 5G", "शुरुआती दाम", [
      ["2026-01-07", 15999, "promo", "poco0", "POCO India का विज्ञापन। बिक्री 13 जनवरी से। RAM, Storage और ऑफ़र की पूरी शर्तें स्पष्ट नहीं।"]
    ]]
  ] },
  { brand: "Infinix", hint: "Note 60 Pro", rows: [
    ["Note 60 Pro", "8 GB + 128 GB (दिसंबर)", [
      ["2026-04-20", 28999, "starting", "infinix0", "कंपनी के Video में शुरुआती सशर्त भाव। RAM और Storage स्पष्ट नहीं।"],
      ["2026-12-30", 35999, "offer", "infinix1", "भारतीय स्टोर पर Solar Orange का Sale Price था। साथ में Regular Price 49,999 और Notify me दिखा।"]
    ]]
  ] },
  { brand: "TECNO", hint: "Spark Go3 और SPARK 50s", rows: [
    ["Spark Go3", "4 GB + 64 GB", [
      ["2026-01-23", 8999, "price", "tecno0", "कंपनी की विज्ञप्ति की प्रति। भारतीय दुकानों और Amazon पर बिक्री।"]
    ]],
    ["SPARK 50s 5G", "6 GB + 128 GB", [
      ["2026-10-16", 19999, "launch", "tecno1", "Business Wire India पर जारी कंपनी की विज्ञप्ति की प्रति। बिक्री 20 अक्तूबर से।"]
    ]],
    ["SPARK 50s 5G", "8 GB + 128 GB", [
      ["2026-10-16", 22999, "launch", "tecno1", "Business Wire India पर जारी कंपनी की विज्ञप्ति की प्रति। बिक्री 20 अक्तूबर से।"]
    ]]
  ] },
  { brand: "Lava", hint: "Bold N2 और Bold N4 Pro", rows: [
    ["Bold N2", "4 GB + 64 GB", [
      ["2026-02-16", 7499, "price", "lava0", "16 फ़रवरी को घोषित दाम। अलग से बताई गई 4 GB Virtual RAM को असली RAM में नहीं जोड़ा है।"],
      ["2026-02-27", 6999, "offer", "lava1", "सभी ऑफ़र लगाकर सिर्फ़ 27 फ़रवरी की शुरुआती पेशकश।"]
    ]],
    ["Bold N4 Pro 5G", "6 GB + 128 GB", [
      ["2026-09-18", 15999, "price", "lava2", "18 सितंबर की कंपनी की घोषणा में सामान्य कीमत।"],
      ["2026-09-26", 13999, "offer", "lava2", "26 सितंबर से Amazon पर शुरुआती ऑफ़र।"]
    ]]
  ] },
  { brand: "Mivi", hint: "One 5G", rows: [
    ["One 5G", "शुरुआती ऑफ़र", [
      ["2026-09-24", 11999, "promo", "mivi0", "8 अक्तूबर की Flipkart Sale का विज्ञापन। इस भाव पर RAM स्पष्ट नहीं।"]
    ]]
  ] },
  { brand: "HMD", hint: "Rise 4G", rows: [
    ["Rise 4G", "4 GB + 64 GB", [
      ["2026-12-30", 9999, "price", "hmd0", "Indigo Silver का कंपनी के स्टोर पर दिखा भाव। साथ में MRP 17,999।"]
    ]]
  ] },
  { brand: "Nokia", hint: "210 4G • Keypad", rows: [
    ["210 4G", "Silver · Keypad", [
      ["2026-12-30", 2999, "price", "nokia0", "HMD के भारतीय स्टोर पर Silver 4G Keypad मॉडल का भाव। साथ में MRP 3,699।"]
    ]]
  ] }
];

const months = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्तूबर","नवंबर","दिसंबर"];
const money = new Intl.NumberFormat("en-IN");
const esc = (x: string) => x.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function pointHtml([date, price, kind, source, note]: Point) {
  const [,month,day] = date.split("-");
  const when = (day ? Number(day) + " " : "") + months[Number(month) - 1];
  return `<div data-observation><a href="${esc(sources[source])}" target="_blank" rel="noopener noreferrer"><time datetime="${date}">${when}</time> <span>${kinds[kind]} ↗</span></a><b>${money.format(price)}</b>${note ? `<small>${esc(note)}</small>` : ""}</div>`;
}

// Original editorial symbols. No third-party logo files are embedded in this article.
const badges: Record<string, string> = {
  "Ai+": "AI+",
  "Apple": "AP",
  "vivo": "VV",
  "Samsung": "SM",
  "Xiaomi": "XM",
  "Redmi": "RD",
  "OPPO": "OP",
  "Google": "GO",
  "Sony": "SY",
  "ASUS": "AS",
  "Motorola": "MO",
  "Nothing": "NT",
  "OnePlus": "OPL",
  "realme": "RM",
  "iQOO": "IQ",
  "POCO": "PC",
  "Infinix": "IF",
  "TECNO": "TC",
  "Lava": "LV",
  "Mivi": "MV",
  "HMD": "HM",
  "Nokia": "NK",
  "Arm": "ARM",
  "Qualcomm": "QC",
  "MediaTek": "MT",
  "ASML": "ASM",
  "TSMC": "TS",
  "Samsung Foundry": "SF",
  "NVIDIA": "NV",
  "SK hynix": "SK",
  "Micron": "MC",
  "Samsung Electronics": "SE",
  "CXMT": "CX",
  "YMTC": "YM",
  "Kioxia": "KX"
};
const makerLinks = [
  ["Arm", "Processor की तकनीक", "https://investors.arm.com/static-files/0b97f8e1-ac58-4b25-84d8-9df66807ab19#page=68"],
  ["Qualcomm", "Snapdragon", "https://www.qualcomm.com/products/mobile/snapdragon/smartphones"],
  ["MediaTek", "Dimensity", "https://www.mediatek.com/products/smartphones"],
  ["ASML", "लिथोग्राफ़ी मशीन", "https://www.asml.com/en/technology/lithography-principles/light-and-lasers"],
  ["TSMC", "चिप का निर्माण", "https://www.tsmc.com/english/aboutTSMC/company_profile"],
  ["Samsung Foundry", "चिप का निर्माण", "https://news.samsung.com/global/samsung-begins-chip-production-using-3nm-process-technology-with-gaa-architecture"],
  ["NVIDIA", "AI कंप्यूटर", "https://developer.nvidia.com/blog/announcing-nvidia-dgx-gh200-first-100-terabyte-gpu-memory-system"],
  ["SK hynix", "HBM4E", "https://news.skhynix.com/en/mass-production-hbm4e/"],
  ["Micron", "HBM", "https://www.micron.com/products/memory/hbm"],
  ["Samsung Electronics", "DRAM", "https://www.samsung.com/semiconductor/dram/"],
  ["CXMT", "LPDDR5X", "https://www.cxmt.com/en/news/info_22.html"],
  ["YMTC", "3D NAND", "https://www.ymtc.com/en/intro.html"],
  ["Kioxia", "Enterprise SSD", "https://apac.kioxia.com/en-apac/business/news/2026/20260730-1.html"]
] as const;

function badge(brand: string) {
  const code = badges[brand] ?? brand.slice(0, 2);
  const index = Object.keys(badges).indexOf(brand);
  const styles = ["ocean", "clay", "mint", "ink", "violet"];
  const stroke = [
    "M1 24h9l4-5m36-8 5-5h8", "M1 8h8l5 5m36 12 5 5h8",
    "M1 18h14m34 0h14", "M1 26h7l6-7m36 0 6 7h7",
    "M1 9h9v12h5m34 0h5V9h9"
  ][index % 5];
  return `<span data-mark="${styles[index % styles.length]}" aria-hidden="true"><svg viewBox="0 0 64 36" width="64" height="36" fill="none"><path d="${stroke}" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="2" width="38" height="32" rx="${3 + index % 11}" fill="currentColor"/><text x="32" y="23" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-weight="700" font-size="${code.length === 3 ? 13 : 15}">${esc(code)}</text></svg></span>`;
}

export const makersHtml = `<div data-makers>${makerLinks.map(([brand, work, url]) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${badge(brand)}<span><b>${esc(brand)}</b><small>${esc(work)} ↗</small></span></a>`
).join("")}</div>`;

function brandHtml({ brand, hint, note, rows }: Brand) {
  const slug = brand === "Ai+" ? "ai-plus" : brand.toLowerCase();
  const list = rows.map(([model, variant, points]) =>
    `<div data-model><h4>${esc(model)} <span>${esc(variant)}</span></h4>${points.map(pointHtml).join("")}</div>`
  ).join("");
  return `<details id="prices-${slug}"><summary>${badge(brand)}<span><b>${esc(brand)}</b><small>${esc(hint)}</small></span></summary><div data-records>${note ? `<p>${esc(note)}</p>` : ""}${list}</div></details>`;
}

export const priceHistoryHtml = `<div data-history>${history.map(brandHtml).join("")}</div>`;
