# public/

ये files domain के root से serve होती हैं — यानी `public/og-image.jpg`
browser में `https://www.mobileworldfaridabad.com/og-image.jpg` पर मिलेगी।
Schema और meta tags इन्हीं URLs को point करते हैं, इसलिए नाम मत बदलिए।

| File | क्या है | कहाँ इस्तेमाल होती है |
|---|---|---|
| `logo.png` | 512×512 — सफ़ेद background पर लाल phone और नीला globe | `LocalBusiness` schema का `logo` |
| `favicon-64.png` · `favicon-32.png` | 64px / 32px square icon | Browser tab |
| `apple-touch-icon.png` | 180×180 | iPhone में "Add to Home Screen" |
| `og-image.jpg` | 1200×630 — दुकान की रात वाली photo | WhatsApp / Facebook / Instagram पर link की preview, `og:image` |
| `logo-source.png` | 1254×1254 — owner की भेजी असली file (काले background पर) | पुराने logo की original file |
| `shop-exterior.webp` | owner की भेजी photo (720×340) | `og-image.jpg` इसी से बनी; preview के gallery में भी है |
| `brand-profile-original.png` | owner का circular brand graphic | Source file. Website पर **नहीं** — नीचे देखिए |

## तीन बातें ध्यान देने की

**1. Mobile World की नई पहचान**

`mobile-world.svg` से header और footer का transparent WebP, सफ़ेद Apple और Android icons तथा schema logo बनते हैं। `favicon.svg` में छोटे tabs के लिए मोटी lines हैं। इसी से 16, 32, 48 और 64 px का `app/favicon.ico` बना है। Android के maskable icon का निशान बीच के 80% व्यास वाले circle में रखें। Manifest का id और start_url वही रहने दें।

**2. `og-image.jpg` की quality सीमित है.**
Owner की भेजी दुकान की photo 720×340 की है। og:image के लिए 1200×630 चाहिए,
इसलिए इसे 1.85× बड़ा करना पड़ा — तस्वीर थोड़ी soft है। Facebook का minimum
(600×315) पार हो जाता है और sign साफ़ पढ़ा जाता है, पर अगर दुकान की
**1200 pixel या उससे चौड़ी** photo मिल जाए तो उससे बदल दीजिए — बस उसी नाम से।

**3. `brand-profile-original.png` website पर नहीं लगाई गई.**
उसमें "**BEST PRICE**" और "**TRUSTED BRAND**" लिखा है। ये वैसे ही दावे हैं
जैसे alt text वाला "best mobile shop in Faridabad" था, जिसे owner ने ख़ुद
हटवाया। इन्हें साबित नहीं किया जा सकता। उसमें owner की photo भी है और वो
circle में है — दोनों ही schema logo और favicon के लिए ठीक नहीं।

वो graphic **social media profile picture** के लिए बढ़िया है (WhatsApp
Business, Instagram, Facebook DP) — बस website के logo के तौर पर नहीं।
Website के icon में केवल phone और globe हैं।

⚠️ 3 Sep 2026 को owner ने नया brand graphic भेजा — उसमें भी **"TRUSTED
BRAND", "BEST PRICE", "BETTER SERVICE"** लिखा है, और owner की photo भी है।
इसलिए वही नियम अब भी लागू है: file यहाँ रखी है, website पर नहीं लगती।
