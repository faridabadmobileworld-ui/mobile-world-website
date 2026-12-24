# public/

ये files domain के root से serve होती हैं — यानी `public/og-image.jpg`
browser में `https://www.mobileworldfaridabad.com/og-image.jpg` पर मिलेगी।
Schema और meta tags इन्हीं URLs को point करते हैं, इसलिए नाम मत बदलिए।

| File | क्या है | कहाँ इस्तेमाल होती है |
|---|---|---|
| `logo.png` | 512×512 — दुकान का गोल portrait logo, किनारे तक लाल और नीला घेरा | `LocalBusiness` schema का `logo` |
| `favicon-64.png` · `favicon-32.png` | 64px / 32px circular icon | Browser tab |
| `apple-touch-icon.png` | 180×180 | iPhone में "Add to Home Screen" |
| `og-image.jpg` | 1200×630 — दुकान की रात वाली photo | WhatsApp / Facebook / Instagram पर link की preview, `og:image` |
| `logo-source.png` | 1254×1254 — owner की भेजी असली file (काले background पर) | पुराने logo की original file |
| `shop-exterior.webp` | owner की भेजी photo (720×340) | `og-image.jpg` इसी से बनी; preview के gallery में भी है |
| `brand-profile-original.png` | owner का circular brand graphic | पुराने portrait की source file |

## Mobile World • Portrait icon

Header, footer और menu के लिए `images/mobile-world-logo-8986c6f2.webp` इस्तेमाल करें। गोल logo का लाल और नीला घेरा किनारे तक है। इसके बाहर के कोने transparent हैं। `mobile-world.svg` और `favicon.svg` में PNG embedded है।

App में browser tab के लिए 16, 32, 48 और 64 px वाला ICO है। Apple shortcut के लिए 180 px PNG है। Manifest के Android maskable icon में बाहर की ओर जगह रखी गई है ताकि लाल और नीला घेरा दिखाई दे। Manifest का id और start_url वही रहने दें।

Website की link preview के लिए पहले वाली दुकान की photo `og-image.jpg` में है।
