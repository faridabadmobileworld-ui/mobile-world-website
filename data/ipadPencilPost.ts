import "server-only";
import { shop } from "./shop";
import type { Post } from "./content";

export const ipadPencilPost = {
  slug: "ipad-a16-apple-pencil-usb-c-vs-first-generation",
  kicker: "Buying Guide",
  date: "1 जनवरी 2027",
  dateISO: "2027-01-01",
  publishAt: "2027-01-01T08:00:00+05:30",
  aiAssisted: true,
  title: "iPad (A16) पर Notes और Drawing के लिए कौन सी Apple Pencil लें?",
  excerpt: "Apple Pencil (USB-C) और 1st generation दोनों iPad (A16) पर चलती हैं। जानिए कब दबाव से Line की मोटाई बदलती है और किस Pencil के साथ Adapter चाहिए।",
  topics: [
    "iPad (A16) पर कौन सी Apple Pencil चलती है",
    "PDF में Notes लिखने के लिए Pencil कैसे चुनें",
    "Drawing में Tilt और Pressure का फ़र्क़",
    "पुरानी Apple Pencil को iPad से कैसे जोड़ें",
  ],
  image: "/images/mw-ink-a16.webp",
  imageW: 1600,
  imageH: 900,
  imageFit: "contain",
  alt: "उदाहरण में एक ही Brush से USB-C वाली Line की मोटाई एक जैसी है और 1st generation वाली Line दबाव के साथ बदलती है।",
  body: `
<p>मान लीजिए, आपको दिन में Coaching की PDF के किनारे छोटे-छोटे जवाब लिखने हैं और शाम को उसी iPad पर Sketch बनाना है। दोनों काम के लिए एक ही Pencil लेनी है। मैं आपसे एक बात पूछूँगा। पत्ती की डंडी बनाते समय आप हाथ का दबाव बदलकर Line को मोटे से पतला करते हैं या App में ख़ुद मोटाई चुनते हैं?</p>
<p><strong>iPad (A16) पर Notes लिखने, PDF में निशान लगाने और Diagram बनाने के लिए Apple Pencil (USB-C) एक आसान चुनाव है।</strong> अगर आप चाहते हैं कि हाथ का दबाव बदलते ही एक ही Stroke में Line पतली या मोटी हो जाए, तो Apple Pencil (1st generation) चुनिए। इसके लिए App में ऐसा Brush भी चाहिए जो दबाव पहचानता हो। इस Pencil को iPad (A16) से जोड़ने और Charge करने के लिए एक ख़ास Adapter लगता है।</p>

<h2 id="specs">दोनों Apple Pencil में क्या फ़र्क़ है?</h2>
<table style="table-layout:fixed"><colgroup><col style="width:38%"><col style="width:29%"><col style="width:33%"></colgroup>
<thead><tr><th scope="col">ख़ूबी</th><th scope="col">USB-C</th><th scope="col">1st Gen</th></tr></thead>
<tbody>
<tr><td>A16 पर चलेगी?</td><td>हाँ</td><td>हाँ</td></tr>
<tr><td>झुकाव (Tilt)</td><td>हाँ</td><td>हाँ</td></tr>
<tr><td>दबाव (Pressure)</td><td>नहीं</td><td>हाँ</td></tr>
<tr><td>Connection</td><td>USB-C Port</td><td>Lightning</td></tr>
<tr><td>लंबाई</td><td>155 mm</td><td>175.7 mm</td></tr>
<tr><td>वज़न</td><td>20.5 g</td><td>20.7 g</td></tr>
</tbody>
</table>
<p>वज़न में सिर्फ़ 0.2 g का फ़र्क़ है, लेकिन 1st generation क़रीब 2 cm लंबी है। अगर आप Pencil को पीछे से पकड़ते हैं तो दोनों को हाथ में लेकर एक पूरी Line लिखिए। उँगलियाँ कहाँ टिकती हैं, इसका अंदाज़ा आपको ऐसे ही लगेगा। ये माप Apple India के <a href="https://support.apple.com/en-in/121318">USB-C वाले Model की जानकारी</a> और <a href="https://support.apple.com/en-in/111920">1st generation की Specifications</a> में देख सकते हैं।</p>

<h2 id="model">आपके iPad पर कौन सी Pencil चलेगी?</h2>
<p>Settings खोलिए, General में जाइए और About में <strong>Model Name</strong> पढ़िए। वहाँ iPad (A16) लिखा है तो ऊपर वाली दोनों Pencil चलेंगी। Apple Pencil Pro और Apple Pencil (2nd generation) इस iPad के साथ काम नहीं करतीं। केवल 11 inch Screen देखकर Pencil चुनने में यहीं गड़बड़ हो सकती है।</p>
<p>अगर नाम में Air, mini या Pro लिखा है तो <a href="https://support.apple.com/en-in/guide/ipad/ipad47ee2e98/ipados">Apple की सूची में अपना पूरा Model मिलाइए</a>। घर में पहले से Pencil है तो उसका नाम भी जाँचिए। USB-C वाली का पिछला हिस्सा खिसकाने पर Cable लगाने की जगह दिखती है। पहली generation का Cap हटाने पर Lightning Connector बाहर निकला दिखेगा।</p>

<h2 id="page">एक पन्ने पर Notes और Sketch का Demo कैसे करें?</h2>
<p>मैं इस जाँच के लिए एक ख़ाली Page को तीन हिस्सों में बाँटूँगा। अपनी रोज़ वाली App में लिखिए। अपनी निजी Notebook खोलने की ज़रूरत नहीं है।</p>
<ol>
<li><strong>ऊपर एक छोटा सवाल लिखिए।</strong> उदाहरण के लिए, x² + 2x + 1 लिखिए। हथेली आराम से Screen पर रखकर नीचे जवाब लिखिए। Zoom हटाकर देखिए कि ऊपर वाला छोटा 2 साफ़ पढ़ा जा रहा है या नहीं। अनचाहे निशान दिखें तो App में उँगली से Drawing की Setting भी देखिए।</li>
<li><strong>बीच में PDF जैसा एक Paragraph बनाइए।</strong> दो वाक्य लिखिए, एक शब्द Highlight कीजिए और उसके बगल में तीर लगाकर सुधार लिखिए। अब सिर्फ़ तीर मिटाकर देखिए। अगर दिन भर यही काम है तो Pen, Highlighter और Eraser बदलने में आपको कितनी आसानी होती है, उस पर ध्यान दीजिए।</li>
<li><strong>नीचे एक पत्ती बनाइए।</strong> ऐसा Brush चुनिए जिसकी मोटाई Pressure से बदलती हो। Brush का Size, Pencil का झुकाव और हाथ की रफ़्तार लगभग एक जैसी रखिए। हल्के हाथ से शुरू कीजिए, बीच में थोड़ा दबाव बढ़ाइए और आख़िर में फिर हल्का कर दीजिए। Screen पर ज़ोर लगाने की ज़रूरत नहीं है।</li>
</ol>
<p>अब तीसरी Line को ध्यान से देखिए। 1st generation में उसी Stroke का बीच का हिस्सा चौड़ा हो सकता है। USB-C वाली में केवल दबाव बदलने से ऐसा नहीं होगा। अगर 1st generation से भी मोटाई एक जैसी रही तो Brush की Setting देखिए। कुछ Brush एक ही मोटाई में लिखते हैं और कुछ में रफ़्तार का भी असर होता है। इसलिए सिर्फ़ एक Line देखकर Pencil में ख़राबी मान लेना जल्दबाज़ी होगी।</p>

<h2 id="tilt">USB-C वाली Pencil से Shading कैसे होगी?</h2>
<p>उसी पत्ती के अंदर रंग भरकर देखिए। ऐसा Pencil Tool चुनिए जो Tilt पहचानता हो। पहले सीधा पकड़कर कुछ हल्की रेखाएँ खींचिए। फिर हाथ का दबाव उतना ही रखकर Pencil को तिरछा कीजिए। Tool के हिसाब से रंग ज़्यादा जगह में फैल सकता है, जैसे काग़ज़ पर Pencil की नोक का किनारा रगड़ने पर होता है। दोनों Model झुकाव पहचानते हैं।</p>
<p>इसलिए Biology की Copy में पत्ती की बनावट, उसकी नसें और नाम लिखने हैं तो USB-C से भी काम हो सकता है। उसी पत्ती का Illustration बनाते वक़्त हर नस को एक ही बार में मोटे से पतला खींचना है तो 1st generation का Pressure काम आएगा। आप चाहें तो USB-C वाली Pencil के साथ भी App में मोटाई ख़ुद चुनकर अलग-अलग रेखाएँ बना सकते हैं।</p>

<h2 id="charge">Pencil चिपक गई तो क्या Charge भी हो रही है?</h2>
<p><strong>Apple Pencil (USB-C) को iPad के किनारे लगाने से वह वहीं टिकी रहती है।</strong> उस जगह से उसे Charge नहीं मिलता। पीछे का हिस्सा खिसकाइए, USB-C Cable का एक सिरा Pencil में और दूसरा iPad में लगाइए। इसी Cable से Pair और Charge दोनों कर सकते हैं। Apple की Box List में इस Model के लिए केवल Pencil लिखी है। अपनी Cable भी जाँच लीजिए।</p>
<p><strong>Apple Pencil (1st generation) पहले से है तो उसके साथ रखा Adapter देखिए।</strong> Apple की मौजूदा Box List में USB-C to Apple Pencil Adapter है। पुरानी Pencil के डिब्बे में यही Adapter हो, यह ज़रूरी नहीं है। उसे जोड़ने का तरीक़ा यह है।</p>
<ol>
<li>Cap हटाकर Pencil का Lightning Connector, USB-C to Apple Pencil Adapter में लगाइए।</li>
<li>Adapter के दूसरे सिरे में USB-C Cable लगाकर उसे iPad (A16) से जोड़िए।</li>
<li>Bluetooth चालू रखिए। Screen पर Pair दिखाई दे तो उसे चुनिए। लिखने के लिए Cable हटा दीजिए। Charge करना हो तो जुड़ी रहने दीजिए।</li>
</ol>
<p>पहचान में उलझन हो तो <a href="https://support.apple.com/en-in/guide/ipad/ipadc9c41abb/ipados">Apple की तस्वीर में A16 वाला Connection देखिए</a>। उसमें Pencil, छोटा Adapter और Cable अलग-अलग दिखाई देते हैं।</p>

<h2 id="faq">Apple Pencil के बारे में कुछ और सवाल</h2>
<p><strong>क्या USB-C वाली Pencil से मोटे अक्षर लिख सकते हैं?</strong><br>हाँ। App में Pen की मोटाई बढ़ाकर Heading लिखिए और नीचे छोटे Notes के लिए पतली Line चुन लीजिए। यहाँ मोटाई आपने चुनी है। हाथ का दबाव बढ़ाने से वह अपने आप नहीं बदलेगी।</p>
<p><strong>पुरानी Pencil का Pair Button नहीं दिख रहा, क्या करूँ?</strong><br>Model और Connection मिलाने के बाद Bluetooth जाँचिए। Pencil को एक मिनट Charge होने दीजिए और दोबारा जोड़िए। फिर भी दिक़्क़त हो तो <a href="https://support.apple.com/en-in/108788">Apple के Pairing वाले Steps</a> में Restart और पुरानी Bluetooth Entry हटाकर दोबारा जोड़ने का तरीक़ा देखिए।</p>
<p><strong>क्या पढ़ाई के लिए Tablet से पूरा काम हो जाएगा?</strong><br>हाथ से Notes बनाने के साथ अगर College में कोई ख़ास Software भी चलाना है तो उसका नाम और ज़रूरी Operating System पहले मिला लीजिए। इस जाँच के लिए हमारी <a href="/products/laptops-tablets">Laptop और Tablet चुनने की Guide</a> में पढ़ाई वाली Checklist भी देख सकते हैं।</p>

<h2 id="demo">Jawahar Colony में Demo के लिए क्या साथ लाएँ?</h2>
<p>Faridabad में <a href="/visit">हमारी दुकान आने से पहले</a> हमारे WhatsApp नंबर ${shop.phone.whatsappDisplay} पर Demo की उपलब्धता पूछ लीजिए। अपने iPad का Model Name और लिखने वाली App का नाम भेजना काफ़ी है। Serial Number या Settings का Screenshot भेजने की ज़रूरत नहीं है।</p>
<p>अपना iPad है तो उसे साथ ले आइए। पुरानी Pencil है तो उसका Adapter और Cable भी रख लीजिए। हमारी team उपलब्ध Model पर आपकी पसंद का Brush चुनने में मदद करेगी। Pencil आप ख़ुद हाथ में लेकर लिखिए और फिर Zoom हटाकर देखिए कि आपकी लिखावट कैसी दिखती है।</p>
`,
} satisfies Post;
