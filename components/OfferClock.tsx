'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { iphoneOffer as offer, offerSeconds, offerDigits } from '@/data/iphoneOffer';

const units = ['दिन', 'घंटे', 'मिनट', 'सेकंड'];

// Server and first paint agree even when an ISR page is cached. Never count
// down from a stored duration. A suspended tab must resume at the true deadline.
export function OfferClock({ placement, expired, art, intro, actions }: {
  placement: 'home' | 'offers' | 'article';
  expired: ReactNode; art: ReactNode; intro: ReactNode; actions: ReactNode;
}) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    let timeout: number;
    const refresh = () => {
      window.clearTimeout(timeout);
      const now = Date.now();
      const left = offerSeconds(now);
      setSeconds(left);
      if (left && !document.hidden) timeout = window.setTimeout(refresh, 1000 - now % 1000);
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  if (seconds === 0) return expired;
  const digits = seconds === null ? units.map(() => '– –') : offerDigits(seconds);
  return <section className={'mw-gift mw-gift-' + placement} data-iphone-offer="" aria-label="iPhone 17 Finance Gift">
    {art}
    <div className="mw-gift-copy">
      <div className="mw-gift-top">
        {intro}
        <time className="mw-gift-deadline" dateTime={offer.closesAt}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" /><path d="M12 6v6l4 2" />
          </svg>
          <span>{offer.lastDay} · {offer.lastTime}</span>
        </time>
      </div>
      <div className="mw-gift-clock" role="timer" aria-label="Offer में बचा समय" aria-live="off" data-nosnippet="">
        {units.map((unit, i) => <span key={unit}><b>{digits[i]}</b><small>{unit}</small></span>)}
      </div>
      {actions}
    </div>
  </section>;
}
