// Compatibility checks for previously signed receipts. Keep the original
// validity rules, including historical variants, behind the owner login.
import 'server-only';
import { createHmac, timingSafeEqual } from "node:crypto";
import { SPIN_CAMPAIGN, LEGACY_SPIN_CAMPAIGN, type SpinCoupon, type SpinRewardId } from "./spin-rewards";

function historicalBenefit(roll: number): SpinRewardId {
  if (roll < 9800) return "discount-100";
  if (roll < 9900) return "neckband";
  if (roll < 9940) return "discount-200";
  if (roll < 9970) return "buds";
  if (roll < 9990) return "discount-500";
  return "discount-1000";
}

function previousRewardsForRoll(roll: number): SpinRewardId[] {
  if (roll < 9900) return [];
  const previous = ["discount-200", "buds", "discount-500", "mini-speaker"] as const;
  if (roll < 9980) return [previous[Math.floor((roll - 9900) / 20)]];
  return [previous[Math.floor((roll - 9980) / 5)], "discount-1000"];
}

export function normalizeSpinPhone(input: unknown): string | null {
  if (typeof input !== "string" || input.length > 30 || !/^[+\d\s()-]+$/.test(input)) return null;
  let phone = input.replace(/\D/g, "");
  if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
  if (phone.length === 11 && phone.startsWith("0")) phone = phone.slice(1);
  return /^[6-9]\d{9}$/.test(phone) ? phone : null;
}

function digest(secret: string, purpose: string, value: string, campaign: string = LEGACY_SPIN_CAMPAIGN) {
  if (secret.length < 32) throw new Error("Receipt verification is unavailable");
  return createHmac("sha256", secret).update(`${campaign}:${purpose}:${value}`).digest();
}

function drawForPhone(phone: string, secret: string) {
  if (normalizeSpinPhone(phone) !== phone) throw new Error("Invalid normalized phone");
  // A keyed, pseudorandom draw is stable for this campaign + phone. A new
  // browser, cleared storage, concurrent calls or a refresh cannot reroll it.
  const limit = Math.floor(0x100000000 / 10000) * 10000;
  let value = 0;
  for (let round = 0; ; round++) {
    value = digest(secret, `draw:${round}`, phone).readUInt32BE(0);
    if (value < limit) break; // Rejection sampling removes modulo bias.
  }
  return value % 10000;
}

export function verifySpinCoupon(code: unknown, phone: string, secret: string): SpinCoupon | null {
  if (typeof code !== "string" || code.length > 70) return null;
  const normalized = code.trim().toUpperCase();
  if (!/^MW26-(?:[A-F0-9]{6}-){3}[A-F0-9]{6}$/.test(normalized)) return null;
  const roll = drawForPhone(phone, secret);
  const benefit = historicalBenefit(roll);
  const candidates: [string, SpinRewardId][] = [[SPIN_CAMPAIGN, benefit]];
  // An earlier revision awarded a ₹100 discount for the last 1% of outcomes.
  if (roll >= 9900) candidates.push([SPIN_CAMPAIGN, "discount-100"]);
  for (const reward of [benefit, ...previousRewardsForRoll(roll)]) {
    candidates.push([LEGACY_SPIN_CAMPAIGN, reward]);
  }
  const supplied = Buffer.from(normalized.slice(5).replaceAll("-", ""), "hex");
  for (const [campaign, rewardId] of candidates) {
    const expected = digest(secret, "coupon", `${phone}:${rewardId}`, campaign).subarray(0, 12);
    if (timingSafeEqual(supplied, expected)) {
      return { campaign, rewardId, code: normalized, phoneLast4: phone.slice(-4) };
    }
  }
  return null;
}
