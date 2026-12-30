'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { drawXiaomi17T, finishes, type Finish } from './xiaomi17tGeometry';
import type { orbitRenderer } from './OrbitRenderer';

type Engine=ReturnType<typeof orbitRenderer>;
type Props={ poster:string; alt:string; onExplore:()=>void; finish:Finish; setFinish:(value:Finish)=>void };
type View='back'|'front'|'camera';
const tau=Math.PI*2;
const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export function Orbit({poster,alt,onExplore,finish,setFinish}:Props) {
  const control=useRef<HTMLDivElement>(null);
  const gpu=useRef<HTMLCanvasElement>(null);
  const cpu=useRef<HTMLCanvasElement>(null);
  const initial=useRef(finish);
  const [detail,setDetail]=useState(false);
  const change=useRef<(action:View|Finish|number)=>void>(()=>{});
  useEffect(()=>{
    const target=control.current!, canvas=gpu.current!, spare=cpu.current!;
    const track=target.closest<HTMLElement>('.orbit-track')!;
    const stage=target.closest<HTMLElement>('.studio')!;
    const mq=matchMedia('(prefers-reduced-motion: reduce)');
    let engine:Engine|undefined, flat:CanvasRenderingContext2D|null=null;
    let factory:typeof orbitRenderer|undefined;
    let loading=false,failed=false,dead=false,visible=false,suspended=false;
    let still=true,manual=false,dragging=false,focus=false;
    let frame=0,timer=0,prev=0,progress=0,drift=0,driftUntil=0,activeUntil=0;
    let name=initial.current,yaw=.47,tilt=-.14,roll=-.205,zoom=0;
    let base=yaw,px=0,py=0,down=0,start=0,pointer=0,lastMove=-Infinity;
    let width=0,height=0,measure=true,layout=true,hover:PointerEvent|undefined;
    const allowed=()=>visible&&!dead&&!suspended&&!document.hidden;
    const canDrift=()=>!manual&&!still&&!dragging;
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
    function stop(){
      cancelAnimationFrame(frame);clearTimeout(timer);
      frame=timer=prev=0;hover=undefined;
    }
    // Idle motion is a brief flourish. No permanent RAF or timer after settling.
    function request(interaction=false){
      if(!allowed()||failed)return;
      if(interaction){
        const now=performance.now();
        activeUntil=now+240;
        driftUntil=saveData?0:now+(engine?4200:2200);
        clearTimeout(timer);timer=0;
      }
      if(!frame&&!timer)frame=requestAnimationFrame(draw);
    }
    function scroll(){
      if(!allowed())return;
      layout=true;request(true);
    }
    function resize(){
      measure=layout=true;request(true);
    }
    function media(){
      still=mq.matches||document.documentElement.dataset.festivalMotion==='paused';
      if(still){hover=undefined;px=py=0;if(!manual)base=.47;}
      resize();
    }
    function release(){
      const previous=engine;engine=undefined;
      previous?.dispose();
    }
    function fallback(){
      if(dead||failed||flat)return;
      delete target.dataset.render;
      release();
      try{flat=spare.getContext('2d');}catch{flat=null;}
      if(!flat){failed=true;stop();return;}
      resize();
    }
    function lost(e:Event){e.preventDefault();fallback();}
    function prepare(){
      if(engine||flat||loading||failed||!allowed())return;
      if(saveData||!window.WebGL2RenderingContext){fallback();return;}
      if(factory){
        try{engine=factory(canvas);measure=true;}
        catch{fallback();}
        return;
      }
      loading=true;
      // A completed chunk must not allocate a context after a tab/slide change.
      import('./OrbitRenderer').then(module=>{
        if(dead)return;
        factory=module.orbitRenderer;loading=false;resize();
      },()=>{loading=false;fallback();});
    }
    function draw(time:number){
      frame=0;
      if(!allowed()||failed)return;
      // Read geometry once per frame, before any DOM writes.
      if(measure){width=target.clientWidth;height=target.clientHeight;}
      if(!width||!height)return;
      if(hover){
        const r=target.getBoundingClientRect();
        px=(hover.clientX-r.left)/r.width-.5;py=(hover.clientY-r.top)/r.height-.5;
        hover=undefined;
      }
      if(layout){
        layout=false;
        const r=track.getBoundingClientRect(),travel=Math.max(stage.offsetHeight * .78,r.height-stage.offsetHeight);
        // IO notifications can lag a fast jump (Home/End or tab restore).
        if(r.bottom<=0||r.top>=window.innerHeight){stop();return;}
        const next=still?0:clamp(-r.top/travel);
        if(!still&&Math.abs(next-progress)>.001&&!dragging&&time-lastMove>500){
          if(manual)yaw-=Math.round((yaw-(.47+next*(Math.PI-.18)))/tau)*tau;
          manual=false;
          if(focus){focus=false;setDetail(false);}
        }
        if(progress!==next){progress=next;stage.style.setProperty('--fly',String(progress));}
      }
      prepare();
      if(!engine&&!flat)return;
      const delta=prev?time-prev:0;
      const elapsed=Math.min(delta||16,55);
      const smoothing=still||dragging?1:1-Math.exp(-elapsed/100);
      const animate=canDrift()&&time<driftUntil;
      const responsive=dragging||time<activeUntil;
      if(animate)drift+=elapsed/1000;
      const t=still?0:drift,interactive=manual||still||dragging;
      const angle=interactive?base:.47+progress*(Math.PI-.18)+.13*Math.sin(t*.94)+px*.38;
      const x=focus?-.045:-.14+(still?0:.06*Math.sin(t*1.04)+py*.19);
      const z=focus?-.075:-.205+(interactive?0:progress*.31+.035*Math.cos(t*.79));
      yaw+=(angle-yaw)*smoothing;tilt+=(x-tilt)*smoothing;roll+=(z-roll)*smoothing;
      zoom+=((focus?1:0)-zoom)*smoothing;
      try{
        if(engine){
          if(measure)engine.resize(width,height);
          engine.draw(yaw,tilt,roll,zoom,name,responsive?delta:0);
        }else if(flat){
          if(measure){
            const scale=Math.min(window.devicePixelRatio||1,1.5,1100/Math.max(width,height));
            const w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale));
            if(spare.width!==w)spare.width=w;
            if(spare.height!==h)spare.height=h;
          }
          drawXiaomi17T(flat,yaw*360/tau,name);
          spare.style.transform='translate('+zoom*9+'%,'+-zoom*62+'%) rotate('+roll+'rad) scale('+(1+zoom*2.1)+')';
        }
      }catch{
        if(engine)fallback();
        else{failed=true;delete target.dataset.render;stop();}
        return;
      }
      measure=false;prev=time;
      const kind=engine?'webgl':'canvas';
      if(target.dataset.render!==kind)target.dataset.render=kind;
      const moving=Math.abs(yaw-angle)+Math.abs(zoom-Number(focus))+Math.abs(roll-z)+Math.abs(tilt-x)>.002;
      if(!still&&(animate||moving)){
        if(responsive||!animate)request();
        else timer=window.setTimeout(()=>{timer=0;request();},engine?32:56);
      }else prev=0;
    }
    function begin(e:PointerEvent){
      if(!e.isPrimary||e.button!==0)return;
      hover=undefined;down=e.clientX;start=yaw;pointer=e.pointerId;
      target.setPointerCapture(pointer);dragging=true;
    }
    function move(e:PointerEvent){
      if(!dragging){
        if(e.pointerType==='mouse'&&!still) {
          hover=e;request(true);
        }
        return;
      }
      if(e.pointerId!==pointer||Math.abs(e.clientX-down)<3)return;
      lastMove=performance.now();
      if(!manual)onExplore();
      manual=true;focus=false;setDetail(false);
      base=start+(e.clientX-down)*tau/Math.max(width*.78,200);request(true);
    }
    function end(){dragging=false;hover=undefined;px=py=0;request(true);}
    change.current=action=>{
      if(typeof action==='string'&&action in finishes){name=action as Finish;lastMove=performance.now();}
      else {
        manual=true;lastMove=performance.now();
        focus=action==='camera';setDetail(focus);
        if(typeof action==='number')base=yaw+action;
        else{
          const desired=action==='front'?Math.PI+.16:focus?.14:.47;
          base=desired+Math.round((yaw-desired)/tau)*tau;
        }
        if(still)yaw=base;
      }
      request(true);
    };
    function sync(){
      if(allowed())resize();
      else{stop();dragging=false;px=py=0;}
    }
    function hide(){suspended=true;sync();}
    function show(){suspended=false;sync();}
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
      const entry=entries[entries.length-1];
      visible=entry.isIntersecting;sync();
    }):null;
    // Very old browsers keep a functional 2D viewer without importing Three.
    if(observer)observer.observe(target);
    else{visible=true;fallback();}
    const size=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    size?.observe(target);size?.observe(stage);
    window.addEventListener('resize',resize);
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('mw-festival-motion',media);
    window.addEventListener('pagehide',hide);window.addEventListener('pageshow',show);
    document.addEventListener('visibilitychange',sync);
    mq.addEventListener?.('change',media);
    target.addEventListener('pointerdown',begin);target.addEventListener('pointermove',move);
    target.addEventListener('lostpointercapture',end);target.addEventListener('pointerleave',end);
    target.addEventListener('pointercancel',end);target.addEventListener('pointerup',end);
    canvas.addEventListener('webglcontextlost',lost);
    media();
    return ()=>{
      dead=true;stop();observer?.disconnect();size?.disconnect();
      window.removeEventListener('resize',resize);window.removeEventListener('scroll',scroll);
      window.removeEventListener('mw-festival-motion',media);
      window.removeEventListener('pagehide',hide);window.removeEventListener('pageshow',show);
      document.removeEventListener('visibilitychange',sync);mq.removeEventListener?.('change',media);
      target.removeEventListener('pointerdown',begin);target.removeEventListener('pointermove',move);
      target.removeEventListener('lostpointercapture',end);target.removeEventListener('pointerleave',end);
      target.removeEventListener('pointercancel',end);target.removeEventListener('pointerup',end);
      canvas.removeEventListener('webglcontextlost',lost);release();
      delete target.dataset.render;stage.style.removeProperty('--fly');
    };
  },[onExplore]);
  const act=(action:Parameters<typeof change.current>[0])=>{onExplore();change.current(action);};
  return <>
    <div className="orbit-model" ref={control} role="group" tabIndex={0}
      aria-label="Xiaomi 17T का 3D चित्र। घुमाने के लिए दाएँ या बाएँ खींचिए या Arrow Keys दबाइए।"
      onKeyDown={e=>{
        if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();act(e.key==='ArrowRight'?.52:-.52);}
        if(e.key==='Home'){e.preventDefault();act('back');}
      }}>
      <Image src={poster} width={800} height={800} sizes="(max-width:760px) 65vw, 34vw" loading="eager" fetchPriority="high" alt={alt}/>
      <canvas aria-hidden="true" ref={gpu}/><canvas aria-hidden="true" ref={cpu}/>
    </div>
    <div className="orbit-paint" role="group" aria-label="Phone का Colour">
      {(Object.keys(finishes) as Finish[]).map(name=>
        <button type="button" key={name} title={name} aria-label={name} aria-pressed={finish===name}
          onClick={()=>{setFinish(name);act(name);}}><i style={{background:finishes[name].mid}}/></button>)}
      <span lang="en" aria-live="polite">{finish}</span>
    </div>
    <div className="orbit-controls">
      <button type="button" onClick={()=>act(detail?'back':'camera')} aria-pressed={detail}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><circle cx="14" cy="10" r="1"/></svg>
        {detail?'पूरा Phone':'Camera'}</button>
      <button type="button" onClick={()=>act('front')}>Screen</button>
      <button type="button" onClick={()=>act('back')}>Back</button>
    </div>
  </>;
}
