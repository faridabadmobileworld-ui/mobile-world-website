import 'server-only';
import { cache } from 'react';
import { readPrivate } from '@/app/spin-store';
import { initialGallery } from './collection';
import { mediaSources, publishedPosts, type GalleryState } from './core';

// A preview connected to the same Blob store must never publish a test post to the shop.
export const galleryPath = process.env.VERCEL_ENV === 'preview'
  ? 'website/gallery-preview-v1.json'
  : 'website/gallery-v1.json';
export async function readGallery() {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    if (process.env.VERCEL_ENV === 'production') throw new Error('Gallery storage unavailable');
    return initialGallery();
  }
  return (await readPrivate<GalleryState>(galleryPath))?.value ?? initialGallery();
}
// Memoize only within the current render. Archiving a post also withdraws its media.
export const publicGallery = cache(async () => publishedPosts(await readGallery()));
// Only the HTML views can degrade gracefully. Do not turn a failed read
// into an empty ledger or restore seed posts that the owner has withdrawn.
export async function galleryForDisplay() {
  return publicGallery().catch(() => null);
}
export async function isPublishedMedia(src: string) {
  return (await publicGallery()).some(p => mediaSources(p.media).includes(src));
}
