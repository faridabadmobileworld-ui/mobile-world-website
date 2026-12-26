'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { useSlideRotation } from './useSlideRotation';
import { IconArrow, IconChevL, IconChevR, IconPause, IconPlay, IconWhatsApp } from './Icons';

type Model = {
  slug: string; name: string; highlight: string; image: string; imageAlt: string;
  camera: string; battery: string; enquiry: string;
};
type Props = { belowGreeting?: boolean; models: Model[] } & (
  | { store: string; location: string; date?: never; dateLabel?: never }
  | { store?: never; location?: never; date: string; dateLabel: string }
);

export function SeriesShowcase({ models, store, location, date, dateLabel, belowGreeting }: Props) {
  const { index: choice, stage, choose, playing, running, toggle } = useSlideRotation(models.length, 4500);
  const start = useRef<{ x: number; y: number } | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const pick = (index: number, focus = false) => {
    const next = (index + models.length) % models.length;
    choose(next);
    if (focus) controls.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
  };

  return <div className="wrap series" data-motion="off" data-tone={choice}>
    <div ref={stage} className="series-stage" data-rotating={running} role="group" aria-label={date ? 'Redmi Note 14 Series' : 'चुनिंदा models'}
      onTouchStart={event => {
        const point = event.touches[0];
        start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={event => {
        const origin = start.current, point = event.changedTouches[0];
        start.current = null;
        if (!origin || !point) return;
        const dx = point.clientX - origin.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(point.clientY - origin.y)) pick(choice + (dx > 0 ? -1 : 1));
      }}>
      {date ? <h2 lang="en" className="series-place gold-title">Old is Gold</h2> :
      <h1 className="series-place">{store} <span>·</span> {location}<span className="sr"> में मोबाइल और इलेक्ट्रॉनिक्स की दुकान</span></h1>}
      {models.map((model, i) => {
        const active = choice === i;
        const prefix = date ? 'Redmi Note 14' : model.name.split(' ')[0];
        const suffix = model.name.slice(prefix.length + 1);
        const Heading = date ? 'h3' : 'h2';
        const route = '/phones/' + model.slug;
        return <div key={model.slug} className="series-panel" id={'series-' + model.slug}
          role="tabpanel" aria-labelledby={'choose-' + model.slug} aria-hidden={!active} inert={!active}>
          <div className="series-copy">
            <Heading lang="en">{prefix} <span>{suffix}</span></Heading>
            <p className="series-highlight">{model.highlight}</p>
            <p className="series-facts">{model.camera.split(' · ')[0]} <span>·</span> {model.battery}</p>
          </div>
          <Link className="series-visual" href={route} aria-label={model.name + ' की पूरी जानकारी'} tabIndex={-1}>
            <Image src={model.image} alt={model.imageAlt} width={640} height={640} sizes="(max-width: 759px) 64vw, (max-width: 1200px) 38vw, 440px"
              loading={i === 0 && !belowGreeting ? 'eager' : 'lazy'} fetchPriority={i === 0 && !belowGreeting ? 'high' : undefined}/>
          </Link>
          <div className="series-actions">
            <Link href={route} className="series-detail" aria-label={model.name + " की specifications देखिए"}>Model देखिए <IconArrow size={17}/></Link>
            <a href={model.enquiry} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> दाम पूछिए</a>
          </div>
        </div>;
      })}
      {models.length > 1 && <>
      <button type="button" className="series-play" onClick={toggle}
        aria-pressed={playing} aria-label={playing ? 'Phone की slide रोकें' : 'Phone की slide चलाएँ'}>
        {playing ? <IconPause /> : <IconPlay />}
      </button>
      <div className="series-switch">
        <button type="button" onClick={() => pick(choice - 1)} aria-label="पिछला Phone"><IconChevL /></button>
        <span aria-hidden="true">0{choice + 1} <i/> 0{models.length}</span>
        <button type="button" onClick={() => pick(choice + 1)} aria-label="अगला Phone"><IconChevR /></button>
      </div>
      </>}
      <p className="series-date">{date ? <>Stock की आख़िरी पुष्टि · <time dateTime={date}>{dateLabel}</time></> : 'Battery की सामान्य क्षमता (typical)'}</p>
    </div>
    <div className="series-choices" ref={controls} role="tablist" aria-label={date ? 'Redmi Note 14 Series का model चुनिए' : 'Phone चुनिए'}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          document.getElementById('series-' + models[choice].slug)?.querySelector<HTMLAnchorElement>('.series-detail')?.focus();
          return;
        }
        const keys: Record<string, number> = { ArrowLeft: choice - 1, ArrowRight: choice + 1, Home: 0, End: models.length - 1 };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        pick(keys[event.key], true);
      }}>
      {models.map((model, i) => <button type="button" key={model.slug} role="tab" id={'choose-' + model.slug}
        aria-selected={choice === i} aria-controls={'series-' + model.slug} tabIndex={choice === i ? 0 : -1}
        onClick={() => pick(i)}>
        <Image src={model.image} alt="" width={64} height={64} sizes="64px" />
        <span><strong lang="en">{date ? <><span>Redmi </span>{model.name.slice(6)}</> : model.name}</strong><small>{model.highlight}</small></span>
      </button>)}
    </div>
    <span aria-live={running ? "off" : "polite"} className="sr">{models[choice].name} · {models[choice].highlight}</span>
  </div>;
}
