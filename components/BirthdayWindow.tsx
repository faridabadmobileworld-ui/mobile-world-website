"use client";

import { useEffect, useState, type ReactNode } from "react";

// An already-open tab or an ISR response can outlive the one-day spotlight.
export function BirthdayWindow({ until, children }: { until: number; children: ReactNode }) {
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    const check = () => setEnded(Date.now() >= until);
    const timer = window.setTimeout(check, Math.max(0, until - Date.now()));
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [until]);
  return ended ? null : children;
}
