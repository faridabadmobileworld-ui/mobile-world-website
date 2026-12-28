import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shop, fullAddress } from "@/data/shop";
import { whatsappGeneral } from "@/data/content";
import { IconWhatsApp, IconPin, IconPhone } from "@/components/Icons";
import { FollowUs } from "@/components/FollowUs";
import { MoreLinks } from "@/components/MoreLinks";
import { Faq, type QA } from "@/components/Faq";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { PageFoot, Byline } from "@/components/PageFoot";
import { Banner } from "@/components/Banner";
import { GoogleQR } from "@/components/GoogleQR";
import { LiveBadge, NextClosure } from "@/components/StoreStatus";

const demoMessage = "मुझे ___ model में ___ GB RAM और ___ GB storage चाहिए। क्या ___ रंग और इस Phone का Demo मिल जाएगा?";

export const metadata: Metadata = withSocialMetadata({
  title: "जवाहर कॉलोनी, फ़रीदाबाद में Mobile World का पता और समय",
  description:
    `${shop.name} — ${fullAddress}। Store की Timing सुबह 10 से रात 10 बजे तक है। हर महीने की आख़िरी तारीख़ को छुट्टी रहती है।`,
  alternates: { canonical: "/visit" },
});

const toc: TocItem[] = [
  { id: "pata", label: "दुकान का पता और Google Maps" },
  { id: "kab-khuli", label: "कब खुली रहती है" },
  { id: "kab-band", label: "कब बंद रहती है" },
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
    q: "क्या website से Phone ख़रीद सकते हैं?",
    a: "अभी खरीदारी सिर्फ़ दुकान पर होती है। Website पर models की तुलना कीजिए। फिर दुकान पर आकर अपना Phone जाँचिए और साथ ले जाइए।",
  },
];

export default function Visit() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 6px" }}>
          {shop.name} तक कैसे पहुँचें
        </MotionHeading>
        <p style={{ color: "var(--ink-2)", maxWidth: "60ch", margin: "0 0 16px" }}>
          दुकान पर आने से पहले WhatsApp पर model और storage लिखकर भेज दीजिए। हम बता देंगे कि आपकी पसंद का Phone अभी stock में है या नहीं।
        </p>

        <TableOfContents items={toc} />

        <Banner src="/shop-exterior.webp" w={720} h={340}
          alt={`${shop.name} — ${shop.address.road}, ${shop.address.locality}, ${shop.address.city}`} />

        <div className="cband rv in">
          <span className="cico" aria-hidden="true">
            <Image src="/images/icon-shop-2b14210e.webp" alt="" width={200} height={200} sizes="96px" />
          </span>
          <MotionHeading as="h2" id="pata">{shop.name}</MotionHeading>
          <p>{fullAddress}</p>
          <p style={{ marginTop: 12, fontSize: "clamp(14px,2.1vw,15.5px)",
                      lineHeight: 1.85, color: "var(--ink)", maxWidth: "48ch",
                      marginInline: "auto" }}>
            Google Maps पर {shop.name} का pin खोलिए।
            रास्ते में मदद चाहिए तो नीचे दिए नंबर पर Call कीजिए।
          </p>
          <p style={{ marginTop: 12 }}><LiveBadge /></p>
          <p style={{ marginTop: 6 }}>
            <b>Store की Timing सुबह 10 से रात 10 बजे तक है।</b> हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।<NextClosure />
          </p>

          <GoogleQR />

          <div className="btns" style={{ justifyContent: "center" }}>
            <a className="btn btn-d" href={shop.social.googleMaps} target="_blank" rel="noopener">
              <IconPin /> रास्ता देखिए
            </a>
            <a className="btn btn-o" href={shop.phone.tel}><IconPhone /> {shop.phone.display}</a>
            <a className="btn btn-w" href={whatsappGeneral} target="_blank" rel="noopener">
              <IconWhatsApp /> WhatsApp पर पूछिए
            </a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="cols3">
          <div className="panel rv in">
            <MotionHeading as="h2" id="kab-khuli" style={{ fontSize: "1.05rem", margin: "0 0 8px" }}>कब खुली रहती है</MotionHeading>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: 0 }}>
              सुबह 10 से रात 10 बजे तक। कोई weekly off नहीं है।
            </p>
          </div>
          <div className="panel rv in">
            <MotionHeading as="h2" id="kab-band" style={{ fontSize: "1.05rem", margin: "0 0 8px" }}>कब बंद रहती है</MotionHeading>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: 0 }}>
              हर महीने की आख़िरी तारीख़ को Mobile World बंद रहती है।<NextClosure />
            </p>
          </div>
          <div className="panel rv in">
            <MotionHeading as="h2" id="pehchan" style={{ fontSize: "1.05rem", margin: "0 0 8px" }}>पहचान</MotionHeading>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: 0 }}>
              {shop.address.road} पर {shop.name} का board देखिए।
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="panel rv in">
          <MotionHeading as="h2">आने से पहले Phone का Demo कैसे पूछें?</MotionHeading>
          <p>एक ही model में कई variants हो सकते हैं। WhatsApp पर नीचे दिया message खोलिए और खाली जगह अपनी पसंद भरकर भेजिए।</p>
          <p>“{demoMessage}”</p>
          <p><a className="btn btn-w" href={`${shop.phone.whatsapp}?text=${encodeURIComponent(demoMessage)}`} target="_blank" rel="noopener">
            <IconWhatsApp /> Demo के लिए message खोलिए
          </a></p>
          <p>नया Phone देखना है तो <Link href="/products/smartphones">अलग-अलग models के features</Link> मिलाकर देखिए।
            पुराना Phone साथ ला रहे हैं तो <Link href="/posts/phone-exchange-guide">exchange की तैयारी</Link> या{" "}
            <Link href="/repairing">repair से पहले की सावधानियाँ</Link> पढ़ लें।</p>
          <Link href="/gallery">दुकान की Photos और Videos देखिए</Link>
        </div>
      </section>

      <Faq items={faq} />

      <Byline />

      <MoreLinks current="/visit" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
