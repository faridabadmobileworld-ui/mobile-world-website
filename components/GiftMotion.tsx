'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { iphoneOffer } from '@/data/iphoneOffer';

/** Keep the optimized still available on first paint, slow networks and blocked autoplay. */
export function GiftMotion({ alt, active = true }: { alt: string; active?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggle = useRef<(() => void) | null>(null);
  const sound = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audible, setAudible] = useState(false);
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
    let mutedByVisitor = false;
    let heardOpening = false;
    let inViewSession = false;
    let request = 0;
    let pending = false;

    const allowed = () => !disposed && pageActive && visible && !document.hidden && Date.now() < end &&
      (choice === 'play' || (choice === 'auto' && !reduced.matches && document.documentElement.dataset.festivalMotion !== 'paused'));
    const mute = (muted: boolean) => {
      video.muted = muted;
      setAudible(!muted);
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
        mute(mutedByVisitor);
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
          mute(true);
          sync();
        }
      });
    };
    toggle.current = () => {
      choice = video.paused ? 'play' : 'pause';
      sync();
    };
    sound.current = () => {
      mutedByVisitor = !video.muted;
      if (!mutedByVisitor && !heardOpening && video.currentTime > 0.5) video.currentTime = 0;
      mute(mutedByVisitor);
      if (!mutedByVisitor) {
        if (video.paused) choice = 'play';
        else heardOpening = true;
        sync();
      }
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
      <video ref={videoRef} preload="none" muted={!audible} playsInline loop aria-hidden="true" tabIndex={-1}
        onVolumeChange={event=>setAudible(!event.currentTarget.muted)}
        onPlaying={event => { event.currentTarget.dataset.started = ''; setPlaying(true); }}
        onPause={() => setPlaying(false)} onError={() => setStill(true)} />
      <button type="button" className="mw-gift-sound" aria-pressed={audible}
        aria-label={audible ? 'Music बंद करें' : 'Music सुनें'} onClick={() => sound.current?.()}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z"/>
          <path d={audible ? 'M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14' : 'm16 10 5 5m0-5-5 5'}/>
        </svg>{audible ? 'Music बंद करें' : 'Music सुनें'}
      </button>
      <button type="button" className="mw-motion-toggle" onClick={() => toggle.current?.()}
        aria-label={playing ? 'Animation रोकें' : 'Animation चलाएँ'}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d={playing ? 'M7 6h3v12H7zM14 6h3v12h-3z' : 'M8 5.5 18 12 8 18.5z'} />
        </svg>
      </button>
    </>}
    <details className="mw-gift-ai" onKeyDown={event => {
      if (event.key === 'Escape') event.currentTarget.open = false;
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary aria-label="AI की मदद से बने इस चित्र की जानकारी">
        <span>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M6.5 2.5Q7 8 12.5 8.5Q7 9 6.5 15Q6 9 .5 8.5Q6 8 6.5 2.5ZM13 0Q13.2 2.8 16 3Q13.2 3.2 13 6Q12.8 3.2 10 3Q12.8 2.8 13 0Z" />
          </svg>AI
        </span>
      </summary>
      <p>यह 3D animation Hotline Plus HTL-3001 की photos के आधार पर बनाया है। चित्र और Music में AI की मदद ली गई है।</p>
    </details>
  </div>;
}
