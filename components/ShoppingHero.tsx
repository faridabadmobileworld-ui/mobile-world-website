"use client";

import { MotionHeading } from "@/components/MotionHeading";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSlideRotation } from "./useSlideRotation";
import { shoppingSlides, slideEnquiry } from "@/data/storefront";
import { ShopIcon } from "./commerce/ShopIcon";
import { IconArrow, IconChevL, IconChevR, IconPause, IconPlay, IconWhatsApp } from "./Icons";

export function ShoppingHero({ hiddenCampaigns = [] }: { hiddenCampaigns?: string[] }) {
  const slides = shoppingSlides.filter(slide => !hiddenCampaigns.includes(slide.id));
  const { index, previous, stage, playing, running, allowed, choose, toggle } = useSlideRotation(slides.length, 7000);
  const tabs = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Keep the active label in the local scroll area without moving the page.
  useEffect(() => {
    const row = tabs.current;
    const item = row?.children.item(index);
    if (!row || !item) return;
    const frame = row.getBoundingClientRect(), label = item.getBoundingClientRect();
    if (label.left < frame.left || label.right > frame.right) {
      row.scrollBy({ left: (label.left + label.right - frame.left - frame.right) / 2 });
    }
  }, [index]);

  return (
    <section id="store-specials" className="campaign-hero" aria-label="Mobile World के प्रोडक्ट और खरीदारी की सुविधाएँ" aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") { event.preventDefault(); choose(index + 1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); choose(index - 1); }
      }}
      onTouchStart={({ target, touches }) => {
        touch.current = touches.length === 1 && (target as Element).closest(".campaign-stage")
          ? { x: touches[0].clientX, y: touches[0].clientY } : null;
      }}
      onTouchEnd={(event) => {
        if (!touch.current || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }} onTouchCancel={() => { touch.current = null; }}>
      <div ref={stage} className="campaign-stage" data-rotating={running} aria-live={running ? "off" : "polite"}>
        {slides.map((slide, n) => (
          <div className={`campaign-slide campaign-${slide.theme}${index === n ? " is-active" : ""}`}
            key={slide.id} id={`campaign-slide-${n}`} role="group" aria-roledescription="slide"
            aria-label={`${n + 1} / ${slides.length}: ${slide.label}`}
            data-outgoing={previous === n && index !== n} aria-hidden={index !== n} inert={index !== n}>
            <div className="campaign-art">
              {/* Keep the outgoing frame through the crossfade and warm just one image ahead. */}
              {(index === n || previous === n || (running && n === (index + 1) % slides.length)) &&
                <Image src={slide.image} alt={slide.alt} fill fetchPriority={index === n ? "auto" : "low"}
                sizes={slide.theme === "wedding" ? "100vw" : "(max-width:767px) 160vw, 100vw"} loading="lazy" />}
            </div>
            {slide.theme === "wedding" ? <>
              <div className="wedding-hero-title">
                <h2 lang="en">{slide.heading}</h2>
                <span lang="en">{slide.eyebrow}</span>
              </div>
              <div className="wedding-hero-details">
                <p>{slide.body}</p>
                <a className="wedding-offer-link" href={slide.href} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp /> {slide.cta}
                </a>
              </div>
            </> : <div className="campaign-inner">
              <div className="campaign-copy">
                <p className="campaign-eyebrow">{slide.eyebrow}</p>
                <MotionHeading as="h2" aria-label={slide.heading.replace(/\n/g, ' ')}>{slide.heading.split("\n").map((line) => <span key={line}>{line}</span>)}</MotionHeading>
                <p className="campaign-description">{slide.body}</p>
                <div className="campaign-actions">
                  <Link className="shopping-primary" href={slide.href}>{slide.cta}<IconArrow /></Link>
                  <a className="shopping-secondary" href={slideEnquiry(slide.topic)} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp /> WhatsApp पर पूछिए
                  </a>
                </div>
                {slide.detail && <p className="campaign-note">{slide.detail}</p>}
              </div>
            </div>}
          </div>
        ))}
      </div>
      <nav className="wedding-services" aria-label="दुकान पर खरीदारी की सुविधाएँ">
        <Link href="/terms#delivery"><ShopIcon name="truck" /><span>सामान भिजवाना<small>व्यवस्था और खर्च</small></span></Link>
        <Link href="/finance"><ShopIcon name="tune" /><span>EMI विकल्प<small>योजना और शर्तें</small></span></Link>
        <Link href="/posts/phone-exchange-guide"><ShopIcon name="phone" /><span>Phone exchange<small>प्रक्रिया समझिए</small></span></Link>
        <Link href="/about"><ShopIcon name="store" /><span>Mobile World<small>2016 से</small></span></Link>
      </nav>
      <div className="campaign-controls wrap">
        <div ref={tabs} className="campaign-tabs" role="group" aria-label="Campaign चुनिए">
          {slides.map((slide, n) => (
            <button type="button" key={slide.id} className={index === n ? "is-active" : ""}
              aria-controls={`campaign-slide-${n}`} aria-pressed={index === n}
              onClick={() => choose(n)}><span aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>{slide.label}</button>
          ))}
        </div>
        <div className="campaign-arrows">
          <span className="campaign-count" aria-hidden="true">{index + 1} / {slides.length}</span>
          <button type="button" className="campaign-play" disabled={!allowed} onClick={toggle}
            aria-label={allowed && playing ? "Slides रोकिए" : "Slides चलाइए"} aria-pressed={allowed && playing} title={allowed && playing ? "Slides रोकिए" : "Slides चलाइए"}>
            {allowed && playing ? <IconPause /> : <IconPlay />}
          </button>
          <button type="button" onClick={() => choose(index - 1)} aria-label="पिछली slide" title="पिछली slide"><IconChevL /></button>
          <button type="button" onClick={() => choose(index + 1)} aria-label="अगली slide" title="अगली slide"><IconChevR /></button>
        </div>
      </div>
    </section>
  );
}
