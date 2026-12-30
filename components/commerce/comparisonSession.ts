import type { Choice } from '@/lib/commerce/core';

const key = 'mw.compare.1';
let temporary:Choice[] = [];

export function readChoices(): Choice[] {
  try {
    const value = JSON.parse(sessionStorage.getItem(key) || '[]');
    if (Array.isArray(value)) return value
      .filter(c => c && [c.productId,c.variant,c.colour].every(v => typeof v === 'string' && v.length < 200))
      .map(({productId,variant,colour}) => ({productId,variant,colour})).slice(0,3);
  } catch { /* Browsing and explicit compare links also work with storage blocked. */ }
  return temporary.slice();
}

export function saveChoices(choices: Choice[]) {
  temporary=choices.slice(0,3);
  try { sessionStorage.setItem(key,JSON.stringify(temporary)); } catch { /* optional */ }
}
