'use client';
import { useLayoutEffect, useSyncExternalStore } from 'react';
import { LiveBadge } from '@/components/StoreStatus';
import { SocialLinks } from '@/components/SocialLinks';
import Link from 'next/link';
import { shop } from '@/data/shop';
import { IconPause, IconPlay, IconPin, IconArrow } from '@/components/Icons';

const motionKey = 'mw-animation-paused';
const motionEvent = 'mw-festival-motion';
const subscribeMotion = (notify: () => void) => {
  window.addEventListener(motionEvent, notify);
  return () => window.removeEventListener(motionEvent, notify);
};
const isPaused = () => document.documentElement.dataset.festivalMotion === 'paused';
const initialMotion = () => false;

function applyMotion(paused: boolean) {
  document.documentElement.dataset.festivalMotion = paused ? 'paused' : 'playing';
  window.dispatchEvent(new Event(motionEvent));
}

export function FestivalFrame() {
  const paused = useSyncExternalStore(subscribeMotion, isPaused, initialMotion);
  useLayoutEffect(() => {
    const restore = () => {
      try { applyMotion(localStorage.getItem(motionKey) === 'true'); }
      catch { /* A storage-restricted browser keeps the current page's preference. */ }
    };
    const storageChanged = (event: StorageEvent) => { if (event.key === null || event.key === motionKey) restore(); };
    restore();
    window.addEventListener('pageshow', restore);
    window.addEventListener('storage', storageChanged);
    return () => { window.removeEventListener('pageshow', restore); window.removeEventListener('storage', storageChanged); };
  }, []);
  function toggleMotion() {
    const next = !isPaused();
    try { localStorage.setItem(motionKey, String(next)); } catch { /* Still applies on this page. */ }
    applyMotion(next);
  }
  return (
    <div className="store-ribbon">
      <div className="wrap store-ribbon__inside">
        <SocialLinks compact />
        <a className="store-ribbon__place" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer">
          <IconPin /><span><span className="store-ribbon__area">{shop.address.locality}, </span>{shop.address.city}</span>
        </a>
        <Link href="/#season-2027" className="store-ribbon__year" lang="en">
          Wedding Season <span aria-hidden="true">✦</span> New Year 2027 <IconArrow />
        </Link>
        <Link href="/#store-specials" className="store-ribbon__season">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="14" r="6"/><circle cx="16" cy="14" r="6"/><path d="m5 5 3-3 3 3-3 3z"/></svg>
          शादी की ख़रीदारी <span>· गिफ़्ट और प्रोडक्ट्स</span><IconArrow />
        </Link>
        <div className="store-ribbon__hours"><LiveBadge /><Link href="/visit">समय और छुट्टी</Link></div>
      <button type="button" className="festival-motion" aria-pressed={paused}
        aria-label={paused ? 'Website animations चलाइए' : 'Website animations रोकिए'}
        title={paused ? 'Animation चलाइए' : 'Animation रोकिए'} onClick={toggleMotion}>
        {paused ? <IconPlay /> : <IconPause />}
      </button>
      </div>
    </div>
  );
}
