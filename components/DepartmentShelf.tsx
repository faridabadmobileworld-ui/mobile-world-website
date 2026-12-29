"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { IconChevL, IconChevR } from "./Icons";

export function DepartmentShelf({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const start = el.scrollLeft <= 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", sync);
    };
  }, []);
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.festivalMotion === "paused";
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduce ? "instant" : "smooth" });
  };
  return (
    <div className="mw-shelf">
      <div className="shopping-category-grid" ref={track}>{children}</div>
      <button type="button" className="mw-prev" disabled={edges.start} aria-label="पिछली Categories" onClick={() => move(-1)}><IconChevL /></button>
      <button type="button" className="mw-next" disabled={edges.end} aria-label="अगली Categories" onClick={() => move(1)}><IconChevR /></button>
    </div>
  );
}
