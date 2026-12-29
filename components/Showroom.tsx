"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { IconArrow, IconChevL, IconChevR } from "./Icons";

type Department = { slug: string; label: string; image: string; heading: string; href: string; tip: string };

// This selector previews the buying guide, independently of the catalogue's search filters.
export function Showroom({ departments }: { departments: Department[] }) {
  const [index, setIndex] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const active = departments[index];
  if (!active) return null;
  function choose(next: number) {
    const i = (next + departments.length) % departments.length;
    setIndex(i);
    const row = rail.current;
    const tile = row?.children.item(i);
    if (!row || !tile) return;
    const rect = tile.getBoundingClientRect();
    const frame = row.getBoundingClientRect();
    if (rect.left < frame.left || rect.right > frame.right) {
      row.scrollLeft += rect.left - frame.left + (rect.width - frame.width) / 2;
    }
  }
  return <section className="sr-room" aria-label="Product की Category चुनिए">
    <div className="sr-stage" id="department-preview">
      <div className="sr-stage-copy">
        <div className="sr-category-count"><span>{String(index + 1).padStart(2, "0")} / {departments.length}</span> {active.label}</div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{active.heading}</h2>
          <p>{active.tip}</p>
        </div>
        <div className="sr-actions">
          <Link href={active.href} prefetch={false}>{active.label} देखिए <IconArrow size={18}/></Link>
          <div>
            <button type="button" aria-controls="department-preview" onClick={() => choose(index-1)} aria-label="पिछली Category"><IconChevL /></button>
            <button type="button" aria-controls="department-preview" onClick={() => choose(index+1)} aria-label="अगली Category"><IconChevR /></button>
          </div>
        </div>
      </div>
      <Link className="sr-stage-photo" href={active.href} prefetch={false} aria-label={active.label + " की जानकारी"} tabIndex={-1}>
        <Image key={active.slug} src={active.image} alt="" width={900} height={650} loading="eager" sizes="(max-width: 700px) 88vw, (max-width: 1420px) 47vw, 640px"/>
      </Link>
    </div>
    <div className="sr-rail" ref={rail} role="group" aria-label="सभी Categories">
      {departments.map((entry,i) => <button type="button" key={entry.slug} aria-pressed={index===i}
        aria-controls="department-preview" onClick={() => choose(i)}>
        <Image src={entry.image} alt="" width={96} height={68} sizes="70px"/>
        {entry.label}
      </button>)}
    </div>
  </section>;
}
