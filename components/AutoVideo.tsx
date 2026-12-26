"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Article के ऊपर चलने वाली video — पहले सिर्फ़ तस्वीर, video बाद में।
 *
 * **क्यों बनी:** पहले यह सीधा `<video autoPlay preload="none">` था। `autoPlay`
 * लिखते ही browser `preload="none"` को अनदेखा कर देता है और page खुलते ही
 * पूरी file उतारने लगता है — Redmi वाले article पर वो **1.7 MB** थी, हर
 * visitor के लिए, 4G पर। और जाँच में वही download बीच में कटकर बार-बार
 * `reqfail` बनकर आ रहा था।
 *
 * अब वही तरीक़ा है जो "हमारा सफ़र" और header की video में है:
 * तस्वीर पहले दिखती है, video तभी माँगी जाती है जब वो हिस्सा पास आ जाए।
 *
 * ⚠️ चार बातें जो पहले टूट चुकी हैं — दोबारा मत तोड़िएगा:
 * 1. **`src` लिखने के बाद `load()` कभी मत बुलाइए** — `src` लिखते ही browser
 *    ख़ुद load शुरू कर देता है; `load()` उसी को रद्द कर देता है और वो request
 *    "aborted" गिनी जाती है।
 * 2. **Automatic `play()` भी `loadeddata` के अंदर** — `src` के तुरंत बाद बुलाने पर वही
 *    aborted वाली दिक़्क़त आती है।
 * 3. **छोटी screen पर हल्की file** — `srcSm`। बिना उसके phone पर पूरी बड़ी
 *    file उतरती है।
 * 4. **तस्वीर हटती नहीं, video उसके ऊपर आती है** — इसलिए डिब्बा कभी ख़ाली
 *    नहीं दिखता, न धीमे internet पर, न autoplay बंद होने पर।
 */
export function AutoVideo({
  src, srcSm, poster, alt, width, height,
}: {
  src: string;
  srcSm?: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const toggle = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const video = box.querySelector<HTMLVideoElement>(".av-v");
    if (!video) return;
    let requested = false;
    let nearby = !("IntersectionObserver" in window);
    let visible = nearby;
    let choice: "auto" | "pause" | "play" = "auto";
    let disposed = false;
    let timer = 0;
    const allowed = () => !disposed && (choice === "play" ||
      (choice === "auto" && !motion.matches && document.documentElement.dataset.festivalMotion !== "paused"));
    function fetchVideo() {
      timer = 0;
      if (!allowed() || requested || !nearby) return;
      requested = true;
      video!.preload = "auto";
      video!.src = (srcSm && matchMedia("(max-width: 860px)").matches) ? srcSm : src;
    }
    function sync() {
      if (!allowed() || document.hidden || !visible) video!.pause();
      else if (video!.paused && (video!.readyState >= 2 || choice === "play")) {
        void video!.play().then(() => {
          if (!allowed() || document.hidden || !visible) video!.pause();
        }).catch(() => { /* Poster remains available when autoplay is restricted. */ });
      }
      if (allowed() && nearby && !requested && !timer && document.readyState === 'complete') {
        timer = window.setTimeout(fetchVideo, 1200);
      }
    }
    toggle.current = () => {
      choice = video.paused ? "play" : "pause";
      // Explicit taps must call play() within the user gesture, even on iOS.
      if (choice === "play") {
        clearTimeout(timer);
        nearby = visible = true;
        fetchVideo();
      }
      sync();
    };
    const preference = () => {
      if (choice === "play") choice = "auto";
      sync();
    };
    const near = nearby ? null : new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      sync();
    }, { rootMargin: "200px 0px" });
    const view = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, { threshold: [0, 0.01] });
    near?.observe(box);
    view?.observe(box);
    if (!view) sync();
    video.addEventListener("loadeddata", sync);
    window.addEventListener('load', sync);
    window.addEventListener('mw-festival-motion', preference);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', preference);
    return () => {
      disposed = true; toggle.current = null; near?.disconnect(); view?.disconnect(); clearTimeout(timer); video.pause();
      video.removeEventListener('loadeddata', sync);
      window.removeEventListener('load', sync);
      window.removeEventListener('mw-festival-motion', preference);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', preference);
    };
  }, [src, srcSm]);

  return (
    <span className="av" ref={boxRef}>
      <Image className="ph-img" src={poster} alt={alt}
             width={width} height={height} priority
             sizes="(max-width:900px) 100vw, 900px" />
      <video className="av-v ph-img" loop muted playsInline preload="none"
             aria-hidden="true" tabIndex={-1}
             onPlaying={event => { event.currentTarget.parentElement?.classList.add("av-on"); setPlaying(true); }}
             onPause={() => setPlaying(false)}
             onError={event => { event.currentTarget.parentElement?.classList.remove("av-on"); setFailed(true); }} />
      {!failed && <button className="av-toggle" type="button" onClick={() => toggle.current?.()}
          aria-label={playing ? "Animation रोकें" : "Animation चलाएँ"}>
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M6 5h4v14H6zm8 0h4v14h-4z" : "M7 4v16l13-8z"} />
        </svg>
      </button>}
    </span>
  );
}
