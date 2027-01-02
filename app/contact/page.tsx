import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { shop, fullAddress } from "@/data/shop";
import { whatsappGeneral } from "@/data/content";
import { IconArrow, IconWhatsApp, IconPhone, IconPin } from "@/components/Icons";
import { FollowUs } from "@/components/FollowUs";
import { Banner } from "@/components/Banner";
import { GoogleQR } from "@/components/GoogleQR";
import { MoreLinks } from "@/components/MoreLinks";
import { LiveBadge, NextClosure } from "@/components/StoreStatus";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { PageFoot, Byline } from "@/components/PageFoot";

export const metadata: Metadata = withSocialMetadata({
  title: "फ़रीदाबाद में दुकान का Phone Number, WhatsApp और पता",
  description:
    `${shop.address.city} में Phone, Laptop या Electronics के बारे में पूछना है? ` +
    `${shop.address.locality} की दुकान का पता, Timing और WhatsApp नंबर यहाँ देखिए।`,
  alternates: { canonical: "/contact" },
});

const toc: TocItem[] = [
  { id: "abhi-baat", label: "दुकान पर Call और WhatsApp" },
  { id: "pata", label: "Mobile World का पूरा पता" },
  { id: "pehle-message", label: "पहले WhatsApp कीजिए" },
  { id: "grievance", label: "शिकायत के लिए सीधे Call करें" },
  { id: "google", label: "दुकान की जानकारी और Google Maps" },
];

export default function Contact() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          {`${shop.name} फ़रीदाबाद से संपर्क करें`}
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose" style={{ marginBottom: 18 }}>
          <p>
            अपनी पसंद का model, रंग और storage हमें{" "}
            <a href={whatsappGeneral} target="_blank" rel="noopener noreferrer">{shop.phone.whatsappDisplay}</a>{" "}
            पर WhatsApp कीजिए। हम उस variant का stock बता देंगे। बात करने के लिए <a href={shop.phone.tel}>{shop.phone.display}</a> पर Call कीजिए। शिकायत के लिए <a href="#grievance">{shop.owner} जी का सीधा नंबर</a> नीचे है।
          </p>
          <p>हमारी एक ही दुकान है, जवाहर कॉलोनी, फ़रीदाबाद में। Website पर products देखिए और उनकी तुलना कीजिए। ख़रीदारी और payment दुकान पर ही होते हैं। फ़िलहाल Home Delivery उपलब्ध नहीं है। <a href="/terms#delivery">सामान दुकान से ही लीजिए</a>।</p>
        </div>

        <div className="cband rv in" id="abhi-baat">
          <MotionHeading as="h2">दुकान पर Call और WhatsApp</MotionHeading>
          <p style={{ marginBottom: 4 }}><LiveBadge /></p>
          <p>दुकान की <strong>Timing</strong> सुबह 10:00 बजे से रात 10:00 बजे तक है।</p>
          <p style={{ marginTop: 2 }}>
            हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।<NextClosure />
          </p>
          <div className="btns" style={{ justifyContent: "center" }}>
            <a className="btn btn-w" href={whatsappGeneral} target="_blank" rel="noopener">
              <IconWhatsApp /> WhatsApp {shop.phone.whatsappDisplay}
            </a>
            <a className="btn btn-d" href={shop.phone.tel}><IconPhone /> {shop.phone.display}</a>
            <a className="btn btn-o" href={shop.social.googleMaps} target="_blank" rel="noopener">
              <IconPin /> Maps पर रास्ता देखिए
            </a>
          </div>
        </div>

        <div className="panel rv in" id="grievance"
             style={{ maxWidth: "var(--measure)", marginTop: 10 }}>
          <MotionHeading as="h2" style={{ fontSize: "1.05rem", margin: "0 0 8px" }}>
            शिकायत हो तो दुकान के मालिक को सीधे Call कीजिए
          </MotionHeading>
          <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: "0 0 10px" }}>
            अगर counter पर आपकी परेशानी दूर न हो या कोई और शिकायत हो, तो {shop.owner} जी से सीधे बात कर लीजिए।
          </p>
          <p style={{ fontSize: 15, margin: 0 }}>
            <strong>{shop.owner} जी का सीधा नंबर</strong>{" "}
            <a href={shop.phone.grievanceTel}
               style={{ color: "var(--brand)", fontWeight: 800 }}>
              {shop.phone.grievanceDisplay}
            </a>
          </p>
        </div>
      </section>

      <section className="sec">
        <Banner src="/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp"
          w={720} h={340}
          alt={`${shop.name} की दुकान — ${shop.address.road}, ${shop.address.locality}, ${shop.address.city}`} />
      </section>

      <section className="sec">
        <div className="panel rv in" style={{ maxWidth: "var(--measure)" }}>
          <MotionHeading as="h2" id="pata" style={{ fontSize: "1.1rem", margin: "0 0 10px" }}>
            Mobile World का पूरा पता
          </MotionHeading>
          <address style={{ fontStyle: "normal", fontSize: 14.5, lineHeight: 1.85,
                            color: "var(--ink-2)", margin: 0 }}>
            <strong style={{ color: "var(--ink)" }}>{shop.name}</strong><br />
            {fullAddress}
          </address>
          <div className="btns" style={{ marginTop: 14 }}>
            <a className="btn btn-o" href={shop.social.googleMaps} target="_blank" rel="noopener">
              <IconPin /> Maps पर रास्ता देखिए
            </a>
          </div>
        </div>


      </section>

      <section className="sec">
        <div className="panel rv in" style={{ maxWidth: "var(--measure)" }}>
          <MotionHeading as="h2" id="pehle-message" style={{ fontSize: "1.1rem", margin: "0 0 10px" }}>
            दुकान आने से पहले WhatsApp पर क्या भेजें?
          </MotionHeading>
          <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: "0 0 10px" }}>
            हमें product का नाम और पूरा model लिखकर भेजिए। Phone लेना है तो अपनी पसंद का रंग और storage भी बता दीजिए।
          </p>
          <p style={{ fontSize: 14.5, color: "var(--ink-2)", margin: 0 }}>
            दूर से आ रहे हैं तो निकलने से पहले हमारा जवाब देख लीजिए कि वही variant दुकान पर है या नहीं।
          </p>
          <div className="btns" style={{ marginTop: 14 }}>
            <a className="btn btn-h" href={whatsappGeneral} target="_blank" rel="noopener">
              दुकान को Message कीजिए <IconArrow />
            </a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shead"><MotionHeading as="h2" id="google">दुकान की जानकारी और Google Maps</MotionHeading></div>
        <p style={{ color: "var(--ink-2)", maxWidth: "62ch", margin: "0 0 14px" }}>
          हमारी दुकान का नाम {shop.name} है। यह {shop.registeredName} के नाम से registered है।
        </p>

        <dl className="gmb">
          <div>
            <dt>Business का नाम</dt>
            <dd>{shop.name}</dd>
          </div>
          <div>
            <dt>Business Categories</dt>
            <dd>{shop.businessCategories.join(" · ")}</dd>
          </div>
          <div>
            <dt>कौन से Products हैं</dt>
            <dd>{shop.tagline}</dd>
          </div>
          <div>
            <dt>Store का पता</dt>
            <dd>
              {fullAddress}
            </dd>
          </div>
          <div>
            <dt>दुकान का Phone नंबर</dt>
            <dd><a href={shop.phone.tel}>{shop.phone.display}</a></dd>
          </div>
          <div>
            <dt>दुकान का WhatsApp</dt>
            <dd><a href={whatsappGeneral} target="_blank" rel="noopener noreferrer">{shop.phone.whatsappDisplay}</a></dd>
          </div>
          <div>
            <dt>दुकान की Timing</dt>
            <dd>सुबह 10:00 से रात 10:00 बजे तक।</dd>
          </div>
          <div>
            <dt>छुट्टी</dt>
            <dd>हर महीने की आख़िरी तारीख़।<NextClosure /></dd>
          </div>
          <div>
            <dt>Payment के तरीक़े</dt>
            <dd>{shop.paymentMethods.join(" · ")}</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd><a href={shop.siteUrl}>{shop.siteUrl.replace("https://", "")}</a></dd>
          </div>
          <div>
            <dt>Proprietor</dt>
            <dd>{shop.owner}</dd>
          </div>
          <div>
            <dt>Registered नाम</dt>
            <dd>{shop.registeredName}</dd>
          </div>
        </dl>

        <div className="btns" style={{ marginTop: 16 }}>
          <a className="btn btn-d" href={shop.social.googleMaps} target="_blank" rel="noopener">
            <IconPin /> Google Maps पर खोलिए
          </a>
        </div>

        <div style={{ marginTop: 18 }}>
          <GoogleQR />
        </div>
      </section>

      <Byline />

      <MoreLinks current="/contact" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
