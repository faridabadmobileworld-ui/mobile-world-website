import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shop, fullAddress, googlePlaceId } from "@/data/shop";
import { whatsappGeneral } from "@/data/content";
import { IconWhatsApp, IconPin, IconPhone, IconArrow } from "@/components/Icons";
import { FollowUs } from "@/components/FollowUs";
import { MoreLinks } from "@/components/MoreLinks";
import { Faq, type QA } from "@/components/Faq";
import { PageFoot, Byline } from "@/components/PageFoot";
import { GoogleQR } from "@/components/GoogleQR";
import { LiveBadge, NextClosure } from "@/components/StoreStatus";
import { VisitPlanner } from "./VisitPlanner";
import styles from "./visit.module.css";

const directions = "https://www.google.com/maps/dir/?" + new URLSearchParams({
  api: "1",
  destination: `${shop.name}, ${fullAddress}`,
  destination_place_id: googlePlaceId,
});
const parkingMessage = `नमस्ते ${shop.name}! गाड़ी से आना है। दुकान के पास Parking के लिए कहाँ पता करूँ?`;

const demoMessage = "मुझे ___ model में ___ GB RAM और ___ GB storage चाहिए। क्या ___ रंग और इस Phone का Demo मिल जाएगा?";

export const metadata: Metadata = withSocialMetadata({
  title: "जवाहर कॉलोनी, फ़रीदाबाद में Mobile World का पता और समय",
  description:
    `${shop.name} — ${fullAddress}। Store की Timing सुबह 10 से रात 10 बजे तक है। हर महीने की आख़िरी तारीख़ को छुट्टी रहती है।`,
  alternates: { canonical: "/visit" },
});

const toc = [
  { id: "visit-planner", label: "समय देखें" },
  { id: "parking", label: "Parking" },
  { id: "demo", label: "Phone का Demo" },
  { id: "kab-band", label: "छुट्टी" },
  { id: "pehchan", label: "पहचान" },
];

/**
 * दुकान पर आने वाले ग्राहक के असली सवाल।
 * ⚠️ हर जवाब वही है जो इसी page पर लिखा है — Google का नियम यही है।
 */
const faq: QA[] = [
  {
    q: "Best Mobile Shop in Jawahar Colony Faridabad की तलाश है। Demo के लिए जाने से पहले क्या पूछूँ?",
    a: "WhatsApp पर model का नाम, RAM, storage और रंग भेजकर पूछिए कि वही variant दुकान पर है या नहीं। उस Phone का Demo भी देखना है तो अलग से पूछ लीजिए। आने के लिए ‘रास्ता देखिए’ दबाएँ। Google Maps में गुरुद्वारा रोड की हमारी दुकान का रास्ता खुल जाएगा।",
  },
  {
    q: "Mobile World कितने बजे से कितने बजे तक खुली रहती है?",
    a: "सुबह 10 बजे से रात 10 बजे तक। हमारी दुकान का कोई weekly off नहीं है। " +
       "सिर्फ़ हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है — 28, 29, 30 या 31, " +
       "जो भी उस महीने की आख़िरी तारीख़ हो।",
  },
  {
    q: "Mobile World का पता क्या है?",
    a: fullAddress,
  },
  {
    q: "Payment के कौन-कौन से तरीक़े चलते हैं?",
    a: "आप Cash, UPI, Credit Card या Debit Card से payment कर सकते हैं। EMI के लिए पहले अपनी eligibility पूछ लीजिए।",
  },
  {
    q: "क्या Website पर Phone ख़रीद सकते हैं?",
    a: "खरीदारी सिर्फ़ दुकान पर होती है। हमारी एक ही दुकान जवाहर कॉलोनी, फ़रीदाबाद में है। Website पर आप models की तुलना कर सकते हैं। हम यहाँ online order या payment नहीं लेते।",
  },
  {
    q: "TV, Fridge या AC घर कैसे पहुँचाएँ?",
    a: "दुकान पर ख़रीदारी और payment के बाद हम आपसी सहमति से बड़े सामान की Delivery का इंतज़ाम कर सकते हैं। पहले अपनी जगह, समय और लागू ख़र्च के बारे में हमारी team से बात कर लीजिए।",
  },
];

export default function Visit() {
  return (
    <div className={`wrap ${styles.visit}`}>
      <section className={styles.hero} id="pata" aria-labelledby="visit-title" data-motion="off">
        <div className={styles.intro}>
          <LiveBadge />
          <h1 id="visit-title">{shop.name} तक कैसे पहुँचें?</h1>
          <address>{fullAddress}</address>
          <div className={styles.actions}>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              <IconPin /> रास्ता देखिए
            </a>
            <a href={shop.phone.tel} aria-label={`दुकान पर Call करें ${shop.phone.display}`}>
              <IconPhone /> {shop.phone.display}
            </a>
          </div>
        </div>
        <Link href="/gallery" className={styles.photo}>
          <Image src="/shop-exterior.webp" width={720} height={340} fetchPriority="high" loading="eager"
            sizes="(max-width:760px) 100vw, (max-width:1300px) 50vw, 650px"
            alt={`${shop.name} — ${shop.address.road}, ${shop.address.locality}, ${shop.address.city}`} />
          <span>Store Gallery <IconArrow /></span>
        </Link>
      </section>

      <nav className={styles.nav} aria-label="इस page पर">
        {toc.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
      </nav>
      <div className={styles.grid}>
        <VisitPlanner hours={shop.openingHours} closure={shop.monthlyClosure}
          store={shop.name} address={fullAddress} maps={shop.social.googleMaps} />
        <section id="parking" className={styles.parking}>
          <span className={styles.marker} aria-hidden="true">P</span>
          <h2>गाड़ी से आ रहे हैं?</h2>
          <p>आने से पहले पास की Parking के बारे में पूछ लीजिए। जगह मिलना उस समय की भीड़ पर निर्भर करेगा।</p>
          <p>जहाँ अनुमति हो वहीं गाड़ी लगाएँ और दुकान के सामने का रास्ता खुला रखें।</p>
          <a className={styles.wa} href={`${shop.phone.whatsapp}?text=${encodeURIComponent(parkingMessage)}`} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> Parking के बारे में पूछें
          </a>
        </section>
      </div>

      <div className={styles.details}>
        <section id="pehchan">
          <h2>दुकान की पहचान</h2>
          <p>{shop.address.road} पर {shop.name} का board देखिए। Google Maps पर दुकान का pin खोलने के लिए QR code पर टैप करें या उसे scan करें।</p>
          <p>जवाहर कॉलोनी में हमारी यही एक दुकान है। यहाँ ख़रीदारी और payment करने के बाद TV, Fridge या AC की <Link href="/terms#delivery">Delivery का इंतज़ाम</Link> भी करवा सकते हैं।</p>
          <GoogleQR />
        </section>
        <section id="demo">
          <h2>आने से पहले Phone का Demo कैसे पूछें?</h2>
          <p>एक ही model में कई variants हो सकते हैं। WhatsApp पर नीचे दिया message खोलिए और खाली जगह अपनी पसंद भरकर भेजिए।</p>
          <blockquote>“{demoMessage}”</blockquote>
          <a className={styles.wa} href={`${shop.phone.whatsapp}?text=${encodeURIComponent(demoMessage)}`} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> Demo के लिए message खोलिए
          </a>
          <p>नया Phone देखना है तो <Link href="/products/smartphones">अलग-अलग models के features</Link> मिलाकर देखिए।
            पुराना Phone साथ ला रहे हैं तो <Link href="/posts/phone-exchange-guide">exchange की तैयारी</Link> या{" "}
            <Link href="/repairing">repair से पहले की सावधानियाँ</Link> पढ़ लें।</p>
        </section>
      </div>

      <section className={styles.timing} aria-labelledby="kab-khuli">
        <div>
          <h2 id="kab-khuli">दुकान कब खुलती है?</h2>
          <p>Store की Timing सुबह 10 से रात 10 बजे तक है। कोई weekly off नहीं है।</p>
          <p id="kab-band">हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।<NextClosure /></p>
        </div>
        <a href={whatsappGeneral} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp /> WhatsApp पर पूछिए
        </a>
      </section>

      <Faq items={faq} />

      <Byline />

      <MoreLinks current="/visit" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
