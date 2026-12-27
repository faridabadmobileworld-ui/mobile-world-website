// Derive the link from the public label, never from a filter result or list position.
// The server resolves it against today's catalogue before displaying anything.
export function rangeChoiceId(id: string, selectedLabel = '', brand = '') {
  const label = selectedLabel || brand;
  if (!label) return 'range-' + id;
  const slug = label.normalize('NFKC').toLowerCase().replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return 'range-' + id + (selectedLabel ? '-option-' : '-brand-') + slug;
}

export const hotlineChoiceId = rangeChoiceId('air-fryers', 'Hotline Plus HTL-3001 5.5 L 1500 W');
