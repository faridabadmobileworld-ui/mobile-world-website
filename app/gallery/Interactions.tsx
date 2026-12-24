'use client';

import Image from 'next/image';
import { useState, useRef } from 'react';
import { IconShare,IconCheck,IconChevL,IconChevR,IconPlay } from '@/components/Icons';
import type { GalleryMedia } from '@/lib/gallery/core';
import s from './gallery.module.css';

export function Share({ title, path }: {title:string;path:string}) {
  const [message, setMessage] = useState('');
  async function share() {
    const url = new URL(path,window.location.origin).href;
    if (navigator.share) {
      try { await navigator.share({title,url}); return; }
      catch (e) { if (e instanceof Error && e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied');
      window.setTimeout(() => setMessage(''),2300);
    } catch { window.prompt('Copy link',url); }
  }
  return <button className={s.share} onClick={share} type="button" aria-live="polite">
    {message ? <IconCheck/> : <IconShare/>}{message || 'Share'}
  </button>;
}

export function Album({ media }: {media:GalleryMedia[]}) {
  const [index,setIndex] = useState(0);
  const touch = useRef<{x:number;y:number}|null>(null);
  const item = media[index];
  const move = (delta:number) => setIndex(i => (i+delta+media.length)%media.length);
  return <div className={s.album} data-motion="off" role="group" aria-label="Album"
    onKeyDown={e => {
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    }}>
    <div className={s.stage} onTouchStart={e => {
      touch.current = e.touches.length === 1 && item.kind === 'photo' ? {x:e.touches[0].clientX,y:e.touches[0].clientY} : null;
    }} onTouchEnd={e => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX-touch.current.x, dy = e.changedTouches[0].clientY-touch.current.y;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx<0?1:-1);
      touch.current=null;
    }}>
      {item.kind === 'photo'
        ? <a href={item.src} target="_blank" rel="noopener" aria-label={'Full photo · ' + item.alt}>
            <Image key={item.src} src={item.src} alt={item.alt} fill unoptimized loading="eager"/>
          </a>
        : <video key={item.src} controls playsInline preload="metadata" src={item.src} poster={item.poster} aria-label={item.alt}>
            <a href={item.src}>Video खोलें</a>
          </video>}
    </div>
    {media.length>1 && <div className={s.albumNav}>
      <button type="button" aria-label="Previous" onClick={()=>move(-1)}><IconChevL/></button>
      <div>{media.map((m,i) => <button key={i} type="button" onClick={()=>setIndex(i)}
        aria-label={String(i+1) + ' · ' + m.alt} aria-current={index===i}>
        {(m.kind==='photo'||m.poster) && <Image src={m.poster || m.src} alt="" fill unoptimized/>}
        {m.kind==='video' && <IconPlay/>}
      </button>)}</div>
      <output>{index+1} / {media.length}</output>
      <button type="button" aria-label="Next" onClick={()=>move(1)}><IconChevR/></button>
    </div>}
  </div>;
}
