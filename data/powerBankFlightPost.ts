import type { Post } from "./content";

export const powerBankFlightPost: Post = {
  slug: "power-bank-flight-rules-100-wh-india",
  kicker: "Buying Guide",
  date: "30 दिसंबर 2026",
  dateISO: "2026-12-30",
  publishAt: "2026-12-30T08:00:00+05:30",
  aiAssisted: true,
  title: "Flight में 20,000 mAh का Power Bank ले जा सकते हैं? Label पर क्या देखें?",
  excerpt: "दिल्ली से Flight है? Xiaomi के दो Power Banks पर 74 Wh का हिसाब समझिए। जानिए Air India में कितने साथ रख सकते हैं और 1 जनवरी 2027 से IATA का कौन सा नियम बदलेगा।",
  topics: [
    "Flight में Power Bank की 100 Wh सीमा",
    "20,000 mAh से Wh कैसे निकालें",
    "Xiaomi Compact और Power Bank 4i में फ़र्क़",
    "Air India के Cabin Bag में Power Bank",
    "Jawahar Colony, Faridabad में Power Bank का Label कैसे जाँचें",
  ],
  image: "/images/power-bank-flight-label-74-wh.webp",
  imageW: 1600,
  imageH: 900,
  imageFit: "contain",
  alt: "Flight के लिए Power Bank का Label पढ़ने का उदाहरण। 20,000 mAh और 3.7 V से 74 Wh बनते हैं।",
  body: `
<p>दिल्ली से सुबह की Flight है। रात को सफ़र का सामान रखते समय आपने Power Bank की Details पढ़ीं। 20,000 mAh, 33 W और 74 Wh। Airport पर इनमें से किस पर ध्यान दें?</p>
<p><strong>74 Wh देखिए। हाँ, Air India की Flight में आप इसे अपने Hand Bag में ले जा सकते हैं। Power Bank सही हालत में हो और उस Model पर कोई रोक न हो।</strong> Air India में हर Power Bank की सीमा 100 Wh है। एक यात्री अपने साथ ज़्यादा से ज़्यादा दो रख सकता है। Air India इस गिनती में अलग से रखी Spare Batteries भी शामिल करती है।</p>

<h2 id="two-models">दोनों Power Banks पर 74 Wh है, फिर फ़र्क़ कहाँ है?</h2>
<p>मैं आपको Xiaomi के दो India models की Details दिखाता हूँ। दोनों की Battery की क्षमता 74 Wh है। रोज़ Bag लेकर निकलते हैं तो वज़न भी देखिए। रास्ते में कम समय में Phone charge करना है तो Output भी देखिए।</p>
<table class="guide-spec-table">
<caption>Xiaomi के दोनों 20,000 mAh models की तुलना</caption>
<thead><tr><th scope="col">क्या देखें</th><th scope="col">Compact</th><th scope="col">Power Bank 4i</th></tr></thead>
<tbody>
<tr><th scope="row">Model</th><td>PB2020IN</td><td>PB2030IN</td></tr>
<tr><th scope="row">Battery</th><td>20,000 mAh</td><td>10,000 mAh × 2</td></tr>
<tr><th scope="row">Cell Voltage</th><td>3.7 V</td><td>3.7 V</td></tr>
<tr><th scope="row">ऊर्जा</th><td><strong>74 Wh</strong></td><td><strong>74 Wh</strong></td></tr>
<tr><th scope="row">Max Output</th><td>22.5 W</td><td>33 W</td></tr>
<tr><th scope="row">वज़न</th><td>342 g</td><td>440 g</td></tr>
</tbody>
</table>
<p><a href="https://www.mi.com/in/product/xiaomi-power-bank-20000/specs/">Xiaomi Compact की पूरी Details</a> में आपको साथ लगी USB-C Cable भी दिखेगी। यह model 98 ग्राम हल्का है। <a href="https://www.mi.com/in/product/xiaomi-power-bank-4i-20000mah-33w-sonic-charge/specs/">Xiaomi 4i की Output Details</a> देखिए। इसके USB-C Port से 33 W और USB-A से 22.5 W तक मिलते हैं। इसका पूरा फ़ायदा लेने के लिए Phone और Cable को भी वही charging speed support करनी होगी।</p>
<p>यहाँ <strong>Wh यानी Watt-hour</strong> बताता है कि Battery में कितनी ऊर्जा रखी जा सकती है। <strong>W यानी Watt</strong> बताता है कि वह कितनी तेज़ी से ऊर्जा दे सकती है। इसीलिए 33 W वाला model भी Flight की सीमा के हिसाब से 74 Wh का ही है। अपने Phone के लिए <a href="/posts/phone-battery-mah-vs-fast-charging">Battery और Fast Charging का फ़र्क़ यहाँ समझिए</a>।</p>

<h2 id="label">Label पर 3.7 V और 5 V दोनों हों तो क्या करें?</h2>
<p>Power Bank पलटिए। <strong>Cell Capacity</strong> या <strong>Battery Energy</strong> के पास Wh खोजिए। अक्षर छोटे हों तो Camera App से साफ़ Photo लेकर Zoom कर लीजिए। अब उसी जगह लिखे mAh और Battery के Voltage का मिलान कीजिए।</p>
<p>हिसाब आसान है। Battery के mAh को 1,000 से भाग दीजिए। फिर उसी क्षमता के साथ दिए गए <strong>Nominal Voltage</strong> से गुणा कीजिए। ऊपर वाले Compact में 20,000 ÷ 1,000 से 20 Ah आए। अब 20 × 3.7 से <strong>74 Wh</strong> मिले। 4i में दो Cells हैं। हर एक के 10 Ah × 3.7 V से 37 Wh बनते हैं। दोनों मिलकर 74 Wh हुए।</p>
<p>अगर आप USB Output के पास लिखा 5 V लेंगे तो 20 × 5 से 100 Wh आएगा। यहाँ 5 V तो USB Port का Voltage है। आपने जिस 20,000 mAh को पढ़ा था, उसके साथ Cell Capacity में 3.7 V लिखा है। <a href="https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf">IATA की Passenger Guide में भी यही हिसाब देख सकते हैं</a>।</p>

<h2 id="capacity">क्या 27,000 mAh तक हर Power Bank चल जाएगा?</h2>
<p>सिर्फ़ mAh देखकर मैं आपको हाँ नहीं कहूँगा। मान लीजिए दो Power Banks पर 26,800 mAh लिखा है। यहाँ दोनों उदाहरण सिर्फ़ हिसाब समझाने के लिए हैं।</p>
<ul>
<li><strong>पहले की Battery 3.7 V की है।</strong> 26.8 × 3.7 से 99.16 Wh बने। यह 100 Wh की सीमा के अंदर है।</li>
<li><strong>दूसरे की Battery 3.85 V की है।</strong> 26.8 × 3.85 से 103.18 Wh बने। यह सीमा से बाहर है।</li>
</ul>
<p>इसी तरह 3.7 V पर 10,000 mAh के 37 Wh और 30,000 mAh के 111 Wh बनेंगे। अपने Power Bank पर छपी असली Wh rating देखिए। अगर अंक मिट गए हैं या हिसाब अलग आ रहा है तो उसी Model का Manual लेकर Airline से पुष्टि कीजिए। Rating की पुष्टि न हो पाए तो Airport पर रोक लग सकती है। आख़िरी जाँच Airline और Security staff करते हैं।</p>

<h2 id="count">दो Power Banks हों तो क्या उनके Wh जोड़ेंगे?</h2>
<p>Air India की <a href="https://www.airindia.com/in/en/travel-information/baggage-guidelines/restricted-baggage.html">Battery और Power Bank की शर्तों</a> में दो अलग जाँच हैं। एक है हर Power Bank की क्षमता और दूसरी है एक यात्री के पास कुल कितने हैं।</p>
<ul>
<li><strong>दो Power Banks, हर एक 74 Wh का।</strong> जोड़ने पर 148 Wh आते हैं। फिर भी हरेक की Rating 100 Wh से कम है। अगर कोई और Spare Battery साथ नहीं है तो संख्या भी दो है।</li>
<li><strong>तीन Power Banks, हर एक 30 Wh का।</strong> जोड़ सिर्फ़ 90 Wh है। फिर भी एक यात्री के लिए इनकी संख्या ज़्यादा है। नया, बंद डिब्बा भी गिनती में आएगा।</li>
</ul>
<p>Camera की एक अलग Lithium-ion Battery भी ले जा रहे हैं? Air India की दो Spare Batteries की गिनती में Power Bank भी आता है। ऐसी एक Spare Battery और एक Power Bank मिलाकर दो हो गए।</p>

<h2 id="january">1 जनवरी 2027 से Flight के नियम में क्या बदलेगा?</h2>
<p><a href="https://www.icao.int/news/new-power-bank-restrictions-will-safeguard-international-aviation">ICAO ने 27 मार्च 2026 से</a> प्रति यात्री दो Power Banks की सीमा और Flight में Power Bank को दोबारा charge करने पर रोक लागू की थी। Air India की मौजूदा शर्तों में भी हर Power Bank की सीमा पहले से 100 Wh है।</p>
<p><a href="https://www.iata.org/contentassets/9dece0d6bb3c41d2bd95456b18215908/dgr-68-en-significant-changes.pdf">IATA के 1 जनवरी 2027 से लागू होने वाले नियमों</a> में 100 Wh से बड़े Lithium-ion Power Banks को यात्री अपने साथ नहीं ले जा सकते। ठीक 100 Wh इस सीमा के अंदर है। अगर आपने कहीं 160 Wh तक Airline की मंज़ूरी वाली बात पढ़ी है तो उसे अपने Power Bank पर लागू मानकर मत चलिए। Connecting Flight हो तो हर हिस्से के Ticket पर <strong>Operated by</strong> के सामने लिखी Airline की शर्तें अलग से देखिए।</p>

<h2 id="packing">घर से Boarding Gate तक Power Bank कहाँ रखें?</h2>
<ol>
<li><strong>घर पर</strong> हर Power Bank को अलग सुरक्षित Pouch में रखिए। चाबी और सिक्के साथ न रखें। Wireless Power Bank बंद करके Phone से अलग रखिए, ताकि अपने आप Charging शुरू न हो।</li>
<li><strong>Check-in पर</strong> Power Bank अपने Hand Bag में रखिए। जो Suitcase आप Counter पर देते हैं, उसमें इसे न डालें।</li>
<li><strong>Boarding Gate पर</strong> अगर आपका Cabin Bag भी नीचे सामान के साथ भेजा जा रहा हो तो उसे देने से पहले Power Bank और बाकी Lithium Batteries वाले Devices निकालकर अपने पास रखिए।</li>
<li><strong>Seat पर</strong> Power Bank अपनी पहुँच में रखिए। ऊपर वाले सामान के खाने में न रखें। Flight में उससे Phone charge न करें और उसे भी Seat के USB Port से charge न करें।</li>
</ol>
<p>Power Bank असामान्य रूप से गर्म हो, धुआँ दिखे या अजीब गंध आए तो तुरंत Cabin Crew को बताइए। <a href="https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&amp;attachId=It%2B0TP06x06YSOsdpSINLg%3D%3D">DGCA की Cabin Safety सलाह के तीसरे पन्ने पर ये हिदायतें पढ़िए</a>।</p>

<h2 id="questions">Power Bank के बारे में दो और सवाल</h2>
<p><strong>क्या 100 Wh से छोटा Power Bank भी रुक सकता है?</strong> हाँ। मिसाल के लिए <a href="https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&amp;attachId=b9or7WY1kaxO7X/f/k/I3Q==">DGCA ने 29 सितंबर 2026 को इस खास Model पर रोक लगाई थी</a>। MOBIKINS MK-PB-04 को भारत के अंदर, भारत से या भारत आने वाली Flight में Cabin या Check-in Bag में ले जाना मना है। किसी भी Model की Battery फूली या खराब हो तो उसे सफ़र में न ले जाएँ।</p>
<p><strong>दुकान पर Label कैसे जाँचें?</strong> Jawahar Colony, Faridabad में <a href="/visit">हमारी दुकान का रास्ता और Store Timings यहाँ देख सकते हैं</a>। आते समय अपने Power Bank के उस हिस्से की साफ़ Photo ले आइए जहाँ Model और Wh लिखे हैं। हमारी team आपके साथ उसी Photo में Battery की Rating और USB Output अलग-अलग पढ़कर समझा देगी।</p>
`,
};
