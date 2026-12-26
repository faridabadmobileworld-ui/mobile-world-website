import type { Post } from "./content";
import { iphoneOffer } from "./iphoneOffer";

const comparePlans = `<h2 id="emi-check">छोटी EMI या कम कुल ख़र्च, कैसे पता चलेगा?</h2>
<p>अगर आप EMI पर iPhone लेने के लिए <strong>Best Mobile Store in Faridabad</strong> ढूँढ रहे हैं, तो मेरी एक सलाह है। दो Finance plans की तुलना हमेशा एक ही storage वाले iPhone के लिए कीजिए। हो सकता है कि छोटी EMI वाला plan ज़्यादा महीने चले। दोनों का पूरा ख़र्च निकालने के लिए ये तीन बातें लिखिए।</p>
<ul>
  <li><strong>आज कितना देना है?</strong> Down payment में पहली EMI या कोई fee शामिल है तो उसके आगे निशान लगा लीजिए।</li>
  <li><strong>आगे कितना कटेगा?</strong> बाकी बची हर EMI की रकम और उसकी तारीख़ देखिए। पहली और आख़िरी किस्त अलग भी हो सकती हैं।</li>
  <li><strong>अलग से क्या देना है?</strong> सिर्फ़ वही charges जोड़िए जो ऊपर के दोनों हिसाब में शामिल नहीं हैं।</li>
</ul>
<p>मान लीजिए पहली EMI आपने दुकान पर ही दे दी। अब आज की payment में सारी किस्तें जोड़ेंगे तो पहली EMI दो बार गिन लेंगे। हमारे यहाँ आप बस कहिए, “मुझे आख़िरी EMI तक का पूरा जोड़ दिखा दीजिए।” मैं आपके साथ बैठकर ये हिसाब समझाऊँगा।</p>`;

export const iphone17HotlinePost: Post = {
  slug: iphoneOffer.slug,
  kicker: "Store Update",
  aiAssisted: true,
  date: "26 December 2026",
  dateISO: "2026-12-26",
  publishAt: iphoneOffer.startsAt,
  title: `iPhone 17 Finance पर Hotline Air Fryer FREE, ${iphoneOffer.lastDay} तक`,
  excerpt: `Mobile World, Jawahar Colony, Faridabad में iPhone 17 Finance पर एक Hotline Air Fryer बिल्कुल FREE। ${iphoneOffer.lastDay} तक का offer और EMI का पूरा हिसाब समझिए।`,
  topics: ["iPhone 17 Finance", "Hotline Air Fryer", "EMI और down payment", "Jawahar Colony, Faridabad"],
  image: iphoneOffer.image,
  imageW: 1600,
  imageH: 900,
  imageFit: "cover",
  alt: "हल्के नीले Phone के साथ Air Fryer का gift दिखाता Mobile World का AI से बना New Year creative।",
  body: `
<p>अपने नए iPhone 17 से पहली video किसकी बनाएँगे? मैं तो कहूँगा, <strong>दूसरे डिब्बे की unboxing की!</strong> 🎁</p>
<p>जी हाँ, इस बार आपके लिए नए साल का ऐसा gift लेकर आया हूँ जिसका मज़ा पूरा घर ले सकता है। जवाहर कॉलोनी में अपने Mobile World से आप <strong>iPhone 17 Finance पर लेंगे तो साथ में एक Hotline Air Fryer बिल्कुल FREE मिलेगा।</strong> इस offer की आख़िरी तारीख़ <strong>${iphoneOffer.lastDay}</strong> है।</p>
<p>और हाँ, पहली बार गरमागरम fries बनें तो ज़रा Camera चालू रखिएगा। देखिएगा, घर में “मुझे तो बस एक चाहिए” कहकर सबसे ज़्यादा fries कौन ले जाता है! 🍟</p>

<h2 id="free-gift">Gift FREE है, तो EMI में क्या जुड़ेगा?</h2>
<p>इस offer में Air Fryer के लिए आपको अलग से कुछ नहीं देना है। <strong>Gift की कीमत</strong> को iPhone की किस्तों से घटाकर अपना budget मत बनाइए। Phone के Finance पर कितना interest या processing fee लगेगी और approval मिलेगा या नहीं, ये आपका bank या finance company तय करती है।</p>
<p>ऊपर की image आपको gift का idea देने के लिए AI से बनाई गई है। Air Fryer का असली model और basket का size हमारी team से पूछ लीजिए।</p>

${comparePlans}

<h2 id="visit">दुकान आने से पहले क्या पूछें?</h2>
<p>WhatsApp पर हमें अपनी पसंद का colour और storage भेज दीजिए। साथ में पूछिए, “इस iPhone 17 पर कौन से Finance plan में Hotline Air Fryer वाला gift मिलेगा?” हमारी team से Phone और gift की उपलब्धता, plan और <a href="/finance#documents">ज़रूरी documents</a> एक बार में पूछ सकते हैं।</p>
<p>जिसके नाम पर Finance होना है, वो ख़ुद साथ आएँ। हमारे <a href="/visit">गुरुद्वारा रोड, Jawahar Colony, NIT Faridabad वाले store का रास्ता और timing</a> यहाँ देख लीजिए। महीने की आख़िरी तारीख़ को दुकान बंद रहती है।</p>
<p>अगली बार आने से पहले भी हमारे <a href="/offers">Offers वाले page पर हर offer की आख़िरी तारीख़</a> ज़रूर देख लीजिएगा।</p>
`,
};

// Preserve the shared URL and the useful EMI example after the campaign.
export const archivedHotlinePost: Post = {
  ...iphone17HotlinePost,
  title: `iPhone 17 Finance और Hotline Air Fryer का Offer · ${iphoneOffer.lastDay} को समाप्त`,
  excerpt: 'यह पुराना Gift Offer अब समाप्त हो गया है। iPhone पर दो Finance plans का कुल ख़र्च कैसे मिलाएँ, उदाहरण से समझिए।',
  updatedISO: iphoneOffer.closesAt,
  body: `<p>हमारी जवाहर कॉलोनी की दुकान पर इस Offer के दौरान iPhone 17 Finance पर लेने पर एक Hotline Air Fryer gift में मिलता था। अब यह Offer समाप्त हो गया है। <a href="/offers">दुकान के Offers यहाँ देखिए</a>।</p>
    <h2 id="free-gift">Gift और EMI का हिसाब अलग क्यों रखें?</h2>
    <p>Gift की कीमत को किस्तों से घटाकर budget मत बनाइए। Finance की शर्तें अपने bank या finance company से समझिए।</p>
    ${comparePlans}
    <h2 id="visit">आज दुकान आने से पहले</h2>
    <p>अपने model के लिए आज के plans और <a href="/finance#documents">ज़रूरी documents</a> हमारी team से पूछिए। <a href="/visit">हमारी दुकान का रास्ता देखिए</a>। ऊपर की image पुराने Gift का AI से बना उदाहरण है।</p>`,
};
