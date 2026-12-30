import { lineKey, validChoice } from '@/lib/commerce/core';
import type { ComparisonData } from '@/lib/compare/types';

type Measure = { text: string; value: number };

// A single explicit, unqualified measurement only. Don't guess units or
// choose a value from a colour-specific range, a fold state or a footnote.
function measurements(data: ComparisonData, key: string, unit: 'mm' | 'g') {
  const rows = data.groups.flatMap(g => g.rows).filter(r => r.key === key);
  if (rows.length !== 1 || rows[0].values.length !== data.columns.length) return null;
  const result: Measure[] = [];
  for (const raw of rows[0].values) {
    const match = typeof raw === 'string' && raw.trim().match(/^([1-9]\d{0,2}(?:\.\d{1,3})?)\s*(mm|g)$/);
    if (!match || match[2] !== unit) return null;
    result.push({ text: match[1], value: Number(match[1]) });
  }
  return result;
}

function spread(values: Measure[]) {
  // Keep sub-millimetre differences exact to the precision accepted above.
  const scaled = values.map(v => Math.round(v.value * 1000));
  return (Math.max(...scaled) - Math.min(...scaled)) / 1000;
}

export function phoneMeasurements(data: ComparisonData) {
  const { columns, choices } = data;
  if (data.invalid || data.different || columns.length < 2 || columns.length > 3 ||
      choices.length !== columns.length || columns.some(({ item, choice }, i) =>
        item.kind !== 'model' || item.category !== 'Smartphones' ||
        !validChoice(item, choice) || lineKey(choice) !== lineKey(choices[i]))) return null;

  const heights = measurements(data, 'spec_008', 'mm');
  const widths = measurements(data, 'spec_009', 'mm');
  if (!heights || !widths) return null;
  const weights = measurements(data, 'spec_011', 'g');

  const phones = columns.map(({ item, choice }, i) => {
    const sameModel = columns.some((c, j) => i !== j && c.item.id === item.id);
    const memory = item.variants.find(v => v.key === choice.variant);
    const name = sameModel
      ? [item.name, memory?.ram, memory?.storage, choice.colour].filter(Boolean).join(' · ')
      : item.name;
    return {
      id: lineKey(choice), name, letter: 'ABC'[i],
      height: heights[i].value, width: widths[i].value,
      label: heights[i].text + ' × ' + widths[i].text + ' mm' + (weights ? ' · ' + weights[i].text + ' g' : ''),
    };
  });
  return {
    phones, heightGap: spread(heights), widthGap: spread(widths),
    weightGap: weights ? spread(weights) : null,
  };
}

// Both views share one SVG coordinate system, one unit per millimetre.
// This keeps the scale fixed on toggle, even with three different widths.
export function bodyDiagram(phones: { width: number; height: number }[], overlay: boolean) {
  const tallest = Math.max(...phones.map(p => p.height));
  const widest = Math.max(...phones.map(p => p.width));
  const span = Math.max(widest + 48, phones.reduce((sum, p) => sum + p.width, 0) + 16 * (phones.length - 1));
  let left = 0;
  const boxes = phones.map(({ width, height }) => {
    const x = overlay ? (span - widest - 48) / 2 : left;
    left += width + 16;
    return { x, y: tallest - height, width, height };
  });
  return { boxes, span, tallest, widest };
}
