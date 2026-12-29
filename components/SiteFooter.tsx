import Image from "next/image";
import Link from "next/link";
import { shop, fullAddress, writeReviewUrl } from "@/data/shop";
import { MotionHeading } from "./MotionHeading";
import { IconYouTube, IconInstagram, IconFacebook, IconPin, IconWhatsApp, IconPhone, IconClock } from "./Icons";
import { onlineOrderingEnabled } from "@/lib/commerce/availability";
import "./store-footer.css";

export { MobileBar } from "./SiteHeader";

const channels = [
  { name: "Instagram", href: shop.social.instagram, Icon: IconInstagram },
  { name: "YouTube", href: shop.social.youtube, Icon: IconYouTube },
  { name: "Facebook", href: shop.social.facebook, Icon: IconFacebook },
  { name: "WhatsApp Channel", href: shop.social.whatsappChannel, Icon: IconWhatsApp },
];

export function SiteFooter() {
  return (
    <footer className="ftr mw-footer mw-end">
      <div className="wrap">
        <div className="mw-end-grid">
          <div className="mw-end-identity">
            <Link className="logo" href="/">
              <i><Image src="/images/mobile-world-logo-8986c6f2.webp" alt="" width={100} height={100} sizes="44px" /></i>
              <span>{shop.name}<small>{shop.tagline}</small></span>
            </Link>
            <p>आपकी अपनी दुकान<br />जवाहर कॉलोनी, Faridabad में</p>
            <div className="mw-networks">
              {channels.map(({ href, name, Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={`Mobile World · ${name}`} title={name}><Icon /></a>
              ))}
            </div>
          </div>
          <nav aria-label="Mobile World">
            <MotionHeading as="h2">Mobile World को जानिए</MotionHeading>
            <Link href="/products">सभी Products</Link>
            <Link href="/offers">दुकान के Offers</Link>
            <Link href="/compare">Products Compare करें</Link>
            {onlineOrderingEnabled && <><Link href="/cart">मेरा Cart</Link><Link href="/favourites">मेरी Favourites</Link><Link href="/orders">मेरे orders</Link></>}
            <Link href="/gallery">दुकान की Gallery</Link>
            <Link href="/reviews">Reviews और Ratings</Link>
            <a data-google-review="write" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">Google पर Review लिखें ↗</a>
            <Link href="/posts">Blogs, Articles और Posts</Link>
            <Link href="/about">हमारा सफ़र</Link>
            <Link href="/team">हमारी Team</Link>
          </nav>
          <nav aria-label="मदद और सेवाएँ">
            <MotionHeading as="h2">आपकी मदद के लिए</MotionHeading>
            <Link href="/finance">EMI और Finance</Link>
            <Link href="/returns">Return और Exchange</Link>
            <Link href="/repairing">Phone की मरम्मत</Link>
            <Link href="/after-sales-support">ख़रीदारी के बाद Support</Link>
            <Link href="/contact">Contact और शिकायत</Link>
          </nav>
          <div className="mw-end-visit">
            <MotionHeading as="h2">हमारी दुकान</MotionHeading>
            <address>
              <a href={shop.phone.tel}><IconPhone />{shop.phone.display}</a>
              <Link href="/visit"><IconPin /><span>{fullAddress}</span></Link>
              <div><IconClock /><span>10 AM – 10 PM<small>हर महीने की आख़िरी तारीख़ को बंद</small></span></div>
            </address>
          </div>
        </div>
        <div className="mw-end-legal">
          <span>© {new Date().getFullYear()} {shop.name} · {shop.registeredName}</span>
          <div><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><span>Content by {shop.authorName}</span></div>
        </div>
      </div>
    </footer>
  );
}
