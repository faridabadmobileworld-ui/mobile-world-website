import { phoneHit, phoneName, queryText, type PhoneSearch } from "./product-query";
import { phoneMarks } from "./brand-marks";
import { shop } from "./shop";
import redmiNote14India from "./india-models/redmi-note14.json";
import samsungAIndia from "./india-models/samsung-a.json";
import oppoIndia from "./india-models/oppo-reno-f35.json";
export type PhoneModel={id:string;brand:string;brandSlug:string;name:string;slug?:string;searchAliases?:string;image:string;imageAlt:string;imageKind?:"creative";imageCaption?:string;imageSource?:string;gallery?:{src:string;alt:string}[];note:string;display:string;camera:string;processor:string;power:string;software:string;colours:{name:string;hex:string}[];variants:string[];system:"Android"|"iOS";reasons:Record<string,string>;source:string;checked:string;rank:number;status?:"available"|"upcoming"|"prebooking"};
export type PhoneBrand={slug:string;name:string;aliases?:string[];image:string;imageAlt:string;headline:string;note:string;models:PhoneModel[]};
const img={apple:"/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp",samsung:"/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp",xiaomi:"/images/redmi-17-5g-colours-mobile-world-faridabad.webp",google:"/images/flagship-smartphone-e6739d50.webp",nothing:"/images/model-nothing3a.png",mid:"/images/mid-range-5g-phones-five-colours-v2-7c07be19.webp"};
const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function p(brand: string, brandSlug: string, rank: number, name: string, image: string, variants: string[], system: "Android" | "iOS" = "Android"): PhoneModel {
  return {
    id: brandSlug + "-" + slug(name), brand, brandSlug, rank, name, image,
    imageAlt: `${brand} ${name} की product तस्वीर`,
    note: "अपने colour, variant और stock की पुष्टि दुकान से कीजिए।",
    display: "Display की जानकारी exact model के अनुसार पूछिए।",
    camera: "Camera की जानकारी exact model के अनुसार पूछिए।",
    processor: "Processor की जानकारी exact model के अनुसार पूछिए।",
    power: "Battery और charging की पुष्टि दुकान से कीजिए।",
    software: system, colours: [], variants, system, source: "", checked: "",
    reasons: {
      camera: `${brand} ${name} में अपनी पसंद के model का camera जानिए।`,
      everyday: "अपनी ज़रूरत के अनुसार सही model चुनिए।",
      updates: "Software support की policy exact model के अनुसार जानिए।",
    },
  };
}
function b(slug:string,name:string,image:string,note:string,models:PhoneModel[]):PhoneBrand{return{slug,name,image,imageAlt:name+" smartphone product display",headline:name+" के models",note,models}}
const redmiNote17ProMax:PhoneModel={
  ...p("Xiaomi Redmi","xiaomi",3,"Redmi Note 17 Pro Max","/images/redmi-note-17-pro-max-black-official.webp",["8GB / 256GB","12GB / 256GB"]),
  imageAlt:"REDMI Note 17 Pro Max 5G, Stealth Black की official Xiaomi India product image",
  note:"10,000mAh battery और 100W charging। Colour, variant और stock दुकान से confirm कीजिए।",
  display:"6.83-inch 1.5K AMOLED · up to 120Hz",
  camera:"50MP OIS + 8MP ultra-wide · 32MP front",
  processor:"Snapdragon 6 Gen 5 · LPDDR5X · UFS 4.1",
  power:"10,000mAh · 100W HyperCharge · 27W reverse charging",
  software:"HyperOS 3 / Android 16 · 4 OS + 6 years security updates",
  colours:[{name:"Stealth Black",hex:"#333335"},{name:"Matcha Green",hex:"#bac4ac"},{name:"Secret Sunrise",hex:"#f3e4db"}],
  source:"https://www.mi.com/in/product/redmi-note-17-pro-max-5g/specs/",checked:"2026-10-04",
  reasons:{camera:"50MP OIS camera की खूबियाँ जानिए।",everyday:"बड़ी battery और AMOLED display को करीब से देखिए।",updates:"Brand की software support policy देखिए।"}
};
export const phoneBrands:PhoneBrand[]=[
b("apple","Apple",img.apple,"iPhone के models देखिए।",[p("Apple","apple",1,"iPhone 18 Pro Max",img.apple,["256GB","512GB","1TB"],"iOS"),p("Apple","apple",2,"iPhone 18 Pro",img.apple,["128GB","256GB","512GB"],"iOS"),p("Apple","apple",3,"iPhone 18",img.apple,["128GB","256GB"],"iOS"),p("Apple","apple",4,"iPhone 17 Series",img.apple,["128GB","256GB","512GB"],"iOS"),p("Apple","apple",5,"iPhone 16 Series",img.apple,["128GB","256GB"],"iOS"),p("Apple","apple",6,"iPhone 15 Series",img.apple,["128GB","256GB"],"iOS")]),
b("samsung","Samsung",img.samsung,"Galaxy S, Fold और A series देखिए।",[p("Samsung","samsung",1,"Galaxy Z Fold 2026",img.samsung,["256GB","512GB","1TB"]),p("Samsung","samsung",2,"Galaxy S26 Ultra",img.samsung,["256GB","512GB","1TB"]),p("Samsung","samsung",3,"Galaxy S26 / S26+",img.samsung,["256GB","512GB"]),p("Samsung","samsung",4,"Galaxy S25 Series",img.samsung,["128GB","256GB","512GB"]),p("Samsung","samsung",5,"Galaxy A Series 2026",img.samsung,["6GB/128GB","8GB/128GB","8GB/256GB"]),p("Samsung","samsung",6,"Galaxy A Series 2025",img.samsung,["6GB/128GB","8GB/256GB"])]),
b("xiaomi","Xiaomi / Redmi",img.xiaomi,"Xiaomi और Redmi के models देखिए।",[p("Xiaomi","xiaomi",1,"Xiaomi 17 Ultra",img.xiaomi,["256GB","512GB","1TB"]),p("Xiaomi","xiaomi",2,"Xiaomi 17 / 17T",img.xiaomi,["12GB/256GB","12GB/512GB"]),redmiNote17ProMax,p("Xiaomi Redmi","xiaomi",4,"Redmi Note 17 Pro",img.xiaomi,["8GB/128GB","8GB/256GB"]),p("Xiaomi Redmi","xiaomi",5,"Redmi Note 15 Pro+",img.xiaomi,["8GB/256GB","12GB/256GB"]),p("Xiaomi Redmi","xiaomi",6,"Redmi 15 / 15C / 15A",img.xiaomi,["4GB/128GB","6GB/128GB","8GB/256GB"]),p("Xiaomi Redmi","xiaomi",7,"Redmi A7 / A7 Pro 4G",img.xiaomi,["3GB/64GB","4GB/128GB"])]),
b("google","Google",img.google,"Pixel के models देखिए।",[p("Google","google",1,"Pixel 10 Pro XL",img.google,["256GB","512GB"]),p("Google","google",2,"Pixel 10 Pro",img.google,["128GB","256GB"]),p("Google","google",3,"Pixel 10",img.google,["128GB","256GB"]),p("Google","google",4,"Pixel 9 Series",img.google,["128GB","256GB"])]),
b("vivo","Vivo",img.samsung,"V, X, T और Y series देखिए।",[p("Vivo","vivo",1,"Vivo X Series 2026",img.samsung,["12GB/256GB","16GB/512GB"]),p("Vivo","vivo",2,"Vivo V Series 2026",img.samsung,["8GB/128GB","8GB/256GB","12GB/256GB"]),p("Vivo","vivo",3,"Vivo T Series",img.samsung,["8GB/128GB","8GB/256GB"]),p("Vivo","vivo",4,"Vivo Y Series",img.samsung,["4GB/128GB","6GB/128GB"])]),
b("oppo","Oppo",img.mid,"Find, Reno, F और A series देखिए।",[p("Oppo","oppo",1,"Oppo Find X Series",img.mid,["12GB/256GB","16GB/512GB"]),p("Oppo","oppo",2,"Oppo Reno Series 2026",img.mid,["8GB/256GB","12GB/256GB"]),p("Oppo","oppo",3,"Oppo F Series",img.mid,["8GB/128GB","8GB/256GB"]),p("Oppo","oppo",4,"Oppo A Series",img.mid,["4GB/128GB","6GB/128GB"])]),
b("realme","Realme",img.mid,"GT, Number, P और Narzo series देखिए।",[p("Realme","realme",1,"Realme GT Series",img.mid,["12GB/256GB","16GB/512GB"]),p("Realme","realme",2,"Realme Number Series 2026",img.mid,["8GB/128GB","8GB/256GB"]),p("Realme","realme",3,"Realme P Series",img.mid,["6GB/128GB","8GB/256GB"]),p("Realme","realme",4,"Realme Narzo Series",img.mid,["4GB/128GB","6GB/128GB"])]),
b("nothing","Nothing",img.nothing,"Nothing Phone और CMF के models देखिए।",[p("Nothing","nothing",1,"Nothing Phone (3)",img.nothing,["12GB/256GB","12GB/512GB"]),p("Nothing","nothing",2,"Nothing Phone (3a)",img.nothing,["8GB/128GB","8GB/256GB"]),p("Nothing","nothing",3,"CMF Phone Series",img.nothing,["6GB/128GB","8GB/128GB"])]),
b("oneplus","OnePlus",img.google,"OnePlus और Nord के models देखिए।",[p("OnePlus","oneplus",1,"OnePlus 14",img.google,["12GB/256GB","16GB/512GB"]),p("OnePlus","oneplus",2,"OnePlus 13 Series",img.google,["12GB/256GB","16GB/512GB"]),p("OnePlus","oneplus",3,"OnePlus Nord 2026",img.google,["8GB/128GB","8GB/256GB"]),p("OnePlus","oneplus",4,"OnePlus Nord CE",img.google,["8GB/128GB","8GB/256GB"])]),
b("poco","Poco",img.xiaomi,"F, X, M और C series देखिए।",[p("Poco","poco",1,"Poco F Series",img.xiaomi,["8GB/256GB","12GB/256GB"]),p("Poco","poco",2,"Poco X Series",img.xiaomi,["8GB/128GB","8GB/256GB"]),p("Poco","poco",3,"Poco M Series",img.xiaomi,["6GB/128GB","8GB/256GB"]),p("Poco","poco",4,"Poco C Series",img.xiaomi,["4GB/64GB","4GB/128GB"])]),
b("iqoo","iQOO",img.google,"iQOO के models देखिए।",[p("iQOO","iqoo",1,"iQOO 15 Series",img.google,["12GB/256GB","16GB/512GB"]),p("iQOO","iqoo",2,"iQOO Neo Series",img.google,["8GB/128GB","12GB/256GB"]),p("iQOO","iqoo",3,"iQOO Z Series",img.google,["6GB/128GB","8GB/256GB"])]),
b("tecno","Tecno",img.mid,"Phantom, Camon, Pova और Spark series देखिए।",[p("Tecno","tecno",1,"Tecno Phantom Series",img.mid,["12GB/256GB","12GB/512GB"]),p("Tecno","tecno",2,"Tecno Camon Series",img.mid,["8GB/128GB","8GB/256GB"]),p("Tecno","tecno",3,"Tecno Pova Series",img.mid,["6GB/128GB","8GB/256GB"]),p("Tecno","tecno",4,"Tecno Spark Series",img.mid,["4GB/64GB","4GB/128GB"])])];
// Owner-confirmed sale / pre-booking offers, 7 October 2026.
// Device specifications and catalogue images are from the official India pages.
const redmi17C:PhoneModel={
  ...p("Xiaomi Redmi","xiaomi",8,"REDMI 17C 5G","/images/redmi-17c-official-colours.png",["4GB / 128GB","6GB / 128GB"]),
  status:"available", imageAlt:"REDMI 17C 5G Dark Night, Coffee Brew और Purple Dawn — official Xiaomi India product image",
  note:"अपनी पसंद के variant की उपलब्धता और मौजूदा offers के बारे में दुकान से पूछिए।",
  display:"6.9-inch HD+ · up to 120Hz", camera:"50MP main camera · 8MP front camera",
  processor:"MediaTek Dimensity 6300 5G", power:"6000mAh · 33W charging · 33W charger in box",
  software:"Xiaomi HyperOS 3", colours:[{name:"Dark Night",hex:"#2c2b30"},{name:"Coffee Brew",hex:"#b79070"},{name:"Purple Dawn",hex:"#b8a0cd"}],
  source:"/posts/redmi-17c-5g-sale-offer-specifications-faridabad",checked:"2026-10-07",
  reasons:{camera:"50MP camera को करीब से देखिए।",everyday:"6000mAh battery और 120Hz display की जानकारी लीजिए।",updates:"Software और current variant की जानकारी दुकान से पूछिए।"}
};
const vivoV80:PhoneModel={
  ...p("Vivo","vivo",1.5,"vivo V80 5G","/images/vivo-v80-sunrise-official.png",["8GB / 128GB","8GB / 256GB","8GB / 512GB"]),
  status:"available",imageAlt:"vivo V80 Sunrise Anthem — official vivo India product image",
  note:"vivo V80 के camera, display और storage options देखिए। अपने पसंदीदा colour की उपलब्धता दुकान से पूछिए।",
  display:"6.59-inch AMOLED · up to 144Hz",camera:"50MP OIS main + 50MP telephoto + 8MP wide · 50MP front",
  processor:"Snapdragon 7 Gen 4",power:"7200mAh · 90W FlashCharge",software:"OriginOS 7 / Android 17",
  colours:[{name:"Sunrise Anthem",hex:"#d59953"},{name:"Horizon Blue",hex:"#94bbb9"},{name:"Stellar Black",hex:"#363638"}],
  source:"https://www.vivo.com/in/products/param/v80",checked:"2026-10-07",
  reasons:{camera:"ZEISS camera और portrait modes को जानिए।",everyday:"बड़ी battery और AMOLED display को करीब से देखिए।",updates:"अपने variant की software support policy की पुष्टि vivo से कीजिए।"}
};
const vivoV80Fe: PhoneModel = {
  ...p("Vivo", "vivo", 1.6, "vivo V80 FE", "/images/vivo-v80-fe-canyon-red.webp", ["8GB / 128GB", "8GB / 256GB"]),
  id: "vivo-v80-fe", slug: "vivo-v80-fe",
  searchAliases: "V80FE V 80 FE वीवो वी 80 एफई 5G 5जी ZEISS 8GB 128GB 256GB 8/128 8/256 Canyon Red Mist Green Space Black",
  imageAlt: "vivo V80 FE का Canyon Red रंग, आगे और पीछे का दृश्य",
  imageSource: "https://www.vivo.com/in/products/param/v80-fe",
  gallery: [
    { src: "/images/vivo-v80-fe-canyon-red.webp", alt: "vivo V80 FE · Canyon Red" },
    { src: "/images/vivo-v80-fe-mist-green.webp", alt: "vivo V80 FE · Mist Green" },
    { src: "/images/vivo-v80-fe-space-black.webp", alt: "vivo V80 FE · Space Black" },
  ],
  note: "Group photo के लिए 50 MP का ZEISS ultra-wide Camera है। अपना पसंदीदा रंग और storage दुकान से पूछिए।",
  display: "6.59-inch AMOLED · 2750 × 1260 · up to 120 Hz",
  camera: "50 MP ZEISS OIS main + 50 MP ultra-wide · 50 MP autofocus selfie",
  processor: "MediaTek Dimensity 7400-Turbo · LPDDR4X · UFS 3.1",
  power: "7000 mAh typical · up to 90 W FlashCharge", software: "OriginOS 7 / Android 17",
  colours: [{ name: "Canyon Red", hex: "#B06166" }, { name: "Mist Green", hex: "#C1D7BF" }, { name: "Space Black", hex: "#5B5B67" }],
  source: "https://www.vivo.com/in/products/param/v80-fe", checked: "2026-12-26",
  reasons: {
    camera: "एक ही जगह से पहले Main Camera और फिर Ultra Wide से photo लीजिए। दोनों में कितना हिस्सा दिखता है?",
    everyday: "7000 mAh की Battery और 6.59 इंच का AMOLED display।",
    updates: "vivo के अनुसार launch से चार OS upgrades और छह साल के security updates मिलेंगे।",
  },
};
phoneBrands.find(brand=>brand.slug==="xiaomi")?.models.push(redmi17C);
phoneBrands.find(brand=>brand.slug==="vivo")?.models.push(vivoV80, vivoV80Fe);
// Owner-supplied product artwork, matched by the model/series printed on each image.
// Keep these creatives distinct from official specification sources.
const artworkRoot = "/images/mw-art-";
const xiaomiBrand = phoneBrands.find(brand => brand.slug === "xiaomi")!;
const xiaomi17 = xiaomiBrand.models.find(model => model.id === "xiaomi-xiaomi-17-17t")!;
xiaomi17.name = "Xiaomi 17"; // Preserve the existing shared model link.
xiaomi17.note = "Xiaomi 17 के colour, variant और stock की पुष्टि दुकान से कीजिए।";
xiaomi17.reasons = { camera: "Xiaomi 17 का camera दुकान पर देखिए।", everyday: "अपनी ज़रूरत के अनुसार Xiaomi 17 को जानिए।", updates: "Software और variant की जानकारी दुकान से पूछिए।" };
xiaomiBrand.models.push(
  p("Xiaomi", "xiaomi", 2.5, "Xiaomi 17T", img.xiaomi, []),
  p("Xiaomi Redmi", "xiaomi", 4.5, "Redmi Note 17", img.xiaomi, []),
  p("Xiaomi Redmi", "xiaomi", 5.5, "Redmi 17", img.xiaomi, []),
);
for (const model of xiaomiBrand.models.filter(model => ["xiaomi-xiaomi-17t", "xiaomi-redmi-note-17", "xiaomi-redmi-17"].includes(model.id))) {
  model.colours = [];
  model.source = "";
  model.note = "अपने पसंदीदा colour, variant और stock की जानकारी दुकान से लीजिए।";
  model.display = "Display की जानकारी दुकान से पूछिए।";
  model.camera = "Camera को दुकान पर करीब से देखिए।";
  model.processor = "Processor की जानकारी दुकान से पूछिए।";
  model.power = "Battery और charging की पुष्टि दुकान से कीजिए।";
  model.reasons = { camera: "Camera की जानकारी दुकान से लीजिए।", everyday: "अपनी ज़रूरत के अनुसार model जानिए।", updates: "Software और variant की जानकारी दुकान से पूछिए।" };
}
const artworkByModel: Record<string, { title: string; files: string[] }> = {
  "samsung-galaxy-z-fold-2026": { title: "Samsung Galaxy Z Fold8 Series", files: ["galaxy-z-fold8.webp"] },
  "samsung-galaxy-s26-ultra": { title: "Samsung Galaxy S26 Series", files: ["galaxy-s26-series.webp"] },
  "samsung-galaxy-s26-s26": { title: "Samsung Galaxy S26 Series", files: ["galaxy-s26-series.webp"] },
  "samsung-galaxy-s25-series": { title: "Samsung Galaxy S25 Series", files: ["galaxy-s25-series.webp"] },
  "samsung-galaxy-a-series-2026": { title: "Samsung Galaxy A Series", files: ["galaxy-a-series.webp"] },
  "samsung-galaxy-a-series-2025": { title: "Samsung Galaxy A Series", files: ["galaxy-a-series.webp"] },
  "xiaomi-xiaomi-17-ultra": { title: "Xiaomi 17 Ultra", files: ["xiaomi-17-ultra.webp"] },
  "xiaomi-xiaomi-17-17t": { title: "Xiaomi 17", files: ["xiaomi-17.webp"] },
  "xiaomi-xiaomi-17t": { title: "Xiaomi 17T", files: ["xiaomi-17t.webp"] },
  "xiaomi-redmi-note-17-pro-max": { title: "REDMI Note 17 Pro Max", files: ["redmi-note-17-pro-max.webp", "redmi-note-17-pro-max-alternate.webp"] },
  "xiaomi-redmi-note-17-pro": { title: "REDMI Note 17 Pro", files: ["redmi-note-17-pro.webp"] },
  "xiaomi-redmi-note-17": { title: "REDMI Note 17", files: ["redmi-note-17-battery.webp", "redmi-note-17-emerald.webp"] },
  "xiaomi-redmi-17": { title: "REDMI 17", files: ["redmi-17.webp"] },
  "xiaomi-redmi-17c-5g": { title: "REDMI 17C", files: ["redmi-17c.webp"] },
};
for (const brand of phoneBrands) {
  for (const model of brand.models) {
    const artwork = artworkByModel[model.id];
    if (!artwork) continue;
    model.gallery = artwork.files.map((file, index) => ({ src: artworkRoot + file, alt: `${artwork.title} का Mobile World product creative${index ? " · दूसरा view" : ""}` }));
    model.image = model.gallery[0].src;
    model.imageAlt = model.gallery[0].alt;
    model.imageKind = "creative";
    if (model.id === "samsung-galaxy-z-fold-2026") model.name = "Galaxy Z Fold8 Series";
  }
  if (brand.slug === "samsung" || brand.slug === "xiaomi") {
    const cover = brand.slug === "samsung" ? artworkByModel["samsung-galaxy-s26-ultra"] : artworkByModel["xiaomi-xiaomi-17-ultra"];
    brand.image = artworkRoot + cover.files[0];
    brand.imageAlt = cover.title + " का Mobile World product creative";
  }
}
// Owner-confirmed phone brands. Display their names until model guides and
// brand artwork are verified. A brand enquiry does not imply store inventory.
const enquiryBrands: PhoneBrand[] = [
  { slug: "infinix", name: "Infinix", aliases: ["Infinix Mobile", "इनफिनिक्स", "इन्फिनिक्स", "इंफिनिक्स"] },
  { slug: "mivi", name: "Mivi", aliases: ["Mivi Mobile", "मिवी", "मीवी", "मिवि"] },
  { slug: "ai-plus", name: "Ai+", aliases: ["Ai Plus", "AiPlus", "AI +", "Ai Plus Mobile", "एआई प्लस", "एआई+", "एआइ प्लस"] },
].map(brand => ({
  ...brand, image: "", imageAlt: "", models: [],
  headline: `${brand.name} के Phones`,
  note: "अपनी पसंद का model, RAM और storage बताकर दुकान से उपलब्धता पूछिए।",
}));

function brandKey(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/\+/g, "plus").replace(/[\s_-]+/g, "");
}

export function phoneBrandFor(value: string | null): PhoneBrand | undefined {
  if (!value) return;
  // An unescaped '+' arrives as a space in URLSearchParams.
  const key = /^ai $/i.test(value) ? "aiplus"
    : brandKey(value.trim().replace(/\s+(?:(?:smart)?phones?|mobiles?|मोबाइल|फ़ोन|फोन)$/iu, ""));
  return phoneBrands.find(brand => [brand.slug, brand.name, ...(brand.aliases ?? [])].some(alias => brandKey(alias) === key));
}

export function phoneBrandEnquiry(brand: Pick<PhoneBrand, "name">, query = "") {
  const detail = query.trim() && phoneBrandFor(query)?.name !== brand.name ? ` (${query.trim()})` : "";
  const message = `नमस्ते ${shop.name}! मुझे ${brand.name} के Phones${detail} के बारे में जानकारी चाहिए। कृपया model, RAM, storage और उपलब्धता बताइए।`;
  return shop.phone.whatsapp + "?text=" + encodeURIComponent(message);
}

// Share artwork across the homepage, phone directory and filtered catalogue.
export const homepageBrands = [
  { slug: "apple", name: "Apple" },
  { slug: "samsung", name: "Samsung" },
  { slug: "xiaomi", name: "Xiaomi / Redmi" },
  { slug: "google", name: "Google" },
  { slug: "vivo", name: "vivo" },
  { slug: "oppo", name: "OPPO" },
  { slug: "motorola", name: "Motorola" },
  { slug: "realme", name: "realme" },
  { slug: "nothing", name: "Nothing" },
  { slug: "tecno", name: "TECNO" },
  { slug: "oneplus", name: "OnePlus" },
  { slug: "poco", name: "POCO" },
  { slug: "iqoo", name: "iQOO" },
  ...enquiryBrands.map(({ slug, name }) => ({ slug, name })),
].map(brand => ({ ...brand, logo: phoneMarks[brand.slug] }));

// Names and product photos are from motorola.in. Store availability is not implied.
const motorolaModels: PhoneModel[] = [
  { name: "motorola razr fold", file: "motorola-razr-fold-official.png", path: "smartphones-motorola-razr-fold" },
  { name: "motorola edge 70 max", file: "motorola-edge-70-max-official.png", path: "smartphones-motorola-edge-70-max" },
].map((model, index) => ({
  ...p("Motorola", "motorola", index + 1, model.name, `/images/${model.file}`, []),
  imageAlt: `${model.name} की official Motorola product image`,
  note: "अपना पसंदीदा colour, variant और stock दुकान से जानिए।",
  display: "Display की जानकारी दुकान से पूछिए।", camera: "Camera की जानकारी दुकान से पूछिए।",
  processor: "Processor की जानकारी दुकान से पूछिए।", power: "Battery और charging की जानकारी दुकान से पूछिए।",
  software: "Android · version की पुष्टि कीजिए।", colours: [],
  source: `https://www.motorola.in/${model.path}/p`, checked: "2026-10-10",
  reasons: { camera: "Camera और variants के बारे में बात कीजिए।", everyday: "अपनी ज़रूरत के अनुसार phone चुनिए।", updates: "Software support की जानकारी brand से जानिए।" },
}));
phoneBrands.push(b("motorola", "Motorola", motorolaModels[0].image, "razr और edge के models देखिए।", motorolaModels));

const oppoF35Pro: PhoneModel = {
  ...p("OPPO", "oppo", 2.5, "F35 Pro 5G", "/images/oppo-f35-pro-colours-official.png", ["6GB / 128GB", "8GB / 128GB", "8GB / 256GB"]),
  imageAlt: "OPPO F35 Pro 5G के तीन colours और front view — official OPPO India image",
  note: "50MP autofocus selfie camera और 8000mAh battery। अपने colour और stock की जानकारी दुकान से लीजिए।",
  display: "17.22cm AMOLED · 2772 × 1272 · maximum 144Hz",
  camera: "50MP OIS main + 8MP ultra-wide · 50MP AF selfie",
  processor: "MediaTek Dimensity 7360 MAX · LPDDR4X · UFS 3.1",
  power: "8000mAh typical · 80W SUPERVOOC", software: "ColorOS 16.5",
  colours: [{ name: "Sunrise Orange", hex: "#efa278" }, { name: "Wave Blue", hex: "#bed4e9" }, { name: "Twilight Brown", hex: "#6c5551" }],
  source: "https://www.oppo.com/in/smartphones/series-f/f35-pro-5g/specs/", checked: "2026-10-10",
  reasons: { camera: "100° selfie camera और OIS main camera को जानिए।", everyday: "बड़ी battery और AMOLED display की जानकारी लीजिए।", updates: "अपने variant की software support policy OPPO से जानिए।" },
};
phoneBrands.find(brand => brand.slug === "oppo")?.models.push(oppoF35Pro);

// Exact-model source audit: do not publish a different phone under an unverified name.
const unverifiedModelIds = new Set(["apple-iphone-18", "oneplus-oneplus-14"]);
for (const brand of phoneBrands) {
  brand.models = brand.models.filter(model => !unverifiedModelIds.has(model.id));
  brand.models.sort((a, b) => a.rank - b.rank);
}
const studioImageReferences: Record<string, { name: string; source: string; representative: boolean; creative: boolean }> = {
  "google-pixel-9-series": {
    "name": "Google Pixel 9, Peony",
    "source": "https://store.google.com/in/magazine/compare_pixel?hl=en-IN&toggler0=Pixel+9&toggler1=Pixel+10+Pro&toggler2=Pixel+10",
    "representative": true,
    "creative": false
  },
  "google-pixel-10-pro": {
    "name": "Google Pixel 10 Pro, Moonstone",
    "source": "https://store.google.com/in/magazine/compare_pixel?hl=en-IN&toggler0=Pixel+9&toggler1=Pixel+10+Pro&toggler2=Pixel+10",
    "representative": false,
    "creative": false
  },
  "google-pixel-10": {
    "name": "Google Pixel 10, Indigo",
    "source": "https://store.google.com/in/magazine/compare_pixel?hl=en-IN&toggler0=Pixel+9&toggler1=Pixel+10+Pro&toggler2=Pixel+10",
    "representative": false,
    "creative": false
  },
  "google-pixel-10-pro-xl": {
    "name": "Google Pixel 10 Pro XL, Moonstone",
    "source": "https://store.google.com/in/magazine/compare_pixel?hl=en-IN&toggler0=Pixel+10+Pro+XL&toggler1=Pixel+10+Pro&toggler2=Pixel+10",
    "representative": false,
    "creative": false
  },
  "vivo-vivo-x-series-2026": {
    "name": "vivo X300 Ultra, Eclipse Black",
    "source": "https://www.vivo.com/in/products/param/x300-ultra",
    "representative": true,
    "creative": false
  },
  "vivo-vivo-t-series": {
    "name": "vivo T5 5G",
    "source": "https://www.vivo.com/in/products/t5-5g",
    "representative": true,
    "creative": false
  },
  "vivo-vivo-y-series": {
    "name": "vivo Y51 Pro 5G, Festive Red",
    "source": "https://www.vivo.com/in/products/param/y51-pro-5g",
    "representative": true,
    "creative": false
  },
  "vivo-vivo-v80-5g": {
    "name": "vivo V80 5G, Sunrise Anthem",
    "source": "https://www.vivo.com/in/products/v80",
    "representative": false,
    "creative": false
  },
  "vivo-vivo-v-series-2026": {
    "name": "vivo V80 5G, Sunrise Anthem",
    "source": "https://www.vivo.com/in/products/v80",
    "representative": true,
    "creative": false
  },
  "oppo-oppo-find-x-series": {
    "name": "OPPO Find X9 Ultra",
    "source": "https://www.oppo.com/in/product/oppo-find-x9-ultra.P.P1110142",
    "representative": true,
    "creative": false
  },
  "oppo-oppo-reno-series-2026": {
    "name": "OPPO Reno16 5G",
    "source": "https://www.oppo.com/in/product/reno16-5g.P.P1110156",
    "representative": true,
    "creative": false
  },
  "oppo-oppo-a-series": {
    "name": "OPPO A6 Pro 5G",
    "source": "https://www.oppo.com/in/smartphones/series-a/a6-pro-5g/",
    "representative": true,
    "creative": false
  },
  "oppo-f35-pro-5g": {
    "name": "OPPO F35 Pro 5G, three colours",
    "source": "https://www.oppo.com/in/smartphones/series-f/f35-pro-5g/specs/",
    "representative": false,
    "creative": false
  },
  "oppo-oppo-f-series": {
    "name": "OPPO F35 Pro 5G, three colours",
    "source": "https://www.oppo.com/in/smartphones/series-f/f35-pro-5g/specs/",
    "representative": true,
    "creative": false
  },
  "realme-realme-p-series": {
    "name": "realme P4s 5G",
    "source": "https://www.realme.com/in/realme-p4s-5g",
    "representative": true,
    "creative": false
  },
  "realme-realme-gt-series": {
    "name": "realme GT 8 Pro",
    "source": "https://www.realme.com/in/realme-gt-8-pro",
    "representative": true,
    "creative": false
  },
  "realme-realme-number-series-2026": {
    "name": "realme 16 Pro+ 5G",
    "source": "https://www.realme.com/in/realme-16-pro-plus-5g",
    "representative": true,
    "creative": false
  },
  "realme-realme-narzo-series": {
    "name": "realme NARZO 100x 5G",
    "source": "https://www.realme.com/in/realme-narzo-100x-5g",
    "representative": true,
    "creative": false
  },
  "nothing-nothing-phone-3": {
    "name": "Nothing Phone (3), White",
    "source": "https://in.nothing.tech/products/phone-3",
    "representative": false,
    "creative": false
  },
  "nothing-nothing-phone-3a": {
    "name": "Nothing Phone (3a), White",
    "source": "https://in.nothing.tech/products/phone-3a",
    "representative": false,
    "creative": false
  },
  "nothing-cmf-phone-series": {
    "name": "CMF Phone 2 Pro, Orange",
    "source": "https://in.nothing.tech/products/cmf-phone-2-pro",
    "representative": true,
    "creative": false
  },
  "oneplus-oneplus-13-series": {
    "name": "OnePlus 13 — Midnight Ocean",
    "source": "https://www.oneplus.in/13/specs",
    "representative": true,
    "creative": false
  },
  "oneplus-oneplus-nord-2026": {
    "name": "OnePlus Nord 6 — Fresh Mint",
    "source": "https://www.oneplus.in/nord-6/specs",
    "representative": true,
    "creative": false
  },
  "oneplus-oneplus-nord-ce": {
    "name": "OnePlus Nord CE6",
    "source": "https://www.oneplus.in/nord-ce6/specs",
    "representative": true,
    "creative": false
  },
  "poco-poco-f-series": {
    "name": "POCO F9 Ultra",
    "source": "https://www.po.co/global/product/poco-f9-ultra/specs/",
    "representative": true,
    "creative": false
  },
  "poco-poco-x-series": {
    "name": "POCO X8 Pro Max",
    "source": "https://www.mi.com/global/product/poco-x8-pro-max/",
    "representative": true,
    "creative": false
  },
  "poco-poco-m-series": {
    "name": "POCO M8 Pro 5G",
    "source": "https://www.mi.com/global/product/poco-m8-pro-5g/",
    "representative": true,
    "creative": false
  },
  "poco-poco-c-series": {
    "name": "POCO C81 Pro",
    "source": "https://www.mi.com/global/product/poco-c81-pro/",
    "representative": true,
    "creative": false
  },
  "iqoo-iqoo-15-series": {
    "name": "iQOO 15",
    "source": "https://www.iqoo.com/in/products",
    "representative": true,
    "creative": false
  },
  "iqoo-iqoo-neo-series": {
    "name": "iQOO Neo 10 — Asphalt Black",
    "source": "https://shop.iqoo.com/in/product/2063?skuId=8452",
    "representative": true,
    "creative": false
  },
  "iqoo-iqoo-z-series": {
    "name": "iQOO Z11 5G — Aurora Green",
    "source": "https://www.iqoo.com/in/products",
    "representative": true,
    "creative": false
  },
  "tecno-tecno-phantom-series": {
    "name": "TECNO PHANTOM V Fold2 5G",
    "source": "https://www.tecno-mobile.in/",
    "representative": true,
    "creative": false
  },
  "tecno-tecno-camon-series": {
    "name": "TECNO CAMON 50 Ultra 5G",
    "source": "https://www.tecno-mobile.in/products/mobile/camon-50-ultra-5g/",
    "representative": true,
    "creative": false
  },
  "tecno-tecno-pova-series": {
    "name": "TECNO POVA 8 Pro 5G",
    "source": "https://www.tecno-mobile.in/products/mobile/pova-8-pro-5g/",
    "representative": true,
    "creative": false
  },
  "tecno-tecno-spark-series": {
    "name": "TECNO SPARK Go 3 Pro",
    "source": "https://www.tecno-mobile.in/products/mobile/spark-go-3-pro/",
    "representative": true,
    "creative": false
  },
  "motorola-motorola-razr-fold": {
    "name": "Motorola razr fold",
    "source": "https://www.motorola.in/smartphones-motorola-razr-fold/p",
    "representative": false,
    "creative": false
  },
  "motorola-motorola-edge-70-max": {
    "name": "Motorola edge 70 max",
    "source": "https://www.motorola.in/smartphones-motorola-edge-70-max/p",
    "representative": false,
    "creative": true
  },
  "xiaomi-redmi-17c-5g": {
    "name": "REDMI 17C 5G",
    "source": "https://www.mi.com/in/product/redmi-17c-5g/",
    "representative": false,
    "creative": false
  },
  "samsung-galaxy-z-fold-2026": {
    "name": "Samsung Galaxy Z Fold8, Cream",
    "source": "https://www.samsung.com/in/smartphones/galaxy-z-fold8/buy/",
    "representative": true,
    "creative": false
  },
  "samsung-galaxy-s26-ultra": {
    "name": "Samsung Galaxy S26 Ultra, Cobalt Violet",
    "source": "https://www.samsung.com/in/smartphones/galaxy-s26-ultra/buy/",
    "representative": false,
    "creative": false
  },
  "samsung-galaxy-s26-s26": {
    "name": "Samsung Galaxy S26, Sky Blue",
    "source": "https://www.samsung.com/in/smartphones/galaxy-s26/buy/",
    "representative": true,
    "creative": false
  },
  "samsung-galaxy-s25-series": {
    "name": "Samsung Galaxy S25 Ultra, Titanium Silverblue",
    "source": "https://www.samsung.com/in/smartphones/galaxy-s25-ultra/buy/",
    "representative": true,
    "creative": false
  },
  "samsung-galaxy-a-series-2026": {
    "name": "Samsung Galaxy A57 5G, Awesome Icyblue",
    "source": "https://www.samsung.com/in/smartphones/galaxy-a57/buy/",
    "representative": true,
    "creative": false
  },
  "samsung-galaxy-a-series-2025": {
    "name": "Samsung Galaxy A56 5G, Awesome Olive",
    "source": "https://www.samsung.com/in/smartphones/galaxy-a56/buy/",
    "representative": true,
    "creative": false
  },
  "xiaomi-xiaomi-17-17t": {
    "name": "Xiaomi 17",
    "source": "https://www.mi.com/in/product/xiaomi-17/specs/",
    "representative": false,
    "creative": false
  },
  "xiaomi-redmi-note-17-pro-max": {
    "name": "REDMI Note 17 Pro Max 5G — Stealth Black",
    "source": "https://www.mi.com/in/product/redmi-note-17-pro-max-5g/specs/",
    "representative": false,
    "creative": false
  },
  "xiaomi-redmi-note-17-pro": {
    "name": "REDMI Note 17 Pro 5G",
    "source": "https://www.mi.com/in/product/redmi-note-17-pro-5g/specs/",
    "representative": false,
    "creative": false
  },
  "xiaomi-redmi-note-17": {
    "name": "REDMI Note 17 5G",
    "source": "https://www.mi.com/in/product/redmi-note-17-5g/specs/",
    "representative": false,
    "creative": false
  },
  "xiaomi-redmi-17": {
    "name": "REDMI 17 5G",
    "source": "https://www.mi.com/in/product/redmi-17-5g/specs/",
    "representative": false,
    "creative": false
  },
  "xiaomi-redmi-note-15-pro": {
    "name": "REDMI Note 15 Pro+ 5G",
    "source": "https://www.mi.com/in/product/redmi-note-15-pro-plus-5g/",
    "representative": false,
    "creative": false
  },
  "xiaomi-xiaomi-17-ultra": {
    "name": "Xiaomi 17 Ultra",
    "source": "https://www.mi.com/in/product/xiaomi-17-ultra/specs/",
    "representative": false,
    "creative": true
  },
  "xiaomi-xiaomi-17t": {
    "name": "Xiaomi 17T",
    "source": "https://www.mi.com/in/product/xiaomi-17t/specs/",
    "representative": false,
    "creative": true
  },
  "xiaomi-redmi-15-15c-15a": {
    "name": "REDMI 15 5G / REDMI 15C 5G / REDMI 15A 5G",
    "source": "https://www.mi.com/in/product/redmi-15-5g/",
    "representative": false,
    "creative": true
  },
  "xiaomi-redmi-a7-a7-pro-4g": {
    "name": "REDMI A7 / REDMI A7 Pro 4G",
    // The Bangladesh A7 page cannot confirm this India series or the Pro model.
    "source": "",
    "representative": false,
    "creative": true
  },
  "apple-iphone-18-pro-max": {
    "name": "iPhone 18 Pro Max · Burgundy",
    "source": "https://www.apple.com/in/iphone-18-pro/",
    "representative": false,
    "creative": true
  },
  "apple-iphone-18-pro": {
    "name": "iPhone 18 Pro · Silver",
    "source": "https://www.apple.com/in/iphone-18-pro/",
    "representative": false,
    "creative": true
  },
  "apple-iphone-17-series": {
    "name": "iPhone 17e, iPhone 17, iPhone 17 Pro, iPhone 17 Pro Max और iPhone Air",
    "source": "https://www.apple.com/in/iphone/",
    "representative": false,
    "creative": true
  },
  "apple-iphone-16-series": {
    "name": "iPhone 16, 16 Plus, 16 Pro, 16 Pro Max और 16e",
    "source": "https://support.apple.com/en-in/108044",
    "representative": false,
    "creative": true
  },
  "apple-iphone-15-series": {
    "name": "iPhone 15, 15 Plus, 15 Pro और 15 Pro Max",
    "source": "https://www.apple.com/in/newsroom/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/",
    "representative": false,
    "creative": true
  }
};
// A completed image becomes active only after that individual asset is published.
const studioImageIds = new Set<string>(JSON.parse(process.env.NEXT_PUBLIC_STUDIO_IMAGE_IDS || "[]"));
for (const brand of phoneBrands) {
  for (const model of brand.models) {
    if (!studioImageIds.has(model.id)) continue;
    const reference = studioImageReferences[model.id];
    model.image = `/images/mw-studio-${model.id}.webp`;
    model.imageAlt = `${reference?.name ?? model.name} की साफ़ product image`;
    model.imageKind = reference?.creative ? "creative" : undefined;
    model.imageCaption = reference ? `तस्वीर में: ${reference.name}${reference.representative ? " · इस series का model" : ""}।` : undefined;
    model.imageSource = reference?.source;
    model.gallery = [{ src: model.image, alt: model.imageAlt }];
  }
  const cover = brand.models.find((model) => studioImageIds.has(model.id));
  if (cover) { brand.image = cover.image; brand.imageAlt = cover.imageAlt; }
}
// Prefer the verified product photo over campaign artwork on every V80 card.
Object.assign(vivoV80, {
  image: '/images/vivo-v80-sunrise-official.png',
  imageAlt: 'vivo V80 5G का Sunrise Anthem colour',
  imageKind: undefined,
  imageCaption: 'तस्वीर में Sunrise Anthem colour है।',
  imageSource: 'https://www.vivo.com/in/products/param/v80',
  gallery: [{ src: '/images/vivo-v80-sunrise-official.png', alt: 'vivo V80 Sunrise Anthem' }],
  checked: '2026-11-25',
} satisfies Partial<PhoneModel>);

// Verified India reference: override older promotional images only for this model.
// Keep the existing model ID so saved shortlists and incoming links still work.
const verified17T = xiaomiBrand.models.find(model => model.id === 'xiaomi-xiaomi-17t')!;
Object.assign(verified17T, {
  image: '/images/xiaomi-17t-official-colours.png',
  imageAlt: 'Xiaomi 17T — Violet, Blue और Black, official Xiaomi India product image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/xiaomi-17t/specs/',
  gallery: [{ src: '/images/xiaomi-17t-official-colours.png', alt: 'Xiaomi 17T के Violet, Blue और Black colours' }],
  display: '6.59-inch AMOLED · 2756 × 1268 · up to 120 Hz',
  camera: '50MP main OIS + 50MP 5× telephoto OIS + 12MP ultra-wide · 32MP front',
  processor: 'Dimensity 8500-Ultra · 12GB LPDDR5X · UFS 4.1',
  power: '6500mAh silicon-carbon · 67W wired · up to 22.5W reverse wired charging',
  software: 'HyperOS 3 / Android 16 · 4 Android generations + 6 years security updates',
  colours: [{ name: 'Violet', hex: '#b2a1b8' }, { name: 'Blue', hex: '#bdd6e9' }, { name: 'Black', hex: '#303035' }],
  variants: ['12GB / 256GB', '12GB / 512GB'],
  note: 'India specifications verified हैं। Colour और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/xiaomi-17t/specs/', checked: '2026-11-01',
  reasons: { camera: 'Leica main और 5× telephoto cameras को जानिए।', everyday: '6.59-inch display और 6500mAh battery की जानकारी देखिए।', updates: '4 Android generations और 6 years security support का brand commitment।' },
} satisfies Partial<PhoneModel>);
// India references checked on 2 November 2026. Existing IDs remain stable.
const verified17 = xiaomiBrand.models.find(model => model.id === 'xiaomi-xiaomi-17-17t')!;
Object.assign(verified17, {
  image: '/images/xiaomi-17-official-colours.png',
  imageAlt: 'Xiaomi 17 — Ice Blue, Venture Green और Black, official Xiaomi India product image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/xiaomi-17/specs/',
  gallery: [{ src: '/images/xiaomi-17-official-colours.png', alt: 'Xiaomi 17 के Ice Blue, Venture Green और Black colours' }],
  display: '16 cm CrystalRes OLED · 2656 × 1220 · 1–120 Hz',
  camera: '50MP main OIS + 50MP 60mm telephoto OIS + 50MP ultra-wide · 50MP autofocus front',
  processor: 'Snapdragon 8 Elite Gen 5 · 12GB LPDDR5X · UFS 4.1',
  power: '6330mAh · 100W wired · 50W wireless charging',
  software: 'HyperOS 3 / Android 16',
  colours: [{ name: 'Ice Blue', hex: '#c5e1e9' }, { name: 'Venture Green', hex: '#526b58' }, { name: 'Black', hex: '#242428' }],
  variants: ['12GB / 512GB', '12GB / 256GB'],
  note: 'Leica cameras और 16 cm OLED display को जानिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/xiaomi-17/specs/', checked: '2026-11-02',
  reasons: { camera: '50MP Leica cameras और 60mm floating telephoto की जानकारी देखिए।', everyday: '16 cm display और 6330mAh battery को जानिए।', updates: 'Android 16 और HyperOS 3 की जानकारी देखिए।' },
} satisfies Partial<PhoneModel>);
const verified17Ultra = xiaomiBrand.models.find(model => model.id === 'xiaomi-xiaomi-17-ultra')!;
Object.assign(verified17Ultra, {
  image: '/images/xiaomi-17-ultra-official-colours.png',
  imageAlt: 'Xiaomi 17 Ultra — White और Black, official Xiaomi India product image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/xiaomi-17-ultra/specs/',
  gallery: [{ src: '/images/xiaomi-17-ultra-official-colours.png', alt: 'Xiaomi 17 Ultra के White और Black colours' }],
  display: '6.9-inch HyperRGB OLED · 2608 × 1200 · 1–120 Hz',
  camera: '50MP main OIS + 200MP 75–100mm telephoto OIS + 50MP ultra-wide · 50MP autofocus front',
  processor: 'Snapdragon 8 Elite Gen 5 · 16GB LPDDR5X · UFS 4.1',
  power: '6000mAh · 90W wired · 50W wireless charging',
  software: 'HyperOS 3 / Android 16',
  colours: [{ name: 'White', hex: '#d6d6d6' }, { name: 'Black', hex: '#242428' }],
  variants: ['16GB / 512GB'],
  note: 'Leica cameras और 75–100mm continuous optical zoom को जानिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/xiaomi-17-ultra/specs/', checked: '2026-11-02',
  reasons: { camera: '1-inch main sensor और 200MP telephoto की जानकारी देखिए।', everyday: '6.9-inch display और 6000mAh battery को जानिए।', updates: 'Android 16 और HyperOS 3 की जानकारी देखिए।' },
} satisfies Partial<PhoneModel>);
const verifiedNote17 = xiaomiBrand.models.find(model => model.id === 'xiaomi-redmi-note-17')!;
Object.assign(verifiedNote17, {
  name: 'REDMI Note 17 5G',
  image: '/images/redmi-note-17-official-colours.png',
  imageAlt: 'REDMI Note 17 5G — Starlight Purple, Dark Night और Arctic Blue, official Xiaomi India image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/redmi-note-17-5g/specs/',
  gallery: [{ src: '/images/redmi-note-17-official-colours.png', alt: 'REDMI Note 17 5G के Starlight Purple, Dark Night और Arctic Blue colours' }],
  display: '17.75 cm TrueColour AMOLED · 2396 × 1080 · up to 120 Hz',
  camera: '50MP main · 8MP front · 1080p / 30 fps video',
  processor: 'Snapdragon 4 Gen 4 · LPDDR4X · UFS 2.2',
  power: '8000mAh silicon-carbon · 45W wired · up to 22.5W reverse wired charging',
  software: 'HyperOS 3 / Android 16 · 4 years OS + 6 years security updates',
  colours: [{ name: 'Starlight Purple', hex: '#c4b8dd' }, { name: 'Dark Night', hex: '#303033' }, { name: 'Arctic Blue', hex: '#b7dbe4' }],
  variants: ['6GB / 128GB', '8GB / 128GB'],
  note: '8000mAh battery और AMOLED display को जानिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/redmi-note-17-5g/specs/', checked: '2026-11-02',
  reasons: { camera: '50MP camera और 1080p video की जानकारी देखिए।', everyday: '8000mAh battery और 45W charging को जानिए।', updates: 'Brand का 4 years OS और 6 years security support commitment देखिए।' },
} satisfies Partial<PhoneModel>);
const verifiedNote17ProMax = xiaomiBrand.models.find(model => model.id === 'xiaomi-redmi-note-17-pro-max')!;
Object.assign(verifiedNote17ProMax, {
  name: 'REDMI Note 17 Pro Max 5G',
  image: '/images/redmi-note-17-pro-max-official-black.png',
  imageAlt: 'REDMI Note 17 Pro Max 5G — Stealth Black rear view, official Xiaomi India image',
  imageKind: undefined,
  imageCaption: 'तस्वीर में Stealth Black का rear view है। दूसरे colour की पुष्टि enquiry पर कीजिए।',
  imageSource: 'https://www.mi.com/in/product/redmi-note-17-pro-max-5g/specs/',
  gallery: [{ src: '/images/redmi-note-17-pro-max-official-black.png', alt: 'REDMI Note 17 Pro Max 5G का Stealth Black rear view' }],
  display: '6.83-inch AMOLED · 2772 × 1280 · up to 120 Hz',
  camera: '50MP main OIS + 8MP ultra-wide · 32MP front · rear/front 4K / 30 fps',
  processor: 'Snapdragon 6 Gen 5 · LPDDR5X · UFS 4.1',
  power: '10000mAh silicon-carbon · 100W wired · up to 27W reverse wired charging',
  software: 'HyperOS 3 / Android 16 · 4 years OS + 6 years security updates',
  colours: [{ name: 'Stealth Black', hex: '#333335' }, { name: 'Matcha Green', hex: '#bac4ac' }, { name: 'Secret Sunrise', hex: '#f3e4db' }],
  variants: ['8GB / 256GB', '12GB / 256GB'],
  note: '10000mAh battery और 50MP OIS camera को जानिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/redmi-note-17-pro-max-5g/specs/', checked: '2026-11-02',
  reasons: { camera: '50MP OIS और rear/front 4K video की जानकारी देखिए।', everyday: '10000mAh battery और 100W charging को जानिए।', updates: 'Brand का 4 years OS और 6 years security support commitment देखिए।' },
} satisfies Partial<PhoneModel>);
const verifiedNote17Pro = xiaomiBrand.models.find(model => model.id === 'xiaomi-redmi-note-17-pro')!;
Object.assign(verifiedNote17Pro, {
  name: 'REDMI Note 17 Pro 5G',
  image: '/images/redmi-note-17-pro-official-colours.png',
  imageAlt: 'REDMI Note 17 Pro 5G — Stealth Black, Purple Vibe और Cloud Blue, official Xiaomi India image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/redmi-note-17-pro-5g/specs/',
  gallery: [{ src: '/images/redmi-note-17-pro-official-colours.png', alt: 'REDMI Note 17 Pro 5G के Stealth Black, Purple Vibe और Cloud Blue colours' }],
  display: '6.83-inch AMOLED · 2772 × 1280 · up to 120 Hz',
  camera: '50MP main OIS + 8MP ultra-wide · 16MP front · 1080p / 30 fps video',
  processor: 'Snapdragon 6s Gen 4 · LPDDR4X · 128GB: UFS 2.2 / 256GB: UFS 3.1',
  power: '9000mAh silicon-carbon · 67W wired · up to 22.5W reverse wired charging',
  software: 'HyperOS 3 / Android 16 · 4 years OS + 6 years security updates',
  colours: [{ name: 'Purple Vibe', hex: '#c5b6d4' }, { name: 'Cloud Blue', hex: '#bfd9ed' }, { name: 'Stealth Black', hex: '#333335' }],
  variants: ['8GB / 128GB', '8GB / 256GB'],
  note: '9000mAh battery और 50MP OIS camera को जानिए। 128GB और 256GB variants की storage technology अलग है।',
  source: 'https://www.mi.com/in/product/redmi-note-17-pro-5g/specs/', checked: '2026-11-02',
  reasons: { camera: '50MP OIS और 16MP selfie camera की जानकारी देखिए।', everyday: '9000mAh battery और 67W charging को जानिए।', updates: 'Brand का 4 years OS और 6 years security support commitment देखिए।' },
} satisfies Partial<PhoneModel>);
const verifiedRedmi17 = xiaomiBrand.models.find(model => model.id === 'xiaomi-redmi-17')!;
Object.assign(verifiedRedmi17, {
  name: 'REDMI 17 5G',
  image: '/images/redmi-17-official-colours.png',
  imageAlt: 'REDMI 17 5G — Absolute Black, Endless Blue और Eternal Orange, official Xiaomi India image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की product image · दुकान का stock enquiry पर confirm होगा।',
  imageSource: 'https://www.mi.com/in/product/redmi-17-5g/specs/',
  gallery: [{ src: '/images/redmi-17-official-colours.png', alt: 'REDMI 17 5G के Absolute Black, Endless Blue और Eternal Orange colours' }],
  display: '6.9-inch HD+ · up to 120 Hz · Gorilla Glass 7i',
  camera: '50MP main · 8MP front',
  processor: 'Snapdragon 4 Gen 5 · LPDDR4X · UFS 2.2',
  power: '7900mAh · 45W wired · up to 22.5W reverse wired charging',
  software: 'HyperOS 3 / Android 16 · 4 years OS + 6 years security updates',
  colours: [{ name: 'Absolute Black', hex: '#333335' }, { name: 'Endless Blue', hex: '#4a6497' }, { name: 'Eternal Orange', hex: '#ed8866' }],
  variants: ['6GB / 128GB', '8GB / 128GB'],
  note: '7900mAh battery और Snapdragon 4 Gen 5 की जानकारी देखिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।',
  source: 'https://www.mi.com/in/product/redmi-17-5g/specs/', checked: '2026-11-02',
  reasons: { camera: '50MP main और 8MP front camera को जानिए।', everyday: '7900mAh battery और 120Hz display की जानकारी देखिए।', updates: 'Brand का 4 years OS और 6 years security support commitment देखिए।' },
} satisfies Partial<PhoneModel>);
const verifiedRedmi17c = xiaomiBrand.models.find(model => model.id === 'xiaomi-redmi-17c-5g')!;
Object.assign(verifiedRedmi17c, {
  image: '/images/redmi-17c-official-colours.png',
  imageAlt: 'REDMI 17C 5G — Dark Night, Coffee Brew और Purple Dawn, official Xiaomi India image',
  imageKind: undefined,
  imageCaption: 'Xiaomi India की original product image · colour और दुकान के stock की पुष्टि enquiry पर कीजिए।',
  imageSource: 'https://www.mi.com/in/product/redmi-17c-5g/specs/',
  gallery: [{ src: '/images/redmi-17c-official-colours.png', alt: 'REDMI 17C 5G के Dark Night, Coffee Brew और Purple Dawn colours' }],
  display: '6.9-inch HD+ · 1600 × 720 · up to 120 Hz',
  camera: '50MP main · 8MP front · 1080p / 30 fps video',
  processor: 'MediaTek Dimensity 6300 · LPDDR4X · UFS 2.2',
  power: '6000mAh · 33W wired · 10W reverse wired charging · 33W charger in box',
  software: 'HyperOS 3 / Android 16 · 2 years OS + 4 years security updates',
  checked: '2026-11-02',
  reasons: { camera: '50MP camera और 1080p video को जानिए।', everyday: '6000mAh battery और 120Hz display की जानकारी देखिए।', updates: 'Brand का 2 years OS और 4 years security support commitment देखिए।' },
} satisfies Partial<PhoneModel>);
// Apple India audit, 3 November 2026: storage options are preferences, not stock.
for (const [id, size, resolution, hours, finish] of [
  ['apple-iphone-18-pro', '6.3', '2622 × 1206', '34', 'Silver'],
  ['apple-iphone-18-pro-max', '6.9', '2868 × 1320', '43', 'Burgundy'],
]) {
  const model = phoneBrands.find(brand => brand.slug === 'apple')!.models.find(model => model.id === id)!;
  const file = `/images/${id.slice(6)}-official-rear.jpg`;
  Object.assign(model, {
    image: file, imageAlt: `${model.name} — ${finish}, original Apple India product image`, imageKind: undefined,
    imageCaption: `तस्वीर में ${finish} का rear view है। दूसरे colour और दुकान के stock की पुष्टि enquiry पर कीजिए।`,
    imageSource: 'https://www.apple.com/in/shop/buy-iphone/iphone-18-pro',
    gallery: [{ src: file, alt: `${model.name} का ${finish} rear view · original Apple image` }, { src: `/images/${id.slice(6)}-official.jpg`, alt: `${model.name} का ${finish} camera close-up · original Apple image` }],
    display: `${size}-inch Super Retina XDR OLED · ${resolution} · ProMotion up to 120 Hz`,
    camera: '48MP Fusion main + 48MP ultra-wide + 48MP 4x telephoto · 18MP front',
    processor: 'Apple A20 Pro · 6-core CPU · 7-core GPU',
    power: `Apple का up to ${hours} hours video playback claim · MagSafe / Qi2 up to 25W · adapter अलग से`,
    software: 'iOS 27 · Apple Intelligence की availability language और region पर निर्भर है।',
    colours: [{ name: 'Black', hex: '#303033' }, { name: 'Silver', hex: '#d8d8da' }, { name: 'Glacier', hex: '#b5c8d5' }, { name: 'Burgundy', hex: '#6d2534' }],
    variants: ['256GB', '512GB', '1TB', '2TB'],
    note: `${model.name} की India specifications देखिए। Colour, storage और दुकान के stock की पुष्टि enquiry पर होगी।`,
    source: 'https://www.apple.com/in/iphone-18-pro/specs/', checked: '2026-11-03',
    reasons: { camera: '48MP camera system और variable aperture की जानकारी देखिए।', everyday: `${size}-inch display और video playback claim को जानिए।`, updates: 'Current iOS और Apple की feature availability देखिए।' },
  } satisfies Partial<PhoneModel>);
}
// Google Store India lists one memory option per Pro model in this audit.
for (const [id, size, resolution, capacity, watts, colours] of [
  ['google-pixel-10-pro', '6.3', '1280 × 2856', '4870', '15', ['Moonstone', 'Jade', 'Porcelain', 'Obsidian']],
  ['google-pixel-10-pro-xl', '6.8', '1344 × 2992', '5200', '25', ['Moonstone', 'Jade', 'Obsidian']],
] as const) {
  const model = phoneBrands.find(brand => brand.slug === 'google')!.models.find(model => model.id === id)!;
  const file = `/images/${id.slice(7)}-official-moonstone.webp`;
  Object.assign(model, {
    image: file, imageAlt: `${model.name} — Moonstone front and rear, original Google Store India image`, imageKind: undefined,
    imageCaption: 'तस्वीर में Moonstone colour है। दूसरे colour और दुकान के stock की पुष्टि enquiry पर कीजिए।',
    imageSource: 'https://store.google.com/in/product/pixel_10_pro?hl=en-IN',
    gallery: [{ src: file, alt: `${model.name} का Moonstone front और rear view · original Google image` }],
    display: `${size}-inch Super Actua LTPO OLED · ${resolution} · 1–120 Hz`,
    camera: '50MP wide + 48MP ultra-wide + 48MP 5x telephoto · 42MP front',
    processor: 'Google Tensor G5 · Titan M2 · 16GB RAM / 256GB storage',
    power: `${capacity}mAh typical · USB-C PPS fast charging · Pixelsnap / Qi2 up to ${watts}W`,
    software: 'Android 16 at launch · 7 years OS/security/Pixel Drop updates, पहली US availability से',
    colours: colours.map(name => ({ name, hex: ({ Moonstone: '#949ba7', Jade: '#b9cbb7', Porcelain: '#eee9dd', Obsidian: '#303033' } as Record<string, string>)[name] })),
    variants: ['16GB / 256GB'],
    note: `${model.name} की India specifications देखिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।`,
    source: 'https://store.google.com/in/product/pixel_10_pro_specs?hl=en-IN', checked: '2026-11-03',
    reasons: { camera: '5x optical telephoto और 42MP autofocus selfie camera को जानिए।', everyday: `${capacity}mAh battery और ${size}-inch display की जानकारी देखिए।`, updates: 'Google का 7 years OS और security support commitment देखिए।' },
  } satisfies Partial<PhoneModel>);
}
// Nothing's India product records settle memory options without creating stock.
const nothingBrand = phoneBrands.find(brand => brand.slug === 'nothing')!;
for (const [id, file, colour] of [
  ['nothing-nothing-phone-3', '/images/nothing-phone-3-official-white.png', 'White'],
  ['nothing-nothing-phone-3a', '/images/nothing-phone-3a-official-black.png', 'Black'],
]) {
  const model = nothingBrand.models.find(model => model.id === id)!;
  const pro = id.endsWith('-3');
  const source = `https://in.nothing.tech/products/${pro ? 'phone-3' : 'phone-3a'}`;
  Object.assign(model, {
    image: file, imageAlt: `${model.name} — ${colour} rear view, original Nothing India image`, imageKind: undefined,
    imageCaption: `तस्वीर में ${colour} का rear view है। दूसरे colour और दुकान के stock की पुष्टि enquiry पर कीजिए।`,
    imageSource: source, gallery: [{ src: file, alt: `${model.name} का ${colour} rear view · original Nothing image` }],
    display: pro ? '6.67-inch flexible AMOLED · 1260 × 2800 · up to 120 Hz' : '6.77-inch flexible AMOLED · up to 120 Hz · Panda glass',
    camera: pro ? '50MP main + 50MP ultra-wide + 50MP 3x periscope · 50MP front' : '50MP main OIS + 50MP 2x telephoto + 8MP ultra-wide · 32MP front',
    processor: pro ? 'Snapdragon 8s Gen 4 · Adreno 825' : 'Snapdragon 7s Gen 3 · up to 2.5 GHz',
    power: pro ? '5500mAh India battery · 65W wired · 15W wireless charging' : '5000mAh · 50W wired · 7.5W reverse wired charging',
    software: pro ? 'India product page: Nothing OS 4 / Android 16 · 5 years Android + 7 years security updates' : 'India product page: Nothing OS 3.1 / Android 15 · 3 years Android + 6 years security updates',
    colours: pro ? [{ name: 'White', hex: '#e9e9e5' }, { name: 'Black', hex: '#303033' }] : [{ name: 'White', hex: '#e9e9e5' }, { name: 'Black', hex: '#303033' }, { name: 'Blue', hex: '#9eafc7' }],
    variants: pro ? ['12GB / 256GB', '16GB / 512GB'] : ['8GB / 128GB', '8GB / 256GB'],
    note: `${model.name} की India specifications देखिए। Colour, variant और दुकान के stock की पुष्टि enquiry पर होगी।`,
    source, checked: '2026-11-03',
    reasons: { camera: pro ? 'चार 50MP cameras और 3x periscope को जानिए।' : '50MP main और 2x telephoto की जानकारी देखिए।', everyday: pro ? 'India की 5500mAh battery और 65W charging को जानिए।' : '5000mAh battery और AMOLED display की जानकारी देखिए।', updates: 'Manufacturer की Android और security support policy देखिए।' },
  } satisfies Partial<PhoneModel>);
}
xiaomiBrand.image = verified17Ultra.image;
xiaomiBrand.imageAlt = verified17Ultra.imageAlt;
// A family is a navigation group, never an individual selectable model.
export const legacyGuideGroups: Record<string, { brand: string; query: string }> = {
  'samsung-galaxy-a-series-2026': { brand: 'samsung', query: 'Galaxy A' },
  'samsung-galaxy-a-series-2025': { brand: 'samsung', query: 'Galaxy A' },
  'oppo-oppo-reno-series-2026': { brand: 'oppo', query: 'OPPO Reno' },
};
const samsungBrand = phoneBrands.find(brand => brand.slug === 'samsung')!;
samsungBrand.models = [
  ...samsungBrand.models.filter(model => !(model.id in legacyGuideGroups)),
  ...samsungAIndia.map(model => ({ ...model, system: 'Android' as const })),
].sort((a, b) => a.rank - b.rank);
const oppoBrand = phoneBrands.find(brand => brand.slug === 'oppo')!;
const auditedOppoIds = new Set(oppoIndia.map(model => model.id));
oppoBrand.models = [
  ...oppoBrand.models.filter(model => !(model.id in legacyGuideGroups) && !auditedOppoIds.has(model.id)),
  ...oppoIndia.map(model => ({ ...model, system: 'Android' as const })),
].sort((a, b) => a.rank - b.rank);
xiaomiBrand.models.push(...redmiNote14India.map((model): PhoneModel => ({
  ...model, brand: 'Xiaomi Redmi', brandSlug: 'xiaomi', system: 'Android', status: 'available',
  reasons: { camera: model.camera, everyday: model.note, updates: model.software },
})));
phoneBrands.push(...enquiryBrands);
export const phoneModels:PhoneModel[]=phoneBrands.flatMap(x=>x.models);
export function searchPhoneModels(query: string, rows:Record<string,PhoneSearch> = {}): PhoneModel[] {
  const phrase = query.trim().toLowerCase().replace(/\s+/g, ' ');
  // Preserve a series phrase as a group: the letter A also occurs in Samsung.
  const group = Object.values(legacyGuideGroups).find(group => group.query.toLowerCase() === phrase);
  if (group) return phoneModels.filter(model => model.brandSlug === group.brand && model.name.toLowerCase().startsWith(phrase));
  const terms = (queryText(query) || phrase).split(' ').filter(Boolean);
  if (!terms.length) return [...phoneModels];
  return phoneModels.flatMap(model => {
    const row = rows[model.id] ?? { name:phoneName(model.brand,model.name) };
    const hit = phoneHit(row,terms);
    return hit ? [{model,rank:hit.rank}] : [];
  }).sort((a,b)=>a.rank-b.rank).map(({model})=>model);
}
export const shortlistStorageKey = 'mobile-world-shortlist-v1';
export function catalogueGuidePath(id: string) { return '/products/guide/' + encodeURIComponent(id); }

export function catalogueGuideReference(model: PhoneModel) {
  const reference = studioImageReferences[model.id];
  return {
    isSeries: reference?.representative === true || /series|\s\/\s/i.test(model.name),
    source: model.source || reference?.source || '',
  };
}
export const availablePhoneModels=phoneModels.filter(x=>x.status!=="upcoming");
export const upcomingPhoneModels:PhoneModel[]=[];
export function validModelIds(value:string|null):string[]{return[...new Set((value??"").split(","))].filter(id=>phoneModels.some(p=>p.id===id)).slice(0,phoneModels.length)}
export function recommendPhones(system:string):PhoneModel[]{const base=availablePhoneModels.filter(p=>system==="any"||p.system===system);return base.slice(0,4)}
export function modelDisplayName(model: Pick<PhoneModel, 'brand' | 'name'>): string {
  const name = model.name.trim(), brand = model.brand.trim();
  const prefixes = [brand, brand.split(/\s+/).at(-1) ?? ''].filter(Boolean);
  return prefixes.some(prefix => name.toLowerCase() === prefix.toLowerCase() || name.toLowerCase().startsWith(prefix.toLowerCase() + ' ')) ? name : `${brand} ${name}`.trim();
}
export function modelEnquiry(models: PhoneModel[], details = ''): string {
  const names = models.map((model, index) => `${index + 1}. ${modelDisplayName(model)}`).join('\n');
  return shop.phone.whatsapp + '?text=' + encodeURIComponent(`नमस्ते Mobile World! मुझे इन models की जानकारी चाहिए:\n${names}${details ? '\n' + details : ''}`);
}
