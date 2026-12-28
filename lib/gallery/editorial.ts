import type { GalleryPost } from './core';

// This recording is part of a published article, outside the owner upload ledger.
// Use only public website assets here, never a draft or an /api/gallery/media URL.
export const tributeId = 'vivo-tarun-birthday-2026';
const published = '2026-12-29';
const tribute: GalleryPost = {
  id: tributeId,
  title: 'Tarun भैया का Birthday, vivo के Team Leader की आवाज़',
  caption: 'हमारे यहाँ तो अक्सर Phone के Speaker की बात होती है। 27 दिसंबर को Mobile World में एक ही आवाज़ की चर्चा थी। ❤️\n\nTarun भैया के जन्मदिन पर vivo के Team Leader सर ने अपनी आवाज़ में गाना सुनाकर पूरे Store का माहौल बना दिया।\n\nसर, गाना आपने भैया के लिए गाया था। उसे बार-बार सुनने का मन हम सबका करता है। आपके इस प्यार के लिए दिल से शुक्रिया और आपके हुनर को सलाम!',
  media: [{
    kind: 'video',
    src: '/videos/' + tributeId + '.mp4',
    poster: '/images/' + tributeId + '.webp',
    alt: 'Mobile World फ़रीदाबाद में तरुण भैया के जन्मदिन पर गाना गाते हुए vivo के Team Leader',
  }],
  status: 'published', revision: 0,
  createdAt: published, publishedAt: published, updatedAt: published,
};

export function withTribute(posts: GalleryPost[]) {
  return [tribute, ...posts.filter(post => post.id !== tributeId)];
}
