import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { shop } from "@/data/shop";
import { ask } from "@/data/content";
import { Banner } from "@/components/Banner";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { PageFoot, Byline } from "@/components/PageFoot";
import { FollowUs } from "@/components/FollowUs";
import { MoreLinks } from "@/components/MoreLinks";
import { Faq, type QA } from "@/components/Faq";
import { IconWhatsApp, IconPhone } from "@/components/Icons";

export const metadata: Metadata = withSocialMetadata({
  title: "Mobile Repair in Jawahar Colony, NIT Faridabad",
  description:
    `${shop.address.locality}, ${shop.address.city} में mobile repairing। Screen, ` +
    `battery, charging port और software की दिक़्क़त के लिए दुकान पर आइए।`,
  alternates: { canonical: "/repairing" },
});

const toc: TocItem[] = [
  { id: "list", label: "पूरी Services list" },
  { id: "approach", label: "खर्च और वारंटी" },
  { id: "privacy", label: "फ़ोन देने से पहले" },
  { id: "aaiye", label: "अपने phone को लेकर सीधे दुकान पर आइए" },
];

/**
 * Repair के बारे में जो सबसे ज़्यादा पूछा जाता है।
 * ⚠️ कितने दिन लगेंगे — यह owner से confirm नहीं है, इसलिए यहाँ नहीं लिखा।
 */
const faq: QA[] = [
  {
    q: "Mobile World पर कौन-कौन सी repairing होती है?",
    a: "Screen, battery, charging port, speaker और mic, camera, IC-level " +
       "motherboard का काम, और software से जुड़ी दिक़्क़तें — ये सब दुकान पर ही " +
       "होती हैं। यह retail shop भी है और repairing shop भी।",
  },
  {
    q: "नए phone की warranty वाली repair यहाँ हो जाएगी?",
    a: "नहीं। जो काम warranty में आता है, वो brand के authorized service centre " +
       "पर ही होता है — हम वो नहीं कर सकते। हम बता देंगे कि किससे संपर्क करना है।",
  },
  {
    q: "Repair करवाने के लिए appointment लेनी पड़ती है?",
    a: "अपॉइंटमेंट की ज़रूरत नहीं है। सुबह 10 से रात 10 बजे तक आ सकते हैं। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।",
  },
];

export default function Repairing() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          जवाहर कॉलोनी, फ़रीदाबाद में मोबाइल रिपेयर
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <p>
            स्क्रीन टूटी है, फ़ोन चार्ज नहीं हो रहा या कॉल पर आवाज़ नहीं आ रही है?
            {shop.address.road} पर {shop.name} की दुकान में फ़ोन दिखा सकते हैं।
            पहले WhatsApp पर मॉडल और दिक़्क़त लिख दें। पासवर्ड, OTP और निजी फ़ोटो न भेजें।
          </p>
        </div>
      </section>

      <section className="sec">
        <Banner src="/images/repairing-mez-par-khula-phone-aur-auzaar.webp"
          alt={`Repairing की मेज़ पर खुला phone, screwdriver और tweezers — ${shop.name}, ${shop.address.locality}, ${shop.address.city}`} />
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="list">हमारी Repairing Services की पूरी list</MotionHeading>
          <p>
            {shop.address.locality} की हमारी दुकान पर skilled technicians द्वारा इन
            सभी technical issues को fix किया जाता है:
          </p>
          <ul>
            <li>
              <strong>Screen और Display Replacement:</strong> टूटी touch screen,
              damaged LCD या display में lines आने पर high-quality screens की
              replacement।
            </li>
            <li>
              <strong>Battery Replacement और Power Issues:</strong> Phone जल्दी
              discharge होना, charging slow होना या phone अचानक बंद पड़ने पर reliable
              battery installation।
            </li>
            <li>
              <strong>Charging Port और Flex Cable Repair:</strong> Type-C या micro-USB
              charging port ढीला होने, या data sync न होने की problem का solution।
            </li>
            <li>
              <strong>Speaker, Mic और Audio Issues:</strong> Call के दौरान आवाज़ न
              आने, mic फटने या speaker dead होने पर proper repairing।
            </li>
            <li>
              <strong>Camera Repair और Glass Change:</strong> Front या back camera का
              focus issue, blurry photos, या camera lens का glass crack होने पर
              replacement।
            </li>
            <li>
              <strong>Advanced IC-Level और Motherboard Repairs:</strong> Dead phone
              recovery, short-circuit issues और complex IC-level motherboard
              troubleshooting (skilled micro-soldering support)।
            </li>
            <li>
              <strong>Software Troubleshooting:</strong> Boot loop, hanging issues,
              software updating और OS crash जैसी software problems का solution।
            </li>
          </ul>

          <MotionHeading as="h2" id="approach">खर्च और वारंटी कैसे तय होंगी?</MotionHeading>
          <p>
            फ़ोन की जाँच के बाद खर्च और समय का अनुमान बताया जाता है। आपकी सहमति के बाद ही काम शुरू होता है।
            फ़ोन देने से पहले जाँच का कोई शुल्क है या नहीं, कौन-सा पार्ट लगेगा और उस पर क्या वारंटी मिलेगी, यह पूछ लें।
          </p>
          <p>
            ब्रांड की वारंटी में आने वाले काम के लिए उसके अधिकृत सर्विस सेंटर से संपर्क करें।
            <Link href="/after-sales-support"> वारंटी सहायता की जानकारी देखें।</Link>
          </p>
          <MotionHeading as="h2" id="privacy">फ़ोन देने से पहले अपना डेटा सुरक्षित रखें</MotionHeading>
          <ul>
            <li>अगर फ़ोन चलता है तो फ़ोटो, कॉन्टैक्ट और चैट का बैकअप लेकर उसे जाँच लें।</li>
            <li>अपना SIM और मेमोरी कार्ड निकाल लें। फ़ोन में उपलब्ध हो तो Repair या Maintenance Mode इस्तेमाल करें।</li>
            <li>सॉफ़्टवेयर रीसेट से पहले पूछ लें कि कौन-सा डेटा मिट सकता है। अपना UPI PIN या OTP किसी को न दें।</li>
          </ul>
          <MotionHeading as="h2" id="aaiye">दुकान पर कब आएँ?</MotionHeading>
          <p>सुबह 10 से रात 10 बजे तक। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।</p>
          <div className="btns" style={{ marginTop: 18 }}>
            <a className="btn btn-w" href={ask("repairing")} target="_blank" rel="noopener">
              <IconWhatsApp /> Repairing के बारे में पूछिए
            </a>
            <a className="btn btn-d" href={shop.phone.tel}>
              <IconPhone /> {shop.phone.display}
            </a>
            <Link className="btn btn-o" href="/visit">रास्ता और समय देखिए</Link>
          </div>
        </div>
      </section>

      <Faq items={faq} />

      <Byline />

      <MoreLinks current="/repairing" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
