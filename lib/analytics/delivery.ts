// Share only a retry deadline across page views. Never persist visits or queue
// customer activity on disk because a provider is unavailable.
const key = 'mw-analytics-retry-until';
const maximum = 3600_000;
let until = 0;

export function retryDelay(status: number, retryAfter: string | null, now: number) {
  const fallback = status === 503 ? 300_000 : status === 429 ? 60_000 : 30_000;
  if (!retryAfter) return fallback;
  const delay = /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - now;
  return Number.isFinite(delay) && delay > 0 ? Math.min(maximum, Math.max(10_000, delay)) : fallback;
}

export function canDeliver(now: number) {
  if (!until) {
    try { until = Number(sessionStorage.getItem(key)); } catch { /* Use in-memory state. */ }
  }
  if (until > now && until <= now + maximum) return false;
  if (until !== 0) clearDelay();
  return true;
}

export function delayDelivery(status: number, retryAfter: string | null) {
  const now = Date.now();
  until = Math.max(until, now + retryDelay(status, retryAfter, now));
  try { sessionStorage.setItem(key, String(until)); } catch { /* Still shared across client navigations. */ }
}

export function clearDelay() {
  until = 0;
  try { sessionStorage.removeItem(key); } catch { /* Session storage may be unavailable. */ }
}
