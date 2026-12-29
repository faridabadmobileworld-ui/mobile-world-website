'use client';

import { useEffect, useRef, useState } from 'react';

/** Keep the local play preference separate from temporary visibility and motion constraints. */
export function useSlideRotation(count: number, duration: number, suspended = false, startIndex = 0, startPaused = false) {
  const stage = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState({ index: startIndex, previous: -1 });
  const [preference, setPreference] = useState<boolean | null>(startPaused ? false : null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(true);
  const playing = preference ?? allowed;
  const running = !suspended && playing && visible && count > 1;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => {
      // A keyboard user following a product link must not lose their focus target.
      setVisible(inView && !document.hidden && !element.querySelector('a:focus-visible'));
    };
    const motionChanged = () => {
      setAllowed(!reduced.matches && document.documentElement.dataset.festivalMotion !== 'paused');
      // Global changes clear explicit play, but keep a deliberate local pause.
      setPreference(current => current === false ? false : null);
    };
    const measure = () => {
      const rect = element.getBoundingClientRect();
      inView = rect.bottom > 0 && rect.top < window.innerHeight;
      sync();
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    });
    motionChanged();
    measure();
    if (observer) observer.observe(element);
    else {
      window.addEventListener('scroll', measure, { passive: true });
      window.addEventListener('resize', measure);
    }
    window.addEventListener('pageshow', measure);
    element.addEventListener('focusin', sync);
    element.addEventListener('focusout', sync);
    document.addEventListener('visibilitychange', measure);
    window.addEventListener('mw-festival-motion', motionChanged);
    reduced.addEventListener('change', motionChanged);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pageshow', measure);
      element.removeEventListener('focusin', sync);
      element.removeEventListener('focusout', sync);
      document.removeEventListener('visibilitychange', measure);
      window.removeEventListener('mw-festival-motion', motionChanged);
      reduced.removeEventListener('change', motionChanged);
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

  return { ...slide, stage, choose, running, playing, setPreference, toggle: () => setPreference(!playing) };
}
