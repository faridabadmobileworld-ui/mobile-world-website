// Frozen identifiers for historical receipts, including pre-ledger codes.
export const SPIN_CAMPAIGN = "mw-diwali-2026-v2";
export const LEGACY_SPIN_CAMPAIGN = "mw-diwali-2026-v1";
export const SPIN_STORAGE_KEY = "mw-diwali-2026-reward";

const issuedBenefits = [
  { id: "discount-100", label: "₹100 discount" },
  { id: "discount-200", label: "₹200 discount" },
  { id: "discount-500", label: "₹500 discount" },
  { id: "discount-1000", label: "₹1,000 discount" },
  { id: "neckband", label: "Neckband" },
  { id: "buds", label: "Earbuds" },
  { id: "mini-speaker", label: "Mini Speaker" },
] as const;

export function getSpinReward(id: string | undefined) {
  return issuedBenefits.find(reward => reward.id === id);
}
export type SpinRewardId = typeof issuedBenefits[number]["id"];
export type SpinCoupon = { campaign: string; rewardId: SpinRewardId; code: string; phoneLast4: string };
