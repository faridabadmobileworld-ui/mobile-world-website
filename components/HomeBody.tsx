import { MotionHeading } from "@/components/MotionHeading";
import Image from "next/image";
import Link from "next/link";
import { shop, fullAddress } from "@/data/shop";
import { livePosts, storePhotos } from "@/data/content";
import { homepageBrands } from "@/data/catalog";
import "./phone-brands.css";
import services from "./StoreServices.module.css";
import { IconArrow, IconWhatsApp, IconPin, IconPhone } from "./Icons";
import { LiveBadge } from "./StoreStatus";

export function HomeBody({ journey = true, section = "all" }: { current?: string; journey?: boolean; section?: "all" | "discovery" | "details" }) {
  const guideSlugs = ["new-phones", "best-laptops-students", "phone-exchange-guide"];
  const guides = guideSlugs.flatMap((slug) => livePosts().filter((p) => p.slug === slug));
  const guideImages = ["/images/iphone-display-at-the-mobile-world-counter-346d3e71.webp", "/images/laptop-for-study-and-office-a146b020.webp", "/images/counter-exchange-portal.webp"];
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

    <section className="mw-section" id="services" aria-labelledby="store-service-heading">
      <header className={services.heading}>
        <span>STORE SERVICES</span>
        <MotionHeading as="h2" id="store-service-heading">किस काम में मदद चाहिए?</MotionHeading>
      </header>
      <div className={services.spread}>
        {[
          {
            photo: "/images/counter-emi-orbit.webp", href: "/finance", title: "EMI पर ख़रीदना है?",
            tip: "Card EMI और Paper Finance की शर्तें देखिए। मंज़ूरी आपका Bank या Finance Partner देता है।",
            link: "ज़रूरी Documents देखिए",
          },
          {
            photo: "/images/counter-exchange-portal.webp", href: "/posts/phone-exchange-guide", title: "पुराना Phone बदलना है?",
            tip: "पहले Backup ले लीजिए। दुकान पर Phone की जाँच के बाद ही Exchange Value तय होगी।",
            link: "Exchange की तैयारी",
          },
          {
            photo: "/images/counter-repair-orbit.webp", href: "/repairing", title: "Phone में दिक्कत है?",
            tip: "कौन सा Model है और परेशानी कब से है? हमारी Team को दोनों बातें बताइए।",
            link: "Repair के बारे में पूछिए",
          },
        ].map(({ photo, href, title, tip, link }) => (
          <Link key={href} href={href} className={services.feature}>
            <div className={services.photo}>
              <Image src={photo} alt="" fill sizes="(max-width: 760px) 94vw, (max-width: 1440px) 35vw, 510px" />
            </div>
            <div className={services.copy}>
              <h3>{title}</h3>
              <p>{tip}</p>
              <span>{link}<IconArrow size={18} /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>

    </>}

    {section !== "discovery" && <>
    <section className="mw-community" aria-labelledby="community-title">
      <div className="mw-community-copy"><p className="shopping-overline">MOBILE WORLD · अपने लोगों के साथ</p><MotionHeading as="h2" id="community-title">हमारी दुकान,<br />आपके अनुभव</MotionHeading><p>Mobile World से ख़रीदारी करने वाले ग्राहकों ने Google पर अपने अनुभव लिखे हैं। आप भी पढ़िए कि उन्हें दुकान पर क्या अच्छा लगा और कहाँ सुधार की गुंजाइश है।</p><a className="mw-text-link" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer">Google reviews पढ़िए <IconArrow /></a>{journey && <div className="mw-story-mini"><span>1973 में एक किराना दुकान से हमारे परिवार का business शुरू हुआ।</span><Link href="/about">हमारा सफ़र जानिए <IconArrow /></Link></div>}</div>
      <div className="mw-community-photos">{[storePhotos[3],storePhotos[2]].map((p) => <figure key={p.src}><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width:700px) 45vw, 280px" /><figcaption>{p.title} · Mobile World</figcaption></figure>)}</div>
    </section>

    <section className="mw-section">
      <div className="shopping-section-heading"><div><p className="shopping-overline">ख़रीदने से पहले · उपयोगी GUIDES</p><MotionHeading as="h2">Phone या Laptop लेने से पहले</MotionHeading></div><Link href="/posts">सभी guides <IconArrow /></Link></div>
      <div className="mw-guide-grid">{guides.map((p, i) => <Link className="mw-guide" href={`/posts/${p.slug}`} key={p.slug}><div className="mw-guide-image"><Image src={guideImages[i]} alt={p.title} width={800} height={530} sizes="(max-width:700px) 90vw, 380px" /></div><div><span>GUIDE · ख़रीदारी से पहले</span><h3>{p.title}</h3><b>Guide पढ़िए <IconArrow /></b></div></Link>)}</div>
    </section>

    <section className="mw-visit" id="visit" aria-labelledby="visit-title">
      <div className="mw-visit-image"><Image src={storePhotos[1].src} alt="Gurudwara Rd पर Mobile World की दुकान का सामने से नज़ारा" width={720} height={340} sizes="(max-width:700px) 94vw, 550px" /><span><IconPin /> Jawahar Colony · Faridabad</span></div>
      <div className="mw-visit-copy"><p className="shopping-overline">ONLINE देखिए · STORE पर मिलिए</p><MotionHeading as="h2" id="visit-title">आपकी अपनी Mobile World</MotionHeading><p>दो Phones में फ़ैसला नहीं कर पा रहे? दुकान पर दोनों का Demo मिले तो हाथ में लेकर देखिए कि किसकी पकड़ आरामदायक है।</p><address>{fullAddress}</address><div className="mw-hours"><LiveBadge /><span>10:00 AM–10:00 PM · महीने की आख़िरी तारीख़ को बंद</span></div><div className="btns"><a className="shopping-primary" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer"><IconPin /> रास्ता देखिए</a><a className="shopping-secondary" href={shop.phone.tel}><IconPhone /> Call कीजिए</a></div><a className="mw-text-link mw-visit-chat" href={shop.phone.whatsapp} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> आने से पहले stock पूछ लीजिए</a></div>
    </section>
    </>}
  </>;
}
