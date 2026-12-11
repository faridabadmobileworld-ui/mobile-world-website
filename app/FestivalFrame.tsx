'use client';
import { useLayoutEffect, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { shop } from '@/data/shop';
import { IconPause, IconPlay } from '@/components/Icons';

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
    <div className="wedding-masthead">
      <Image className="wedding-masthead-art" src="/wedding-season/mandap-4k.webp" alt="" fill sizes="100vw" loading="eager" />
      <div className="wedding-masthead-content">
        <Link className="wedding-brand" href="/" aria-label="Mobile World का मुख्य पेज">
          <Image src="/images/mobile-world-logo-79e75645.webp" alt="" width={42} height={42} sizes="42px" />
          <strong>{shop.name}</strong>
        </Link>
        <span className="wedding-brand-line">{shop.tagline}</span>
        <div className="wedding-seal">
          <span className="wedding-rings" aria-hidden="true" />
          <strong lang="en">Wedding Season</strong>
          <span lang="en">Special Offers</span>
        </div>
      </div>
      <button type="button" className="festival-motion" aria-pressed={paused}
        aria-label={paused ? 'Website animations चलाइए' : 'Website animations रोकिए'}
        title={paused ? 'Animation चलाइए' : 'Animation रोकिए'} onClick={toggleMotion}>
        {paused ? <IconPlay /> : <IconPause />}
      </button>
    </div>
  );
}
