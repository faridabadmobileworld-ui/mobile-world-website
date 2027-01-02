import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import { AnalyticsPrivacy } from "@/components/WebsiteAnalytics";
import type { Metadata } from "next";
import Link from "next/link";
import { shop, fullAddress } from "@/data/shop";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { MoreLinks } from "@/components/MoreLinks";
import { PageFoot, Byline } from "@/components/PageFoot";
import { FollowUs } from "@/components/FollowUs";

export const metadata: Metadata = withSocialMetadata({
  title: "Privacy Policy — हम आपका data कैसे सँभालते हैं?",
  description:
    `${shop.name} ${shop.address.locality} की Privacy Policy। जानिए हमारी website पर कौन सा data दर्ज होता है, ` +
    `analytics कैसे बंद करें और अपनी जानकारी में बदलाव के लिए किससे बात करें।`,
  alternates: { canonical: "/privacy" },
});

const toc: TocItem[] = [
  { id: "collect", label: "हम कौन सी जानकारी लेते हैं?" },
  { id: "use", label: "हम आपकी जानकारी कैसे इस्तेमाल करते हैं?" },
  { id: "security", label: "Data protection और security" },
  { id: "cookies", label: "Cookies और tracking" },
  { id: "issued-codes", label: "पहले जारी कूपन का रिकॉर्ड" },
  { id: "third-party", label: "Third-party links" },
  { id: "rights", label: "आपके अधिकार" },
  { id: "retention", label: "जानकारी कब तक रखी जाती है" },
  { id: "children", label: "बच्चों की जानकारी" },
  { id: "photos", label: "Photos, videos और नाम" },
  { id: "updates", label: "इस policy में बदलाव" },
  { id: "contact", label: "शिकायत और संपर्क" },
];

export default function Privacy() {
  return (
    <div className="wrap">
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          Privacy Policy — हम आपकी जानकारी कैसे सँभालते हैं?
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className="prose">
          <p>
            {shop.name} ({shop.address.locality}, {shop.address.city}) में आपका
            स्वागत है।
          </p>
          <p>
            हमारे परिवार का business {shop.legacyStartYear} में एक छोटी सी किराना दुकान से शुरू हुआ।
            आज आप हमारी दुकान पर आएँ या website पर कोई product देखें, आपकी privacy हमारे लिए ज़रूरी है।
          </p>
          <p>
            यह page आपको साफ़-साफ़ बताने के लिए है कि जब आप हमारी website
            {" "}({shop.siteUrl.replace("https://", "")}) पर आते हैं, तो आपका data कैसे
            संभाला जाता है।
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="collect">1. हम कौन सी जानकारी लेते हैं?</MotionHeading>
          <p>
            आप बिना account बनाए website देख सकते हैं। हम website पर online order या payment नहीं लेते।
            आपकी search में से सिर्फ़ पहचाने गए shopping terms ही analytics में दर्ज होते हैं।
          </p>
          <p>दुकान पर खरीदारी या हमसे संपर्क करने पर ज़रूरत के अनुसार हम यह जानकारी इस्तेमाल करते हैं।</p>
          <ul>
            <li>अगर आपने पहले website से कोई request भेजी थी, तो उस record में दी गई contact details सुरक्षित रूप में रखी जाती हैं। उससे जुड़ी सहायता के लिए <Link href="/contact">दुकान से संपर्क कीजिए</Link>।</li>
            <li>पहले जारी कूपन की जाँच के लिए उससे जुड़ा mobile number और code।</li>
            <li>
              <strong>आपका नाम और mobile number</strong> — जब आप WhatsApp पर message
              भेजते हैं या call करते हैं।
            </li>
            <li>
              <strong>आपकी ज़रूरत</strong> — किस product या gadget के बारे में आप
              पूछ रहे हैं।
            </li>
            <li>
              <strong>Bill का record</strong> — कुछ ख़रीदने पर GST bill और brand
              warranty के लिए जो जानकारी क़ानूनन ज़रूरी होती है।
            </li>
            <li>
              <strong>Delivery का पता और संपर्क नंबर</strong> — अगर आप दुकान पर बड़ा सामान ख़रीदते हैं और
              हमसे <Link href="/terms#delivery">Delivery का इंतज़ाम</Link> करने के लिए कहते हैं।
            </li>
          </ul>

          <MotionHeading as="h2" id="use">2. हम आपकी जानकारी कैसे इस्तेमाल करते हैं?</MotionHeading>
          <ul>
            <li>आपके WhatsApp message या call का जवाब देने के लिए।</li>
            <li>Stock है या नहीं, यह बताने के लिए।</li>
            <li>Repairing या सामान लेने के बाद की मदद में आपसे बात करने के लिए।</li>
            <li>GST bill और warranty का record रखने के लिए।</li>
            <li>आपकी सहमति से दुकान पर payment के बाद बड़े सामान की Delivery का इंतज़ाम करने के लिए।</li>
            <li>पहले जारी कूपन की जाँच करने और दोबारा इस्तेमाल रोकने के लिए।</li>
          </ul>

          <MotionHeading as="h2" id="security">3. Data protection और security</MotionHeading>
          <p>
            हम आपका mobile number, WhatsApp chat या दूसरी निजी जानकारी किसी marketing company को बेचते या उसके साथ share नहीं करते।
          </p>
          <p>
            WhatsApp पर बात करते समय उस सेवा की अपनी शर्तें लागू होती हैं।
            किसी भी message में अपना password, OTP या UPI PIN न भेजें।
          </p>

          <MotionHeading as="h2" id="cookies">4. Cookies और website analytics</MotionHeading>
          <p>पहले से रखी गई पसंद या पुरानी request की रसीद इस browser की local storage में हो सकती है। Browser का site data साफ़ करने पर यह local copy भी हट जाती है।</p>
          <p>Website को बेहतर बनाने के लिए public pages की visits, contact-button clicks, product interactions, scroll और active screen time दर्ज होते हैं। Random browser और session IDs को server पर keyed hash में बदलकर private storage में रखा जाता है। यह customer की पहचान नहीं बताता।</p>
          <p>Analytics में नाम, phone number, password, WhatsApp messages या form का पूरा text record नहीं होता। Search में केवल पहचाने गए shopping terms आते हैं। Referrer, campaign, device type और approximate country भी report में आ सकते हैं। Call/WhatsApp click से वास्तविक बातचीत की पुष्टि नहीं होती।</p>
          <p>Browser ID अधिकतम 90 दिन और session 30 मिनट की inactivity तक चलता है। Detailed reports पिछले 90 दिनों की हैं। पुराने server records owner dashboard की अगली maintenance पर हटाए जाते हैं। Hosting provider संचालन और सुरक्षा के request logs अलग रख सकता है।</p>
          <p>Analytics owner login के पीछे है। Browser का Do Not Track और Global Privacy Control माना जाता है। नीचे analytics बंद कर सकते हैं। Owner login के लिए सुरक्षित session cookie इस्तेमाल होती है।</p>
          <AnalyticsPrivacy />

          <MotionHeading as="h2" id="issued-codes">पहले जारी कूपन का रिकॉर्ड</MotionHeading>
          <p>बंद हो चुकी योजना के निजी रिकॉर्ड में mobile number, code, लाभ, तारीख़ और जहाँ दर्ज है, सहमति के समय लागू notice का version रहता है। पूरा नंबर encrypted रूप में रखा जाता है। रिकॉर्ड हमारी अधिकृत team ही owner login के बाद देख सकती है।</p>
          <p>कूपन इस्तेमाल करने पर bill number, product, bill line, amount और तारीख़ दर्ज होते हैं ताकि एक ही कूपन या product पर दोबारा लाभ न मिले।</p>
          <p>पुराने browser में योजना और लाभ की ID, code और नंबर के आख़िरी चार अंक रह सकते हैं। साझा Phone पर किसी और को भी ये दिख सकते हैं। उसी browser में <Link href="/terms#issued-codes">पहले जारी कूपन</Link> खोलकर आप उसकी local copy देख या हटा सकते हैं। इससे दुकान का रिकॉर्ड नहीं हटता।</p>
          <p>Private records हमारी hosting service Vercel पर रखे जाते हैं। Login सुरक्षा के लिए IP का keyed hash और सीमित समय का attempt count रखा जाता है। Marketing messages के लिए अलग सहमति चाहिए। अपना रिकॉर्ड देखने या हटाने का अनुरोध करने के लिए <Link href="/contact">हमारी team से संपर्क करें</Link>। ज़रूरी transaction records लागू नियमों के अनुसार रखे जा सकते हैं।</p>

          <MotionHeading as="h2" id="third-party">5. Third-party links</MotionHeading>
          <p>
            हमारी website पर YouTube, Instagram, Facebook, WhatsApp और Google Maps के links हैं।
            जैसे ही आप किसी link से दूसरे platform पर पहुँचते हैं, वहाँ उस platform की Privacy Policy लागू होती है।
          </p>
          <p>
            जब आप दुकान का Map या Google से सीधे आने वाले Reviews खोलते हैं, तो आपका browser Google से जुड़ता है।
            इस दौरान Google को आपका IP address और browser की जानकारी मिल सकती है।
            Review लिखने के लिए Google पर sign in करना पड़ सकता है। वहाँ आपका नाम, Rating और लिखा हुआ Review सार्वजनिक हो सकते हैं।
            {" "}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google की Privacy Policy पढ़ें</a>।
          </p>
          <p>
            Website के नीचे YouTube का link खोलने पर आप हमारे channel पर जाते हैं।
            Instagram पर हमारी photos देखने के लिए भी आप सीधे हमारे profile पर जाते हैं।
          </p>
          <p>
            कुछ WhatsApp links खोलने पर product का नाम और आपकी चुनी हुई details पहले से message में भरी मिल सकती हैं।
            हमारी team को message तभी मिलता है जब आप उसे भेजते हैं।
          </p>

          <MotionHeading as="h2" id="rights">6. आपके अधिकार</MotionHeading>
          <p>
            भारत के <strong>Digital Personal Data Protection Act, 2023</strong> के
            तहत आपकी जानकारी पर आपके कुछ अधिकार हैं। हम उनका सम्मान करते हैं।
          </p>
          <ul>
            <li>
              <strong>जानने का हक़</strong> — हमारे पास आपकी कौन सी जानकारी है, यह
              आप कभी भी पूछ सकते हैं।
            </li>
            <li>
              <strong>सुधरवाने का हक़</strong> — नाम, नंबर या कोई और बात ग़लत लिखी
              गई हो तो ठीक करवा सकते हैं।
            </li>
            <li>
              <strong>हटवाने का हक़</strong> — जो जानकारी क़ानूनन रखना ज़रूरी नहीं है,
              वो हटवा सकते हैं। (GST bill जैसी चीज़ें क़ानून के हिसाब से रखनी पड़ती
              हैं — नीचे अगला हिस्सा देखिए।)
            </li>
            <li>
              <strong>शिकायत का हक़</strong> — कोई दिक़्क़त हो तो सीधे शिकायत कर सकते
              हैं। कहाँ करनी है, यह सबसे नीचे लिखा है।
            </li>
          </ul>
          <p>
            इनमें से कोई भी काम करवाने के लिए बस हमें call या WhatsApp कर दीजिए।
            कोई form भरने या fees देने की ज़रूरत नहीं।
          </p>

          <MotionHeading as="h2" id="retention">7. जानकारी कब तक रखी जाती है</MotionHeading>
          <ul>
            <li>
              <strong>WhatsApp की बातचीत</strong> — जब तक आपका काम चल रहा है, या
              आपके सामान की brand warranty चल रही है। उसके बाद ज़रूरत नहीं रहती।
            </li>
            <li>
              <strong>GST bill और warranty का record</strong> — जितने साल क़ानून
              कहता है, उतने साल। यह हमारी मर्ज़ी की बात नहीं है, GST के नियम में
              लिखा है।
            </li>
            <li>
              <strong>Repair का record</strong> — ताकि वही दिक़्क़त दोबारा आने पर हम
              पिछली बार का काम देख सकें।
            </li>
          </ul>
          <p>
            जो जानकारी किसी काम की नहीं रह जाती, उसे रखने का हमें कोई फ़ायदा नहीं —
            इसलिए हम उसे रखते भी नहीं।
          </p>

          <MotionHeading as="h2" id="children">8. बच्चों की जानकारी</MotionHeading>
          <p>
            हम जान-बूझकर 18 साल से कम उम्र के किसी बच्चे की कोई निजी जानकारी इकट्ठा
            नहीं करते। अगर कभी ग़लती से ऐसा हो जाए और उनके माता-पिता या अभिभावक हमें
            बता दें, तो हम वो जानकारी तुरंत हटा देंगे।
          </p>

          <MotionHeading as="h2" id="photos">9. Photos, videos और नाम</MotionHeading>
          <p>
            <Link href="/gallery">Gallery</Link> में publish हुई post कोई भी देख और share कर सकता है।
            आपकी photo, video या नाम publish करने से पहले हम आपकी अनुमति लेते हैं। Draft और Archive वाली
            posts सार्वजनिक Gallery में दिखाई नहीं देतीं।
          </p>
          <p>
            अपनी photo, video या नाम हटवाने के लिए post का link{" "}
            <a href={shop.phone.whatsapp} target="_blank" rel="noopener noreferrer">दुकान के WhatsApp</a> पर भेज दें।
            हम बिना वजह पूछे उसे अपनी website से हटा देंगे। किसी ने पहले से कोई copy save या share की हो
            तो वह हमारी website से हटाने के बाद भी उसके पास रह सकती है।
          </p>

          <MotionHeading as="h2" id="updates">10. इस policy में बदलाव</MotionHeading>
          <p>
            ज़रूरत या क़ानूनी नियमों के हिसाब से हम इस Privacy Policy को समय-समय पर
            बदल सकते हैं। कोई भी बदलाव सबसे पहले इसी page पर दिखेगा।
          </p>

          <MotionHeading as="h2" id="contact">11. शिकायत और संपर्क</MotionHeading>
          <p>
            आपकी privacy या data को लेकर कोई सवाल हो, या आप जानना चाहें कि हमारे पास
            आपकी कौन सी जानकारी है — उसे ठीक करवाना हो या हटवाना हो — तो बेझिझक
            संपर्क कीजिए।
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
          <p>
            अगर आपकी बात ऊपर वाले नंबर पर न सुनी जाए, या आप सीधे मालिक से शिकायत
            करना चाहें — तो उसके लिए अलग नंबर है, जो{" "}
            <Link href="/contact#grievance" style={{ color: "var(--brand)", fontWeight: 700 }}>
              Contact page
            </Link>{" "}
            पर दिया गया है।
          </p>
          <p style={{ color: "var(--ink-3)", fontSize: "13px" }}>
            आख़िरी update <time dateTime="2027-01-02">2 जनवरी 2027</time>
          </p>
        </div>
      </section>

      <Byline />

      <MoreLinks current="/privacy" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
