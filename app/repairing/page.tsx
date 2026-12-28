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
  title: "Jawahar Colony, Faridabad में Mobile Repair",
  description:
    `${shop.address.locality}, ${shop.address.city} में Mobile Repair की जानकारी लें। Screen, ` +
    `battery, charging port और software की दिक़्क़त के लिए दुकान पर आइए।`,
  alternates: { canonical: "/repairing" },
});

const toc: TocItem[] = [
  { id: "list", label: "क्या-क्या Repair होता है?" },
  { id: "mic-check", label: "Mic की जाँच" },
  { id: "approach", label: "ख़र्च और Warranty" },
  { id: "privacy", label: "Phone देने से पहले" },
  { id: "aaiye", label: "दुकान की Timing" },
];

/**
 * Repair के बारे में जो सबसे ज़्यादा पूछा जाता है।
 * ⚠️ कितने दिन लगेंगे — यह owner से confirm नहीं है, इसलिए यहाँ नहीं लिखा।
 */
const faq: QA[] = [
  {
    q: "Mobile World पर Phone की कौन-कौन सी दिक़्क़तें ठीक हो सकती हैं?",
    a: "हमारी दुकान पर Screen, battery, charging port, speaker, mic और camera की Repair होती है। " +
       "Motherboard पर IC का काम और software की दिक़्क़तें भी यहीं देखी जाती हैं।",
  },
  {
    q: "क्या नए Phone की Warranty वाली Repair यहाँ हो जाएगी?",
    a: "Warranty में आने वाला काम Brand के authorized service centre पर ही होता है। " +
       "हम आपको बता देंगे कि किससे संपर्क करना है।",
  },
  {
    q: "क्या Repair के लिए पहले से appointment लेनी होगी?",
    a: "आप बिना appointment के सुबह 10 से रात 10 बजे तक आ सकते हैं। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।",
  },
];

export default function Repairing() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          जवाहर कॉलोनी, फ़रीदाबाद में Mobile Repair
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <p>
            Screen टूट गई है, Phone charge नहीं हो रहा या Call पर आवाज़ नहीं आ रही है?
            {shop.address.road} पर {shop.name} की दुकान में अपना Phone दिखा सकते हैं।
            पहले WhatsApp पर model का नाम और दिक़्क़त लिख दीजिए। Password, OTP और निजी photos मत भेजिए।
          </p>
        </div>
      </section>

      <section className="sec">
        <Banner src="/images/repairing-mez-par-khula-phone-aur-auzaar.webp"
          alt={`Repair की मेज़ पर खुला Phone, screwdriver और चिमटी · ${shop.name}, ${shop.address.locality}, ${shop.address.city}`} />
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="list">Phone में क्या-क्या Repair हो सकता है?</MotionHeading>
          <p>
            {shop.address.locality} की दुकान पर हमारी टीम को बताइए कि Phone में दिक़्क़त कब और कैसे आती है।
            जैसे, हर Call पर आवाज़ कम आती है या सिर्फ़ speaker चालू करने पर?
          </p>
          <ul>
            <li>
              <strong>Screen</strong> टूट गई है, touch काम नहीं कर रहा या Display पर
              लकीरें दिख रही हैं तो हम जाँचकर बताएँगे कि Screen बदलनी पड़ेगी या नहीं।
            </li>
            <li>
              <strong>Battery</strong> जल्दी ख़त्म होती है, charging धीमी है या Phone अचानक बंद हो जाता है
              तो battery की जाँच करा लीजिए। ज़रूरत पड़ने पर उसे बदला भी जा सकता है।
            </li>
            <li>
              <strong>Charging Port और Flex Cable</strong> की जाँच तब कराइए जब Type-C या micro-USB
              cable ढीली लगे या उससे data transfer न हो।
            </li>
            <li>
              <strong>Speaker या Mic</strong> में दिक़्क़त हो तो बताइए कि आपको आवाज़ सुनाई नहीं देती
              या दूसरी तरफ़ वाले को आपकी आवाज़ नहीं पहुँचती।
            </li>
            <li>
              <strong>Camera</strong> का focus न बने, photos धुँधली आएँ या lens का काँच टूट जाए
              तो Front और Rear Camera की जाँच और ज़रूरत के हिसाब से Repair हो सकती है।
            </li>
            <li>
              <strong>Motherboard</strong> में short circuit हो या Phone चालू न हो तो हमारी टीम
              IC की जाँच और ज़रूरत पड़ने पर micro-soldering का काम भी करती है।
            </li>
            <li>
              <strong>Software</strong> की दिक़्क़त में भी Phone दिखा सकते हैं। जैसे, update के बाद
              Phone अटक जाए, बार-बार restart हो या OS crash हो जाए।
            </li>
          </ul>

          <MotionHeading as="h2" id="mic-check">Call पर आपकी आवाज़ नहीं जा रही है?</MotionHeading>
          <ol>
            <li>पहले देखिए कि Call पर Mic mute तो नहीं है। Bluetooth बंद करके एक बार Phone से सीधे बात करके देखिए।</li>
            <li>Phone के Recorder में अपनी आवाज़ कुछ सेकंड record कीजिए। फिर उसी Phone पर सुनिए कि आवाज़ साफ़ है या बीच में कट रही है।</li>
            <li>अगर सिर्फ़ एक App में दिक़्क़त है, तो Settings में उस App की Microphone permission देखिए।</li>
          </ol>
          <p>दुकान पर बस इतना बताइए कि दिक़्क़त सामान्य Call, WhatsApp Call या recording में कब आती है। हमें आपकी निजी recording भेजने की ज़रूरत नहीं है।</p>
          <MotionHeading as="h2" id="approach">Repair का ख़र्च कितना होगा और Warranty मिलेगी?</MotionHeading>
          <p>
            Phone की जाँच के बाद हम आपको ख़र्च और समय का अंदाज़ा बताएँगे। आपकी सहमति के बाद ही काम शुरू होगा।
            Phone देने से पहले पूछ लीजिए कि जाँच का कोई charge है या नहीं, कौन सा part लगेगा और उस पर क्या Warranty मिलेगी।
          </p>
          <p>
            Brand की Warranty में आने वाले काम के लिए उसके authorized service centre से संपर्क कीजिए।
            <Link href="/after-sales-support"> Warranty से जुड़ी जानकारी देखिए।</Link>
          </p>
          <MotionHeading as="h2" id="privacy">Repair से पहले अपना data कैसे सुरक्षित रखें?</MotionHeading>
          <ul>
            <li>अगर Phone चल रहा है तो photos, contacts और chats का backup लीजिए। एक बार जाँच भी लीजिए कि backup पूरा हो गया है।</li>
            <li>SIM और memory card निकाल लीजिए। आपके Phone में Repair Mode या Maintenance Mode हो तो उसे चालू कर लीजिए।</li>
            <li>Phone reset करवाने से पहले पूछ लीजिए कि कौन सा data मिट सकता है। अपना UPI PIN या OTP किसी को मत दीजिए।</li>
          </ul>
          <MotionHeading as="h2" id="aaiye">Phone दिखाने कब आएँ?</MotionHeading>
          <p>दुकान की Timing सुबह 10 से रात 10 बजे तक है। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।</p>
          <div className="btns" style={{ marginTop: 18 }}>
            <a className="btn btn-w" href={ask("repairing")} target="_blank" rel="noopener">
              <IconWhatsApp /> Repair के बारे में पूछिए
            </a>
            <a className="btn btn-d" href={shop.phone.tel}>
              <IconPhone /> {shop.phone.display}
            </a>
            <Link className="btn btn-o" href="/visit">रास्ता और Timing देखिए</Link>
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
