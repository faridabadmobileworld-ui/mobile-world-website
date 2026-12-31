"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

// Re-fetch server components, never send the future message to the client.
// Sleeping tabs also catch up. An incorrect fast client clock cannot publish it.
export function YearTurnRefresh({ at, servedAt }: { at: number; servedAt: number }) {
  const router = useRouter();
  const nextTry = useRef(0);
  useEffect(() => {
    let timer: number;
    let sent = false;
    const remaining = Math.max(0, at - servedAt);
    const origin = performance.now();
    const check = () => {
      if (sent) return;
      clearTimeout(timer);
      const elapsed = performance.now() - origin;
      const clientLeft = at - Date.now();
      const candidate = Math.abs(clientLeft - (remaining - elapsed)) < 30000
        ? Math.min(clientLeft, remaining - elapsed)
        : remaining - elapsed;
      const left = Math.max(candidate, nextTry.current - performance.now());
      if (left > 0) {
        timer = window.setTimeout(check, Math.min(2147483000, left));
      } else {
        sent = true;
        nextTry.current = performance.now() + 5000;
        router.refresh();
        // Retry only if a fast clock or dropped connection left the old view mounted.
        timer = window.setTimeout(() => { sent = false; check(); }, Math.max(5000, remaining - (performance.now() - origin)));
      }
    };
    check();
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [router, at, servedAt]);
  return null;
}
