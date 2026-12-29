"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Journey.module.css";

const chapters = [
  {
    year: "1973", title: "एक छोटी सी दुकान",
    text: "स्व. श्री बाबू लाल जी ने Aggarwal Kiryana Store से हमारे परिवार के business की नींव रखी।",
    src: "/journey/era-1973.jpg",
    alt: "किराने की दुकान के काउंटर और सामने रखे मर्तबानों का चित्रण",
  },
  {
    year: "1996", title: "पिताजी के साथ",
    text: "Tarun Gupta जी ने अपने आदरणीय पिताजी के साथ इस business को सँभाला और आगे बढ़ाया।",
    src: "/journey/era-2006.jpg",
    alt: "साथ बैठकर दुकान का हिसाब देखते पिता और बेटे का चित्रण",
  },
  {
    year: "2006", title: "अब मोबाइल रिचार्ज भी",
    text: "ज़रूरतें बदलीं और हमारा सफ़र Aggarwal Kiryana & Communication के रूप में आगे बढ़ा।",
    src: "/journey/era-2006.jpg",
    alt: "Aggarwal Kiryana & Communication पर मोबाइल रिचार्ज की सुविधा का चित्रण",
  },
  {
    year: "आज", title: "आपकी अपनी Mobile World",
    text: "आपने वर्षों से हम पर भरोसा बनाए रखा और Mobile World को अपने परिवार का हिस्सा माना। आपका दिल से धन्यवाद।",
    src: "/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp",
    alt: "जवाहर कॉलोनी, फ़रीदाबाद में Mobile World की दुकान",
  },
];

const last = chapters.length - 1;

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = section.current!;
    const panel = stage.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let top = 0;
    let distance = 0;
    let previous = -1;

    function update() {
      frame = 0;
      if (!distance) return;
      const bounds = root.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) return;
      const progress = Math.max(0, Math.min(1, (top - bounds.top) / distance));
      panel.style.setProperty("--travel", progress.toFixed(4));
      const current = Math.round(progress * last);
      if (previous !== current) {
        previous = current;
        setIndex(current);
      }
    }

    function requestUpdate() {
      if (distance && !frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      const enabled = !reduced.matches && document.documentElement.dataset.festivalMotion !== "paused";
      root.dataset.motionEnabled = String(enabled);
      // If the copy no longer fits (large text or a short screen), use manual navigation.
      top = parseFloat(getComputedStyle(panel).top);
      const fits = panel.offsetHeight + top + (innerWidth < 1000 ? 72 : 0) <= innerHeight;
      root.dataset.pinned = String(enabled && fits);
      distance = enabled && fits ? root.offsetHeight - panel.offsetHeight : 0;
      if (!distance) panel.style.removeProperty("--travel");
      requestUpdate();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    measure();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("mw-festival-motion", measure);
    reduced.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", measure);
      window.removeEventListener("mw-festival-motion", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", requestUpdate);
    };
  }, []);

  function choose(next: number) {
    if (next < 0 || next > last) return;
    setIndex(next);
    const root = section.current!;
    const panel = stage.current!;
    // Within the pinned section only, keep the physical scroll position in sync.
    if (root.dataset.pinned !== "true") return;
    const top = parseFloat(getComputedStyle(panel).top);
    const offset = top - root.getBoundingClientRect().top;
    const distance = root.offsetHeight - panel.offsetHeight;
    if (offset >= -1 && offset <= distance + 1) {
      window.scrollBy({ top: distance * next / last - offset, behavior: "instant" });
    }
  }

  return (
    <section className={s.journey} ref={section} aria-labelledby="journey-title" data-motion="off">
      <div ref={stage} className={s.stage}>
        <div className={s.inside}>
          <div className={s.heading}>
            <h2 id="journey-title">Mobile World <span>का सफ़र</span></h2>
            <Link href="/about">पूरी कहानी पढ़िए <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" /></svg></Link>
          </div>
          <div className={s.scene}>
            <div className={s.camera}
              onTouchStart={event => {
                const point = event.touches[0];
                touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
              }}
              onTouchCancel={() => { touch.current = null; }}
              onTouchEnd={event => {
                const start = touch.current;
                if (!start) return;
                touch.current = null;
                const end = event.changedTouches[0];
                const dx = end.clientX - start.x;
                if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - start.y) * 1.6)) {
                  choose(index + (dx < 0 ? 1 : -1));
                }
              }}
            >
              <div className={s.film}>
                <div className={s.frame}>
                  {chapters.map(({ year, src, alt }, i) => (
                    <div key={year} data-year={year} className={s.shot} aria-hidden={i !== index}>
                      <Image src={src} fill unoptimized alt={alt} draggable={false} />
                    </div>
                  ))}
                </div>
                <span aria-hidden="true" className={s.counter}>{index < 3 ? "चित्रण" : "Mobile World"}&nbsp; / &nbsp;0{index + 1}</span>
              </div>
            </div>
            <div className={s.copy}>
              {chapters.map(({ year, title, text }, i) => (
                <div key={year} className={s.chapter} aria-hidden={i !== index}>
                  <div className={s.year} lang={i === last ? "hi" : "en"}>{year}</div>
                  <h3>{title}</h3>
                  <p id={"journey-description-" + i}>{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={s.timeline} role="group" aria-label="हमारे सफ़र का पड़ाव चुनिए">
            {chapters.map(({ year, title }, i) => (
              <button key={year} type="button" aria-label={year + " · " + title}
                aria-describedby={"journey-description-" + i} aria-pressed={index === i} onClick={() => choose(i)}>{year}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
