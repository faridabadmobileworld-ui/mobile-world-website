"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { IconArrow, IconChevL, IconChevR, IconPause, IconPlay } from "./Icons";
import { useSlideRotation } from "./useSlideRotation";
import s from "./DeviceRail.module.css";

type Phone = { name: string; slug: string; photo: string; alt: string; screen: string; refresh: string };

export function DeviceRail({ phones }: { phones: Phone[] }) {
  const touch = useRef<{x:number; y:number} | null>(null);
  const [reading, setReading] = useState(false);
  const { stage, index, running, playing, choose, toggle } = useSlideRotation(phones.length, 6000, reading);

  return <section id="device-picks" aria-labelledby="picks-title" aria-roledescription="स्लाइड शो" className={s.group}>
    <div ref={stage} onKeyDown={e => {
      if (e.altKey || e.ctrlKey || e.metaKey || !(e.target instanceof HTMLButtonElement)) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        choose(index + (e.key === "ArrowRight" ? 1 : -1));
      }
    }}>
      <div className={s.heading}>
        <div>
          <p className="shopping-overline">SELECTED MODELS</p>
          <h2 id="picks-title">क़रीब से देखिए ये Phones</h2>
        </div>
        {phones.length > 1 && <div className={s.buttons}>
          <button type="button" aria-label={playing ? "Phones की Slides रोकें" : "Phones की Slides चलाएँ"} onClick={toggle}>{playing ? <IconPause /> : <IconPlay />}</button>
          <button type="button" aria-label="पिछला Phone" onClick={() => choose(index - 1)}><IconChevL /></button>
          <button type="button" aria-label="अगला Phone" onClick={() => choose(index + 1)}><IconChevR /></button>
        </div>}
      </div>
      <div className={s.rail} aria-live={running ? "off" : "polite"}
        onPointerEnter={e => {if (e.pointerType === "mouse") setReading(true);}}
        onPointerLeave={e => {if (e.pointerType === "mouse") setReading(false);}}
        onTouchStart={e => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x:point.clientX, y:point.clientY } : null;
          setReading(true);
        }}
        onTouchCancel={() => {setReading(false); touch.current = null;}}
        onTouchEnd={e => {
          setReading(false);
          const origin = touch.current, end = e.changedTouches[0];
          touch.current = null;
          if (!origin || !end) return;
          const dx = end.clientX - origin.x;
          if (Math.abs(dx) > Math.max(42, Math.abs(end.clientY - origin.y) * 1.5)) choose(index + (dx > 0 ? -1 : 1));
        }}>
        {[...phones.slice(index), ...phones.slice(0, index)].map(phone => (
          <Link key={phone.slug} className={s.pick} href={"/phones/" + phone.slug} prefetch={false}>
            <Image src={phone.photo} alt={phone.alt} width={182} height={182} sizes="(max-width:760px) 34vw, 156px" />
            <div>
              <h3>{phone.name}</h3>
              <p>{phone.screen}<br />{phone.refresh}</p>
              <span>Model देखिए <IconArrow size={15} /></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>;
}
