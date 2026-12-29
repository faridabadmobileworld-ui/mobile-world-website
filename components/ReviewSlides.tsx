"use client";

import { useRef, useState } from "react";
import { googleRating, reviewPicks } from "@/data/reviewPicks";
import { IconChevL, IconChevR, IconPause, IconPlay } from "./Icons";
import { useSlideRotation } from "./useSlideRotation";
import s from "./ReviewSlides.module.css";

const picks = reviewPicks.filter(review => review.stars === 5 && review.comment.trim());
const total = picks.length;

export function ReviewSlides() {
  const [reading, setReading] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { stage, choose, playing, running, toggle, index } = useSlideRotation(total, 8000, reading);
  if (!total) return null;
  const { average, count, asOf, url } = googleRating;

  return <section id="google-reviews" className={s.shell} aria-labelledby="reviews-heading" aria-roledescription="स्लाइड शो">
    <header className={s.summary}>
      <p>Google Reviews</p>
      <h2 id="reviews-heading">आपके शब्दों में<br /> Mobile World</h2>
      {(average != null || count != null) && <div className={s.rating}>
        {average != null && <strong>{average}<span>/5</span></strong>}
        <div>{count != null ? new Intl.NumberFormat("en-IN").format(count) + " Reviews" : "औसत Rating"}
          {asOf && <small>{asOf} तक</small>}
        </div>
      </div>}
      <a href={url} target="_blank" rel="noopener noreferrer">Google पर सभी Reviews देखें →</a>
    </header>
    <div ref={stage} className={s.carousel}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || total < 2) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          choose(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className={s.bar}>
        <span>चुनिंदा 5‑Star Reviews</span>
        {total > 1 && <div className={s.controls}>
          <button type="button" aria-label={playing ? "Reviews रोकें" : "Reviews चलाएँ"} onClick={toggle}>{playing ? <IconPause /> : <IconPlay />}</button>
          <button type="button" aria-label="पिछला Review" onClick={() => choose(index - 1)}><IconChevL /></button>
          <button type="button" aria-label="अगला Review" onClick={() => choose(index + 1)}><IconChevR /></button>
        </div>}
      </div>
      <div className={s.stack} aria-live={running ? "off" : "polite"} aria-atomic="true"
        onPointerEnter={e => { if (e.pointerType === "mouse") setReading(true); }}
        onPointerLeave={e => { if (e.pointerType === "mouse") setReading(false); }}
        onTouchStart={e => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          setReading(true);
        }}
        onTouchCancel={() => { touch.current = null; setReading(false); }}
        onTouchEnd={e => {
          setReading(false);
          const start = touch.current;
          touch.current = null;
          if (!start || total < 2) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(index + (dx < 0 ? 1 : -1));
        }}>
        {picks.map((review, i) => (
          <figure key={i} className={s.slide} aria-hidden={i !== index} inert={i !== index}>
            <div className={s.stars} role="img" aria-label={review.stars + " / 5 Stars"}>
              {Array.from({length: review.stars}, (_, n) => <svg key={n} viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
                <path d="M12 2 15 8.6 22 9.4 16.8 14.3 18.2 21.4 12 17.8 5.8 21.4 7.2 14.3 2 9.4 9 8.6Z" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
              </svg>)}
            </div>
            <blockquote dir="auto">{review.comment}</blockquote>
            <figcaption>
              <a href={review.url || url} tabIndex={i === index ? 0 : -1} target="_blank" rel="noopener noreferrer">
                <b>{review.name}</b><span>Google Maps →</span>
              </a>
              {total > 1 && <span className={s.position}>{i + 1} / {total}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>;
}
