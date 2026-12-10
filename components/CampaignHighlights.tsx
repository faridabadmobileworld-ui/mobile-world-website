import { MotionHeading } from "@/components/MotionHeading";
import { campaignIsLive, defaultCampaigns, type CampaignSettings } from "@/lib/campaigns/core";
import Image from "next/image";
import { shop } from "@/data/shop";
import { slideEnquiry } from "@/data/storefront";
import { IconArrow, IconFacebook, IconInstagram, IconWhatsApp, IconYouTube } from "./Icons";

export function FestivalHighlights({ settings = defaultCampaigns() }: { settings?: CampaignSettings }) {
  const diwali = campaignIsLive(settings.items.diwali), gifts = campaignIsLive(settings.items.gifts);
  if (!diwali && !gifts) return null;
  return <section className="festival-section" id="festival-highlights" aria-labelledby="festival-title">
    <div className="shopping-section-heading"><div><p className="shopping-overline">DIWALI SPECIAL · ख़ुशियों के साथ</p><MotionHeading as="h2" id="festival-title">इस बार, कुछ ख़ास।</MotionHeading></div></div>
    <div className="festival-grid">
      {diwali && <article className="festival-card festival-travel">
        <div className="festival-image"><Image src="/images/mw-diwali-2026.webp" alt="माँ वैष्णो देवी helicopter यात्रा और Diwali gifts का campaign artwork" fill sizes="(max-width:767px) 160vw, 850px" /></div>
        <div className="festival-copy"><p className="shopping-overline">DIWALI CAMPAIGN</p><h3>माँ वैष्णो देवी यात्रा वाली ख़ुशी।</h3><p>इस Diwali Offer के उपहारों में couples के लिए helicopter यात्रा, Fridge, Washing Machine, TV और Oven शामिल थे।</p><a className="mw-text-link" href="#diwali-winners">विजेताओं की ख़बर के लिए हमसे जुड़िए <IconArrow /></a></div>
      </article>}
      {gifts && <article className="festival-card">
        <div className="festival-image"><Image src="/images/mw-festival-gifts-2026.webp" alt="Trolley bag, cycle, soundbar और smartwatch का festival gift display" fill sizes="(max-width:767px) 160vw, 850px" /></div>
        <div className="festival-copy"><p className="shopping-overline">GIFTS और ACCESSORY OFFERS</p><h3>आपकी ख़रीदारी, आपकी ख़ुशी।</h3><p>Gifts, Apple/Samsung charger offers और दूसरे festival benefits की current eligibility हमारी team से समझिए।</p><a className="mw-text-link" href={slideEnquiry("मेरे चुने हुए product पर festival gifts और accessory offers की eligibility")} target="_blank" rel="noopener noreferrer">मेरे product पर क्या लागू है? <IconArrow /></a></div>
      </article>}
    </div>
    {diwali && settings.items.diwali.note && <p className="festival-terms">{settings.items.diwali.note}</p>}{gifts && settings.items.gifts.note && <p className="festival-terms">{settings.items.gifts.note}</p>}
    <p className="festival-terms">Campaign visuals सांकेतिक हैं। Gifts, participation, dates और stock की पुष्टि दुकान से कीजिए।</p>
  </section>;
}

export function DiwaliWinners() {
  const links = [
    { name: "Instagram", href: shop.social.instagram, Icon: IconInstagram },
    { name: "YouTube", href: shop.social.youtube, Icon: IconYouTube },
    { name: "Facebook", href: shop.social.facebook, Icon: IconFacebook },
    { name: "WhatsApp Channel", href: shop.social.whatsappChannel, Icon: IconWhatsApp },
  ];
  return (
    <section id="diwali-winners" className="campaign-social" aria-labelledby="winners-title">
      <div>
        <h2 id="winners-title">Diwali Offer के विजेताओं की घोषणा बहुत जल्द होगी।</h2>
        <p>घोषणा की ख़बर पाने के लिए हमारे official social media channels को follow करें।</p>
      </div>
      <nav className="campaign-social-links" aria-label="Mobile World के official social channels">
        {links.map(({ name, href, Icon }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon /><b>{name}</b></a>
        ))}
      </nav>
    </section>
  );
}
