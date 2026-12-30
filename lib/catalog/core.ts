import 'server-only';
import { containsPublicPrice } from './public-price';
import { specificationFields, extraSpecificationFields, productDisplayName, type ProductDraft, type PublicProduct } from './shared';
import { assertApprovedCopy } from './references';
export * from './shared';

function validateIdentity(product: ProductDraft) {
  if (!product.brand || !product.name || !product.image || !product.imageAlt) throw new Error('Brand, model name, verified image और alt text भरिए।');
  if (/\b(?:series|family|range)\b|\//i.test(product.name)) throw new Error('एक exact model का नाम भरिए। Series को अलग-अलग model entries में रखिए।');
  if (!product.verified || !product.imageVerified || !product.verifiedAt || !product.sources.length) throw new Error('India specifications, source, date और image verification पूरा करके Publish कीजिए।');
  if (product.verifiedAt > new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })) throw new Error('Verification date भविष्य की नहीं हो सकती।');
  if (product.variants.some(v => v.image && !v.imageVerified)) throw new Error('हर variant image का model और colour verify कीजिए।');
}
// The editor's confirmation remains necessary, but is never evidence on its own.
export function validatePublication(product: ProductDraft) {
  validateIdentity(product);
  assertApprovedCopy(product, true);
}
export function publicProduct(product: ProductDraft, updatedAt: string, mode: 'read' | 'publish' = 'read'): PublicProduct {
  // Only the allowlisted fields below enter a page, the catalogue or the fallback snapshot.
  // Never inspect the private price field as part of public copy. The draft preserves it.
  const priceMessage = 'दाम केवल private Price field में रखें। Public text और variants से रकम हटाकर publish कीजिए।';
  const clean = (value: string) => {
    if (!containsPublicPrice(value)) return value;
    if (mode === 'publish') throw new Error(priceMessage);
    return '';
  };
  // Skip an unsafe identity instead of inventing a different model or changing a URL.
  if ([product.id, product.slug, product.brand, product.name, product.image].some(containsPublicPrice)) {
    throw new Error(priceMessage);
  }
  const fields = (definitions: { key: string }[], data: Record<string, string> = {}) =>
    Object.fromEntries(definitions.flatMap(({ key }) => {
      const value = data[key] && clean(data[key]);
      return value ? [[key, value]] : [];
    }));
  const variants = product.variants.flatMap(({ _key, ram, storage, colour, image, imageVerified }) => {
    if ([_key, ram, storage, colour, image].some(containsPublicPrice)) {
      if (mode === 'publish') throw new Error(priceMessage);
      return [];
    }
    return [{ _key, ram, storage, colour, image, imageVerified }];
  });
  // The CMS projection intentionally strips private sources. Re-check every public
  // value and option against the server registry on *both* reads and writes.
  if (mode === 'publish') validatePublication(product);
  else assertApprovedCopy(product, false);
  return {
    id: product.id, slug: product.slug, brand: product.brand, series: clean(product.series), name: product.name,
    description: clean(product.description), image: product.image,
    imageAlt: clean(product.imageAlt) || productDisplayName(product), imageVerified: product.imageVerified,
    verified: product.verified, verifiedAt: product.verifiedAt,
    values: fields(specificationFields.filter(field => field.id !== 7), product.values),
    extraValues: fields(extraSpecificationFields, product.extraValues),
    variants, updatedAt: clean(updatedAt),
  };
}
