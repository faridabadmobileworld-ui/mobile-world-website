import 'server-only';
import { catalogueGuidePath, catalogueGuideReference, modelDisplayName, phoneModels } from '@/data/catalog';
import { categoryHref } from '@/data/category-links';
import { items as cards } from '@/data/content';
import { rangeHref, ranges } from '@/data/departments';
import { extraSpecificationFields, specificationSections, visibleSections, type PublicProduct } from '@/lib/catalog/core';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { sectionNames } from '@/lib/catalog/preferences';
import { publicProducts } from '@/lib/catalog/sanity';
import { comparisonChoices } from '@/lib/commerce/comparison';
import type { Choice } from '@/lib/commerce/core';
import { choicePicture } from '@/lib/commerce/discovery';
import { modelListing } from '@/lib/commerce/model';
import { hotlineChoiceId, rangeChoiceId } from './ids';
import type { CompareItem, ComparisonData } from './types';

type Params = Record<string, string | string[] | undefined>;
type Entry = {
  item: CompareItem;
  type: string;
  product?: PublicProduct;
  label?: string;
  brands?: readonly string[];
  options?: string[];
};

function comparisonCatalogue(merchant: PublicProduct[]) {
  const entries = new Map<string, Entry>();
  const add = (entry: Entry) => entries.set(entry.item.id, entry);
  for (const card of cards) {
    add({ type: 'Product group', item: {
      id: card.id, name: card.title, category: card.kicker, group: '', kind: 'category',
      href: categoryHref(card.category), image: card.image || '', imageAlt: card.imageAlt || card.title,
      colours: [], variants: [],
    } });
  }
  for (const range of ranges) {
    const options = range.options ?? [];
    const entry = (id: string, name: string, group: string): CompareItem => ({
      id, name, group, category: range.name, kind: 'category', href: rangeHref(range),
      image: id === hotlineChoiceId ? '/images/hotline-plus-htl-3001.webp' : '',
      imageAlt: id === hotlineChoiceId ? name : '', colours: [], variants: [],
    });
    add({ type: 'Product group', item: entry(rangeChoiceId(range.id), range.name, ''), brands: range.brands });
    for (const brand of range.brands) {
      add({
        type: 'Brand range',
        item: entry(rangeChoiceId(range.id, '', brand), brand + ' · ' + range.name, brand),
        options: options.filter(([b]) => b === brand).map(([,label]) => label),
      });
    }
    for (const pair of options) {
      const name = pair.join(' ').trim();
      add({ type: 'Model या type', item: entry(rangeChoiceId(range.id, name), name, pair[0]), label: pair[1] });
    }
  }
  // Catalogue guides are public navigation. Their unpublished specifications,
  // variants and stock never become selectable through this comparison.
  for (const guide of phoneModels) {
    add({ type: catalogueGuideReference(guide).isSeries ? 'Series guide' : 'Model guide', item: {
      id: guide.id, name: modelDisplayName(guide), category: 'Smartphones', group: guide.brand, kind: 'guide',
      href: catalogueGuidePath(guide.id), image: guide.image, imageAlt: guide.imageAlt, variants: [], colours: [],
    } });
  }
  const publish = (product: PublicProduct, prefix: string) => {
    if (!product.verified || !product.imageVerified) return;
    add({ type: 'Phone model', product, item: {
      ...modelListing(product, prefix + product.slug), category: 'Smartphones',
    } });
  };
  for (const product of publicPhoneGuides()) publish(product, '/phones/');
  for (const product of merchant) publish(product, '/catalog/');
  return entries;
}

// A model code such as "5119", "AP 175W" or "RC 24000" does not establish a
// capacity or a power rating. Require an explicit, separately written unit.
const attributes: [string, string, RegExp][] = [
  ['capacity', 'Capacity', /(?:^|\s)(\d+(?:\.\d+)? L)\b/],
  ['power', 'Power', /(?:^|\s)(\d+(?:\.\d+)?(?:\/\d+)? k?W)\b/],
  ['charge', 'Battery capacity', /(?:^|\s)(\d+(?:\.\d+)? Ah)\b/],
  ['voltage', 'Voltage', /(?:^|[\s/])(\d+(?:\.\d+)? V)\b/],
  ['rating', 'VA rating', /(?:^|\s)(\d+ VA)\b/],
  ['size', 'Size', /(?:^|\s)(\d+(?:\.\d+)?(?: mm| ft|-inch))\b/],
  ['burners', 'Burners', /(?:^|\s)(\d+)-burner\b/],
  ['jars', 'Jars', /(?:^|\s)(\d+)-jar\b/],
  ['slices', 'Slices', /(?:^|\s)(\d+)-slice\b/],
];

function selectionFields(entry: Entry, choice: Choice) {
  const fields = new Map<string, string>();
  const { item, product } = entry;
  fields.set('category', item.category);
  fields.set('type', entry.type);
  if (item.group) fields.set('spec_001', item.group);
  if (product) {
    const variant = product.variants.find(v => v._key === choice.variant);
    // Reuse exactly the model page's public rows and memory overrides.
    for (const section of visibleSections(product, variant)) {
      for (const field of section.fields) fields.set(field.key, field.value);
    }
    if (choice.colour && !variant?.colour) fields.set('preference', choice.colour);
  } else {
    fields.set('selection', entry.label || item.name);
    if (entry.brands?.length) fields.set('brands', entry.brands.join(' · '));
    if (entry.options?.length) fields.set('options', entry.options.join(' · '));
    if (entry.label) for (const [key, , pattern] of attributes) {
      const value = entry.label.match(pattern)?.[1];
      if (value) fields.set(key, value);
    }
  }
  return fields;
}

const basic = [
  ['category', 'Category'], ['type', 'विकल्प का प्रकार'], ['selection', 'Model, type या range'],
  ['brands', 'Brands'], ['options', 'इस brand के विकल्प'], ['preference', 'पसंदीदा Colour'],
  ...attributes.map(([key, label]) => [key, label]),
];
const sections = specificationSections.map(section => {
  const definitions = section.fields.flatMap(field => [
    ...(field.id === 7 ? [] : [[field.key, field.id === 34 ? 'Telephoto Camera' : field.label]]),
    ...extraSpecificationFields.filter(extra => extra.after === field.key && extra.sectionId === section.id)
      .map(extra => [extra.key, extra.label]),
  ]);
  if (section.id === 1) definitions.splice(1, 0, ...basic);
  return { id: section.id, name: sectionNames[section.id] || section.title, definitions };
});

const rank = { model: 0, guide: 1, category: 2 };
const collator = new Intl.Collator('en-IN', { numeric: true });

export async function loadComparison(params: Params): Promise<ComparisonData> {
  const catalogue = comparisonCatalogue(await publicProducts());
  const items = Array.from(catalogue.values(), e => e.item).sort((a,b) =>
    rank[a.kind] - rank[b.kind] || collator.compare(a.category, b.category) || collator.compare(a.name, b.name));

  // Reuse phone URL validation in this comparison only. Guides and appliances
  // have no variants, so arbitrary memory or colour combinations stay invalid.
  const candidates = [params.m1, params.m2, params.m3].flatMap(id => {
    const item = typeof id === 'string' && catalogue.get(id)?.item;
    return item ? [{ ...item, kind: 'model' as const }] : [];
  });
  const { choices, invalid } = comparisonChoices(params, candidates);
  const different = params.different === '1';
  const columns = choices.map(choice => {
    const { item } = catalogue.get(choice.productId)!;
    const { src, alt } = choicePicture(item, choice);
    return { item, choice, picture: { src, alt } };
  });
  const fields = choices.map(choice => selectionFields(catalogue.get(choice.productId)!, choice));
  const groups = sections.flatMap(({ id, name, definitions }) => {
    const rows = definitions.flatMap(([key, label]) => {
      const values = fields.map(f => f.get(key) ?? '');
      if (!values.some(Boolean) || (different && new Set(values.map(v => v.trim().toLowerCase())).size < 2)) return [];
      return [{ key, label, values }];
    });
    return rows.length ? [{ id, name, rows }] : [];
  });

  return { items, choices, invalid, different, columns, groups };
}
