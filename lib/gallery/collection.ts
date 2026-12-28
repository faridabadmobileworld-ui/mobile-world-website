import { shop } from '@/data/shop';
import type { GalleryMedia, GalleryPost, GalleryState } from './core';

const photo = (name: string, alt: string): GalleryMedia => ({kind:'photo',src:'/images/' + name, alt});
const journey = (year: 1973 | 2006 | 'today', alt: string): GalleryMedia => ({
  kind:'video',src:'/journey/era-' + year + '.mp4',poster:'/journey/era-' + year + '.jpg',alt,
});

// Only assets already on the public site. No inferred publication dates or stock claims.
const collection: Pick<GalleryPost,'id'|'title'|'caption'|'media'>[] = [
  {
    id:'redmi-17-colours', title:'Redmi 17 5G के तीन रंग',
    caption:'Eternal Orange, Endless Blue या Absolute Black? रंग चुनते समय phone को दिन की रोशनी में भी देखिए। Screen पर दिखने वाला shade थोड़ा अलग हो सकता है। दुकान पर आने से पहले अपना colour और storage बताकर availability पूछ सकते हैं।',
    media:[photo('redmi-17-5g-colours-mobile-world-faridabad.webp','Redmi 17 5G के Orange, Blue और Black रंगों का comparison'),photo('redmi-17-official-colours.png','तीनों रंगों में Redmi 17 5G का पिछला हिस्सा')],
  },
  {
    id:'our-story',title:'एक दुकान, तीन दौर',
    caption:'किराना की दुकान से recharge counter और फिर Mobile World तक। हमारे परिवार की कहानी के तीन छोटे video देखिए। ये सफ़र को दिखाने के लिए बनाए गए चित्रण हैं।',
    media:[journey(1973,'किराना की दुकान का चित्रण'),journey(2006,'किराना और recharge counter का चित्रण'),journey('today','Mobile World showroom का चित्रण')],
  },
  {
    id:'phone-display',title:'Display counter पर क्या देखें?',
    caption:'दो phones को एक जैसी brightness पर रखकर अपनी पसंद का photo खोलिए। फिर छोटे अक्षरों वाला text पढ़कर और थोड़ा scroll करके देखिए। इससे screen और हाथ में phone की पकड़ का बेहतर अंदाज़ा लगेगा।',
    media:[photo('iphone-display-at-the-mobile-world-counter-346d3e71.webp','Mobile World में iPhone display counter')],
  },
  {
    id:'how-to-visit',title:'हमारी दुकान तक कैसे पहुँचें',
    caption:`${shop.address.road}, ${shop.address.locality}, ${shop.address.city} में हमारी दुकान पहचानने के लिए बाहर का board देखिए। Directions के लिए नीचे दिए रास्ते पर tap कीजिए।`,
    media:[photo('mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp',shop.name + ' का रोशनी वाला signboard')],
  },
  {
    id:'before-exchange',title:'Exchange से पहले की तैयारी',
    caption:'पुराने phone के photos और chats का backup रखिए। नया phone मिलते ही अपना data जाँच लीजिए। पुराने phone को सौंपने से पहले SIM और memory card निकालकर अपने accounts हटाइए और factory reset कीजिए।',
    media:[photo('purana-aur-naya-phone-counter-par.webp','पुराना और नया phone एक साथ counter पर')],
  },
  {
    id:'store-hours',title:'दुकान कब खुलती है?',
    caption:'सुबह 10 बजे से रात 10 बजे तक। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है। किसी खास model के लिए आ रहे हैं तो पहले WhatsApp पर पूछ लीजिए।',
    media:[],
  },
];
export const originalMedia = new Set(collection.flatMap(p => p.media.flatMap(m => [
  m.kind + ':' + m.src, ...(m.poster ? ['photo:' + m.poster] : []),
])));
export function initialGallery(): GalleryState {
  return {posts: collection.map(p => ({...p, media:p.media.map(m => ({...m})), revision:1,status:'published',createdAt:'',updatedAt:'',publishedAt:null}))};
}
