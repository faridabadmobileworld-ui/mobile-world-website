import Image from 'next/image';
import { departmentMarks, phoneMarks } from '@/data/brand-marks';
import Link from 'next/link';
import { rangeHref, type Range } from '@/data/departments';
import { shop } from '@/data/shop';
import { IconArrow, IconWhatsApp } from './Icons';
import './brand-ranges.css';

const paths: Record<string, string> = {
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
  const subject = [brand, group.name].filter(Boolean).join(' ');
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

export function BrandRanges({ groups, catalogue = false }: {groups:Range[]; catalogue?:boolean}) {
  if (!groups.length) return null;
  return <section className="ranges" aria-labelledby="brands-heading">
    <div className="ranges-header">
      <div><h2 id="brands-heading">{catalogue ? 'आपके लिए brands और products' : 'अपनी पसंद का brand चुनिए'}</h2>
        <p>Brand पर tap करके WhatsApp पर पूछिए कि कौन से models अभी दुकान पर हैं।</p>
      </div>
      <a className="ranges-wa" target="_blank" rel="noopener noreferrer" href={shop.phone.whatsapp}><IconWhatsApp/> {shop.phone.display}</a>
    </div>
    {groups.length > 3 && <nav className="ranges-nav" aria-label="सीधे product पर जाएँ">
      {groups.map(group => <a key={group.id} href={'#' + group.id}><RangeIcon id={group.id}/>{group.name}</a>)}
    </nav>}
    <div className="ranges-grid">
      {groups.map(group => <article key={group.id} id={group.id} className="range-entry">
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
        <div className="range-contact">
          <a href={enquiry(group)} target="_blank" rel="noopener noreferrer"><IconWhatsApp/>{group.brands.length ? 'चुनने में मदद लें' : 'Brand और model पूछिए'}</a>
          {catalogue && <Link href={rangeHref(group)} prefetch={false}>Guide पढ़िए <IconArrow/></Link>}
        </div>
      </article>)}
    </div>
  </section>;
}
