import { mediaLocation } from './media-rules';
import { containsPublicPrice } from '../catalog/public-price';

export type GalleryMedia = {kind: 'photo' | 'video'; src: string; alt: string; poster?: string};
export type GalleryPost = {
  id: string;
  title: string;
  caption: string;
  media: GalleryMedia[];
  status: 'draft' | 'published' | 'archived';
  revision: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};
export type GalleryInput = Pick<GalleryPost,'id'|'revision'|'title'|'caption'|'media'|'status'>;
export type GalleryState = { posts: GalleryPost[] };

export class GalleryError extends Error {}
function field(value: unknown, limit: number) {
  if (typeof value !== 'string' || value.trim().length > limit || value.includes('\0')) {
    throw new GalleryError('Title, caption और photo का विवरण जाँचिए।');
  }
  return value.trim();
}

// Gallery text is rendered literally, so even amounts enclosed in angle
// brackets must be checked. Never alter the original private editor record.
export function galleryPriceIssue(post: Pick<GalleryInput, 'title'|'caption'|'media'>) {
  const priced = (value: string) => containsPublicPrice(value.replace(/[<>]/g, ' '));
  if (priced(post.title)) return 'Publish से पहले title से product की क़ीमत हटाएँ।';
  if (priced(post.caption)) return 'Publish से पहले caption से product की क़ीमत हटाएँ।';
  const index = post.media.findIndex(item => priced(item.alt));
  return index < 0 ? '' : 'Publish से पहले item ' + (index + 1) + ' के विवरण से product की क़ीमत हटाएँ।';
}

export function validatePost(input: GalleryInput, originalMedia: Set<string>): GalleryInput {
  if (!input || typeof input.id !== 'string' || (input.id && !/^[a-z0-9-]{1,85}$/.test(input.id)) ||
      !Number.isSafeInteger(input.revision) || input.revision < 0 ||
      !['draft','published','archived'].includes(input.status) ||
      !Array.isArray(input.media) || input.media.length > 8) {
    throw new GalleryError('Post का format सही नहीं है।');
  }
  const title = field(input.title, 110);
  const caption = field(input.caption, 3000);
  if (!title || (!input.media.length && !caption)) throw new GalleryError('Title के साथ photo, video या message लिखिए।');
  const checked = (src: string, kind: GalleryMedia['kind']) => {
    if (typeof src !== 'string') throw new GalleryError('Photo या video फिर से चुनिए।');
    const file = mediaLocation(src);
    if (file ? file.type.startsWith(kind === 'video' ? 'video/' : 'image/') : originalMedia.has(kind + ':' + src)) return src;
    throw new GalleryError('Photo या video फिर से चुनिए।');
  };
  const media = input.media.map((item): GalleryMedia => {
    if (!item || !['video','photo'].includes(item.kind)) throw new GalleryError('File का प्रकार जाँचिए।');
    const row: GalleryMedia = { kind: item.kind, src: checked(item.src, item.kind), alt: field(item.alt ?? '', 180) || title };
    if (item.kind === 'video' && item.poster) row.poster = checked(item.poster, 'photo');
    return row;
  });
  if (input.status === 'published') {
    const issue = galleryPriceIssue({ title, caption, media });
    if (issue) throw new GalleryError(issue);
  }
  return {id: input.id, revision: input.revision, title, caption, media, status: input.status};
}

// Called on every Blob conditional-write retry. An older tab cannot undo a newer edit.
export function applyPost(state: GalleryState, input: GalleryInput, id: string, now: string) {
  const index = state.posts.findIndex(p => p.id === id);
  const prev = state.posts[index];
  if (input.id ? !prev || input.id !== id || input.revision !== prev.revision : prev || input.revision !== 0) {
    throw new GalleryError('Post बदल चुकी है। Page refresh करके latest version खोलिए।');
  }
  const post: GalleryPost = {
    ...input, id, revision: input.revision + 1, createdAt: prev?.createdAt ?? now, updatedAt: now,
    publishedAt: prev?.publishedAt ?? (input.status === 'published' && prev?.status !== 'published' ? now : null),
  };
  if (prev) state.posts[index] = post;
  else state.posts.unshift(post);
  return post;
}
export function publishedPosts(state: GalleryState) {
  // Covers older records too, including metadata, search, sitemap and the
  // public media gate. Hidden posts remain editable on the owner dashboard.
  return state.posts.filter(p => p.status === 'published' && !galleryPriceIssue(p)).sort((a,b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
}

export function mediaSources(media: GalleryMedia[]) {
  return media.flatMap(m => m.poster ? [m.src, m.poster] : [m.src]);
}

export function postCover(post: GalleryPost) {
  const first = post.media[0];
  return first?.kind === 'video' ? first.poster ?? post.media.find(x => x.kind === 'photo')?.src : first?.src;
}

export const filters = ['all','photos','videos','updates'] as const;
export type Filter = typeof filters[number];

export function browse(posts: GalleryPost[], type: string, query: string, page: number) {
  const filter = filters.find(f => f === type) ?? 'all';
  const terms = query.trim().normalize().toLowerCase().split(/\s+/);
  const results = posts.filter(({title, caption, media}) => {
    if (filter === 'updates' && media.length) return false;
    if (filter === 'photos' && !media.some(m => m.kind === 'photo')) return false;
    if (filter === 'videos' && !media.some(m => m.kind === 'video')) return false;
    const content = [title,caption,...media.map(m => m.alt)].join(' ').normalize().toLowerCase();
    return terms.every(term => content.includes(term));
  });
  const pages = Math.max(1,Math.ceil(results.length / 12));
  const current = Math.min(pages,Number.isSafeInteger(page) && page > 0 ? page : 1);
  return {items: results.slice((current - 1) * 12, current * 12), total: results.length, filter, current, pages};
}
