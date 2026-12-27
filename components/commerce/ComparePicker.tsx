'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { CompareItem } from '@/lib/compare/types';
import { type Choice } from '@/lib/commerce/core';
import { defaultChoice } from '@/lib/commerce/discovery';
import { IconSearch } from '../Icons';

function key(value:string) {
  return value.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\d]/gu,'');
}

export function ComparePicker({items,selected,choose,busy,cancel}:{
  items:CompareItem[];selected:Choice[];choose:(choice:Choice)=>void;busy:boolean;cancel?:()=>void;
}) {
  const [text,setText]=useState('');
  const [category,setCategory]=useState('');
  const [limit,setLimit]=useState(12);
  const categories=[...new Set(items.map(i=>i.category))].sort((a,b)=>a.localeCompare(b,'en-IN'));
  const preferred=items.find(i=>i.id===selected[0]?.productId)?.category;
  const tokens=text.split(/\s+/).map(key).filter(Boolean);
  const results=items.flatMap(item=>{
    if (category && category!==item.category) return [];
    const name=key(item.name);
    const content=name+key(item.group+' '+item.category);
    if (!tokens.every(t=>content.includes(t))) return [];
    const used=selected.filter(c=>c.productId===item.id);
    let choice=defaultChoice(item);
    if (used.length) {
      const variant=item.variants.find(v=>!used.some(c=>c.variant===v.key));
      if (!variant) return [];
      choice={productId:item.id,variant:variant.key,colour:variant.colour};
    }
    const score=(item.category===preferred ? 6 : 0)+(tokens.length && name===tokens.join('') ? 10 : 0)
       +(item.kind==='model'||item.id.includes('-option-') ? 3 : 0)-(used.length ? 2 : 0);
    return [{item,choice,score,alternate:!!used.length}];
  }).sort((a,b)=>b.score-a.score);
  return <div className="cm-lookup">
    <div className="cm-inputs">
      <label className="cm-search"><IconSearch/><input type="search" value={text} aria-label="Compare के लिए product खोजें"
        placeholder="Brand या model खोजें" onChange={e=>{setText(e.target.value);setLimit(12);}}/></label>
      <select aria-label="Compare की category" value={category} onChange={e=>{setCategory(e.target.value);setLimit(12);}}>
        <option value="">सभी Categories</option>
        {categories.map(c=><option key={c}>{c}</option>)}
      </select>
      {cancel && <button type="button" className="cm-action" onClick={cancel}>बंद करें</button>}
    </div>
    <div className="cm-result-count" role="status">{results.length ? (tokens.length || category ? results.length+' विकल्प' : preferred ? preferred+' और भी देखें' : 'तुलना के लिए चुनिए') : 'यहाँ कोई और match नहीं मिला। दूसरा नाम या category चुनिए।'}</div>
    <div className="cm-results" key={category+text}>
      {results.slice(0,limit).map(({item,choice,alternate})=>
        <button type="button" key={item.id} disabled={busy} onClick={()=>{
          choose(choice);setText('');setLimit(12);
        }}>
          {item.image ? <Image src={item.image} width={48} height={48} alt="" unoptimized/> :
            <span aria-hidden="true" className="cm-letter">{(item.group||item.name).slice(0,1)}</span>}
          <span><strong>{item.name}</strong><small>{alternate ? 'दूसरा variant' : item.category}</small></span>
          <b aria-hidden="true">＋</b>
        </button>)}
      {results.length>limit && <button type="button" className="cm-action" onClick={()=>setLimit(v=>v+24)}>और दिखाएँ ↓</button>}
    </div>
  </div>;
}
