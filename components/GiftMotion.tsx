'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { iphoneOffer } from '@/data/iphoneOffer';

type Music = 'auto' | 'waiting' | 'off';

/** Keep the optimized still available on first paint, slow networks and blocked autoplay. */
export function GiftMotion({ alt, active = true }: { alt: string; active?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggle = useRef<(() => void) | null>(null);
  const sound = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [music, setMusic] = useState<Music>('auto');
  const [still, setStill] = useState(!active);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || still) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const end = Date.parse(iphoneOffer.closesAt);
    let visible = !('IntersectionObserver' in window);
    let choice: 'auto' | 'play' | 'pause' = 'auto';
    let pageActive = true;
    let disposed = false;
    let mode: Music = 'auto';
    let heardOpening = false;
    let inViewSession = false;
    let request = 0;
    let pending = false;

    const allowed = () => !disposed && pageActive && visible && !document.hidden && Date.now() < end &&
      (choice === 'play' || (choice === 'auto' && !reduced.matches && document.documentElement.dataset.festivalMotion !== 'paused'));
    const setMode = (next: Music) => {
      mode = next;
      video.muted = next !== 'auto';
      setMusic(next);
    };
    const pause = () => {
      ++request;
      pending = false;
      inViewSession = false;
      video.pause();
    };
    const sync = () => {
      if (!allowed()) {
        pause();
        if (!disposed && Date.now() >= end) setStill(true);
        return;
      }
      // As in HomeProductVideo, only a visitor's mute carries over to the next view.
      if (!inViewSession) {
        inViewSession = true;
        if (mode !== 'off') setMode('auto');
      }
      if (!video.hasAttribute('src')) {
        video.preload = 'auto';
        video.src = '/videos/iphone-17-hotline-air-fryer.mp4?v=htl3001-impact';
      }
      if (pending || !video.paused) return;
      const version = ++request;
      const withSound = !video.muted;
      pending = true;
      void video.play().then(() => {
        if (version !== request) return;
        pending = false;
        if (!allowed()) pause();
        else if (!video.muted) heardOpening = true;
      }).catch((error: unknown) => {
        if (version !== request) return;
        pending = false;
        // Retry once without audio on autoplay denial. An old rejection cannot
        // silence a newer request or restart a video after the visitor scrolls.
        if (allowed() && withSound && error instanceof DOMException && error.name === 'NotAllowedError') {
          if (mode !== 'off') setMode('waiting');
          sync();
        }
      });
    };
    toggle.current = () => {
      choice = video.paused ? 'play' : 'pause';
      sync();
    };
    const enableMusic = () => {
      if (!heardOpening && video.currentTime > 0.5) video.currentTime = 0;
      setMode('auto');
      if (video.paused) {
        pending = false;
        sync();
      } else heardOpening = true;
    };
    sound.current = () => {
      if (mode === 'auto') return setMode('off');
      if (video.paused) choice = 'play';
      enableMusic();
    };
    // A denied autoplay keeps Auto On armed. Use the first real interaction
    // while the gift is visible. Its own buttons handle their actions once.
    const unlock = (event: Event) => {
      if (!event.isTrusted || mode !== 'waiting' || !allowed()) return;
      if ((event.target as Element | null)?.closest?.('.mw-gift-sound, .mw-motion-toggle, .festival-motion')) return;
      enableMusic();
    };
    const guardPlayback = () => { if (!allowed()) pause(); };
    const hide = () => { pageActive = false; pause(); };
    const show = () => { pageActive = true; sync(); };
    const onPreference = () => {
      if (choice === 'play') choice = 'auto';
      sync();
    };
    const observer = visible ? null : new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, { threshold: [0, 0.001] });
    observer?.observe(video);
    video.addEventListener('playing', guardPlayback);
    reduced.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('pointerup', unlock, true);
    document.addEventListener('click', unlock, true);
    window.addEventListener('mw-festival-motion', onPreference);
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', show);
    // On an open article the hero sits outside the live countdown.
    const expiry = window.setTimeout(sync, Math.max(0, end - Date.now()));
    if (!observer) sync();
    return () => {
      disposed = true;
      toggle.current = null;
      sound.current = null;
      window.clearTimeout(expiry);
      observer?.disconnect();
      video.removeEventListener('playing', guardPlayback);
      reduced.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('pointerup', unlock, true);
      document.removeEventListener('click', unlock, true);
      window.removeEventListener('mw-festival-motion', onPreference);
      window.removeEventListener('pagehide', hide);
      window.removeEventListener('pageshow', show);
      pause();
    };
  }, [still]);

  return <div className="mw-gift-motion" data-motion="off">
    <Image src={iphoneOffer.image} alt={alt} width={1600} height={900}
      sizes="(max-width:799px) 100vw, 820px" preload />
    {!still && <>
      <video ref={videoRef} preload="none" playsInline loop aria-hidden="true" tabIndex={-1}
        onPlaying={event => { event.currentTarget.dataset.started = ''; setPlaying(true); }}
        onPause={() => setPlaying(false)} onError={() => setStill(true)} />
      <button type="button" className="mw-gift-sound" aria-pressed={music === 'auto'}
        aria-label={music === 'auto' ? 'Music Auto On, बंद करें' : music === 'waiting' ? 'Music Auto On, सुनने के लिए टैप करें' : 'Music Off, चालू करें'}
        onClick={() => sound.current?.()}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z"/>
          <path d={music === 'auto' ? 'M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14' : music === 'waiting' ? 'M16 8l6 4-6 4Z' : 'm16 10 5 5m0-5-5 5'}/>
        </svg>
        <span>{music === 'off' ? 'Music Off' : 'Music Auto On'}
          {music === 'waiting' && <small>सुनने के लिए टैप करें</small>}
        </span>
      </button>
      <button type="button" className="mw-motion-toggle" onClick={() => toggle.current?.()}
        aria-label={playing ? 'Animation रोकें' : 'Animation चलाएँ'}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d={playing ? 'M7 6h3v12H7zM14 6h3v12h-3z' : 'M8 5.5 18 12 8 18.5z'} />
        </svg>
      </button>
    </>}
    <details className="mw-gift-info" onKeyDown={event => {
      if (event.key === 'Escape') event.currentTarget.open = false;
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary aria-label="3D animation की जानकारी">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      </summary>
      <p>यह 3D animation Hotline Plus HTL-3001 की photos पर आधारित है। असली Air Fryer का रंग थोड़ा अलग दिख सकता है।</p>
    </details>
  </div>;
}
