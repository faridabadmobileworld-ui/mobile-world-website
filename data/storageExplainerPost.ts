import type { Post } from "./content";

export const storageExplainerPost: Post = {
  slug: "rom-kya-hai-phone-storage",
  kicker: "Buying Guide",
  date: "29 दिसंबर 2026",
  dateISO: "2026-12-29",
  publishAt: "2026-12-29T19:00:00+05:30",
  aiAssisted: true,
  title: "ROM क्या है? 128 GB का नया Phone लेते ही Storage कम क्यों दिखती है?",
  excerpt: "Phone की अलमारी में जगह कौन घेरता है? जानिए 128 GB और 119.2 GiB का हिसाब, eMMC और UFS की चाल और अपने एक मिनट के Video से सही Storage चुनने का तरीका।",
  topics: ["ROM क्या है", "Internal Storage", "RAM और ROM", "128 GB या 256 GB", "UFS और eMMC", "NAND Flash", "Tech Master"],
  image: "/images/rom-kya-hai.webp",
  imageW: 1200,
  imageH: 630,
  alt: "रसोई की अलमारी के ज़रिए Phone की Internal Storage को समझाने वाला चित्र",
  body: `
<p>“भैया, Phone तो अभी आपके सामने डिब्बे से निकाला है। न मैंने Selfie ली, न किसी ने मुझे Good Morning वाला फूल भेजा। फिर मेरी Storage में पहले से कौन बैठा है?” 😄</p>
<p>बड़ा बढ़िया सवाल है। <strong>डिब्बे पर लिखे 128 GB Phone की कुल जगह बताते हैं। उसमें से जो जगह आपके अगले Video, Game या Photo के लिए बची है, उसे Free Space कहते हैं।</strong> नया Phone भी अपने साथ पूरा Operating System और कई Apps लेकर आता है।</p>
<p>और अगर कोई App उसी 128 GB को करीब 119.2 GiB बताए, तो एक और मज़ेदार बात है। यहाँ एक भी Photo रखे बिना, यहाँ तक कि जगह ख़र्च किए बिना भी, गिनती बदल गई। कैसे? चलिए, पहले रसोई में चलते हैं।</p>

<h2 id="kitchen"><span class="hn">01</span>सुबह का पराठा याद है?</h2>
<p>सुबह हमने <a href="/posts/ram-kya-hai-phone-memory">RAM का काम</a> समझने के लिए आलू का पराठा बनाया था। शाम को उसी रसोई में वापस आइए। खाना बन चुका है, काम करने की जगह साफ़ है। अब बताइए, आटा कहाँ गया?</p>
<p>आटे का डिब्बा तो अलमारी में रखा है भाई! सुबह फिर पराठा बनाना हुआ तो वहीं से निकाल लेंगे।</p>
<ul>
<li><strong>अलमारी यानी Storage।</strong> यहाँ सामान सँभालकर रखा है। आपके Phone में ये काम Apps, Photos, Videos और Documents के लिए होता है।</li>
<li><strong>काम करने की जगह यानी RAM।</strong> जो सामान अभी चाहिए, उसे सामने रख लिया ताकि बार-बार अलमारी तक न जाना पड़े।</li>
<li><strong>खाना बनाने वाला यानी Processor।</strong> वही काम करता है। अलमारी बड़ी कर देने से पराठा अपने आप जल्दी नहीं सिकेगा।</li>
</ul>
<p>इसीलिए <strong>8 GB RAM + 128 GB Storage</strong> वाले Phone में तस्वीरें रखने के लिए 136 GB नहीं मिलते। आपने कभी अलमारी की खाली जगह गिनते हुए उसमें चौकी का नाप भी जोड़ा है क्या?</p>

<h2 id="rom"><span class="hn">02</span>ROM का मतलब तो Read-Only है। फिर हम लिख कैसे लेते हैं?</h2>
<p>सोचिए, एक किताब के पन्ने छपे हुए हैं। आप उन्हें पढ़ सकते हैं। बगल में एक कॉपी पड़ी है, जिसमें आप लिख भी सकते हैं, मिटा भी सकते हैं। असली <strong>ROM यानी Read-Only Memory</strong> को उस छपी किताब जैसा समझिए।</p>
<p>अब मज़ेदार बात देखिए। कुछ कंपनियाँ Phone की Specifications में उसी जगह को <strong>ROM</strong> लिखती हैं जहाँ आप तस्वीरें सेव करते हैं। जैसे <a href="https://www.oppo.com/in/smartphones/series-reno/reno16/specs/">OPPO India की इस Specs Sheet</a> में ROM के नीचे UFS 3.1 लिखा है।</p>
<p>यहाँ ROM बोलचाल का नाम है। आपके इस्तेमाल वाली <strong>Internal Storage</strong> उस कॉपी की तरह काम करती है। उसमें आप नई तस्वीर जोड़ सकते हैं, पुरानी बदल सकते हैं और ज़रूरत हो तो हटा भी सकते हैं।</p>

<h2 id="nand"><span class="hn">03</span>Battery ख़त्म हो गई, फिर भी तस्वीर कैसे बची रही?</h2>
<p>मान लीजिए आपने पराठे की Photo ली। अब ज़रा Zoom करके उसके अंदर की कहानी देखते हैं।</p>
<ol>
<li>Camera तस्वीर को अंकों के एक पैटर्न में बदलता है। Phone की भाषा में ये अंक हैं <strong>0 और 1</strong>। एक ऐसे अंक को bit कहते हैं। आठ bits मिलकर एक byte बनाते हैं।</li>
<li>तस्वीर की file सेव करते समय Phone यह जानकारी <strong>NAND Flash</strong> नाम की चिप के बेहद छोटे-छोटे खानों में रखता है। इन्हें Memory Cells कहते हैं।</li>
<li>इन खानों में बिजली का बहुत छोटा-सा चार्ज अलग-अलग स्तर पर सँभाला जा सकता है। चिप उन स्तरों को पढ़कर अंकों का पैटर्न पहचान लेती है।</li>
</ol>
<p>इस चार्ज को बनाए रखने के लिए Battery से लगातार बिजली नहीं चाहिए। इसलिए Phone को बंद करके दोबारा चालू किया, तो सेव की हुई Photo मिल गई। इसे <strong>Non-volatile Memory</strong> कहते हैं। हाँ, चिप ख़राब होने या Phone खोने से बचाव के लिए अलग Backup फिर भी चाहिए।</p>
<p>अब Gallery में उसी Photo पर मूँछ लगा दी। 😄 बदलाव करते समय App काम के लिए RAM इस्तेमाल करता है। जब आप <strong>Save a copy</strong> चुनते हैं, तो मूँछ वाली तस्वीर भी Storage में अलग जगह लेती है।</p>

<h2 id="capacity"><span class="hn">04</span>128 GB का हिसाब लगाएँ। 119.2 कहाँ से आया?</h2>
<p>एक दर्जन केले बोलिए या 12 केले, थैले में केले उतने ही हैं। यहाँ भी सामान वही है, गिनने की इकाई बदल गई है।</p>
<table class="guide-spec-table">
<caption>एक ही क्षमता को गिनने के दो तरीके</caption>
<thead><tr><th scope="col">इकाई</th><th scope="col">एक इकाई में कितने bytes?</th></tr></thead>
<tbody><tr><th scope="row">GB · Gigabyte</th><td>1,000,000,000</td></tr><tr><th scope="row">GiB · Gibibyte</th><td>1,073,741,824</td></tr></tbody>
</table>
<p>डिब्बे पर 128 GB लिखे हैं यानी 128 अरब bytes। इन्हीं को ऊपर वाली बड़ी इकाई GiB में गिनेंगे तो <strong>लगभग 119.2 GiB</strong> आएँगे। इस हिसाब में कुछ भी ख़र्च नहीं हुआ। सभी Phones ये संख्या नहीं दिखाते। कई जगह GB में ही गिनती दिखती है।</p>
<p><strong>अब असली ख़र्च देखिए।</strong> चिप पर files सँभालने की व्यवस्था बनाने में थोड़ी जगह लगती है। फिर Android या iOS, पहले से आए Apps और उनके Updates अपनी जगह लेते हैं। बची जगह model और software के साथ बदलती है।</p>
<p>मान लीजिए Settings में कुल 128 GB और इस्तेमाल 23 GB दिख रहा है। तब खाली जगह 105 GB है। यहाँ से दोबारा 8.8 घटाने की ज़रूरत नहीं है। आपने सारा हिसाब GB में ही किया है।</p>

<h2 id="speed"><span class="hn">05</span>दोनों Phone 256 GB के हैं। फिर एक जल्दी क्यों खुलता है?</h2>
<p>दो अलमारियाँ बराबर बड़ी हैं। एक की खिड़की से या तो डिब्बा बाहर आएगा या अंदर जाएगा। दूसरी में आने और जाने के लिए अलग रास्ते हैं। जब दोनों तरफ़ काम हो, तो किसमें सहूलियत होगी?</p>
<p><strong>eMMC</strong> में एक समय पर डेटा एक ही दिशा में जा सकता है। <strong>UFS यानी Universal Flash Storage</strong> में डेटा भेजने और लेने के अलग रास्ते हैं। इससे दोनों काम एक साथ हो सकते हैं।</p>
<p>जब आप कोई Game खोलते हैं, तब Phone को उसकी ढेर सारी छोटी-बड़ी files <strong>पढ़नी</strong> पड़ती हैं। वहीं, Camera से Video रिकॉर्ड करते समय लगातार डेटा <strong>लिखना</strong> पड़ता है। दोनों कामों में Storage की रफ़्तार मायने रखती है।</p>
<p>दुकान पर एक ही App दो Phones में खोलकर देखते समय पूछिए कि कहीं एक में वह पहले से RAM में तो नहीं था। Processor, App और software भी समय बदलते हैं। सिर्फ़ UFS का नंबर देखकर ये तय नहीं कर सकते कि कौन सा Phone कितने सेकंड में खुलेगा।</p>

<h2 id="one-minute"><span class="hn">06</span>आपके एक मिनट के Video में ही छुपा है जवाब</h2>
<p>“भैया, 128 GB में कितने Video आ जाएँगे?” अब इसका जवाब अपने ही Phone से निकालते हैं।</p>
<ol>
<li>जिस Camera Setting पर आप अक्सर रिकॉर्ड करते हैं, उसी पर एक मिनट का Video बनाइए। या पहले से बना करीब एक मिनट का Video चुनिए।</li>
<li>Gallery में उस Video की <strong>Details</strong> या <strong>Info</strong> खोलकर देखिए कि उसने कितने MB लिए।</li>
<li>मान लेते हैं एक मिनट का Video 100 MB का है। अगर आप हर महीने ऐसे 45 मिनट अपने Phone में सँभालकर रखते हैं, तो महीने में 4,500 MB यानी 4.5 GB और साल में <strong>54 GB</strong> सिर्फ़ Video के हो गए।</li>
</ol>
<p>ये समझाने के लिए उदाहरण है। आपके Video का आकार अलग हो सकता है। 4K या Full HD, एक सेकंड में कितनी तस्वीरें रिकॉर्ड होती हैं और Phone उन्हें किस तरह छोटा करके सेव करता है, इन सबका असर पड़ेगा। सही अंदाज़े के लिए अपने तीन-चार Video देखिए। फिर ऊपर दिए <a href="#video-calculator">Storage Calculator</a> में अपने आँकड़े भरकर देखिए।</p>

<h2 id="buy"><span class="hn">07</span>मेरे लिए 128 GB, 256 GB या 512 GB?</h2>
<p>एक छोटा-सा काम और करिए। Android में Settings खोलकर <strong>Storage</strong> खोजिए। iPhone में <strong>Settings → General → iPhone Storage</strong> पर जाइए। आज की इस्तेमाल हुई जगह लिख लीजिए। एक महीने बाद फिर देखिए कि कितनी बढ़ी।</p>
<p>मसलन, आज 75 GB इस्तेमाल हो रहे हैं। आपकी ज़रूरी चीज़ें हर महीने औसतन 3 GB बढ़ती हैं। दो साल में 72 GB और जुड़ेंगे। कुल हुए <strong>147 GB</strong>। यही आदत रही तो 128 GB में जगह कम पड़ेगी। इस हिसाब से 256 GB देखना समझदारी होगी।</p>
<ul>
<li><strong>128 GB</strong> तब काम आ सकता है जब आपका हिसाब इससे काफ़ी नीचे रहे और आप ज़्यादातर चीज़ें ऑनलाइन देखें।</li>
<li><strong>256 GB</strong> पर नज़र डालिए अगर पुराने Phone में 128 GB भरने लगे हैं या आप परिवार के Video और बड़े Games साथ रखना चाहते हैं।</li>
<li><strong>512 GB</strong> पर विचार कीजिए अगर आप लंबी Recording करते हैं और Editing के बाद भी पुराने Clips व तैयार Videos दोनों रखते हैं।</li>
</ul>
<p>नए Phone का System थोड़ा अलग हो सकता है। अगला बड़ा Update और अगली शादी दोनों याद रखिए। जगह का हिसाब आख़िरी MB तक कसकर मत बनाइए।</p>

<h2 id="backup"><span class="hn">08</span>जगह बनानी है, यादें बचानी हैं</h2>
<p>सबसे पहले देखिए कि जगह किसने घेरी है। तीन पुरानी Offline Movies हटाने से जितना फ़ायदा हो जाए, उसके लिए हो सकता है आपको सैकड़ों पारिवारिक तस्वीरें छेड़नी ही न पड़ें।</p>
<ul>
<li><strong>Android पर Clear cache</strong> अस्थायी डेटा हटाता है। उसके पास वाला <strong>Clear storage या Clear data</strong> उस App का स्थानीय डेटा मिटा सकता है। उसे दबाने से पहले Backup जाँचें।</li>
<li><strong>Google Photos में</strong> सही Account से <a href="https://photos.google.com/">photos.google.com</a> पर अपनी ज़रूरी तस्वीरें और Videos खोलकर देखिए। परिवार की अनमोल यादों की एक और कॉपी Computer या अलग Drive में रखना अच्छा है।</li>
<li><strong>Android पर Free up space on this device</strong> सुविधा Backup हो चुकी तस्वीरों की स्थानीय कॉपियाँ हटाती है। उसके बाद वे बिना Internet या Phone की सामान्य Gallery में उपलब्ध न भी हों। Google Photos में सीधे <strong>Delete</strong> दबाने से Cloud और जुड़े हुए दूसरे Devices से भी तस्वीर जा सकती है।</li>
</ul>
<p>और हाँ, Cloud में जगह ख़रीदने से Phone के अंदर लगी 128 GB की चिप 256 GB की नहीं हो जाती। घर के बाहर गोदाम ले लिया है, घर वाली अलमारी का नाप अब भी उतना ही है।</p>

<p><strong>Mobile World की एक छोटी-सी सलाह।</strong> अगली बार <a href="/products/smartphones">नया Phone</a> देखने आएँ तो हमें अपनी निजी Gallery दिखाने की ज़रूरत नहीं है। बस दो बातें बता दीजिए। आज कितने GB भरे हैं और नया Phone कितने साल चलाना चाहते हैं। फिर साथ बैठकर हिसाब लगाते हैं।</p>

<h2 id="sources"><span class="hn">09</span>और गहराई से समझना चाहें तो</h2>
<ul>
<li><a href="https://csrc.nist.gov/glossary/term/read_only_memory">NIST की ROM की परिभाषा</a> और <a href="https://www.kioxia.com/en-jp/rd/technology/nand-flash.html">KIOXIA के चित्रों में NAND Flash</a></li>
<li><a href="https://support.apple.com/en-in/102119">Apple का Storage हिसाब</a> और <a href="https://csrc.nist.gov/glossary/term/gibi_byte">NIST के अनुसार एक GiB</a></li>
<li><a href="https://semiconductor.samsung.com/news-events/tech-blog/emmc-to-ufs-how-nand-memory-for-mobile-products-is-evolving/">Samsung Semiconductor से समझें eMMC और UFS</a></li>
<li><a href="https://support.google.com/android/answer/7431795?hl=en-IN">Android की Storage</a> और <a href="https://support.apple.com/en-in/108429">iPhone की Storage जाँचने का तरीका</a></li>
<li>Google Photos में <a href="https://support.google.com/photos/answer/6128843?co=GENIE.Platform%3DAndroid&amp;hl=en">जगह ख़ाली करने</a> और <a href="https://support.google.com/photos/answer/6128858?co=GENIE.Platform%3DAndroid&amp;hl=en">तस्वीर मिटाने</a> का फ़र्क़</li>
</ul>`,
};
