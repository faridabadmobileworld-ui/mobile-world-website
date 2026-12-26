'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { drawXiaomi17T, finishes, type Finish } from './xiaomi17tGeometry';
import styles from './Xiaomi17TViewer.module.css';

const views = [
  { name: 'Back', yaw: 0 },
  { name: 'Buttons', yaw: 90 },
  { name: 'Front', yaw: 180 },
  { name: 'Side', yaw: 270 },
];
const colors = Object.keys(finishes) as Finish[];
const wrap = (angle: number) => ((angle % 360) + 360) % 360;
const shortest = (angle: number) => wrap(angle + 180) - 180;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.dataset.festivalMotion === 'paused';

export default function Xiaomi17TViewer({ id }: { id: string }) {
  const infoId = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const drag = useRef<{ id: number; start: number; angle: number; width: number } | null>(null);
  const [angle, setAngle] = useState(30);
  const [finish, setFinish] = useState<Finish>('Violet');
  const [motion, setMotion] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const ready = Boolean(size.width && size.height) && !unavailable;
  const nearest = views[Math.round(wrap(angle) / 90) % 4];

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const cancel = () => cancelAnimationFrame(frame.current);
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      cancel();
      setMotion(!reduceMotion());
    };
    const fit = () => {
      if (typeof node.getContext('2d')?.roundRect !== 'function') {
        setUnavailable(true);
        return;
      }
      setMotion(!reduceMotion());
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      setSize({ width: Math.round(node.clientWidth * dpr), height: Math.round(node.clientHeight * dpr) });
    };
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    if (resize) resize.observe(node);
    else frame.current = requestAnimationFrame(fit);
    pref.addEventListener('change', updateMotion);
    window.addEventListener('mw-festival-motion', updateMotion);
    return () => {
      cancel();
      resize?.disconnect();
      pref.removeEventListener('change', updateMotion);
      window.removeEventListener('mw-festival-motion', updateMotion);
    };
  }, []);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (ready && ctx) drawXiaomi17T(ctx, angle, finish);
  }, [size, angle, finish, ready]);

  function turnTo(target: number, fullTurn = false) {
    cancelAnimationFrame(frame.current);
    const delta = fullTurn ? 360 : shortest(target - angle);
    if (reduceMotion() || Math.abs(delta) < 2) {
      setAngle(target);
      return;
    }
    let start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      const t = Math.min(1, Math.max(0, time - start) / (fullTurn ? 2350 : 440));
      const step = fullTurn ? t * t * (3 - 2 * t) : 1 - (1 - t) ** 3;
      setAngle(t === 1 ? target : wrap(Math.round(angle + delta * step)));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  function beginDrag(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary || e.button !== 0 || !ready) return;
    cancelAnimationFrame(frame.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, start: e.clientX, angle, width: e.currentTarget.clientWidth };
  }

  function move(e: PointerEvent<HTMLCanvasElement>) {
    const stroke = drag.current;
    if (!stroke || stroke.id !== e.pointerId) return;
    const next = Math.round(stroke.angle + (e.clientX - stroke.start) * 360 / stroke.width);
    setAngle(wrap(next));
  }

  return (
    <section id={id} className={styles.viewer} data-motion="off"
      aria-label="Xiaomi 17T को 3D में घुमाकर देखिए">
      <div className={styles.studio} data-colour={finish}>
        <div className={styles.orbit} aria-hidden="true">
          <i style={{ transform: `rotate(${angle}deg)` }} />
        </div>
        <canvas className={styles.phone} aria-hidden="true" ref={canvas}
          width={size.width} height={size.height}
          onPointerDown={beginDrag} onPointerMove={move}
          onLostPointerCapture={() => { drag.current = null; }} />
        {motion && ready && (
          <button type="button" className={styles.turn} aria-label="Phone को पूरा 360° घुमाएँ"
            onClick={() => turnTo(angle, true)}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19.7 8A9 9 0 1 0 21 14M20 3v5h-5" />
            </svg>
            360°
          </button>
        )}
        <span className={styles.angle} aria-hidden="true">{angle}°</span>
        {unavailable && <span className={styles.wait}>इस browser में 3D उपलब्ध नहीं है। नीचे Photo देखिए।</span>}
        <noscript><span className={styles.wait}>3D के लिए JavaScript चालू कीजिए या नीचे Photo देखिए।</span></noscript>
      </div>
      <div className={styles.tools}>
        <span className={styles.label}>360° · 3D Preview</span>
        <div className={styles.title}>Xiaomi 17T</div>
        <div id={infoId}>Phone को दाएँ या बाएँ खींचिए। नीचे slider से भी घुमा सकते हैं।</div>
        <input type="range" min="0" max="360" value={angle} disabled={!ready}
          aria-label="Phone को घुमाएँ" aria-describedby={infoId} aria-valuetext={`${angle}°, ${nearest.name} की ओर`}
          onChange={event => {
            cancelAnimationFrame(frame.current);
            setAngle(Number(event.currentTarget.value));
          }} />
        <div className={styles.views} role="group" aria-label="सीधे इस angle से देखिए">
          {views.map(({ name, yaw }) => (
            <button key={yaw} type="button" disabled={!ready} aria-pressed={wrap(angle) === yaw}
              onClick={() => turnTo(yaw)}>{name}</button>
          ))}
        </div>
        <div className={styles.swatches} role="group" aria-label="Preview का Colour चुनें">
          {colors.map(color => (
            <button key={color} type="button" disabled={!ready} aria-label={color}
              aria-pressed={finish === color} onClick={() => setFinish(color)}>
              <i style={{ background: `linear-gradient(140deg, ${finishes[color].high}, ${finishes[color].mid} 60%, ${finishes[color].low})` }} />
            </button>
          ))}
          <span aria-hidden="true">{finish}</span>
        </div>
        <div className={styles.note}>
          यह एक 3D illustration है। असली Colour और बारीक details अलग हो सकती हैं।{' '}
          <a href="/images/xiaomi-17t-official-colours.png">Xiaomi की Photo देखिए</a>
        </div>
      </div>
    </section>
  );
}
