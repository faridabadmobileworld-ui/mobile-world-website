// Light enough for the shared navigation. Keep category copy server-side.
export const guideSlugs = ['smartphones', 'laptops-tablets', 'televisions', 'air-conditioners',
  'washing-machines', 'refrigerators', 'inverters-batteries', 'audio-wearables', 'kitchen-appliances'] as const;
export function categoryHref(slug: string) {
  return guideSlugs.some(s => s === slug) ? '/products/' + slug : '/products#' + slug;
}
