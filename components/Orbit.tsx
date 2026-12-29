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
    let engine:Engine|undefined,flat:CanvasRenderingContext2D|null=null;
    let visible=false,dead=false,still=true,frame=0,prev=0,progress=0;
    let name=initial.current,yaw=.47,tilt=-.14,roll=-.205,zoom=0;
    let base=yaw,focus=false,manual=false,dragging=false,px=0,py=0,down=0,start=0,pointer=0;
    let lastMove=0;
    const resize=()=>{
      const w=target.clientWidth,h=target.clientHeight;
      if(!w||!h)return;
      if(engine)engine.resize(w,h);
      if(flat){spare.width=Math.round(w*1.5);spare.height=Math.round(h*1.5);}
      scroll();
    };
    const draw=(time:number)=>{
      frame=0;
      if(dead||!visible||document.hidden||(!engine&&!flat))return;
      // Keep idle reflections lightweight. A direct gesture always renders immediately.
      if(!manual&&!still&&!dragging&&time-prev<32&&time-lastMove>200&&Math.abs(yaw-(.47+progress*(Math.PI-.18)))<.16) {
        request();return;
      }
      const smoothing=still||dragging?1:1-Math.exp(-Math.min((time-prev)||16,55)/100);
      const t=still?0:time/1000,interactive=manual||still||dragging;
      prev=time;
      const angle=interactive?base:.47+progress*(Math.PI-.18)+.13*Math.sin(t*.94)+px*.38;
      const x=focus?-.045:-.14+(still?0:.06*Math.sin(t*1.04)+py*.19);
      const z=focus?-.075:-.205+(interactive?0:progress*.31+.035*Math.cos(t*.79));
      yaw+=(angle-yaw)*smoothing;tilt+=(x-tilt)*smoothing;roll+=(z-roll)*smoothing;
      zoom+=((focus?1:0)-zoom)*smoothing;
      if(engine)engine.draw(yaw,tilt,roll,zoom,name);
      if(flat){
        drawXiaomi17T(flat,yaw*360/tau,name);
        spare.style.transform='translate('+zoom*9+'%,'+-zoom*62+'%) rotate('+roll+'rad) scale('+(1+zoom*2.1)+')';
      }
      target.dataset.render=engine?'webgl':'canvas';
      if(!still&&(!manual||Math.abs(yaw-angle)+Math.abs(zoom-Number(focus))+Math.abs(roll-z)+Math.abs(tilt-x)>.002))request();
    };
    function request(){
      if(!frame&&!dead&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
    }
    function scroll(){
      const r=track.getBoundingClientRect(),travel=Math.max(1,r.height-stage.offsetHeight);
      const next=still?0:clamp(-r.top/travel);
      if(!still&&Math.abs(next-progress)>.001&&!dragging&&performance.now()-lastMove>500) {
        if(manual)yaw-=Math.round((yaw-(.47+next*(Math.PI-.18)))/tau)*tau;
        manual=false;
        if(focus){focus=false;setDetail(false);}
      }
      progress=next;
      stage.style.setProperty('--fly',String(progress));
      request();
    }
    function media(){
      still=mq.matches||document.documentElement.dataset.festivalMotion==='paused';
      if(still){px=py=0;if(!manual)base=.47;}
      scroll();
    }
    function fallback(){
      if(dead||flat)return;
      flat=spare.getContext('2d');
      engine?.dispose();engine=undefined;
      resize();
    }
    function lost(e:Event){e.preventDefault();fallback();}
    function begin(e:PointerEvent){
      if(!e.isPrimary||e.button!==0)return;
      down=e.clientX;start=yaw;pointer=e.pointerId;
      target.setPointerCapture(pointer);dragging=true;
    }
    function move(e:PointerEvent){
      if(!dragging){
        if(e.pointerType==='mouse'&&!still) {
          const r=target.getBoundingClientRect();
          px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5;request();
        }
        return;
      }
      if(e.pointerId!==pointer||Math.abs(e.clientX-down)<3)return;
      lastMove=performance.now();
      if(!manual)onExplore();
      manual=true;focus=false;setDetail(false);
      base=start+(e.clientX-down)*tau/Math.max(target.clientWidth*.78,200);request();
    }
    function end(){dragging=false;px=py=0;request();}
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
      request();
    };
    const visibleObserver=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible)scroll();
    });
    visibleObserver.observe(target);
    const size=new ResizeObserver(resize);size.observe(target);
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('mw-festival-motion',media);
    document.addEventListener('visibilitychange',scroll);
    mq.addEventListener('change',media);
    target.addEventListener('pointerdown',begin);target.addEventListener('pointermove',move);
    target.addEventListener('lostpointercapture',end);target.addEventListener('pointerleave',end);
    canvas.addEventListener('webglcontextlost',lost);
    media();
    // Keep the official image visible while the optional rendering code loads.
    if(!window.WebGL2RenderingContext)fallback();
    else import('./OrbitRenderer').then(({orbitRenderer})=>{
      if(dead||flat)return;
      engine=orbitRenderer(canvas);resize();
    }).catch(fallback);
    return ()=>{
      dead=true;cancelAnimationFrame(frame);visibleObserver.disconnect();size.disconnect();
      window.removeEventListener('scroll',scroll);window.removeEventListener('mw-festival-motion',media);
      document.removeEventListener('visibilitychange',scroll);mq.removeEventListener('change',media);
      target.removeEventListener('pointerdown',begin);target.removeEventListener('pointermove',move);
      target.removeEventListener('lostpointercapture',end);target.removeEventListener('pointerleave',end);
      canvas.removeEventListener('webglcontextlost',lost);engine?.dispose();stage.style.removeProperty('--fly');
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
