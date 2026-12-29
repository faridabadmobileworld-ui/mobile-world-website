"use client";

import Image from "next/image";
import Link from "next/link";
import { Orbit } from "./Orbit";
import type { Finish } from "./xiaomi17tGeometry";
import "./orbit.css";
import { useCallback, useRef, useState } from "react";
import { IconArrow, IconChevL, IconChevR, IconPause, IconPlay, IconWhatsApp } from "./Icons";
import { CompareIcon } from "./commerce/CompareLink";
import { useSlideRotation } from "./useSlideRotation";
import { comparisonHref } from "@/lib/commerce/comparison";

type Phone = {
  id: string; slug: string; name: string; image: string; imageAlt: string;
  highlight: string; camera: string; battery: string; enquiry: string;
};
type Props = { models: Phone[]; store: string; location: string; belowGreeting?: boolean };

function digits(n: number) { return String(n).padStart(2, "0"); }
function choice(p: Phone) { return {productId:p.id,variant:"",colour:""}; }

function priceRequest(phone:Phone,finish:Finish|undefined) {
  if(phone.slug!=="xiaomi-17t"||!finish)return phone.enquiry;
  const url=new URL(phone.enquiry);
  url.searchParams.set("text",`नमस्ते Mobile World! मुझे ${phone.name} का ${finish} Colour पसंद है। क्या यह दुकान पर उपलब्ध है? कृपया Storage के विकल्प और दाम बताइए।`);
  return url.href;
}

function StudioPair({ models, first, close }: { models: Phone[]; first: number; close: () => void }) {
  const [pair,setPair] = useState([first,(first+1)%models.length]);
  const selected = pair.map(i=>models[i]);
  return <div className="duo-board">
    <div className="duo-title">
      <h2>दो Phones, आमने-सामने</h2>
      <button type="button" onClick={close} aria-label="तुलना बंद करें">×</button>
    </div>
    <div className="duo-pair">
      {selected.map((p,i)=><article key={i}>
        <select value={pair[i]} aria-label={i ? "दूसरा Phone" : "पहला Phone"}
          onChange={e=>setPair(pair.map((x,j)=>j===i?Number(e.target.value):x))}>
          {models.map((phone,j)=><option key={phone.slug} value={j} disabled={j===pair[1-i]}>{phone.name}</option>)}
        </select>
        <Link href={"/phones/"+p.slug}><Image width={400} height={400} sizes="(max-width:760px) 36vw, 250px" alt={p.imageAlt} src={p.image}/></Link>
        <dl>
          <div><dt>Camera</dt><dd>{p.highlight}</dd></div>
          <div><dt>Battery (typical)</dt><dd>{p.battery}</dd></div>
          <div><dt>Charging</dt><dd>{p.camera}</dd></div>
        </dl>
      </article>)}
    </div>
    <Link prefetch={false} className="duo-link" href={comparisonHref(selected.map(choice))}>सभी Specifications मिलाएँ <IconArrow /></Link>
  </div>;
}

export function Flagship({ models, store, location, belowGreeting }: Props) {
  const [pair,setPair] = useState(false);
  const [finish,setFinish] = useState<Finish>();
  const [focus,setFocus] = useState(false);
  const modal=useRef<HTMLDialogElement>(null);
  const touch=useRef<{x:number;y:number}|null>(null);
  const rail=useRef<HTMLDivElement>(null);
  const n=models.length;
  const first3d=models.findIndex(p=>p.slug==="xiaomi-17t");
  const { index,stage,choose,playing,running,toggle,setPreference }=useSlideRotation(n,7500,pair||focus,Math.max(0,first3d),first3d>=0);
  const explore=useCallback(()=>setPreference(false),[setPreference]);
  const orbit=index===first3d;
  const showPair=()=>{ setPair(true); modal.current?.showModal(); };
  const move=(next:number,focusTab=false)=>{
    const i=(next+n)%n;
    choose(i);
    if(focusTab) rail.current?.querySelectorAll("button")[i]?.focus({preventScroll:true});
  };
  const active=models[index];
  return <div className="orbit-track" data-orbit={orbit}>
    <div ref={stage} className="studio" data-motion="off" data-playing={running}
    onFocus={e=>setFocus(e.target.matches(":focus-visible"))} onBlur={()=>setFocus(false)}>
    <h1 className="sr">{store} · {location} में मोबाइल और इलेक्ट्रॉनिक्स की दुकान</h1>
    <div className="studio-stage" data-scene={active.slug}
      onTouchStart={e=>{if((e.target as Element).closest(".orbit-model")){touch.current=null;return;}const t=e.touches[0];touch.current=e.touches.length===1?{x:t.clientX,y:t.clientY}:null;}}
      onTouchCancel={()=>{touch.current=null;}}
      onTouchEnd={e=>{const t=e.changedTouches[0],start=touch.current;touch.current=null;
        if(!start||!t)return;
        const dx=t.clientX-start.x;
        if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(t.clientY-start.y))move(index+(dx<0?1:-1));
      }}>
      <div className="studio-scene" aria-hidden="true" />
      <div className="studio-counter"><span>{digits(index+1)}</span><i/> {digits(n)}</div>
      {models.map((p,i)=><div key={p.id} id={"series-"+p.slug} className="studio-panel" role="tabpanel"
        aria-labelledby={"studio-pick-"+i} aria-hidden={index!==i} inert={index!==i}>
        {p.slug==="xiaomi-17t" && index===i ?
          <Orbit poster={p.image} alt={p.imageAlt} onExplore={explore} finish={finish ?? "Violet"} setFinish={setFinish}/> :
        <Link className="studio-object" href={"/phones/"+p.slug} tabIndex={-1} aria-label={p.name+" की पूरी जानकारी"}>
          <Image width={800} height={800} src={p.image} alt={p.imageAlt} sizes="(max-width:759px) 68vw,(max-width:1450px) 36vw,600px"
            loading={i===index&&!belowGreeting?"eager":"lazy"} fetchPriority={i===index&&!belowGreeting?"high":"auto"}/>
        </Link>}
        <div className="studio-copy">
          <div className="studio-kicker"><i/> {p.slug==="xiaomi-17t"?"MOBILE WORLD   /   3D STUDIO":"MOBILE WORLD   /   SPOTLIGHT"}</div>
          <h2 lang="en">{p.name}</h2>
          <p className="studio-camera">{p.slug==="xiaomi-17t"?"Leica · ":""}{p.highlight}</p>
          <p className="studio-facts"><span>{p.camera}</span><i/>{p.battery}<small> (typical)</small></p>
          <div className="studio-links">
            <Link href={"/phones/"+p.slug}>Model देखिए <IconArrow size={17}/></Link>
            <a href={priceRequest(p,finish)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={19}/> दाम पूछिए</a>
          </div>
        </div>
      </div>)}
      {orbit&&<span className="orbit-hint">
        <svg width="24" height="20" viewBox="0 0 28 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 4C-4 5-1 16 14 16S32 5 18 4M9 1l4 3-4 4M14 12v8"/></svg>
        3D चित्र · खींचकर घुमाइए</span>}
      {n>1&&<>
        <button type="button" className="studio-pair" onClick={showPair} aria-haspopup="dialog"><CompareIcon/> साथ देखें</button>
        <div className="studio-turn">
          <button type="button" aria-label="पिछला Phone" onClick={()=>move(index-1)}><IconChevL/></button>
          <button type="button" aria-label="अगला Phone" onClick={()=>move(index+1)}><IconChevR/></button>
        </div>
      </>}
    </div>
    <div className="studio-base">
      <div className="studio-picks" role="tablist" aria-label="Phone चुनिए" ref={rail}
        onKeyDown={e=>{const next=({ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:n-1} as Record<string,number>)[e.key];
          if(next!==undefined){e.preventDefault();move(next,true);}}}>
        {models.map((p,i)=><button type="button" role="tab" key={p.id} id={"studio-pick-"+i}
          aria-selected={index===i} aria-controls={"series-"+p.slug} tabIndex={index===i?0:-1} onClick={()=>move(i)}>
          <Image width={76} height={76} sizes="54px" src={p.image} alt="" />
          <span>{p.name}</span><i/>
        </button>)}
      </div>
      {n>1&&<button className="studio-motion" aria-label={playing?"Phone की Slide रोकें":"Phone की Slide चलाएँ"} type="button" onClick={toggle} aria-pressed={playing}>
        {playing?<IconPause/>:<IconPlay/>}
      </button>}
    </div>
    <dialog className="studio-dialog" ref={modal} aria-label="दो Phones की तुलना" onClose={()=>setPair(false)}
      onClick={e=>{if(e.target===e.currentTarget)modal.current?.close();}}>
      {pair&&<StudioPair models={models} first={index} close={()=>modal.current?.close()}/>}
    </dialog>
    </div>
  </div>;
}
