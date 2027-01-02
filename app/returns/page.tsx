import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shop } from "@/data/shop";
import { ask } from "@/data/content";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { MoreLinks } from "@/components/MoreLinks";
import { Faq, type QA } from "@/components/Faq";
import { PageFoot, Byline } from "@/components/PageFoot";
import { FollowUs } from "@/components/FollowUs";
import { IconWhatsApp, IconPhone } from "@/components/Icons";

export const metadata: Metadata = withSocialMetadata({
  title: "Return, Refund और Exchange के नियम",
  description:
    `${shop.name} ${shop.address.locality}, ${shop.address.city} के return, refund ` +
    `और exchange के नियम। Second-hand Phone की जाँच और warranty की जानकारी।`,
  alternates: { canonical: "/returns" },
});

const toc: TocItem[] = [
  { id: "used-phones", label: "Second-hand Phone की जाँच" },
  { id: "return", label: "Return और refund के नियम" },
  { id: "doa", label: "डिब्बा खोलते ही ख़राबी निकले तो" },
  { id: "exchange", label: "पुराने phone के Exchange की शर्तें" },
  { id: "accessories", label: "Accessories और छोटा सामान" },
  { id: "counter", label: "सामान counter पर ही check करवा लीजिए" },
];

/**
 * Exchange और return के असली सवाल।
 * ⚠️ हर शर्त वही है जो owner ने 1 Sep 2026 को confirm की।
 */
const faq: QA[] = [
  {
    q: "पुराने phone की exchange value कैसे तय होती है?",
    a: "Phone आपके सामने counter पर ही check होता है — screen, battery और चलने की " +
       "हालत। उसी हालत के हिसाब से value बनती है और वहीं बता दी जाती है। यही " +
       "value नए phone के दाम में से कम हो जाती है।",
  },
  {
    q: "Exchange के लिए साथ में क्या लाना ज़रूरी है?",
    a: "Bill या original डिब्बा — दोनों में से एक होना ज़रूरी है। दोनों में से " +
       "कुछ भी न हो तो phone नहीं लिया जा सकेगा। साथ में अपना Aadhaar भी रखिए।",
  },
  {
    q: "क्या website पर exchange का दाम लिखा रहता है?",
    a: "नहीं। हर phone की हालत अलग होती है, इसलिए अंदाज़े से दाम लिखना ठीक नहीं " +
       "लगता। value दुकान पर phone देखकर ही बताई जाती है।",
  },
];

export default function Returns() {
  return (
    <div className="wrap">
      <section className="sec">
        {/* Owner ने 19 Sep 2026 को यह banner भेजकर कहा: "is image ko return
            exchange wale page pe lagao top me."
            ⚠️ लगाने से पहले पूरी तस्वीर खोलकर हर शब्द पढ़ा गया (CLAUDE.md
            का banner वाला नियम): कोई ऐसा दावा नहीं जो साबित न हो सके, कोई
            फ़ोन नंबर या timing नहीं (इसलिए कभी पुराना नहीं पड़ेगा), और चारों
            बातें — Genuine Products, पक्का GST Bill, Exchange (brand policy),
            After Sales Support — वही हैं जो owner ने ख़ुद confirm की हैं।
            📌 यह पहली तस्वीर है, इसलिए `priority` — नीचे की लिखाई से पहले यही
            दिखती है। */}
        <figure className="banner">
          <Image src="/images/return-aur-exchange-9c382686.webp"
                 alt={`${shop.name} ${shop.address.locality} — Return और Exchange: ` +
                      `counter पर रखे phone, laptop, TV और घर के सामान के डिब्बे`}
                 width={1536} height={1024} sizes="(max-width:734px) 100vw, 1100px"
                 priority />
        </figure>

        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          Return, Refund और Exchange के नियम
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <p>
            {shop.name} पर नया सामान लेते समय packing और GST bill जाँचिए।
            <strong> पुराने Laptop </strong>के लिए battery, charger और मौजूदा हालत देखकर
            लागू warranty और वापसी की शर्तें खरीदने से पहले पूछिए।
          </p>
          <p>
            नया सामान ख़रीदने से पहले अपने model की वापसी और replacement की शर्तें हमारी team से समझ लीजिए।
            अगर TV, Fridge या AC घर मँगवाना है, तो दुकान पर payment करने से पहले{" "}
            <Link href="/terms#delivery">Delivery की व्यवस्था</Link> भी तय कर लीजिए।
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="used-phones">Second-hand Phone खरीदने से पहले</MotionHeading>
          <p><strong>Second-hand Phone पर कोई guarantee या warranty नहीं मिलती।</strong>{" "}
            दुकान पर जितना समय चाहिए, लीजिए। पूरी तसल्ली होने के बाद ही Phone खरीदिए।</p>
          <ul>
            <li>Screen, touch, buttons और दोनों Camera चलाकर देखिए।</li>
            <li>SIM लगाकर call कीजिए। Network, mic और speaker जाँचिए।</li>
            <li>Battery की हालत और charging जाँचिए। साथ मिलने वाले सामान की पुष्टि कर लीजिए।</li>
            <li>देख लीजिए कि पिछले मालिक का account lock हटा हुआ है और आप Phone का setup कर सकते हैं।</li>
          </ul>

          <MotionHeading as="h2" id="return">1. Return और refund के नियम</MotionHeading>
          <ul>
            <li>
              <strong>Seal खुलने के बाद</strong> किसी भी नए mobile, laptop या
              electronic सामान का return या पैसे वापस — नहीं हो पाता।
            </li>
            <li>
              सामान बिलकुल ठीक चल रहा है और सिर्फ़ मन बदल गया (रंग पसंद नहीं आया, अब
              दूसरा model लेना है) — तो brand के नियमों के हिसाब से हम उसे न वापस ले
              सकते हैं, न बदल सकते हैं।
            </li>
            <li>
              इसीलिए हम कहते हैं — <strong>ख़रीदने से पहले counter पर आराम से देख
              लीजिए</strong>। जल्दी किसी बात की नहीं है।
            </li>
          </ul>

          <MotionHeading as="h2" id="doa">2. डिब्बा खोलते ही ख़राबी निकले तो</MotionHeading>
          <ul>
            <li>
              नया डिब्बा खोलते ही सामान में कोई बड़ी manufacturing ख़राबी निकल आए, तो
              उसे <strong>Dead on Arrival (DOA)</strong> कहा जाता है।
            </li>
            <li>
              ऐसे में replacement का official रास्ता{" "}
              <strong>brand के authorized service centre</strong> से ही जाता है —
              नियम भी वहीं के लागू होते हैं।
            </li>
            <li>
              हमारा काम इतना है कि आपको इस चक्कर में अकेला न छोड़ें। service centre
              तक बात पहुँचाने और आगे बढ़ाने में हमारी team पूरी मदद करती है। आगे क्या
              होगा, यह फ़ैसला service centre का ही होता है — हम उसका वादा नहीं कर सकते।
            </li>
          </ul>

          <MotionHeading as="h2" id="exchange">3. पुराने phone के Exchange की शर्तें</MotionHeading>
          <ul>
            <li>
              नया phone लेते समय पुराना phone exchange में दिया जा सकता है।
              <strong> Phone check करके, उसकी हालत के हिसाब से value लगती है</strong> —
              वो value नए के दाम में से कम हो जाती है और बचे हुए पैसे आप देते हैं।
            </li>
            <li>
              <strong>Bill या original डिब्बा — दोनों में से एक होना ज़रूरी है।</strong>
              {" "}दोनों में से कुछ भी न हो, तो हम वो phone नहीं ले पाएँगे।
            </li>
            <li>
              अपना पहचान पत्र (Aadhaar) भी साथ रखिए — पुराना सामान लेते समय यह
              ज़रूरी होता है।
            </li>
            <li>
              Value phone की हालत पर तय होती है, इसलिए पक्का दाम counter पर आपके
              सामने ही लगेगा।
            </li>
          </ul>

          <MotionHeading as="h2" id="accessories">4. Accessories और छोटा सामान</MotionHeading>
          <ul>
            <li>
              Screen guard, tempered glass, cover, charging cable और बिना warranty
              वाले earphone जैसे छोटे सामान — बिकने के बाद वापस या exchange नहीं होते।
            </li>
            <li>
              इसलिए ये चीज़ें भी counter पर ही लगवा लीजिए या चलाकर देख लीजिए।
            </li>
          </ul>

          <MotionHeading as="h2" id="counter">5. सामान counter पर ही check करवा लीजिए</MotionHeading>
          <p>
            जहाँ संभव हो, सामान counter पर चलाकर उसकी जाँच करें। कोई सवाल हो तो
            वहीं पूछ लीजिए — बाद में परेशान होने से यह हमेशा अच्छा है।
          </p>
          <p>
            इन नियमों के बारे में कोई सवाल हो तो हमसे सीधे बात कीजिए।
          </p>

          <div className="btns" style={{ marginTop: 14 }}>
            <a className="btn btn-w" href={ask("Return और Exchange")} target="_blank" rel="noopener">
              <IconWhatsApp /> WhatsApp पर पूछिए
            </a>
            <a className="btn btn-d" href={shop.phone.tel}>
              <IconPhone /> {shop.phone.display}
            </a>
          </div>

          <p style={{ marginTop: 14 }}>
            दुकान के बाक़ी नियम — bill, warranty और खुलने का समय —{" "}
            <Link href="/terms" style={{ color: "var(--brand)", fontWeight: 700 }}>
              Terms &amp; Conditions
            </Link>{" "}
            पर लिखे हैं।
          </p>
        </div>
      </section>

      <Faq items={faq} />

      <Byline />

      <MoreLinks current="/returns" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
