'use client';

import Image from 'next/image';
import Link from 'next/link';
import { readChoices,saveChoices } from '@/components/commerce/comparisonSession';
import { useEffect,useState } from 'react';
import { IconArrow, IconSearch, IconWhatsApp } from '@/components/Icons';
import { ShopIcon } from '@/components/commerce/ShopIcon';
import { comparisonHref } from '@/lib/commerce/comparison';
import type { Choice } from '@/lib/commerce/core';
import type { PhoneSearch } from '@/data/product-query';
import { shop } from '@/data/shop';
import { explorerPath,highlights,lenses,matchPhones,restorePhones,type Item,type Lens,type Filters } from './explore';
import s from './explorer.module.css';

const notes:Record<Lens,string>={
  all:'किसी भी दो या तीन Phones को चुनकर उनके features साथ देखिए।',
  width:'कम चौड़ाई वाले Phone पहले हैं। Compare में Phones की लंबाई और चौड़ाई साथ देखिए।',
  battery:'ज़्यादा typical capacity पहले है। एक बार Charge करने पर Phone कितनी देर चलेगा, वह इस्तेमाल पर भी निर्भर है।',
  camera:'जिन Phones के लिए Optical Zoom की जानकारी मिली है, वे यहाँ हैं। Digital Zoom अलग है।',
  screen:'Display की तकनीक और Refresh Rate देखिए। हर App में एक जैसी Refresh Rate नहीं मिलती।',
  wireless:'जिन Phones के लिए Wireless Charging की जानकारी दर्ज है, वे यहाँ हैं। Charger और उसकी शर्तें model के page पर देखिए।',
};
const blank:Filters={brand:'',ram:'',storage:'',text:'',lens:'all'};
const unique=(list:string[])=>[...new Set(list.filter(Boolean))];
const capacity=(amount:string)=>parseFloat(amount)*(/TB/i.test(amount)?1024:1);
const ordered=(values:string[])=>unique(values).sort((a,b)=>capacity(a)-capacity(b));
type Option=Item['options'][number];
const memory=(v?:Option)=>v?[v.ram,v.storage].filter(Boolean).join(' + '):'';
const optionName=(v?:Option)=>[memory(v),v?.colour].filter(Boolean).join(' · ');

export function Explorer({items,initial,rows}:{items:Item[];initial:Filters;rows?:Record<string,PhoneSearch>}){
  const [filters,set]=useState(initial);
  const [chosen,setChosen]=useState<Choice[]>([]);
  const [options,pick]=useState<Record<string,string>>({});
  useEffect(()=>{
    // Only restore actual, current catalogue options. Compare may also have
    // non-phone entries or several configurations of the same phone.
    const frame=requestAnimationFrame(()=>{
      const saved=restorePhones(items,readChoices());
      setChosen(saved);
      pick(Object.fromEntries(saved.map(c=>[c.productId,c.variant])));
    });
    return ()=>cancelAnimationFrame(frame);
  },[items]);
  function choose(next:Choice[]){
    saveChoices(next);
    setChosen(next);
  }
  const lens=filters.lens;
  const matches=matchPhones(items,filters,rows);
  const update=(changes:Partial<Filters>)=>{
    const next={...filters,...changes};
    if(changes.text===undefined || changes===blank)history.replaceState(null,'',explorerPath(next));
    set(next);
  };
  const brands=unique(items.map(p=>p.brand)).sort();
  const variants=items.flatMap(p=>p.options);
  const fields=[
    ['brand','Brand',brands],
    ['ram','RAM',ordered(variants.map(v=>v.ram))],
    ['storage','Storage',ordered(variants.map(v=>v.storage))],
  ] as const;
  const drop=(id:string)=>choose(chosen.filter(x=>x.productId!==id));
  function remember(phone:Item,key:string){
    const variant=phone.options.find(v=>v.key===key);
    if(!variant)return;
    pick(old=>({...old,[phone.id]:key}));
    if(chosen.some(c=>c.productId===phone.id))choose(chosen.map(c=>c.productId===phone.id ? {...c,variant:key,colour:variant.colour}:c));
  }
  function toggle(phone:Item,v?:Option){
    if(chosen.some(x=>x.productId===phone.id))drop(phone.id);
    else if (chosen.length<3)choose([...chosen,{productId:phone.id,variant:v?.key??'',colour:v?.colour??''}]);
  }
  return <>
    <header className={s.hero}>
      <div><p lang="en">PHONE EXPLORER</p><h1>Phone में क्या ज़रूरी है?</h1></div>
      <label className={s.search}><IconSearch/><input aria-label="Brand या Model खोजिए" type="search" maxLength={70} value={filters.text} onChange={e=>update({text:e.target.value})} placeholder="Model, RAM या Feature खोजिए"/></label>
      <div className={s.lenses} role="group" aria-label="किस ख़ूबी से Phone चुनेंगे?">
        {(Object.keys(lenses) as Lens[]).map(key=><button type="button" aria-pressed={key===lens} key={key} onClick={()=>update({lens:key})}>{lenses[key]}</button>)}
      </div>
      <p className={s.explain}>{notes[lens]}</p>
    </header>
    <div className={s.filter}>
      {fields.map(([key,label,values])=><select key={key} value={filters[key]} aria-label={label} onChange={e=>update({[key]:e.target.value})}>
        <option value="">{label}</option>{values.map(v=><option key={v} value={v}>{v}</option>)}
      </select>)}
      <button type="button" onClick={()=>update(blank)} disabled={!filters.text&&!filters.brand&&!filters.ram&&!filters.storage&&lens==='all'}>फ़िल्टर हटाएँ</button>
    </div>
    <div className={s.meta}>
      <h2 aria-live="polite">{matches.length} {matches.length===1?'Phone':'Phones'}</h2>
      <span>India के Models · दाम और Stock दुकान से पूछें</span>
    </div>
    {!matches.length && <section className={s.empty}>
      <h3>इन Filters से कोई Model नहीं मिला।</h3>
      <p>कुछ Models की इस ख़ूबी की जानकारी उपलब्ध नहीं है। आप कोई Filter हटाकर फिर देख सकते हैं।</p>
      <button type="button" onClick={()=>update(blank)}>सभी Phones देखें</button>
      <a href={shop.phone.whatsapp+'?text='+encodeURIComponent('नमस्ते Mobile World! कोई Phone चुनने में मदद चाहिए।')} target="_blank" rel="noopener noreferrer"><IconWhatsApp/> दुकान से पूछें</a>
    </section>}
    <div className={s.grid}>
      {matches.map(p=>{
        const path='/phones/'+p.slug;
        const selected=chosen.find(c=>c.productId===p.id);
        const v=p.options.find(o=>o.key===options[p.id])??p.options[0];
        const same=!!selected&&selected.variant===(v?.key??'');
        const hash=v?'#'+new URLSearchParams({variant:v.key,colour:v.colour}):'';
        const url=path+hash;
        return <article key={p.id} className={s.phone} data-selected={same}>
          <Link href={url} prefetch={false} className={s.top}>
            <span className={s.photo}><Image src={v?.image || p.image} alt={v?.image&&v.colour?p.name+' · '+v.colour:p.imageAlt} fill sizes="(max-width:660px) 41vw,(max-width:1000px) 27vw,280px"/></span>
            <small>{p.brand}</small><h3>{p.name}</h3>
          </Link>
          <dl>
            {highlights(p,lens).map(([name,value])=>value&&<div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
          </dl>
          {v&&<label className={s.variant}>
            <span>{v.ram?'RAM + ':''}Storage{v.colour?' और रंग':''}</span>
            <select value={v.key} aria-label={p.name+' का Variant'} onChange={e=>remember(p,e.target.value)}>
              {p.options.map(o=><option key={o.key} value={o.key}>{optionName(o)}</option>)}
            </select>
          </label>}
          <button className={s.select} aria-label={p.name+' Compare'} aria-pressed={same} disabled={!selected&&chosen.length>=3} type="button"
            onClick={()=>selected&&!same&&v?remember(p,v.key):toggle(p,v)}>
            <ShopIcon name={same?'check':'plus'}/>{same?'चुना है':selected?'Variant बदलें':'Compare'}
          </button>
          <Link className={s.more} prefetch={false} href={url}>पूरी जानकारी <IconArrow size={16}/></Link>
        </article>;
      })}
    </div>
    <noscript><p>Models की पूरी जानकारी के लिए उनके नाम पर जाएँ। Filters और Compare के लिए JavaScript चालू करें।</p></noscript>
    <Link className={s.catalog} href="/products/smartphones">बाक़ी Brands और Buying Guide <IconArrow/></Link>
    {chosen.length>0 && <aside className={s.tray} aria-label="तुलना के लिए चुने गए Phones">
      <div className={s.selections}>
        {chosen.map(c=>{
          const p=items.find(i=>i.id===c.productId)!;
          const variant=p.options.find(v=>v.key===c.variant);
          const label=p.name+' '+optionName(variant);
          return <button key={c.productId} type="button" onClick={()=>drop(c.productId)} aria-label={label+' हटाएँ'} title={label}>
            <Image width={34} height={38} alt="" src={variant?.image || p.image}/><span>{p.name}</span><ShopIcon name="close"/>
          </button>;
        })}
      </div>
      {chosen.length>1?<Link prefetch={false} href={comparisonHref(chosen)}>Compare ({chosen.length}) <IconArrow size={17}/></Link>:<span role="status">एक और Phone चुनें</span>}
    </aside>}
  </>;
}
