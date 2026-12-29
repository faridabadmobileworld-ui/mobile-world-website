"use client";

import Link from "next/link";
import { shop, shopMapEmbedUrl, writeReviewUrl } from "@/data/shop";
import { GoogleReviews } from "./GoogleReviews";
import { ReviewShare } from "./ReviewShare";
import { useEffect, useRef, useState } from "react";
import { googleRating, reviewPicks, type ReviewPick } from "@/data/reviewPicks";
import { IconArrow, IconChevL, IconChevR, IconList, IconPause, IconPin, IconPlay } from "./Icons";
import s from "./ReviewSlides.module.css";

// The shop orders its own published selection, independently of Google's store rating.
// Equal stars favour model-specific experiences, followed by staff and deal details.
// Preserve the source order for ties. No notification or Google API data is ingested.
const topics = ["सभी", "Deals", "Team", "Service"] as const;
type Topic = (typeof topics)[number];
function describe(review: ReviewPick) {
  const labels: Topic[] = [];
  const text = review.comment;
  if (/\b(deals?|price|offer|discount|cost)\b|दाम|कीमत|डील/i.test(text)) labels.push("Deals");
  if (/\b(staff|team|salesperson)\b|meet karan|स्टाफ|टीम/i.test(text)) labels.push("Team");
  if (/\b(service|support|repair)\b|सर्विस|सेवा|मरम्मत/i.test(text)) labels.push("Service");
  const model = /\b(?:poco|vivo|oppo|samsung|iphone|redmi|xiaomi|oneplus|realme|moto(?:rola)?)\s+[a-z]*\d/i.test(text);
  const detail = (model ? 4 : 0) + (labels.includes("Team") ? 2 : 0) + labels.length;
  return { review, labels, detail };
}
const ordered = reviewPicks.map(describe)
  .sort((a, b) => b.review.stars - a.review.stars || b.detail - a.detail)
  .map((item, i) => ({ ...item, rank: i + 1 }));
const featured = ordered.slice(0, 100);

const cardTime = 9600;
// Leave a little space inside the edge fade when reading a stationary review.
const inset = 0.055;
const cardStart = (index: number, count: number) => ((index - inset) % count + count) % count;

function Stars({ count }: { count: number }) {
  return <div className={s.stars} role="img" aria-label={count + " / 5 Stars"}>
    {Array.from({ length: count }, (_, index) => (
      <svg key={index} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <path d="M16 2 20.5 11 30.5 12.5 23.2 19.5 25 29.5 16 24.8 7 29.5 8.8 19.5 1.5 12.5 11.5 11Z" fill="#ffc454" stroke="#ffda85" strokeLinejoin="round" strokeWidth="1.3" />
        <path d="M16 2V17L11.5 11ZM1.5 12.5 16 17 11.5 11ZM16 17 20.5 11 30.5 12.5ZM16 17 7 29.5 8.8 19.5Z" fill="#fff0ae" />
        <path d="M16 17 23.2 19.5 30.5 12.5ZM16 17V24.8L7 29.5ZM16 17 25 29.5 23.2 19.5Z" fill="#e59226" />
      </svg>
    ))}
  </div>;
}

function ReviewCard({ review, rank, duplicate = false, list = false, onRead, onLeave }: {
  review: ReviewPick;
  rank: number;
  duplicate?: boolean;
  list?: boolean;
  onRead?: () => void;
  onLeave?: () => void;
}) {
  return (
    <figure id={list ? review.id : undefined} className={s.card}
      onFocus={event => {
        if (!duplicate && event.target.matches(":focus-visible")) onRead?.();
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) onLeave?.();
      }}>
      <div className={s.cardTop}>
        <span className={s.rank}><span className="sr">हमारी पसंद में स्थान </span>{String(rank).padStart(2, "0")}</span>
        <Stars count={review.stars} />
      </div>
      <blockquote dir="auto" lang="en">{review.comment}</blockquote>
      <figcaption>
        <a data-google-review="read" className={s.reviewer} href={review.url} target="_blank" rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : 0} aria-label={review.name + " · Google Maps खोलें"}>
          <span className={s.avatar} aria-hidden="true">{review.name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase()}</span>
          {review.name}
          <span className={s.arrow} aria-hidden="true"><IconArrow size={16} /></span>
        </a>
        <ReviewShare review={review} duplicate={duplicate} />
      </figcaption>
    </figure>
  );
}

export function ReviewSlides({ page = false }: { page?: boolean }) {
  const [list, setList] = useState(page);
  const [mapOpen, setMapOpen] = useState(false);
  const [topic, setTopic] = useState<Topic>("सभी");
  const picks = page ? ordered : featured;
  const total = picks.length;
  const matches = topic === "सभी" ? picks : picks.filter(item => item.labels.includes(topic));
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const fallback = useRef(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [allowed, setAllowed] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reading, setReading] = useState(false);
  const [hovering, setHovering] = useState(false);
  const playing = choice ?? allowed;
  const running = !list && visible && playing && !reading && !hovering;

  useEffect(() => {
    const element = track.current;
    if (list || !element || total < 2) return;
    // Two equal-width groups, including the spacing at the join, form one seamless loop.
    const player = element.animate?.(
      [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(-50%,0,0)" }],
      { duration: total * cardTime, iterations: Infinity, easing: "linear" }
    );
    player?.pause();
    if (player) player.currentTime = cardStart(0, total) * cardTime;
    animation.current = player ?? null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setAllowed(!reduced.matches && document.documentElement.dataset.festivalMotion !== "paused");
      setChoice(value => value === false ? false : null);
    };
    let inView = typeof IntersectionObserver === "undefined";
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = inView ? null : new IntersectionObserver(entries => {
      inView = entries[entries.length - 1].isIntersecting;
      syncVisibility();
    });
    observer?.observe(element.parentElement ?? element);
    syncMotion();
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("mw-festival-motion", syncMotion);
    reduced.addEventListener("change", syncMotion);
    return () => {
      observer?.disconnect();
      player?.cancel();
      animation.current = null;
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("mw-festival-motion", syncMotion);
      reduced.removeEventListener("change", syncMotion);
    };
  }, [list, total]);

  useEffect(() => {
    if (running) animation.current?.play();
    else animation.current?.pause();
  }, [running]);

  function align(index: number, keyboard = false) {
    const position = keyboard && index === 0 ? 0 : cardStart(index, total);
    if (animation.current) animation.current.currentTime = position * cardTime;
    else if (track.current) {
      fallback.current = index;
      track.current.style.transform = "translateX(" + (-50 * position / total) + "%)";
    }
  }

  function move(step: number) {
    const position = animation.current ? Number(animation.current.currentTime) / cardTime + inset : fallback.current;
    align(Math.round(position) + step);
  }

  if (!total) return null;
  const { average, count, asOf, url } = googleRating;
  // The existing privacy notice promises that Maps contacts Google only on request.
  const map = <div className={s.map}>
    <button className={s.back} type="button" aria-expanded={mapOpen} aria-controls="store-review-map" onClick={() => setMapOpen(!mapOpen)}>
      <IconPin />{mapOpen ? "Map बंद करें" : "यहीं Google Map देखें"}
    </button>
    <div id="store-review-map" hidden={!mapOpen}>
      {mapOpen && <iframe src={shopMapEmbedUrl} title={shop.name + ", " + shop.address.city + " · Google Maps"}
        width="600" height="360" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
    </div>
  </div>;
  return <section id="google-reviews" className={s.shell} aria-labelledby="reviews-heading"
    data-motion="off" data-running={running} onKeyDown={event => {
      if (list || event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLAnchorElement || (event.target instanceof Element && event.target.closest("[data-places]"))) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <header className={s.summary}>
      <div className={s.intro}>
        <p className={s.eyebrow}>Mobile World · Faridabad</p>
        {page ? <h1 id="reviews-heading">Google Reviews <em>और Ratings</em></h1>
          : <h2 id="reviews-heading">आपके शब्दों में <em>Mobile World</em></h2>}
      </div>
      <div className={s.rating}>
        <strong>{average}<span>/5</span></strong>
        <div>Google पर कुल <b>{new Intl.NumberFormat("en-IN").format(count)}</b> Reviews
          <small>{asOf} तक की Rating</small>
        </div>
      </div>
      <div className={s.actions}>
        <a className={s.open} data-google-review="write" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">Google पर Review लिखें <span aria-hidden="true"><IconArrow size={16} /></span></a>
        <a data-google-review="read" className={s.back} href={url} target="_blank" rel="noopener noreferrer">सभी Google Reviews <span aria-hidden="true"><IconArrow size={16} /></span></a>
      </div>
    </header>
    {page && <div className={s.google}>
      <p>ताज़ा Reviews के लिए <a href={url} target="_blank" rel="noopener noreferrer" data-google-review="read">Google Maps खोलें</a> और Sort में <strong>सबसे नए</strong> चुनें।</p>
      {map}
    </div>}
    <GoogleReviews />
    <div className={s.selection}>
      {page ? <h2>{total} चुने हुए Reviews</h2> : <h3>{total} चुने हुए Reviews</h3>}
      <p>पहले ज़्यादा Stars वाले Reviews। बराबर Rating पर हमने Model, Team या Deal की जानकारी को प्राथमिकता दी है।</p>
    </div>
    <div className={s.toolbar}>
      <div className={s.views}>
        {!page && (
          <Link className={s.back} href="/reviews">Reviews और Ratings <IconArrow size={16} /></Link>
        )}
        <button type="button" className={s.open} data-view-toggle="" onClick={() => {
          setHovering(false);
          setReading(false);
          setTopic("सभी");
          setList(!list);
        }}>
          {list ? <><IconPlay /> Slider में देखें</> : <><IconList /> List में पढ़ें</>}
        </button>
      </div>
      <ReviewShare />
    </div>
    {list ? (
      <>
        <div className={s.filters} role="group" aria-label="विषय से Reviews चुनें">
          {topics.map(label => {
            const size = label === "सभी" ? total : picks.filter(item => item.labels.includes(label)).length;
            return size > 0 && <button key={label} type="button" aria-pressed={topic === label} onClick={() => setTopic(label)}>
              {label} <span>{size}</span>
            </button>;
          })}
          <span role="status" className="sr">{matches.length} Reviews दिख रहे हैं</span>
        </div>
        <div className={s.list}>
          {matches.map(({ review, rank }) => <ReviewCard key={review.id} review={review} rank={rank} list />)}
        </div>
      </>
    ) : (
      <div className={s.viewport} dir="ltr"
        onPointerMove={event => { if (event.pointerType === "mouse") setHovering(true); }}
        onPointerLeave={() => setHovering(false)}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
        }}>
        <div ref={track} className={s.track} data-review-track="">
          {[0, 1].map(copy => <div key={copy} className={s.group} data-review-group="" aria-hidden={copy === 1}>
            {picks.map(({ review, rank }, i) => (
              <ReviewCard key={review.id} review={review} rank={rank} duplicate={copy === 1}
                onRead={() => {
                  animation.current?.pause();
                  setReading(true);
                  align(i, true);
                }}
                onLeave={() => setReading(false)} />
            ))}
          </div>)}
        </div>
      </div>
    )}
    <div className={s.bottom}>
      <a data-google-review="read" href={url} className={s.all} target="_blank" rel="noopener noreferrer">Google पर सभी Reviews देखें <span aria-hidden="true"><IconArrow size={16} /></span></a>
      {list && <a href="#google-reviews" className={s.back}>ऊपर जाएँ <span aria-hidden="true" className={s.up}><IconArrow size={16} /></span></a>}
      {!list && total > 1 && <div className={s.controls}>
        <button type="button" aria-label="पिछला Review" onClick={() => move(-1)}><IconChevL /></button>
        <button type="button" className={s.toggle} aria-label={playing ? "Reviews रोकें" : "Reviews चलाएँ"}
          onClick={() => {
            if (playing) {
              animation.current?.pause();
              move(0);
            }
            setChoice(!playing);
          }}>
          {playing ? <IconPause /> : <IconPlay />}
        </button>
        <button type="button" aria-label="अगला Review" onClick={() => move(1)}><IconChevR /></button>
      </div>}
    </div>
    {!page && map}
  </section>;
}
