'use client';

import Image from 'next/image';
import { useRef, useState, type TouchEvent } from 'react';
import type { PhoneGallery, PhoneGalleryView } from '@/data/phone-gallery';

type Hero = PhoneGallery['hero'];
const posterBackground = (hero: Hero) => 'linear-gradient(135deg,' + hero.from + ',' + hero.to + ')';

// Keep every detail frame tied to its source image, even when the buyer changes colour.
function Frame({ view, hero, thumbnail, priority }: {
  view: PhoneGalleryView; hero?: Hero; thumbnail?: boolean; priority?: boolean;
}) {
  const { src, width, height, alt, crop } = view;
  const ratio = crop?.aspectRatio ?? width + '/' + height;
  const [w, h] = ratio.split('/').map(Number);
  const size = (hero?.size ?? 94) + '%';
  const gradient = thumbnail && hero ? posterBackground(hero) : undefined;
  return <span className={'pg-frame' + (hero ? ' pg-poster' : '')} style={{background:gradient}}>
    <span className="pg-fit" style={{
      aspectRatio:ratio, ...(w >= h ? {width:size} : {height:size}),
      left:(hero?.x ?? 50) + '%', top:(hero?.y ?? 50) + '%',
      transform:'translate(-50%, -50%) rotate(' + (hero?.tilt ?? 0) + 'deg)',
    }}>
      <Image src={src} width={width} height={height} alt={thumbnail ? '' : alt} priority={priority}
        draggable={false} sizes={thumbnail ? (crop ? '320px' : '120px') : crop ? '1200px' : '(max-width:760px) 92vw, 720px'}
        style={{width:crop?.width ?? '100%',left:crop?.left ?? 0,top:crop?.top ?? 0}} />
    </span>
  </span>;
}

export function PhonePhotos({ gallery, selected }: {
  gallery: PhoneGallery; selected?: {src:string; alt:string};
}) {
  const { name, hero, views } = gallery;
  const [index,setIndex] = useState(() => Math.max(0,views.findIndex(v => !v.crop && v.src === selected?.src)));
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{x:number;y:number} | null>(null);
  const swiped = useRef(false);
  const poster = index === views.length;
  const view = views[poster ? hero.view : index];
  const total = views.length + 1;
  function move(step: number) { setIndex(i => (i + step + total) % total); }
  function end(event: TouchEvent) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.touches.length) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - origin.x;
    if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(point.clientY - origin.y) * 1.45) return;
    swiped.current = true;
    move(dx < 0 ? 1 : -1);
  }
  const gesture = {
    onTouchStart(event: TouchEvent) {
      swiped.current = false;
      const point = event.touches[0];
      start.current = event.touches.length === 1 ? {x:point.clientX,y:point.clientY} : null;
    },
    onTouchEnd:end, onTouchCancel() { start.current = null; },
  };
  const controls = <span className="pg-controls">
    <button type="button" onClick={() => move(-1)} aria-label="पिछली Photo">‹</button>
    <span aria-live="polite" aria-atomic="true">{poster ? 'Design' : view.label} · {index+1}/{total}</span>
    <button type="button" onClick={() => move(1)} aria-label="अगली Photo">›</button>
  </span>;
  return <div className="pg-photos" role="group" aria-label={name + ' की Photos'}
    onKeyDown={event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
    <button type="button" className="pg-open" aria-label={view.alt + ' की Photo बड़ी देखिए'}
      style={poster ? {background:posterBackground(hero)} : undefined}
      {...gesture} onPointerDown={() => { swiped.current = false; }}
      onClick={event => { if (!swiped.current || event.detail === 0) dialog.current?.showModal(); }}>
      <Frame view={view} hero={poster ? hero : undefined} priority />
      <span className="pg-expand"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 6v8M6 10h8"/></svg>Zoom</span>
    </button>
    {controls}
    <div className="pg-strip" role="group" aria-label="Photo चुनिए">
      {[...views, views[hero.view]].map((v, i) =>
        <button key={i} type="button" aria-label={i === views.length ? name + ' का Design' : v.alt}
          aria-pressed={i === index} onClick={() => setIndex(i)}>
          <Frame view={v} thumbnail hero={i === views.length ? hero : undefined}/>
        </button>)}
    </div>
    {selected && selected.src !== view.src && <p className="mw-small">इस Photo से आपका चुना हुआ colour नहीं बदलता।</p>}
    <dialog className="pg-lightbox" ref={dialog} aria-label={name + ' की बड़ी Photo'}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="pg-close" type="button" onClick={() => dialog.current?.close()} aria-label="Photo बंद कीजिए" autoFocus>×</button>
      <div className="pg-enlarged" style={poster ? {background:posterBackground(hero)} : undefined} {...gesture}><Frame view={view} hero={poster ? hero : undefined}/></div>
      {controls}
    </dialog>
  </div>;
}
