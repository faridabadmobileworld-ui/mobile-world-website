'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CompareItem, ComparisonData } from '@/lib/compare/types';
import { lineKey, type Choice } from '@/lib/commerce/core';
import { coloursFor, modelHref } from '@/lib/commerce/discovery';
import { comparisonHref } from '@/lib/commerce/comparison';
import { ShareChoice } from './ShareChoice';
import { ComparePicker } from './ComparePicker';

const savedKey = 'mw.compare.1';
let temporary:Choice[] = [];

function readChoices(): Choice[] {
  try {
    const value = JSON.parse(sessionStorage.getItem(savedKey) || '[]');
    if (Array.isArray(value)) return value.filter(c => c && [c.productId,c.variant,c.colour].every(v => typeof v === 'string' && v.length < 200)).slice(0,3);
  } catch { /* The same page can still compare products without storage access. */ }
  return temporary;
}

// The catalogue is loaded once per session of the picker. Subsequent requests
// only return the columns, with the server checking each variant again.
export function ComparisonPanel({initial,add,inline=false}:{initial?:ComparisonData;add?:Choice;inline?:boolean}) {
  const [data,setData] = useState(initial);
  const [busy,setBusy] = useState(!initial);
  const [requestedFilter,setRequestedFilter] = useState<boolean | null>(null);
  const [failed,setFailed] = useState(false);
  const [notice,setNotice] = useState('');
  const [pending,setPending] = useState<Choice | null>(null);
  const [picker,setPicker] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const retry = useRef<() => void>(()=>{});
  const inventory = useRef(initial?.items);
  const apply = useCallback((next:ComparisonData, updateUrl:boolean) => {
    if (next.items.length) inventory.current=next.items;
    setData({...next,items:inventory.current || []});
    temporary=next.choices;
    try { sessionStorage.setItem(savedKey,JSON.stringify(next.choices)); } catch { /* session storage is optional */ }
    if (!inline && updateUrl) window.history.replaceState(null,'',comparisonHref(next.choices,next.different));
  },[inline]);

  const request = useCallback(async function load(selected: Choice[], different=false) {
    controller.current?.abort();
    const ctrl = new AbortController();
    controller.current=ctrl;
    retry.current=()=>{void load(selected,different);};
    setBusy(true); setFailed(false); setRequestedFilter(different);
    try {
      const query = new URL(comparisonHref(selected,different),location.origin);
      if (inventory.current?.length) query.searchParams.set('columns','1');
      const res=await fetch('/api/compare'+query.search,{signal:ctrl.signal});
      if (!res.ok) throw new Error();
      const next:ComparisonData=await res.json();
      if (!ctrl.signal.aborted) apply(next,true);
    } catch {
      if (!ctrl.signal.aborted) setFailed(true);
    } finally {
      if (!ctrl.signal.aborted) { setBusy(false); setRequestedFilter(null); }
    }
  },[apply]);

  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      const saved=readChoices();
      if (initial && (initial.choices.length || initial.invalid || !saved.length)) {
        apply(initial,false);
        return;
      }
      if (add && !saved.some(c=>lineKey(c)===lineKey(add))) {
        if (saved.length===3) setPending(add);
        else saved.push(add);
      }
      void request(saved);
    });
    return ()=>{cancelAnimationFrame(frame);controller.current?.abort();};
  },[initial,add,apply,request]);

  const selected=data?.choices ?? [];
  const different=data?.different ?? false;
  const url=comparisonHref(selected,different);
  function change(index:number, choice?:Choice) {
    const next=[...selected];
    if (choice && next.some((c,i)=>i!==index && lineKey(c)===lineKey(choice))) {
      setNotice('यह विकल्प पहले से चुना है। कोई दूसरा model या variant चुनिए।'); return;
    }
    if (choice) next[index]=choice;
    else next.splice(index,1);
    setPicker(false);setPending(null);setNotice('');
    void request(next,next.length>=2 && different);
  }
  const waiting = pending && data?.items.find(i=>i.id===pending.productId);
  const chooseMore=selected.length<2 || (picker && selected.length<3);
  return <section className="cm-content" aria-busy={busy} aria-label="Product comparison">
    {busy && <div className="cm-progress" role="status">जानकारी आ रही है…</div>}
    {failed && <p role="alert">अभी तुलना नहीं खुल सकी। <button type="button" className="cm-action" onClick={()=>retry.current()}>फिर कोशिश करें</button></p>}
    {data && <>
      {data.invalid && <p role="status" className="ec-error">एक विकल्प बदल गया है। उपलब्ध models में से फिर चुनिए।</p>}
      <div className="cm-info">
        <p>{selected.length===0 ? 'दो या तीन products चुनिए। उनके features साथ में देख पाएँगे।' : selected.length===1 ? 'अब तुलना के लिए दूसरा product चुनिए।' : selected.length+' products चुने हैं'}</p>
        {selected.length>0 && <button className="cm-action" type="button" disabled={busy} onClick={()=>{setPicker(false);setPending(null);setNotice('');void request([]);}}>सभी हटाएँ</button>}
      </div>
      {waiting && <p className="cm-hint" role="status">तीन विकल्प चुने हैं। {waiting.name} को जोड़ने के लिए नीचे कोई एक बदलें।</p>}
      {notice && <p role="status" className="cm-hint">{notice}</p>}
      {selected.length>0 && <div className="cm-selected" data-count={selected.length}>
        {data.columns.map(({item,choice,picture},index)=><Selected key={lineKey(choice)} {...{item,choice,picture,busy}}
          edit={c=>change(index,c)} replace={waiting && pending ? ()=>change(index,pending) : undefined}/>)}
        {selected.length===2 && !picker && <button type="button" className="cm-add" onClick={()=>setPicker(true)}>＋ तीसरा product जोड़ें</button>}
      </div>}
      {chooseMore && <ComparePicker items={data.items} selected={selected} busy={busy} choose={c=>change(selected.length,c)}
        cancel={selected.length===2 ? ()=>setPicker(false) : undefined}/>}
      {selected.length>=2 && <>
        <header className="cm-filters">
          <label><input type="checkbox" checked={requestedFilter ?? different} disabled={busy} onChange={e=>void request(selected,e.target.checked)}/>सिर्फ़ फ़र्क़ देखिए</label>
          {inline && <a className="cm-action" href={url}>पूरे page पर देखें</a>}
          <ShareChoice key={url} name="Mobile World पर Products की तुलना" href={url}/>
        </header>
        {data.groups.length ? <>
          <p className="cm-explain">“—” का मतलब है कि इस ख़ूबी की जानकारी उपलब्ध नहीं है।</p>
          <div className="cm-scroll" tabIndex={0} role="region" aria-label="Products की जानकारी साथ में">
            <table><caption className="sr">चुने हुए products की तुलना</caption>
              <thead><tr><th scope="col">ख़ूबी</th>{data.columns.map(({item,choice})=>{
                const v=item.variants.find(v=>v.key===choice.variant);
                return <th key={lineKey(choice)} scope="col">{item.name}
                  <small>{[v?.ram,v?.storage,choice.colour].filter(Boolean).join(' · ')}</small>
                </th>;
              })}</tr></thead>
              {data.groups.map(s=><tbody key={s.id}>
                <tr className="cm-group"><th scope="rowgroup" colSpan={selected.length+1}>{s.name}</th></tr>
                {s.rows.map(row=><tr key={row.key}><th scope="row">{row.label}</th>{row.values.map((v,i)=><td key={i}>{v||'—'}</td>)}</tr>)}
              </tbody>)}
            </table>
          </div>
        </> : <p role="status">दर्ज की गई जानकारी में कोई फ़र्क़ नहीं मिला।</p>}
      </>}
    </>}
  </section>;
}

function Selected({item,choice,picture,busy,edit,replace}:{
  item:CompareItem;choice:Choice;picture:{src:string;alt:string};busy:boolean;edit:(c?:Choice)=>void;replace?():void;
}) {
  const variant = item.variants.find(v=>v.key===choice.variant);
  const colours=coloursFor(item,variant);
  return <article className="cm-choice">
    <button type="button" className="cm-x" disabled={busy} aria-label={item.name+' हटाएँ'} onClick={()=>edit()}>×</button>
    <a href={modelHref(item,choice)} className="cm-name">
      {picture.src ? <Image width={100} height={96} src={picture.src} alt={picture.alt} unoptimized/>
        : <span className="cm-letter" aria-hidden="true">{(item.group || item.name).slice(0,1)}</span>}
      <span><small>{item.category}</small>{item.name}</span>
    </a>
    {variant && <label>Memory<select aria-label={item.name+' का memory variant'} value={variant.key} disabled={busy} onChange={e=>{
      const next=item.variants.find(v=>v.key===e.target.value);
      if (next) edit({...choice,variant:next.key,colour:next.colour || (coloursFor(item,next).includes(choice.colour) ? choice.colour : '')});
    }}>{item.variants.map(v=><option key={v.key} value={v.key}>{[v.ram && v.ram+' RAM',v.storage,v.colour].filter(Boolean).join(' · ')}</option>)}</select></label>}
    {!!colours.length && !variant?.colour && <label>Colour<select value={choice.colour} disabled={busy} onChange={e=>edit({...choice,colour:e.target.value})}>
      <option value="">बाद में चुनें</option>{colours.map(v=><option key={v}>{v}</option>)}
    </select></label>}
    {replace && <button type="button" disabled={busy} className="cm-action" onClick={replace}>इसे बदलें</button>}
  </article>;
}
