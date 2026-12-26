import { shop, categories } from "@/data/shop";

export const primaryCategorySlugs = [
  "smartphones", "laptops-tablets", "televisions", "air-conditioners",
  "kitchen-appliances", "accessories",
];

export const primaryCategories = primaryCategorySlugs
  .map((slug) => categories.find((category) => category.slug === slug))
  .filter((category) => category !== undefined);

export const shoppingSlides = [
  {
    id: "vivo-v80-fe", label: "vivo V80 FE", eyebrow: "CAMERA GUIDE  ·  ZEISS",
    heading: "vivo V80 FE",
    body: "जब पूरा परिवार साथ हो और पीछे हटने की जगह न हो, तो कौन सा कैमरा चुनें? ख़ुद फ़्रेम बदलकर देखिए।",
    image: "/images/vivo-v80-fe-canyon-red.webp",
    alt: "Canyon Red रंग में vivo V80 FE का डिस्प्ले और पीछे के दोनों कैमरे",
    theme: "vivo", detail: "50 MP Ultra Wide  ·  7000 mAh  ·  90W तक FlashCharge",
    cta: "कैमरा गाइड पढ़िए", href: "/posts/vivo-v80-fe-camera-guide", topic: "vivo V80 FE के रंग, स्टोरेज और उपलब्धता",
  },
  {
    id: "wedding", label: "Wedding Specials", eyebrow: "Special Offers",
    heading: "Wedding Season",
    body: "शादी की तैयारियों के लिए मोबाइल, लैपटॉप, TV और Home Appliances एक ही छत के नीचे।",
    image: "/wedding-season/wedding-hero-4k.webp",
    alt: "लाल गुलाब और सुनहरी झालरों के बीच दूल्हा-दुल्हन, साथ में शादी के लिए electronics और home appliances",
    theme: "wedding", detail: "",
    cta: "दुकान के offers पूछिए", topic: "शादी की खरीदारी के लिए दुकान पर उपलब्ध offers और दाम",
    href: slideEnquiry("शादी की खरीदारी के लिए दुकान पर उपलब्ध offers और दाम"),
  },
  {
    id: "everything", label: "सभी Products", eyebrow: "MOBILE WORLD · आपकी अपनी दुकान",
    heading: "Phone से पूरे घर तक.\nपसंद सबकी, जगह एक।",
    body: "Mobile, Laptop, TV, AC, Fridge, Washing Machine, Kitchen Appliances और Speakers। अपनी ज़रूरत का सामान एक जगह देखिए।",
    image: "/images/mw-all-products-2026.webp",
    alt: "White background पर Mobiles, Laptop, TV, AC, Fridge, Washing Machines, Kitchen Appliances, Audio और Inverter-Battery का category display",
    theme: "light", detail: "Mobile · Laptop · Electronics · Home Appliances",
    cta: "Products देखिए", href: "/products", topic: "Mobile, Electronics और Home Appliances",
  },
  {
    id: "gifts", label: "Festival Gifts", eyebrow: "FESTIVAL SPECIAL · ख़ुशियाँ बाँटिए",
    heading: "अपनों के लिए ख़रीदारी.\nGifts की बात भी हो जाए।",
    body: "Trolley bag, smartwatch, soundbar और दूसरे festival gifts की जानकारी पूछिए। कौन सा offer आपकी ख़रीदारी पर लागू है, team से समझिए।",
    image: "/images/mw-festival-gifts-2026.webp",
    alt: "Festival gift theme में cycle, trolley bag, smartwatches, headphones, soundbar और gift boxes",
    theme: "light", detail: "Gift, eligibility और offer dates की पुष्टि ज़रूरी है।",
    cta: "Gifts की जानकारी", href: "#festival-highlights", topic: "Festival gifts और current offer eligibility",
  },
  {
    id: "accessories", label: "Accessories", eyebrow: "APPLE · SAMSUNG · ACCESSORIES",
    heading: "आपके phone के साथ,\nसही accessories भी।",
    body: "Charger, cable, earbuds या smartwatch चुनिए। Apple और Samsung के साथ accessory offers की applicability भी दुकान से पूछिए।",
    image: "/images/mw-chargers-2026.webp",
    alt: "White background पर phones, USB-C chargers और charging cables का accessory campaign display",
    theme: "light", detail: "Charger compatibility और offer की शर्तें model पर निर्भर हैं।",
    cta: "Accessories देखिए", href: "/products#accessories", topic: "Apple या Samsung के compatible charger और accessory offers",
  },
  {
    id: "finance", label: "Finance", eyebrow: "FINANCE और EMI · पूरी जानकारी",
    heading: "दुकान पर EMI की\nजानकारी लीजिए।",
    body: "Card EMI, paper finance और documents की जानकारी एक जगह। अपनी ज़रूरत बताइए, हमारी finance team से बात कीजिए।",
    image: "/images/card-machine-dukaan-ke-counter-par.webp",
    alt: "दुकान के counter पर रखी card machine",
    theme: "counter", detail: "Down payment, charges और approval lender की शर्तों पर हैं।",
    cta: "Finance समझिए", href: "/finance", topic: "EMI, down payment, charges और ज़रूरी documents",
  },
  {
    id: "exchange", label: "Exchange", eyebrow: "PHONE EXCHANGE",
    heading: "पुराने phone से,\nअगली पसंद की ओर।",
    body: "पुराना phone exchange करने के लिए मॉडल और स्टोरेज बताइए। Condition की जाँच के बाद ही value तय होती है।",
    image: "/images/mw-exchange-2026.webp",
    alt: "दुकान के counter पर पुराने phone की जाँच और नए phone की पसंद का illustrative exchange scene",
    theme: "light", detail: "Phone की condition, documents और उपलब्ध models दुकान से पूछिए।",
    cta: "Exchange समझिए", href: "/posts/phone-exchange-guide", topic: "पुराने phone के exchange",
  },
] as const;

export function slideEnquiry(topic: string) {
  return `${shop.phone.whatsapp}?text=${encodeURIComponent(`नमस्ते Mobile World! मुझे ${topic} के बारे में जानकारी चाहिए।`)}`;
}
