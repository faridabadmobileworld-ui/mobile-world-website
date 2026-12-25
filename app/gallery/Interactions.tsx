'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { IconShare,IconCheck,IconChevL,IconChevR,IconPlay } from '@/components/Icons';
import type { GalleryMedia } from '@/lib/gallery/core';
import s from './gallery.module.css';

export function Share({ title, path }: {title:string;path:string}) {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(''), 2300);
    return () => window.clearTimeout(timer);
  }, [message]);
  async function share() {
    const url = new URL(path,window.location.origin).href;
    if (navigator.share) {
      try { await navigator.share({title,url}); return; }
      catch (e) { if (e instanceof Error && e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied');
    } catch { window.prompt('Copy link',url); }
  }
  return <button className={s.share} onClick={share} type="button" aria-live="polite">
    {message ? <IconCheck/> : <IconShare/>}{message || 'Share'}
  </button>;
}

export function Album({ media }: {media:GalleryMedia[]}) {
  const [index,setIndex] = useState(0);
  const touch = useRef<{x:number;y:number}|null>(null);
  const [showStrip,setShowStrip] = useState(false);
  const selected = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = selected.current;
    const strip = button?.parentElement;
    if (!button || !strip) return;
    strip.scrollLeft = button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
  }, [index,showStrip]);
  const item = media[index];
  const move = (delta:number) => setIndex(i => (i+delta+media.length)%media.length);
  return <div className={s.album} data-motion="off" role="group" aria-roledescription="carousel" aria-label="Gallery media"
    onKeyDown={e => {
      if (media.length<2 || e.target instanceof HTMLVideoElement || e.altKey || e.ctrlKey || e.metaKey) return;
      const next = e.key==='ArrowRight'? (index+1)%media.length
        : e.key==='ArrowLeft'? (index+media.length-1)%media.length
        : e.key==='Home'?0:e.key==='End'?media.length-1:null;
      if (next===null) return;
      e.preventDefault();
      setIndex(next);
      if (selected.current?.parentElement?.contains(e.target as Node)) {
        const button = selected.current.parentElement.children[next];
        if (button instanceof HTMLButtonElement) button.focus({preventScroll:true});
      }
    }}>
    <div className={s.stage} onTouchStart={e => {
      touch.current = e.touches.length === 1 && item.kind === 'photo' ? {x:e.touches[0].clientX,y:e.touches[0].clientY} : null;
    }} onTouchCancel={() => { touch.current=null; }} onTouchEnd={e => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX-touch.current.x, dy = e.changedTouches[0].clientY-touch.current.y;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx<0?1:-1);
      touch.current=null;
    }}>
      {item.kind === 'photo'
        ? <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={'Full photo in new tab · ' + item.alt}>
            <Image key={item.src} src={item.src} alt={item.alt} fill unoptimized loading="eager"/>
            <span className={s.zoom} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m7-1-7 7"/>
              </svg>
            </span>
          </a>
        : <video key={item.src} controls playsInline preload={item.poster?"none":"metadata"} src={item.src} poster={item.poster} aria-label={item.alt}>
            <a href={item.src}>Video खोलें</a>
          </video>}
    </div>
    {media.length>1 && <>
      <div className={s.albumNav}>
        <button type="button" aria-label="Previous item" onClick={()=>move(-1)}><IconChevL/></button>
        <output aria-live="polite" aria-atomic="true">
          {index+1} / {media.length}<span className={s.sr}> · {item.alt}</span>
        </output>
        <button type="button" aria-label="Next item" onClick={()=>move(1)}><IconChevR/></button>
        <button type="button" className={s.preview} aria-expanded={showStrip}
          onClick={()=>setShowStrip(value=>!value)}>{showStrip?'Hide previews':'Previews'}</button>
      </div>
      {/* Original photos may be large. Load their previews only on request. */}
      {showStrip && <div className={s.strip}>{media.map((m,i) => <button key={i} type="button" onClick={()=>setIndex(i)}
        ref={index===i?selected:null} aria-label={(i+1)+' · '+m.kind+' · '+m.alt} aria-current={index===i}>
        {(m.kind==='photo'||m.poster) && <Image src={m.poster || m.src} alt="" fill unoptimized/>}
        {m.kind==='video' && <IconPlay/>}
      </button>)}</div>}
    </>}
  </div>;
}
