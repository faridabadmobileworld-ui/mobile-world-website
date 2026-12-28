import { shop } from '@/data/shop';
import type { GalleryPost } from './core';

// An independent selection of public website assets, never owner posts or
// uploaded files. It must not participate in the ledger, media gate or sitemap.
type Highlight = Pick<GalleryPost, 'id' | 'title' | 'caption' | 'media'> & {
  more: { href: string; label: string };
};
const highlights: Highlight[] = [
  {
    id: 'site-redmi-note-14-colours',
    title: 'Redmi Note 14 5G के चार रंग साथ देखिए',
    caption: 'एक ही Phone का रंग अलग रोशनी में थोड़ा बदलकर दिख सकता है। दो रंग पसंद हों तो उनके नाम याद रखिए। हमारी team से पहले पूछ लीजिए कि आपकी पसंद की storage में कौन से रंग मिल रहे हैं।',
    media: [
      ['ivy-green', 'Ivy Green'], ['mystique-white', 'Mystique White'],
      ['phantom-purple', 'Phantom Purple'], ['titan-black', 'Titan Black'],
    ].map(([file, colour]) => ({
      kind: 'photo', src: '/images/redmi-note-14/redmi-note-14-5g-' + file + '.webp',
      alt: colour + ' में Redmi Note 14 5G का Front और Back',
    })),
    more: { href: '/phones/redmi-note-14-5g', label: 'Phone की पूरी जानकारी' },
  },
  {
    id: 'site-ai-plus-network',
    title: 'Ai+ में 4G और 5G का फ़र्क़ कहाँ देखें?',
    caption: 'इस छोटे से video में Pulse 2 और Nova 2 5G, दोनों पर 4 GB RAM और 128 GB storage दिखाई गई है। अब Network देखिए। Pulse 2 में 4G और Nova 2 में 5G है। Phone चुनते समय box पर पूरा model name ज़रूर पढ़िए।',
    media: [{
      kind: 'video', src: '/videos/ai-plus-phones-mobile-world-faridabad.mp4',
      poster: '/images/ai-plus-phones-mobile-world-faridabad.webp',
      alt: 'Ai+ Pulse 2 और Nova 2 के Network का फ़र्क़ समझाने वाला animation',
    }],
    more: { href: '/posts/ai-plus-phones-pulse-2-nova-2-faridabad', label: 'Ai+ की पूरी Guide पढ़िए' },
  },
  {
    id: 'site-storefront',
    title: shop.address.road + ' पर हमारा board पहचानिए',
    caption: shop.address.locality + ' में पहली बार आ रहे हैं? इस photo में ऊपर लगा लाल ' + shop.name + ' का board देखिए। नीचे Store का रास्ता खोलकर Google Maps से हमारी दुकान तक पहुँच सकते हैं।',
    media: [{ kind: 'photo', src: '/shop-exterior.webp', alt: shop.address.road + ' पर हमारी दुकान के बाहर लाल रंग का board' }],
    more: { href: shop.social.googleMaps, label: 'Google Maps खोलिए' },
  },
  {
    id: 'site-product-video',
    title: 'Phone से Kitchen Appliances तक, 30 सेकंड में',
    caption: 'इस video में अलग-अलग तरह के सामान की झलक animation में दिखाई गई है। कोई Laptop, TV या घर का सामान पसंद आए तो उसका नाम हमारी team को भेजिए। हम आपको बता देंगे कि कौन से models दुकान पर देख सकते हैं।',
    media: [{
      kind: 'video', src: '/videos/mobile-world-products-original-128.mp4',
      poster: '/images/mobile-world-product-video-poster.jpg',
      alt: 'Phone, Laptop, TV और घर के सामान का छोटा सा animated video',
    }],
    more: { href: '/products', label: 'सभी Products देखिए' },
  },
  {
    id: 'site-iphone-18-pro-max',
    title: 'iPhone 18 Pro Max का Camera पास से देखिए',
    caption: 'पहली photo में Camera के पास की बनावट देखिए। फिर दूसरी photo में Camera और Apple logo की जगह देखिए। अगर आप नया cover ले रहे हैं तो अपना exact model बताइए ताकि Camera और buttons की जगह सही मिले।',
    media: [
      { kind: 'photo', src: '/images/iphone-18-pro-max-official.jpg', alt: 'Burgundy रंग में iPhone 18 Pro Max का Camera पास से' },
      { kind: 'photo', src: '/images/iphone-18-pro-max-official-rear.jpg', alt: 'iPhone 18 Pro Max के Burgundy Back पर Camera और Apple logo' },
    ],
    more: { href: '/phones/iphone-18-pro-max', label: 'iPhone की पूरी जानकारी' },
  },
  {
    id: 'site-visit-check',
    title: 'दुकान आने से पहले Demo कैसे पूछें?',
    caption: 'WhatsApp पर Phone का पूरा नाम, RAM और storage भेजिए। अगर आपको कोई ख़ास रंग देखना है तो वह भी लिख दीजिए। हमारी team से Demo की पुष्टि कर लीजिए। हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।',
    media: [],
    more: { href: '/contact', label: 'Contact की जानकारी' },
  },
];

const sitePosts: GalleryPost[] = highlights.map(({ id, title, caption, media }) => ({
  id, title, caption, media, status: 'published', revision: 0, createdAt: '', updatedAt: '', publishedAt: null,
}));

export function galleryView(managed: GalleryPost[] | null) {
  // [] is a successful, deliberately empty publication list.
  return { posts: managed ?? sitePosts, showingHighlights: managed === null };
}

export function galleryDetail(managed: GalleryPost[] | null, id: string) {
  const view = galleryView(managed);
  const position = view.posts.findIndex(post => post.id === id);
  const highlight = highlights.find(entry => entry.id === id);
  if (position < 0) {
    // Old owner links survive the outage. Temporary links shared during
    // downtime lead back to the live gallery when the owner feed returns.
    return view.showingHighlights || highlight ? 'gallery' : 'missing';
  }
  return { ...view, position, post: view.posts[position], more: view.showingHighlights ? highlight?.more : undefined };
}
