# Mobile World · Phone specifications की जाँच

## ग्राहक को क्या दिखेगा

हर गाइड के लिए data/verified-products में उसी model की एक JSON file है। Homepage, Phone page, Comparison और Sanity publication पर इसी file की जाँच होती है। कोई विवाद हो तो सिर्फ़ उस field को ख़ाली रखें। उसका अलग record evidence.conflicts में लिखें। ख़ाली का मतलब “नहीं” नहीं है। नई JSON file से अपने आप कोई model public नहीं होता। data/published-phone-guides.json में जारी करने की अनुमति अलग है।

## अगली बार बदलाव का तरीका

1. उसी Indian model और exact variant का निर्माता का मूल page पढ़ें। केवल number, brand या दूसरे देश का मिलता-जुलता पन्ना काफ़ी नहीं है। RAM, storage और colour को मिलाकर अपने आप कोई SKU न बनाएं। अगर कोई official page न मिले, तो field ख़ाली छोड़ें।
2. किसी नये दावे को जाँचने के लिए private JSON array में हर observation की id, field, market (IN), value, url और proof लिखें। `node scripts/review-phone-claims.mjs /path/to/proposals.json` चलाएँ। यह पहली बार दिखे या अलग दावे पर रुकता है। नया URL भी review में जाता है। यह tool कभी खुद मंज़ूरी नहीं देता। Field की wording अलग हो तो असली wording और context पढ़ें।
3. दो अलग जवाब मिलने पर evidence.conflicts में field और claims दर्ज करें। हर claim में value, page और text हो। page उसी file की sources list में 0 से शुरू हुआ index है। विवादित value और उसका evidence.fields record साथ हटाएँ। अगर exact SKU अलग से साबित है, तो उसे पूरी series की उपलब्धता का सबूत न मानें।
4. जाँच के बाद values या extraValues में एक ही जगह final value रखें। उसी key का evidence.fields record जोड़ें। हर variant की _key के लिए evidence.options में उसी SKU का proof रखें। text में सिर्फ़ पहचान लायक छोटा मूल अंश रखें। एक page के अलग अंशों के बीच | लगा सकते हैं। verifiedAt में जाँच की असली तारीख़ दें। spec_007 private है। दाम और निजी data कभी evidence में न रखें।
5. अलग reviewer को exact model, country, units, lens, supplier, condition और variant सहित बदले हुए सभी claims दिखाएँ। उसने जो record जाँचा, उसका digest ही data/phone-approvals.json में उस ID के लिए बदलें। इसे निकालने के लिए repository root से `python3 -c 'import json,hashlib,sys;print(hashlib.sha256(json.dumps(json.load(open(sys.argv[1])),ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()).hexdigest())' data/verified-products/xiaomi-17t-india.json` चला सकते हैं। Hash से बदलाव पकड़े जाते हैं। किसी बात की सच्चाई जाँचने का काम reviewer का है। कोई automatic approval command नहीं है।
6. नया model हो तो lib/catalog/references.ts में import दर्ज करें। नया producer हो तो पहले उसके सही India URL की जाँच करें। दूसरी site को whitelist में डालकर build पास न कराएँ। नई homepage slot हो तो lib/catalog/offers.ts में सिर्फ़ field selection बदलें। मान सीधे न लिखें।
7. `npm run check:phones`, `npm run typecheck`, `npm run lint`, `node --test tests/*.test.mjs` और `npm run build` से जाँचें। चारों homepage models, source links, mobile layout, sitemap, compare और private draft की जाँच के बाद ही release करें। Production में alias और commit साथ मिलाएँ। नए बदलाव के बाद पिछले release पर लौटने से पुराने दावे भी वापस आ सकते हैं।

## सीमाएँ

यह तारीख़ वाली review है। Manufacturer की website में बदलाव अपने आप नहीं आता। पुराना public page बदलने या reference link के बंद होने पर दोबारा जाँच करें। पहले से मंज़ूर record से अलग CMS draft save हो सकता है। Publish करने से पहले मंज़ूर record भी बदलना होगा। किसी product के सिर्फ़ verified flag या लिखे हुए link से publication मंज़ूर नहीं होता। सहेजा CMS snapshot भी इसी जाँच से गुज़रता है। ये नियम structured phone data के हैं। Blog, price history, photo gallery, store stock और दूसरे विभागों के लिए अपनी अलग जाँच ज़रूरी है।
