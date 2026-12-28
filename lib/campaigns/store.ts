import 'server-only';
import { containsPublicPrice } from '@/lib/catalog/public-price';
import { unstable_cache } from 'next/cache';
import { readPrivate } from '@/app/spin-store';
import { campaignIds, defaultCampaigns, featuredModelIds, type CampaignSettings } from './core';
export const CAMPAIGN_PATH = 'website/campaign-settings-v1.json';
export async function readCampaigns() {
  const saved = (await readPrivate<CampaignSettings>(CAMPAIGN_PATH))?.value;
  const defaults = defaultCampaigns();
  if (!saved) return defaults;
  // Only current controls can reach a public payload or owner form. Older
  // documents can contain retired campaigns even after a new deployment.
  for (const id of campaignIds) {
    if (saved.items?.[id]) defaults.items[id] = saved.items[id];
  }
  return { revision: saved.revision, updatedAt: saved.updatedAt, items: defaults.items };
}
const cached = unstable_cache(readCampaigns, ['mw-campaign-settings-v5'], { revalidate: 60, tags: ['mw-campaigns'] });
export async function publicCampaigns(fresh = false) {
  try {
    const source = fresh ? await readCampaigns() : await cached();
    // Never mutate the cached record or the owner's copy of a legacy note.
    const items = defaultCampaigns(false).items;
    for (const id of campaignIds) {
      const row = source.items[id];
      items[id] = containsPublicPrice(row.note) ? { ...row, note: '' } : row;
    }
    return { revision: source.revision, updatedAt: source.updatedAt, items };
  }
  catch {
    const fallback = defaultCampaigns(false);
    // Model links have no promotional terms. Time-sensitive offers still fail closed.
    for (const id of featuredModelIds) fallback.items[id].enabled = true;
    return { ...fallback, settingsUnavailable: true as const };
  }
}
