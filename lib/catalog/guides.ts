import 'server-only';
import publication from '@/data/published-phone-guides.json';
import { phoneGalleries } from '@/data/phone-gallery';
import { referenceDraft } from './references';
import { publicProduct, validatePublication, type PublicProduct } from './core';

const modelUpdates: Record<string, string> = publication.modelUpdatedAt;

// These are deliberately released editorial specifications, not Sanity drafts.
// An editor reference is never public merely because a new JSON file exists.
export function publicPhoneGuides(): PublicProduct[] {
  return publication.modelIds.map(id => {
    const product = referenceDraft(id);
    if (!product) throw new Error(`Published phone guide has no reference: ${id}`);
    validatePublication(product);
    // Keep model verification separate from publication of the photo galleries.
    const previous = modelUpdates[id] ?? publication.updatedAt;
    const verified = Date.parse(product.verifiedAt) > Date.parse(previous) ? product.verifiedAt+'T00:00:00+05:30' : previous;
    const revised = phoneGalleries[id]?.views.length && Date.parse(publication.galleryUpdatedAt) > Date.parse(verified)
      ? publication.galleryUpdatedAt : verified;
    return publicProduct(product, revised);
  });
}

export function phoneGuideLinks(): Record<string, string> {
  return Object.fromEntries(publicPhoneGuides().map(product => [product.id, '/phones/' + product.slug]));
}
