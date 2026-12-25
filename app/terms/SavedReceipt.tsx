"use client";

import { useState, useSyncExternalStore } from "react";
import { LEGACY_SPIN_CAMPAIGN, SPIN_CAMPAIGN, SPIN_STORAGE_KEY, getSpinReward } from "../spin-rewards";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("mw-receipt-cleared", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("mw-receipt-cleared", refresh);
  };
}

function readReceipt() {
  try { return localStorage.getItem(SPIN_STORAGE_KEY); } catch { return null; }
}

// A browser copy is a receipt only. The store verifies the original code at the counter.
function parseReceipt(raw: string | null) {
  if (!raw || raw.length > 1024) return null;
  try {
    const entry = JSON.parse(raw);
    if (![SPIN_CAMPAIGN, LEGACY_SPIN_CAMPAIGN].includes(entry.campaign)) return null;
    if (typeof entry.code !== "string" || !/^MW26-(?:[A-F0-9]{6}-){3}[A-F0-9]{6}$/.test(entry.code)) return null;
    if (typeof entry.phoneLast4 !== "string" || !/^\d{4}$/.test(entry.phoneLast4)) return null;
    const benefit = getSpinReward(entry.rewardId);
    return benefit ? { code: entry.code, last4: entry.phoneLast4, label: benefit.label } : null;
  } catch { return null; }
}

export function SavedReceipt() {
  const raw = useSyncExternalStore(subscribe, readReceipt, () => null);
  const [error, setError] = useState(false);
  const receipt = parseReceipt(raw);
  if (!receipt) return null;
  const clearCopy = () => {
    if (!window.confirm("पहले अपना code सुरक्षित कर लें। इस browser से उसकी copy हटाएँ?")) return;
    try {
      localStorage.removeItem(SPIN_STORAGE_KEY);
      window.dispatchEvent(new Event("mw-receipt-cleared"));
    } catch { setError(true); }
  };
  return (
    <details data-nosnippet="">
      <summary>इस browser में पहले से रखा कूपन देखें</summary>
      <p>नंबर के आख़िरी अंक ••••{receipt.last4} · {receipt.label}</p>
      <p><code style={{ overflowWrap: "anywhere" }}>{receipt.code}</code></p>
      <p>कूपन के इस्तेमाल की स्थिति दुकान पर जाँची जाएगी।</p>
      <button type="button" className="btn btn-o" onClick={clearCopy}>इस browser से copy हटाएँ</button>
      {error && <p role="alert">Copy नहीं हट सकी। Browser की storage settings जाँचिए।</p>}
    </details>
  );
}
