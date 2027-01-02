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
import { IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = withSocialMetadata({
  title: "After Sales Service और Support",
  description:
    `${shop.name}, ${shop.address.locality} में नया Phone लेने के बाद data transfer और settings की मदद कैसे मिलेगी? जानिए brand के Service Centre से कब बात करनी है।`,
  alternates: { canonical: "/after-sales-support" },
});

const toc: TocItem[] = [
  { id: "madad", label: "ख़रीदारी के बाद हमारी team से क्या पूछें?" },
  { id: "delivery", label: "बड़े सामान की Delivery" },
  { id: "warranty", label: "Warranty और Service Centre" },
  { id: "vaada", label: "Support के लिए कहाँ आएँ?" },
];

export default function AfterSalesSupport() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          ख़रीदारी के बाद Mobile World कैसे मदद करती है?
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <MotionHeading as="h2">नया Phone लेते समय क्या पूछें?</MotionHeading>
          <p>
            Phone बदलने से पहले दो बातें पूछ लीजिए। पुराने Phone से Photos और WhatsApp chats नए में लाने में कौन मदद करेगा?
            बाद में Camera या charging में दिक्कत आए तो दुकान पर बात करें या सीधे brand के Service Centre जाएँ?
          </p>
          <p>
            Mobile World में हमारी team आपको नए Phone का setup समझाती है। पुराना Phone exchange में देने से पहले
            नए Phone पर कुछ पुराने contacts, Photos और ज़रूरी chats खोलकर ख़ुद देख लीजिए। Password और OTP हमेशा ख़ुद डालिए।
          </p>
        </div>
      </section>

      <section className="sec">
        <Banner src="/images/mobile-world-team-handing-over-a-purchase-to-b3645f82.webp"
          w={900} h={1125}
          alt={`${shop.name} के counter पर ग्राहक को सामान समझाते हुए — ${shop.address.locality}, ${shop.address.city}`} />
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="madad">ख़रीदारी के बाद हमारी team से क्या पूछें?</MotionHeading>
          <p>
            {shop.address.locality} की हमारी दुकान से कोई product लिया है, तो इन कामों के लिए हमसे बात कर सकते हैं।
          </p>
          <ul>
            <li>
              <strong>Data Transfer</strong> के लिए हम बताते हैं कि पुराने Phone के contacts, Photos और WhatsApp chats नए Phone में कैसे लाएँ।
            </li>
            <li>
              <strong>Settings</strong> में कोई option समझ नहीं आ रहा? अपने Phone, Laptop या Home Appliance का model बताइए और वह काम समझाइए जो आप करना चाहते हैं।
            </li>
            <li>
              <strong>Accessories</strong> लेते समय screen guard, tempered glass या cover की fitting दुकान पर ही जाँच लीजिए। हमारी team इसमें मदद करेगी।
            </li>
          </ul>

          <MotionHeading as="h2" id="delivery">बड़े सामान की Delivery कैसे तय करें?</MotionHeading>
          <p>
            TV, Fridge या AC घर मँगवाना हो तो ख़रीदने से पहले दुकान पर हमारी team से बात कीजिए।
            दुकान पर payment होने के बाद आपसी सहमति से हम{" "}
            <Link href="/terms#delivery">Delivery का इंतज़ाम</Link> कर सकते हैं।
            Installation के लिए अपने brand से संपर्क कीजिए।
          </p>

          <MotionHeading as="h2" id="warranty">Warranty के लिए Service Centre कब जाएँ?</MotionHeading>
          <p><strong>Second-hand Phone पर कोई guarantee या warranty नहीं मिलती।</strong>{" "}ख़रीदने से पहले दुकान पर <Link href="/returns#used-phones">Phone की पूरी जाँच कर लीजिए</Link>।</p>
          <p>
            नए product में hardware या software की दिक्कत हो और brand warranty लागू हो, तो
            {" "}<strong>brand के authorized Service Centre</strong> से बात कीजिए। Warranty की शर्तों के हिसाब से वही तय करेगा कि क्या काम होगा।
          </p>
          <p>
            Service Centre पर कोई परेशानी आए तो हमें बताइए। हमारी team आपको बताएगी कि आगे किससे बात करें।
          </p>

          <MotionHeading as="h2" id="vaada">Support के लिए कहाँ आएँ?</MotionHeading>
          <p>
            {shop.address.road} वाली हमारी दुकान पर आकर बात कीजिए। आप चाहें तो पहले WhatsApp पर अपना model और दिक्कत लिखकर भेज सकते हैं।
          </p>

          <div className="btns" style={{ marginTop: 18 }}>
            <a className="btn btn-w" href={ask("ख़रीदारी के बाद मिलने वाले Support")}
               target="_blank" rel="noopener">
              <IconWhatsApp /> Support के बारे में पूछिए
            </a>
          </div>
        </div>
      </section>

      <Byline />

      <MoreLinks current="/after-sales-support" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
