import Image from 'next/image';
import Link from 'next/link';
import { IconArrow } from './Icons';
import { CompareLink } from './commerce/CompareLink';
import { shop } from '@/data/shop';
import { storePhotos } from '@/data/content';
import { shoppingSlides } from '@/data/storefront';
import { ShopIcon } from './commerce/ShopIcon';

export function StoreTools({camera,festive}:{camera:boolean;festive:boolean}) {
  const guide=shoppingSlides.find(slide=>slide.id==='vivo-v80-fe');
  const gift=shoppingSlides.find(slide=>slide.id==='wedding');
  return <section id="store-specials" className="store-tools" aria-label="Phone की तुलना और दुकान की जानकारी" data-motion="off">
    <div className="tool-pair">
      <div id="home-compare" className="tool-compare">
        <div className="size-lines" aria-hidden="true"><i/><i/><i/></div>
        <span>PHONE EXPLORER</span>
        <h2>हाथ में कौन सा Phone<br/>आराम से आएगा?</h2>
        <p>पहले चौड़ाई देखिए, फिर दो या तीन Phones का आकार साथ मिलाइए।</p>
        <Link href="/phones?view=width" className="tool-open">Size मिलाएँ <IconArrow/></Link>
      </div>
      <div className="tool-visit" id="visit">
        <Image src={storePhotos[1].src} alt={storePhotos[1].alt} fill sizes="(max-width:760px) 94vw, 50vw"/>
        <span>VISIT MOBILE WORLD</span>
        <h2 id="visit-title">{shop.address.locality},<br/>{shop.address.city}</h2>
        <p>{shop.address.road} पर आने से पहले दिन और समय देख लीजिए।</p>
        <Link href="/visit#visit-planner" className="tool-open">Visit Plan करें <IconArrow/></Link>
      </div>
    </div>
    <nav className="tool-links" aria-label="ख़रीदारी में मदद">
      <Link href="/phones"><ShopIcon name="tune"/> Phone के Filters</Link>
      <CompareLink label="Products मिलाएँ"/>
      {camera && guide && <Link href={guide.href}><ShopIcon name="phone"/> Camera Guide</Link>}
      {!festive && gift && <a href={gift.href} target="_blank" rel="noopener noreferrer"><ShopIcon name="box"/> शादी के Gifts</a>}
      <Link href="/visit#parking"><ShopIcon name="pin"/> Parking की जानकारी</Link>
    </nav>
  </section>;
}
