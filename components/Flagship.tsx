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
  highlight: string; charging: string; battery: string; enquiry: string;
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
          <div><dt>Charging</dt><dd>{p.charging}</dd></div>
        </dl>
      </article>)}
    </div>
    <Link prefetch={false} className="duo-link" href={comparisonHref(selected.map(choice))}>सभी Specifications मिलाएँ <IconArrow /></Link>
  </div>;
}

export function Flagship({ models, store, location, belowGreeting }: Props) {
  const [pair,setPair] = useState(false);
  const [night,setNight] = useState(false);
  const [photo,setPhoto] = useState(false);
  const [hover,setHover] = useState(false);
  const [finish,setFinish] = useState<Finish>();
  const [focus,setFocus] = useState(false);
  const modal=useRef<HTMLDialogElement>(null);
  const touch=useRef<{x:number;y:number}|null>(null);
  const rail=useRef<HTMLDivElement>(null);
  const n=models.length;
  const first3d=models.findIndex(p=>p.slug==="xiaomi-17t");
  const { index,stage,choose,playing,running,toggle,setPreference }=useSlideRotation(n,7500,pair||focus||hover,Math.max(0,first3d),true);
  const explore=useCallback(()=>setPreference(false),[setPreference]);
  const orbit=index===first3d && !photo;
  const showPair=()=>{ setPair(true); modal.current?.showModal(); };
  const move=(next:number,focusTab=false)=>{
    const i=(next+n)%n;
    explore();
    choose(i);
    if(focusTab) rail.current?.querySelectorAll("button")[i]?.focus({preventScroll:true});
  };
  const active=models[index];
  return <div className="orbit-track" data-orbit={orbit} data-light={night?"night":"day"} data-finish={orbit ? finish ?? "Violet" : undefined}>
    <div ref={stage} className="studio" data-motion="off" data-playing={running}
    onPointerEnter={e=>setHover(e.pointerType==="mouse")} onPointerLeave={()=>setHover(false)}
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
      <span className="sr" aria-live={running?"off":"polite"}>{active.name} · {digits(index+1)} / {digits(n)}</span>
      <button type="button" className="light-switch" aria-label="Studio की रोशनी बदलें" aria-pressed={night} title={night?"Day Studio":"Night Studio"} onClick={()=>setNight(!night)}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {night ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></> : <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>}
        </svg><span>{night?"Day":"Night"}</span>
      </button>
      {models.map((p,i)=><div key={p.id} id={"series-"+p.slug} className="studio-panel" role="tabpanel"
        aria-labelledby={"studio-pick-"+i} aria-hidden={index!==i} inert={index!==i}>
        {p.slug==="xiaomi-17t" && index===i && orbit ?
          <Orbit poster={p.image} alt={p.imageAlt} onExplore={explore} finish={finish ?? "Violet"} setFinish={setFinish}/> :
        <Link className="studio-object" href={"/phones/"+p.slug} tabIndex={-1} aria-label={p.name+" की पूरी जानकारी"}>
          <Image width={800} height={800} src={p.image} alt={p.imageAlt} sizes="(max-width:759px) 68vw,(max-width:1450px) 36vw,600px"
            loading={i===index&&!belowGreeting?"eager":"lazy"} fetchPriority={i===index&&!belowGreeting?"high":"auto"}/>
        </Link>}
        <div className="studio-copy">
          <div className="studio-kicker"><i/> {orbit?"INTERACTIVE   /   3D STUDIO":"MOBILE WORLD   /   SPOTLIGHT"}</div>
          <h2 lang="en"><Link href={"/phones/"+p.slug}>{p.name}</Link></h2>
          <p className="studio-camera">{p.highlight}</p>
          <p className="studio-facts"><span>{p.charging}</span><i/>{p.battery}<small> (typical)</small></p>
          <div className="studio-links">
            <Link href={"/phones/"+p.slug}>पूरी जानकारी <IconArrow size={17}/></Link>
            <a href={priceRequest(p,orbit?finish:undefined)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={19}/> दाम पूछिए</a>
          </div>
        </div>
      </div>)}
      {index===first3d && <button type="button" className="photo-switch" onClick={()=>{explore();setPhoto(!photo);}} aria-label={photo?"3D देखें":"Photo"}>
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          {photo ? <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12L3 7m9 5 9-5"/> : <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.6"/><path d="m3 18 5-4 3 2 5-6 5 5"/></>}
        </svg>{photo?"3D देखें":"Photo"}
      </button>}
      {orbit&&<span className="orbit-hint">
        <svg width="24" height="20" viewBox="0 0 28 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 4C-4 5-1 16 14 16S32 5 18 4M9 1l4 3-4 4M14 12v8"/></svg>
        3D · घुमाकर देखें</span>}
      {n>1&&<>
        <button type="button" className="studio-pair" onClick={showPair} aria-haspopup="dialog"><CompareIcon/> Compare</button>
        <div className="studio-turn">
          <button type="button" aria-label="पिछला Phone" onClick={()=>move(index-1)}><IconChevL/></button>
          <button type="button" aria-label="अगला Phone" onClick={()=>move(index+1)}><IconChevR/></button>
        </div>
      </>}
    </div>
    <div className="studio-base">
      <Link href="/phones" className="all-phones">सभी Phones <IconArrow size={17}/></Link>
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
