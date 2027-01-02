'use client';

import { CompareLink } from '@/components/commerce/CompareLink';
import { rangeChoiceId, hotlineChoiceId } from '@/lib/compare/ids';
import { useState } from 'react';
import Image from 'next/image';
import { departmentMarks, phoneMarks } from '@/data/brand-marks';
import Link from 'next/link';
import { rangeHref, findRanges, type Range } from '@/data/departments';
import { shop } from '@/data/shop';
import { IconArrow, IconSearch, IconWhatsApp } from './Icons';
import './brand-ranges.css';

const paths: Record<string, string> = {
  'printers':'M6 8V3h12v5M6 17H3a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3M6 14h12v7H6zM5 11h1m3 6.5h6',
  'window-ac':'M2 5h20v14H2zM16 5v14M5 9h8m-8 3h8m-8 3h8m6-6v.5m0 4v1',
  'air-coolers':'M6 2h12a2 2 0 0 1 2 2v16H4V4a2 2 0 0 1 2-2M4 6h16M7 9h10M7 12h10M7 15h10M7 20v2m10-2v2M10 4h4',
  'fans':'M20 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 10c-3-2-2-6 0-6s2.6 3 0 6c3.5-1 6.4 2 5 3.5s-4.4.5-5-3.5c-.6 4-4 5-5 3.5S8 9 12 10M12 18v4m-5 0h10',
  'deep-freezers':'M2 5h20v4H2zM3 9v11h18V9M12 5v4m-3 3h6m2 5h1M6 20v1m12-1v1',
  'visi-coolers':'M5 2h14v20H5zM5 6h14M9 4h6M8 12h8M8 18h8M9 12V9m3 3V9m3 3V9M9 18v-3m3 3v-3m3 3v-3',
  'water-coolers':'M6 3h12a2 2 0 0 1 2 2v15H4V5a2 2 0 0 1 2-2M4 7h16M4 15h16M9 7v3h2v1m4-4v3h-1v1M8 17.5h8M6 20v2m12-2v2',
  'ups':'M4 5h16a2 2 0 0 1 2 2v11H2V7a2 2 0 0 1 2-2M5 12h2c1-7 3-7 4 0s3 6 4 0h1m3-4v1.5M5 18v2m14-2v2',
  'stabilizers':'M2 6h20v13H2zM5 14a5 5 0 0 1 10 0M10 14l2-3m6-1h1m-1 4h1M6 19v1m12-1v1',
  'chimneys':'M9 3h6v6l7 5v2H2v-2l7-5V3M9 9h6m-8 4h10M8 19l-1 2m5-2v2m4-2 1 2',
  'choppers':'M3 9h18l-2 9a3 3 0 0 1-3 2H8a3 3 0 0 1-3-2zM3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2M8 5V3h8v2M12 9v8m0-4h5m-5 3H8',
  'coffee-makers':'M5 21V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v4H5M3 21h17M13 9v2m-4 3h8v2a4 4 0 0 1-8 0zM17 14h2a2 2 0 1 1 0 4h-2M8 6h1m3 0h1',
  'blenders':'M10 2h4a2 2 0 0 1 2 2v5l-2 3h-4L8 9V4a2 2 0 0 1 2-2M12 5v2m0 5v6m-5 4a5 4 0 0 1 10 0H7',
  'induction':'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M17 10a5 5 0 1 1-10 0 5 5 0 0 1 10 0M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0M7 19h2m5 0h2m-1-1v2',
  'toasters':'M5 10V8a3 3 0 0 1 1-5h8a3 3 0 0 1 1 5v2M3 10h16a1 1 0 0 1 1 1v9H2v-9a1 1 0 0 1 1-1M16 13v4m0-2h6M5 20v1m12-1v1M6 15h2',
  'sandwich-makers':'M6 3h12l4 12v3H2v-3zM2 15h20M8 3v3h8V3M7 18v3h10v-3M9 11l2-2m2 2 2-2',
  'water-purifiers':'M6 2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M4 12h16M12 16v4h3v2M9.5 8c0-1 2.5-3.5 2.5-3.5S14.5 7 14.5 8a2.5 2.5 0 1 1-5 0',
  'electric-geysers':'M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM9 19v3m6-3v3M13 6l-4 5h6l-4 5',
  'gas-geysers':'M5 3h14v16H5zM8 19v3m8-3v3M11 6c1 4-3 4-3 7a4 4 0 1 0 8 0c0-3-2-5-5-7z',
  'immersion-heaters':'M8 2h8v6H8zM10 8v10a3 3 0 1 0 6 0v-6a1.5 1.5 0 0 0-3 0v5M8 5H6a3 3 0 0 0-3 3v4',
  'electric-rods':'M3 15l9-9 6 6-9 9a4.24 4.24 0 0 1-6-6zM11 7l5-5 6 6-5 5M7 17l6-6M4 13l6 6',
  'room-heaters':'M4 6h16a2 2 0 0 1 2 2v11H2V8a2 2 0 0 1 2-2M6 19v2m12-2v2M6 10h12M6 15h12M7 3v.4m4.8-.4v.4m4.8-.4v.4',
  'irons':'M2 19c3-6 7-9 13-9h4l3 9zM19 10l-1-4H9l-2 2m10 7h1M7 16h5M18 6h2l2-3',
  'sewing-machines':'M2 18h20v3H2zM15 18v-6a2 2 0 0 0-2-2H9v2H4V5h14a2 2 0 0 1 2 2v11M6.5 12v4m11-8v1M8 5V2h4v3M20 9h2v4h-2',
  'personal-care':'M4 5l11-2a5 5 0 1 1 0 10L4 11H2V5zM14 13l1 7a2 2 0 0 1-4 .5L9 12m6-7v6m3-5v4M5 5v6',
  'home-sets':'M2 10h13l-1 9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM2 14h13M6 10V7h5v3m4-4V3h5v3m-6 0h7l1 15h-5M18 10h3',
  'tv-services':'M4 6l14 14a10 10 0 0 1-14-14zM11 13l4-4M14 8l2 2m-3-4a5 5 0 0 1 5 5M13 2a9 9 0 0 1 9 9M7 19l-2 3m0 0h8',

  'new-laptops':'M5 18V6h12m2 5v7M2 18h20l-2 3H4zM19 2v6m-3-3h6',
  'used-laptops':'M5 18V6h14v12M2 18h20l-2 3H4zM9 12l2 2 4-4',
  'smart-tv':'M3 4h18v13H3zM8 20l2-3m6 3-2-3M7 8h3',
  ac:'M2 4h20v10H2zM5 14v-4h14v4M17 7h2M8 17l-1 3m5-3v4m4-4 1 3',
  fridges:'M5 2h14v19H5zM5 9h14M8 5v1m0 6v3M7 21v1m10-1v1',
  washers:'M4 2h16v20H4zM4 7h16M7 4.5h1m3 0h.1M17 14a5 5 0 1 0-10 0 5 5 0 0 0 10 0M8 14q2-2 4 0t4 0',
  'power-backup':'M2 6h20v14H2zM5 6V3h3v3m8 0V3h3v3M13 9l-4 5h5l-3 4',
  speakers:'M5 2h14v20H5zM16 15a4 4 0 1 1-8 0 4 4 0 0 1 8 0M14 6.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  'home-appliances':'M2 11l10-9 10 9M5 9v12h14V9M10 11v4m4-4v4m-6 0h8q0 4-4 4t-4-4',
  cooktops:'M2 5h20v14H2zM10 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0M19 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0M6 16h2m8 0h2',
  otg:'M2 5h20v14H2zM5 8h11v8H5zM19 9v.5m0 4v.5M7 11h7',
  ovens:'M2 5h20v14H2zM17 5v14m2.5-9v.5m0 3v.5M5 13q2-3 4 0t5 0M5 10q2-3 4 0t5 0',
  'mixer-grinders':'M6 3h12l-2 11H8zM18 5h3v5l-4 1M7 17h10l1 5H6zM12 19v.5M10 7h2m-2 3h2',
  'air-fryers':'M8 3h8q4 0 4 5v9q0 4-4 4H8q-4 0-4-4V8q0-5 4-5M4 11h16M11 11v6h2v-6M10 7h4',
  'air-purifiers':'M5 8h14v13H5zM8 11h8m-8 4v2m4-2v2m4-2v2M8 5l1-3m3 3V2m4 3-1-3',
  'water-dispensers':'M5 7h14v15H5zM8 7V2h8v5M12 7v4M9 14h6l-1 5h-4z',
};

function RangeIcon({id}:{id:string}) {
  return <svg className="range-symbol" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={paths[id]}/></svg>;
}

function enquiry(group:Range, brand?:string) {
  const subject = (brand && brand !== group.name ? brand + ' ' : '') + group.name;
  return shop.phone.whatsapp + '?text=' + encodeURIComponent(
    'नमस्ते Mobile World! मुझे ' + subject + ' के बारे में जानना है। कृपया अभी कौन से models उपलब्ध हैं और उनके कौन से विकल्प हैं, यह बताइए।'
  );
}

// Each link or heading includes the brand name as accessible, searchable text.
export function BrandMark({ name, phoneSlug }: { name: string; phoneSlug?: string }) {
  const src = phoneSlug ? phoneMarks[phoneSlug] : departmentMarks[name];
  return src ? <span className="brand-mark" data-mark={name} data-motion="off">
    <Image src={src} alt="" width={112} height={38} unoptimized loading="lazy" />
  </span> : null;
}

function ModelEnquiry({group, catalogue}: {group: Range; catalogue: boolean}) {
  const labels = (group.options ?? []).map(pair => pair.join(' ').trim());
  const [choice, setChoice] = useState('');
  const brands = group.brands;
  const automatic = labels.length===1 && (group.matchedOption || brands.length<=1) ? labels[0]
    : !labels.length && brands.length===1 ? 'brand/'+brands[0] : '';
  const selected = choice || automatic;
  const current = labels.includes(selected) ? selected : '';
  const activeBrand = brands.find(b=>'brand/'+b===selected) || '';
  const prompt = labels.length ? (brands.length ? 'Brand, model या type चुनिए' : 'Model या type चुनिए') : 'Brand चुनिए';
  const compareId = rangeChoiceId(group.id,current,activeBrand);
  const href = current ? shop.phone.whatsapp + '?text=' + encodeURIComponent(
    'नमस्ते Mobile World! ' + group.name + ' में मुझे ' + current + ' के बारे में जानकारी चाहिए। क्या यह आपकी दुकान पर मिल सकता है?'
  ) : enquiry(group,activeBrand);
  return <div className="range-actions">
    {compareId===hotlineChoiceId && <Image className="htl-thumb" src="/images/hotline-plus-htl-3001.webp" width={112} height={112} alt="Hotline Plus HTL-3001 का चित्र"/>}
    {!automatic && brands.length+labels.length > 1 && <label className="range-options">
      <span>{prompt}</span>
      <select aria-label={group.name + ' · ' + prompt} value={selected}
        onChange={event => setChoice(event.target.value)}>
        <option value="">सभी विकल्प देखिए</option>
        {!!labels.length && <optgroup label="Models और types">
          {labels.map(name => <option key={name} value={name}>{name}</option>)}
        </optgroup>}
        {!!brands.length && <optgroup label="Brands">
          {brands.map(b=><option key={b} value={'brand/'+b}>{b}</option>)}
        </optgroup>}
      </select>
    </label>}
    {current && <p className="range-selection" aria-live="polite">{current}</p>}
    <div className="range-contact">
      <a className={current || activeBrand ? 'range-specific' : undefined} href={href} target="_blank" rel="noopener noreferrer"
        aria-label={(current || [activeBrand,group.name].filter(Boolean).join(' ')) + ' की जानकारी WhatsApp पर पूछिए'}>
        <IconWhatsApp/>{current || activeBrand ? 'WhatsApp पर पूछिए' : 'चुनने में मदद लें'}
      </a>
      <CompareLink choice={compareId} name={current || [activeBrand,group.name].filter(Boolean).join(" ")}/>
      {catalogue && <Link href={rangeHref(group)} prefetch={false}>Guide पढ़िए <IconArrow/></Link>}
    </div>
  </div>;
}

export function BrandRanges({ groups, catalogue = false }: {groups:Range[]; catalogue?:boolean}) {
  const [filter,setFilter] = useState('');
  if (!groups.length) return null;
  const visible = !catalogue && filter.trim() ? findRanges(groups[0].category,filter) : groups;
  return <section className="ranges" aria-labelledby="brands-heading">
    <div className="ranges-header">
      <div><h2 id="brands-heading">{catalogue ? 'आपके लिए brands और products' : 'अपनी पसंद का brand और model ढूँढ़िए'}</h2>
        <p>Brand पर tap कीजिए या model चुनकर WhatsApp पर पूछिए। आने से पहले stock ज़रूर पता कर लें।</p>
      </div>
      <a className="ranges-wa" target="_blank" rel="noopener noreferrer" href={shop.phone.whatsapp}><IconWhatsApp/> {shop.phone.whatsappDisplay}</a>
    </div>
    {!catalogue && <div className="range-tools">
      <label className="range-search"><IconSearch/><input type="search" aria-label="इस category में ढूँढ़िए"
        placeholder="सामान, brand या model लिखिए…" value={filter} onChange={e=>setFilter(e.target.value)} /></label>
      <span role="status">{visible.length} product {visible.length === 1 ? 'group' : 'groups'}</span>
      {filter && <button type="button" onClick={()=>setFilter('')}>सभी दिखाएँ</button>}
    </div>}
    {!visible.length && <p className="range-empty">यह नाम इस category में नहीं मिला। <Link href={'/products?q='+encodeURIComponent(filter.trim())}>सभी products में ढूँढ़िए</Link></p>}
    {visible.length > 3 && <nav className="ranges-nav" aria-label="सीधे product पर जाएँ">
      {visible.map(group => <a key={group.id} href={'#' + group.id}><RangeIcon id={group.id}/>{group.name}</a>)}
    </nav>}
    <div className="ranges-grid">
      {visible.map(group => <article key={group.id} id={group.id} className="range-entry">
        <div className="range-heading">
          <div className="range-glyph"><RangeIcon id={group.id}/></div>
          <h3>{group.name}</h3>
        </div>
        <p>{group.tip}</p>
        {group.brands.length > 0 && <ul aria-label={group.name + ' के brands'}>
          {group.brands.map(brand => <li key={brand}>
            <a data-brand={brand} href={enquiry(group,brand)} aria-label={brand+' · '+group.name+' की जानकारी WhatsApp पर पूछें'}
              target="_blank" rel="noopener noreferrer"><BrandMark name={brand}/><span>{brand}</span></a>
          </li>)}
        </ul>}
        <ModelEnquiry group={group} catalogue={catalogue} key={JSON.stringify([group.options, group.brands])}/>
      </article>)}
    </div>
  </section>;
}
