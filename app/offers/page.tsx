import Link from 'next/link';
import { IphoneOffer } from '@/components/IphoneOffer';
import { IconArrow } from '@/components/Icons';
import { iphoneOffer, offerPhase } from '@/data/iphoneOffer';
import { shop } from '@/data/shop';
import { withSocialMetadata } from '@/lib/page-metadata';
import { jsonLdScript } from '@/data/schema';

export const revalidate = 60;

export function generateMetadata() {
  const active = offerPhase(new Date().getTime()) === 'active';
  const title = 'Faridabad में हमारी दुकान के Offers';
  const description = active
    ? `Jawahar Colony में iPhone 17 Finance पर एक Hotline Plus HTL-3001 Air Fryer FREE। ${iphoneOffer.lastDay}, ${iphoneOffer.lastTime}। Gift की शर्तें और EMI की जानकारी देखिए।`
    : 'Jawahar Colony, Faridabad में Mobile World के नए और पुराने Offers की तारीख़, Gift और Finance की जानकारी देखिए।';
  const metadata = withSocialMetadata({ title, description, alternates: { canonical: '/offers' } });
  if (!active) return metadata;
  const images = [{ url: iphoneOffer.image, width: 1600, height: 900, alt: 'iPhone 17 और Hotline Plus HTL-3001 Air Fryer का 3D चित्र' }];
  return { ...metadata, openGraph: { ...metadata.openGraph, images }, twitter: { ...metadata.twitter, images } };
}

export default function Offers() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'Mobile World के Offers', url: shop.siteUrl + '/offers', inLanguage: 'hi-IN',
    publisher: { '@type': 'Organization', name: shop.name },
    hasPart: { '@type': 'BlogPosting', url: shop.siteUrl + '/posts/' + iphoneOffer.slug, expires: iphoneOffer.closesAt },
  };
  return <div className="wrap mw-offers-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
    <header>
      <h1>हमारी दुकान के <span>Offers</span></h1>
      <Link href="/visit">{shop.address.locality}, {shop.address.city} <IconArrow /></Link>
    </header>
    <IphoneOffer placement="offers" />
    <section className="mw-offer-help">
      <h2>Finance पर लेने से पहले ये तीन बातें पूछ लीजिए</h2>
      <div>
        <div><h3>Gift किसके साथ है?</h3>
          <p>अपना model, colour और storage बताइए। हमारी team से उस पर लागू offer, Gift का सही model और दोनों की उपलब्धता पूछ लीजिए।</p></div>
        <div><h3>कुल कितना देना होगा?</h3>
          <p>सिर्फ़ महीने की EMI देखकर फ़ैसला मत लीजिए। Down payment, सारी किस्तें और अलग से लगने वाले charges का पूरा जोड़ हमसे समझ लीजिए।</p>
          <Link href="/finance">Finance की जानकारी <IconArrow /></Link></div>
        <div><h3>साथ क्या लाना है?</h3>
          <p>जिसके नाम पर Finance होना है, वो ख़ुद दुकान पर आएँ। Documents की ज़रूरत आपके plan पर निर्भर करती है। WhatsApp पर OTP या PIN कभी न भेजें।</p>
          <Link href="/finance#documents">Documents की list <IconArrow /></Link></div>
      </div>
    </section>
  </div>;
}
