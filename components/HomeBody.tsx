import { MotionHeading } from "@/components/MotionHeading";
import Image from "next/image";
import Link from "next/link";
import { shop } from "@/data/shop";
import { livePosts, storePhotos } from "@/data/content";
import { homepageBrands } from "@/data/catalog";
import "./phone-brands.css";
import { IconArrow, IconWhatsApp, IconPin, IconPhone } from "./Icons";
import { LiveBadge } from "./StoreStatus";

export function HomeBody({ journey = true, section = "all" }: { current?: string; journey?: boolean; section?: "all" | "discovery" | "details" }) {
  const guideSlugs = ["new-phones", "best-laptops-students", "phone-exchange-guide"];
  const guides = guideSlugs.flatMap((slug) => livePosts().filter((p) => p.slug === slug));
  const guideImages = ["/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp", "/images/laptop-for-study-and-office-a146b020.webp", "/images/purana-aur-naya-phone-counter-par.webp"];
  return <>
    {section !== "details" && <>
    <section className="mw-section" id="selected-models">
      <div className="shopping-section-heading wedding-selection-heading">
        <Image src="/wedding-season/rings-4k.webp" fill sizes="(min-width:1440px) 1440px, 100vw" alt="" />
        <div><p className="shopping-overline">SMARTPHONES</p><MotionHeading as="h2">अपना पसंदीदा Phone brand चुनिए</MotionHeading></div><Link href="/compare">Models compare कीजिए <IconArrow /></Link></div>
      <nav className="mw-brand-logo-grid" aria-label="Phone brands और models की जानकारी">
        {homepageBrands.map((brand) => <Link href={`/products?brand=${brand.slug}#smartphones`} className={`mw-brand-logo mw-brand-logo-${brand.slug}`} key={brand.slug} aria-label={`${brand.name} के Phones की जानकारी`}>
          {brand.logo ? <Image unoptimized src={brand.logo} alt={`${brand.name} logo`} width={180} height={70} sizes="(max-width:760px) 130px, 180px" /> : <span className="mw-brand-name">{brand.name}</span>}
        </Link>)}
      </nav>
    </section>

    <section className="mw-section" id="services">
      <div className="shopping-section-heading"><div><p className="shopping-overline">ख़रीदारी के साथ · हमारी SERVICES</p><MotionHeading as="h2">EMI, Exchange और Repair में मदद</MotionHeading></div></div>
      <div className="mw-service-grid">
        {[
          {n:"01", title:"EMI के लिए क्या चाहिए?", body:"Card EMI और paper finance के लिए ज़रूरी documents जानिए। मंज़ूरी का फ़ैसला bank या finance company करती है।", href:"/finance", link:"EMI की जानकारी लीजिए", mark:<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/></svg>},
          {n:"02", title:"पुराना Phone बदलना है?", body:"Exchange से पहले अपने data का backup ले लीजिए। दुकान पर Phone जाँचने के बाद ही exchange value तय होती है।", href:"/posts/phone-exchange-guide", link:"Exchange समझिए", mark:"↗"},
          {n:"03", title:"Phone में दिक्कत है?", body:"Settings बदलनी हैं या Phone की repair करानी है? हमारी team को model का नाम और अपनी परेशानी बताइए।", href:"/repairing", link:"Repairing की जानकारी", mark:"+"},
        ].map((s) => <Link className="mw-service-card" href={s.href} key={s.n}><div className="mw-service-top"><span>{s.mark}</span><small>{s.n}</small></div><h3>{s.title}</h3><p>{s.body}</p><b>{s.link}<IconArrow /></b></Link>)}
      </div>
    </section>

    </>}

    {section !== "discovery" && <>
    <section className="mw-community" aria-labelledby="community-title">
      <div className="mw-community-copy"><p className="shopping-overline">MOBILE WORLD · अपने लोगों के साथ</p><MotionHeading as="h2" id="community-title">हमारी दुकान,<br />आपके अनुभव</MotionHeading><p>Mobile World से ख़रीदारी करने वाले ग्राहकों ने Google पर अपने अनुभव लिखे हैं। आप भी पढ़िए कि उन्हें दुकान पर क्या अच्छा लगा और कहाँ सुधार की गुंजाइश है।</p><a className="mw-text-link" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer">Google reviews पढ़िए <IconArrow /></a>{journey && <div className="mw-story-mini"><span>1973 से परिवार का business · 2016 से Mobile World</span><Link href="/about">हमारा सफ़र जानिए <IconArrow /></Link></div>}</div>
      <div className="mw-community-photos">{[storePhotos[3],storePhotos[2]].map((p) => <figure key={p.src}><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width:700px) 45vw, 280px" /><figcaption>{p.title} · Mobile World</figcaption></figure>)}</div>
    </section>

    <section className="mw-section">
      <div className="shopping-section-heading"><div><p className="shopping-overline">ख़रीदने से पहले · उपयोगी GUIDES</p><MotionHeading as="h2">Phone या Laptop लेने से पहले</MotionHeading></div><Link href="/posts">सभी guides <IconArrow /></Link></div>
      <div className="mw-guide-grid">{guides.map((p, i) => <Link className="mw-guide" href={`/posts/${p.slug}`} key={p.slug}><div className="mw-guide-image"><Image src={guideImages[i]} alt={p.title} width={800} height={530} sizes="(max-width:700px) 90vw, 380px" /></div><div><span>GUIDE · ख़रीदारी से पहले</span><h3>{p.title}</h3><b>Guide पढ़िए <IconArrow /></b></div></Link>)}</div>
    </section>

    <section className="mw-visit" id="visit" aria-labelledby="visit-title">
      <div className="mw-visit-image"><Image src={storePhotos[1].src} alt="Gurudwara Road पर Mobile World की दुकान का सामने से नज़ारा" width={720} height={340} sizes="(max-width:700px) 94vw, 550px" /><span><IconPin /> Jawahar Colony · NIT Faridabad</span></div>
      <div className="mw-visit-copy"><p className="shopping-overline">ONLINE देखिए · STORE पर मिलिए</p><MotionHeading as="h2" id="visit-title">आपकी अपनी Mobile World</MotionHeading><p>दो Phones में फ़ैसला नहीं कर पा रहे? दुकान पर दोनों का Demo मिले तो हाथ में लेकर देखिए कि किसकी पकड़ आरामदायक है।</p><address>{shop.address.street}, {shop.address.landmark}, {shop.address.locality}, {shop.address.city}, {shop.address.state} – {shop.address.postalCode}</address><div className="mw-hours"><LiveBadge /><span>10:00 AM–10:00 PM · महीने की आख़िरी तारीख़ को बंद</span></div><div className="btns"><a className="shopping-primary" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer"><IconPin /> रास्ता देखिए</a><a className="shopping-secondary" href={shop.phone.tel}><IconPhone /> Call कीजिए</a></div><a className="mw-text-link mw-visit-chat" href={shop.phone.whatsapp} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> आने से पहले stock पूछ लीजिए</a></div>
    </section>
    </>}
  </>;
}
