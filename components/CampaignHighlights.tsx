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
    <div className="shopping-section-heading"><div><p className="shopping-overline">दुकान पर · GIFTS और OFFERS</p><MotionHeading as="h2" id="festival-title">Gifts और campaign की जानकारी।</MotionHeading></div></div>
    <div className="festival-grid">
      {diwali && <article className="festival-card festival-travel">
        <div className="wedding-prizes-art" aria-hidden="true" />
        <div className="festival-copy"><p className="shopping-overline">DIWALI OFFER</p><h3>दिवाली के उपहार</h3>
          <p>इस ऑफ़र के उपहारों में जोड़ों के लिए हेलिकॉप्टर यात्रा, फ्रिज, वॉशिंग मशीन, टीवी और ओवन शामिल थे।</p>
          <a className="mw-text-link" href="#diwali-winners">विजेताओं की घोषणा की जानकारी <IconArrow /></a></div>
      </article>}
      {gifts && <article className="festival-card">
        <div className="festival-image"><Image src="/images/mw-festival-gifts-2026.webp" alt="Trolley bag, cycle, soundbar और smartwatch का festival gift display" fill sizes="(max-width:767px) 160vw, 850px" /></div>
        <div className="festival-copy"><p className="shopping-overline">GIFTS और ACCESSORY OFFERS</p><h3>आपकी ख़रीदारी, आपकी ख़ुशी।</h3><p>Gifts, Apple/Samsung charger offers और दूसरे festival benefits की current eligibility हमारी team से समझिए।</p><a className="mw-text-link" href={slideEnquiry("मेरे चुने हुए product पर festival gifts और accessory offers की eligibility")} target="_blank" rel="noopener noreferrer">मेरे product पर क्या लागू है? <IconArrow /></a></div>
      </article>}
    </div>
    {gifts && settings.items.gifts.note && <p className="festival-terms">{settings.items.gifts.note}</p>}
    <p className="festival-terms">Campaign visuals सांकेतिक हैं। Gifts, participation, dates और stock की पुष्टि दुकान से कीजिए।</p>
  </section>;
}

export function DiwaliWinners({ note }: { note: string }) {
  const links = [
    { name: "Instagram", href: shop.social.instagram, Icon: IconInstagram },
    { name: "YouTube", href: shop.social.youtube, Icon: IconYouTube },
    { name: "Facebook", href: shop.social.facebook, Icon: IconFacebook },
    { name: "WhatsApp Channel", href: shop.social.whatsappChannel, Icon: IconWhatsApp },
  ];
  return (
    <section id="diwali-winners" className="campaign-social" aria-labelledby="winners-title">
      <Image className="wedding-social-art" src="/wedding-season/mandap-4k.webp" alt="" fill sizes="(min-width:1440px) 1440px, 100vw" />
      <div className="wedding-winners-copy">
        <span className="diwali-edition" lang="en">Diwali Offer 2026</span>
        <h2 id="winners-title">{note.trim() ? "विजेताओं की जानकारी" : "विजेताओं की घोषणा जल्द होगी"}</h2>
        <p>{note.trim() || "हम सोशल मीडिया पर लाइव आकर विजेताओं के नाम बताएँगे। घोषणा के बाद पूरी सूची इसी वेबसाइट पर भी मिलेगी।"}</p>
      </div>
      <nav className="campaign-social-links" aria-label="Mobile World के official social channels">
        {links.map(({ name, href, Icon }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon /><b>{name}</b></a>
        ))}
      </nav>
    </section>
  );
}
