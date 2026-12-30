import { shop } from '@/data/shop';
import { lineKey, validChoice } from '@/lib/commerce/core';
import { comparisonHref } from '@/lib/commerce/comparison';
import type { ComparisonData } from '@/lib/compare/types';

export const questions = [
  { label: 'EMI', text: 'EMI पर ब्याज और charges कितने हैं?' },
  { label: 'Exchange', text: 'क्या Exchange भी हो सकता है?' },
  { label: 'Demo', text: 'किनका Demo देख सकते हैं?' },
] as const;
export type Topic = typeof questions[number]['label'];

// Only the server's public selection is shareable. Never forward the page's raw URL,
// session state, unselected variants, or spec rows to the store.
export function comparisonEnquiryDraft(
  { columns, choices, invalid, different }: Pick<ComparisonData, 'columns' | 'choices' | 'invalid' | 'different'>,
  topics: Topic[],
) {
  if (invalid || choices.length < 2 || choices.length > 3 || columns.length !== choices.length ||
      columns.some(({ item, choice }, i) => !validChoice(item, choice) || lineKey(choice) !== lineKey(choices[i]))) {
    return null;
  }
  const lines = columns.map(({ item, choice }, i) => {
    const variant = item.variants.find(v => v.key === choice.variant);
    const colour = choice.colour && (variant?.colour || 'पसंदीदा रंग ' + choice.colour);
    const details = [
      item.name, variant?.ram && variant.ram + ' RAM', variant?.storage, colour,
    ].filter(Boolean).join(' · ');
    return (i + 1) + '. ' + details;
  });
  const body = [
    'नमस्ते ' + shop.name + '! इनका stock और आज के दाम बता दीजिए।',
    ...lines,
    ...questions.filter(q => topics.includes(q.label)).map(q => q.text),
  ].join('\n');
  const link = shop.siteUrl + comparisonHref(choices, different);
  const message = body + '\n\n' + link;
  return { body, link, message, href: shop.phone.whatsapp + '?text=' + encodeURIComponent(message) };
}
