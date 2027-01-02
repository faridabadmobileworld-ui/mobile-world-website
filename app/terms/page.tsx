import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { shop, fullAddress } from "@/data/shop";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { MoreLinks } from "@/components/MoreLinks";
import { PageFoot, Byline } from "@/components/PageFoot";
import { FollowUs } from "@/components/FollowUs";
import { SavedReceipt } from "./SavedReceipt";

export const metadata: Metadata = withSocialMetadata({
  title: "Terms & Conditions — दुकान के नियम",
  description:
    `${shop.name} ${shop.address.locality} के नियम और शर्तें — bill, brand ` +
    `warranty, Second-hand Phone और exchange की जानकारी। सामान दुकान से लीजिए। फ़िलहाल Delivery उपलब्ध नहीं है।`,
  alternates: { canonical: "/terms" },
});

const toc: TocItem[] = [
  { id: "website", label: "दुकान पर ख़रीदारी" },
  { id: "delivery", label: "दुकान से सामान लें · No Delivery" },
  { id: "issued-codes", label: "पहले जारी कूपन" },
  { id: "price", label: "दाम, offer और stock" },
  { id: "bill", label: "पक्का bill और genuine सामान" },
  { id: "warranty", label: "Brand warranty और service" },
  { id: "exchange", label: "Return, Refund और Exchange" },
  { id: "used-phones", label: "Second-hand Phone" },
  { id: "timing", label: "खुलने और बंद होने का समय" },
  { id: "ipr", label: "Content किसका है" },
  { id: "jaankari", label: "जानकारी में ग़लती या बदलाव" },
  { id: "kanoon", label: "क़ानूनी अधिकार क्षेत्र" },
  { id: "badlav", label: "इन शर्तों में बदलाव" },
  { id: "contact", label: "हमसे संपर्क कीजिए" },
];

export default function Terms() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          Terms &amp; Conditions — दुकान पर ख़रीदारी के नियम
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <p>
            {shop.name} की एक ही दुकान है। आप हमें {shop.address.road}, {shop.address.locality}, {shop.address.city} में मिलेंगे।
            {" "}<Link href="/visit">दुकान का रास्ता देखिए</Link>।
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="website">1. ख़रीदारी कहाँ और कैसे होती है?</MotionHeading>
          <p>Website पर अलग-अलग models के features, रंग और variants की तुलना कर सकते हैं। हम यहाँ दाम नहीं दिखाते और online order या payment नहीं लेते।</p>
          <p>ख़रीदारी और payment सिर्फ़ दुकान पर होते हैं। आने से पहले दाम और stock जानने के लिए <a href={shop.phone.tel}>{shop.phone.display}</a> पर Call कीजिए या <a href={shop.phone.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp पर model भेजिए</a>।</p>

          <MotionHeading as="h2" id="delivery">दुकान से सामान लें · No Delivery</MotionHeading>
          <p>फ़िलहाल हम Home Delivery नहीं करते। ख़रीदारी और payment के बाद अपना सामान दुकान से ही ले जाइए।</p>
          <p>TV, Fridge या AC ख़रीदने से पहले डिब्बे का आकार पूछ लीजिए, ताकि आप सामान ले जाने के लिए सही गाड़ी चुन सकें। दुकान की ओर से installation की सुविधा नहीं है।</p>

          <MotionHeading as="h2" id="issued-codes">पहले जारी कूपन</MotionHeading>
          <p>यह योजना समाप्त हो गई है। पहले जारी वैध कूपन पर उसकी मूल शर्तें और लाभ बरक़रार हैं। कूपन और उससे जुड़ा mobile number लेकर दुकान पर आइए।</p>
          <SavedReceipt />
          <details data-nosnippet="">
            <summary>पहले मिले कूपन की शर्तें देखें</summary>
          <p>9 October 2026 से जारी कूपन के लिए एक पात्र Mobile, Laptop, Electronics या Home Appliance की कीमत <strong>₹5,000 से अधिक</strong> होनी चाहिए। अलग-अलग चीज़ों की कीमतें जोड़कर यह सीमा पूरी नहीं होती। छोटे accessories शामिल नहीं हैं। इससे पहले के कूपन पर उस समय की शर्तें लागू हैं।</p>
          <p>एक product पर एक code और एक number पर एक बार ही लाभ मिलेगा। रुपये में दर्ज राशि bill पर discount है। Gift का उपलब्ध brand, model और colour दुकान पर बताया जाएगा।</p>
          <p>दुकान की team कूपन और उससे जुड़े नंबर पर आपका अधिकार जाँचेगी। इस्तेमाल होने पर bill और product के साथ कूपन का record दर्ज होगा। इस्तेमाल हो चुके और demo codes पर लाभ नहीं मिलता।</p>
          </details>
          <p>कूपन के रिकॉर्ड के बारे में <Link href="/privacy#issued-codes">Privacy Policy</Link> पढ़िए।</p>

          <MotionHeading as="h2" id="price">2. दाम, offer और stock</MotionHeading>
          <ul>
            <li>
              हम website पर products के दाम नहीं दिखाते। ख़रीदने से पहले दुकान पर अपने model का दाम, tax, finance की शर्तें और stock पूछ लीजिए।
            </li>
            <li>
              आने से पहले WhatsApp पर product का नाम भेज दीजिए — हम बता देंगे कि वो
              आज दुकान पर मौजूद है या नहीं, ताकि आपका चक्कर बेकार न जाए।
            </li>
            <li>
              किसी भी सामान का दाम और उपलब्धता बिना बताए बदल सकती है।
            </li>
            <li>
              Website या social media पर कभी कोई offer दिखे, तो भी पक्का दाम और
              उपलब्धता वही होती है जो <strong>उस दिन counter पर</strong> लागू हो।
            </li>
          </ul>

          <MotionHeading as="h2" id="bill">3. पक्का bill और genuine सामान</MotionHeading>
          <ul>
            <li>
              दुकान पर मिलने वाला हर सामान <strong>पक्के GST Bill</strong> के साथ मिलता है।
            </li>
            <li>
              हम बिना bill या बिना पहचान वाले सामान में सौदा नहीं करते।
            </li>
            <li>
              <strong>Bill सँभालकर रखिए।</strong> Warranty, exchange और service —
              तीनों में वही काम आता है।
            </li>
          </ul>

          <MotionHeading as="h2" id="warranty">4. Brand warranty और service</MotionHeading>
          <ul>
            <li>
              नए सामान की warranty संबंधित brand और model की शर्तों के अनुसार होती है।
              <strong>पुराने Laptop</strong> की warranty हर unit के लिए अलग हो सकती है या समाप्त हो चुकी हो सकती है।
              खरीदने से पहले उसकी स्थिति और शर्तें पूछें।
            </li>
            <li>
              अगर नए सामान में कोई manufacturing defect आता है, तो उसका official हल
              {" "}<strong>brand के authorized service centre</strong> के नियमों के
              हिसाब से ही मिलता है — दुकान से नहीं।
            </li>
            <li>
              छोटी-मोटी मदद, guidance और service centre तक पहुँचाने में हमारी team
              हमेशा counter पर मौजूद है।
            </li>
            <li>
              टूटने, पानी लगने या बाहर मरम्मत करवाने पर warranty coverage प्रभावित हो सकती है।
              अपने model की शर्तें संबंधित brand से पूछ लीजिए।
            </li>
            <li>
              EMI और finance की शर्तें अलग हैं — वो{" "}
              <Link href="/finance" style={{ color: "var(--brand)", fontWeight: 700 }}>
                Finance और EMI
              </Link>{" "}
              वाले page पर लिखी हैं।
            </li>
          </ul>

          <MotionHeading as="h2" id="exchange">5. Return, Refund और Exchange</MotionHeading>
          <p>
            सामान वापस करने, पैसे लौटने, डिब्बा खोलते ही ख़राबी निकलने (DOA) और पुराने
            phone के exchange — इन सबके पूरे नियम अलग page पर एक जगह लिखे हैं, ताकि
            ढूँढ़ना न पड़े:
          </p>
          <p>
            <Link href="/returns" style={{ color: "var(--brand)", fontWeight: 700 }}>
              Return, Refund और Exchange के नियम देखिए →
            </Link>
          </p>

          <MotionHeading as="h2" id="used-phones">6. Second-hand Phone</MotionHeading>
          <p>
            <strong>Second-hand Phone पर कोई guarantee या warranty नहीं मिलती।</strong>{" "}
            खरीदने से पहले दुकान पर Phone आराम से चलाकर देखिए।{" "}
            <Link href="/returns#used-phones">क्या-क्या जाँचें</Link>, इसकी checklist भी देख सकते हैं।
            पूरी तसल्ली होने पर ही Phone लीजिए।
          </p>

          <MotionHeading as="h2" id="timing">7. खुलने और बंद होने का समय</MotionHeading>
          <ul>
            <li>
              <strong>रोज़ सुबह 10:00 बजे से रात 10:00 बजे तक, सातों दिन।</strong>
            </li>
            <li>
              दुकान <strong>हर महीने की आख़िरी तारीख़</strong> को बंद रहती है — 28,
              29, 30 या 31, जो भी उस महीने की आख़िरी हो।
            </li>
            <li>
              किसी ख़ास छुट्टी की जानकारी के लिए WhatsApp पर पूछ लीजिए।
            </li>
          </ul>

          <MotionHeading as="h2" id="ipr">8. Content किसका है</MotionHeading>
          <ul>
            <li>
              इस website का अपना text और Mobile World branding
              {" "}{shop.name} और proprietor {shop.owner} के हैं। Brand logos, product photographs और third-party सामग्री पर अधिकार उनके संबंधित मालिकों के हैं।
            </li>
            <li>
              Google Maps और उसके Reviews के इस्तेमाल पर
              {" "}<a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps की शर्तें</a> और
              {" "}<a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Google की सेवा शर्तें</a> लागू होती हैं।
            </li>
            <li>
              बिना लिखित इजाज़त के इसे किसी दूसरी commercial website या platform पर
              इस्तेमाल करना मना है।
            </li>
          </ul>

          <MotionHeading as="h2" id="jaankari">9. जानकारी में ग़लती या बदलाव</MotionHeading>
          <ul>
            <li>
              हम पूरी कोशिश करते हैं कि website पर लिखी हर बात सही हो।
            </li>
            <li>
              फिर भी कहीं लिखने में ग़लती रह जाए, या brand अपनी तरफ़ से कुछ बदल दे, तो
              हम उस जानकारी को बिना पहले बताए ठीक कर सकते हैं।
            </li>
          </ul>

          <MotionHeading as="h2" id="kanoon">10. क़ानूनी अधिकार क्षेत्र</MotionHeading>
          <ul>
            <li>
              हमारे कारोबार से जुड़ा कोई भी विवाद हो, तो उस पर सुनवाई
              {" "}<strong>{shop.address.city}, {shop.address.state}</strong> के
              न्यायक्षेत्र में ही होगी।
            </li>
          </ul>

          <MotionHeading as="h2" id="badlav">11. इन शर्तों में बदलाव</MotionHeading>
          <ul>
            <li>
              कारोबार की ज़रूरत या क़ानूनी नियमों के हिसाब से हम इन शर्तों को
              समय-समय पर बदल सकते हैं।
            </li>
            <li>कोई भी बदलाव सबसे पहले इसी page पर दिखेगा।</li>
          </ul>

          <MotionHeading as="h2" id="contact">12. हमसे संपर्क कीजिए</MotionHeading>
          <p>
            इन शर्तों को लेकर कोई सवाल हो तो सीधे हमसे जुड़िए:
          </p>
          <p>
            <strong>Proprietor:</strong> {shop.owner}<br />
            <strong>Call</strong>{" "}
            <a href={shop.phone.tel} style={{ color: "var(--brand)", fontWeight: 700 }}>
              {shop.phone.display}
            </a>{" · "}
            <a href={shop.phone.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp पर पूछिए</a><br />
            <strong>पता:</strong> {fullAddress}
          </p>
        </div>
      </section>

      <Byline />

      <MoreLinks current="/terms" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
