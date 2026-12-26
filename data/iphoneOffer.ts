// The gift valuation is an owner-confirmed campaign fact, never a device selling price.
// Cut off at the end of the last in-store trading day in Faridabad (India time).
export const iphoneOffer = {
  slug: 'iphone-17-finance-hotline-air-fryer-faridabad',
  image: '/images/iphone-17-finance-hotline-air-fryer-faridabad.webp',
  giftValue: '₹7,449',
  startsAt: '2026-12-26T22:03:00+05:30',
  closesAt: '2027-01-10T22:00:00+05:30',
  lastDay: '10 जनवरी 2027',
  lastTime: 'रात 10 बजे तक (IST)',
} as const;

const start = Date.parse(iphoneOffer.startsAt);
const end = Date.parse(iphoneOffer.closesAt);

export function offerPhase(now: number) {
  if (now < start) return 'pending';
  return now < end ? 'active' : 'ended';
}

export function offerSeconds(now: number) {
  return Math.max(0, Math.ceil((end - now) / 1000));
}

export function offerDigits(total: number): string[] {
  return [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
    .map(part => String(part).padStart(2, '0'));
}
