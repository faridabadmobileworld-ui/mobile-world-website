import { CompareLink } from './commerce/CompareLink';
import { hotlineChoiceId } from '@/lib/compare/ids';
import Image from 'next/image';
import Link from 'next/link';
import { iphoneOffer as offer, offerPhase } from '@/data/iphoneOffer';
import { shop } from '@/data/shop';
import { GiftMotion } from './GiftMotion';
import { OfferClock } from './OfferClock';
import { IconArrow, IconWhatsApp } from './Icons';

const postPath = '/posts/' + offer.slug;
const enquire = shop.phone.whatsapp + '?text=' + encodeURIComponent(
  'नमस्ते Mobile World! iPhone 17 Finance पर FREE Hotline Plus HTL-3001 Air Fryer वाला offer देखा। अपने पसंद के colour और storage के लिए कौन से plans, charges और documents हैं? Gift की उपलब्धता भी बताइए।'
);

export function IphoneOffer({ placement }: { placement: 'home' | 'offers' | 'article' }) {
  const phase = offerPhase(new Date().getTime());
  const article = placement === 'article';
  const home = placement === 'home';
  const expired = !home && (
    <section className="mw-gift-ended" aria-label="पुराना Offer">
      <strong>Offer समाप्त हो गया है।</strong>
      <p>iPhone 17 Finance पर Hotline Air Fryer का gift {offer.lastDay} को रात 10 बजे तक था।</p>
      <Link href={article ? '/offers' : postPath}>{article ? 'दुकान के Offers देखिए' : 'इस पुराने Offer की Post पढ़िए'} →</Link>
    </section>
  );
  if (phase === 'pending') return null;
  if (phase === 'ended') return expired;

  return <OfferClock placement={placement} expired={expired}
    art={!article && <div className="mw-gift-art">
      <GiftMotion alt="iPhone 17 और काले व सुनहरे रंग का Hotline Plus HTL-3001 Air Fryer, 3D चित्र।" />
    </div>}
    intro={article
      ? <strong className="mw-gift-brief">{offer.giftValue} का Hotline Plus HTL-3001 Air Fryer <em>FREE</em></strong>
      : <>
        <div className="mw-gift-kicker">
          <Image src="/images/mobile-world-logo-8986c6f2.webp" alt={shop.name} width={36} height={36} />
          <span>New Year Gift</span><span>Limited Time</span>
        </div>
        <h2 className="mw-gift-title">
          <span>iPhone 17 Finance पर</span>
          <b>{offer.giftValue} का</b> Hotline Plus Air Fryer<br />
          <em>बिल्कुल FREE!</em>
        </h2>
        <div className="mw-gift-product">
          <Image src="/images/hotline-plus-htl-3001.webp" width={64} height={64} alt="Hotline Plus HTL-3001 का चित्र" />
          <span><strong>HTL-3001</strong><small>5.5 L · 1500 W</small></span>
          <CompareLink name="Hotline Plus HTL-3001" choice={hotlineChoiceId}/>
        </div>
      </>}
    actions={!article && <>
      <div className="mw-gift-actions">
        <Link href={postPath}>पूरा Offer पढ़िए <IconArrow /></Link>
        {home ? <Link href="/offers">सभी Offers</Link> :
          <a href={enquire} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> WhatsApp पर पूछें</a>}
      </div>
      <p className="mw-gift-terms">एक iPhone 17 की Finance पर ख़रीद के साथ एक Gift। Approval और charges आपके bank या finance company के अनुसार।</p>
    </>}
  />;
}
