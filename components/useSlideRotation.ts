'use client';

import { useEffect, useRef, useState } from 'react';

/** Keep the local play preference separate from temporary visibility and motion constraints. */
export function useSlideRotation(count: number, duration: number) {
  const stage = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState({ index: 0, previous: -1 });
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(true);
  const running = playing && visible && allowed && count > 1;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => {
      setAllowed(!reduced.matches && document.documentElement.dataset.festivalMotion !== 'paused');
      // A keyboard user following a product link must not lose their focus target.
      setVisible(inView && !document.hidden && !element.querySelector('a:focus-visible'));
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    element.addEventListener('focusin', sync);
    element.addEventListener('focusout', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('mw-festival-motion', sync);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      element.removeEventListener('focusin', sync);
      element.removeEventListener('focusout', sync);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('mw-festival-motion', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setSlide(({index}) => ({ index: (index + 1) % count, previous: index }));
    }, duration);
    return () => window.clearTimeout(timer);
  }, [count, duration, running, slide]);

  // Starting a fresh interval after every manual pick gives the new slide its full time.
  function choose(next: number) {
    setSlide(({index}) => ({ index: (next + count) % count, previous: index }));
  }

  return { ...slide, stage, choose, running, allowed, playing, toggle: () => setPlaying(v => !v) };
}
