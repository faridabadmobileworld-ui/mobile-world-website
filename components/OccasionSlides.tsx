'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { IconPause, IconPlay } from './Icons';
import { useSlideRotation } from './useSlideRotation';

const pictures = [
  { file: '/wedding-season/celebrate-2027.webp', alt: 'आतिशबाज़ी के बीच Phone पर अपनी Photo देखते नवविवाहित दूल्हा-दुल्हन' },
  { file: '/wedding-season/wedding-hero-4k.webp', alt: 'शादी के लिए TV, Fridge और Washing Machine' },
  { file: '/images/hero-showroom-e594f39c.webp', alt: 'Phones और Home Appliances का display' },
];

export function OccasionSlides() {
  const { stage, index, previous, playing, running, choose, toggle } = useSlideRotation(pictures.length, 4500);
  const touch = useRef<{ x:number; y:number } | null>(null);
  return <div ref={stage} className="occasion__image" data-rotating={running} aria-label="शादी और नए साल की झलकियाँ"
    role="group" aria-roledescription="carousel"
    onTouchStart={e => {
      const t = e.touches[0];
      touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    }}
    onTouchCancel={() => { touch.current = null; }}
    onTouchEnd={e => {
      const from = touch.current, t = e.changedTouches[0];
      touch.current = null;
      if (!from || !t) return;
      const dx = t.clientX - from.x;
      if (Math.abs(dx) > Math.max(44, 1.5 * Math.abs(t.clientY - from.y))) choose(index + (dx < 0 ? 1 : -1));
    }}>
    {pictures.map(({file,alt}, i) => <div key={file} className="occasion__picture" data-photo={i}
      aria-hidden={i !== index} data-outgoing={previous === i && index !== i}>
      <Image src={file} fill alt={alt} sizes={i === 0 ? '(max-width:640px) 150vw, (max-width:1440px) 100vw, 1384px' : '(max-width:700px) 100vw, 60vw'}
        fetchPriority={i === 0 ? 'high' : 'low'} loading={i === 0 ? 'eager' : 'lazy'} />
    </div>)}
    <div className="occasion__controls">
      {pictures.map((p,i) => <button type="button" key={p.file} className="occasion__dot"
        onClick={() => choose(i)} aria-pressed={index === i} aria-label={`तस्वीर ${i + 1} · ${p.alt}`}><span/></button>)}
      <button type="button" className="occasion__play" aria-label={playing ? 'तस्वीरें रोकिए' : 'तस्वीरें चलाइए'} aria-pressed={playing} onClick={toggle}>
        {playing ? <IconPause/> : <IconPlay/>}
      </button>
    </div>
  </div>;
}
