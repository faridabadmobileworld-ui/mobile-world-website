export const SPIN_CAMPAIGN = "mw-diwali-2026-v2";
export const LEGACY_SPIN_CAMPAIGN = "mw-diwali-2026-v1";
export const SPIN_STORAGE_KEY = "mw-diwali-2026-reward";
export const SPIN_NOTICE_VERSION = "spin-terms-privacy-v1";

// Display data only. Reward selection stays in the server-only crypto module.
export const spinRewards = [
  { id: "discount-100", label: "₹100 discount", wheel: "₹100", sub: "DISCOUNT", colour: "#7d142c", ink: "#fff5dc", kind: "discount" },
  { id: "discount-200", label: "₹200 discount", wheel: "₹200", sub: "DISCOUNT", colour: "#f4d28d", ink: "#531326", kind: "discount" },
  { id: "discount-500", label: "₹500 discount", wheel: "₹500", sub: "DISCOUNT", colour: "#9a3450", ink: "#fff5dc", kind: "discount" },
  { id: "discount-1000", label: "₹1,000 discount", wheel: "₹1000", sub: "DISCOUNT", colour: "#f8e4bc", ink: "#531326", kind: "discount" },
  { id: "neckband", label: "Neckband", wheel: "Neckband", sub: "GIFT", colour: "#65172b", ink: "#fff5dc", kind: "gift" },
  { id: "buds", label: "Earbuds", wheel: "Earbuds", sub: "GIFT", colour: "#e9bc76", ink: "#531326", kind: "gift" },
] as const;

// Public disclosure for new draws. The wheel test checks all 10,000 server
// outcomes against these percentages without changing any issued reward.
export const spinChancePercent = {
  "discount-100": 98, "discount-200": 0.4, "discount-500": 0.2,
  "discount-1000": 0.1, neckband: 1, buds: 0.3,
} as const satisfies Record<typeof spinRewards[number]["id"], number>;

// Previously issued signed coupons retain their original label and validity.
// These rewards are never issued or advertised in the current promotion.
const retiredRewards = [
  { id: "mini-speaker", label: "Mini Speaker", kind: "gift" },
] as const;
export function getSpinReward(id: string | undefined) {
  return spinRewards.find(reward => reward.id === id) ?? retiredRewards.find(reward => reward.id === id);
}
export type SpinRewardId = typeof spinRewards[number]["id"] | typeof retiredRewards[number]["id"];
export type SpinCoupon = { campaign: string; rewardId: SpinRewardId; code: string; phoneLast4: string };
export type SpinResponse = { ok: true; coupon: SpinCoupon } | { ok: false; message: string };

export function wheelStopAngle(index: number, previous = 0) {
  if (!Number.isInteger(index) || index < 0 || index >= spinRewards.length) throw new Error("Invalid wheel segment");
  const target = (360 - index * (360 / spinRewards.length)) % 360;
  return Math.ceil(previous / 360) * 360 + 6 * 360 + target;
}
