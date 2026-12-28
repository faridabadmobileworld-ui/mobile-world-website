"use client";

import { useRef, type ReactNode } from "react";
import s from "./VivoTribute.module.css";

type Moment = { time: number; stamp: string; label: string };
export function BirthdayRecording({ src, poster, moments, children }: {
  src: string; poster: string; moments: Moment[]; children: ReactNode;
}) {
  const recording = useRef<HTMLVideoElement>(null);
  function playAt(time: number) {
    const player = recording.current;
    if (!player) return;
    // The browser retains the initial seek even when preload="none".
    player.currentTime = time;
    void player.play().catch(() => player.focus({ preventScroll: true }));
    const rect = player.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) player.scrollIntoView({ block: "center" });
  }

  return <div className={s.stage}>
    {children}
    <video ref={recording} className={s.player} controls playsInline preload="none"
      aria-label="Tarun भैया के जन्मदिन पर vivo के Team Leader का गाना" width={480} height={854}
      src={src} poster={poster}>
      <a href={src}>Birthday Video खोलें</a>
    </video>
    <div className={s.moments} data-tribute-chapters="">
      <p>इन पलों से Video चलाएँ</p>
      {moments.map(m => <button type="button" key={m.time} onClick={() => playAt(m.time)}>
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M3 1.8v12.4L14 8z"/></svg>
        <span>{m.stamp}</span>{m.label}
      </button>)}
    </div>
  </div>;
}
