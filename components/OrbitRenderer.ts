// Loaded only when the 17T is in view. The housing uses the published overall
// measurements; surface finish, wallpaper and camera relief are illustrative.
import * as T from 'three';
import { finishes, type Finish } from './xiaomi17tGeometry';

function texture(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
  const image=document.createElement('canvas');
  image.width=w; image.height=h;
  paint(image.getContext('2d')!);
  const map=new T.CanvasTexture(image);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}

function studio() {
  const env=texture(768,384,c=>{
    const g=c.createLinearGradient(0,0,0,384);
    ['#ffffff','#b9cffc','#212034','#f8c7a5','#261d40','#0a0710'].forEach((s,i)=>g.addColorStop(i/5,s));
    c.fillStyle=g; c.fillRect(0,0,768,384);
    for(const [x,width] of [[42,12],[85,110],[208,5],[270,60],[433,10],[531,74],[630,30],[699,9]]) {
      c.fillStyle='#fff'; c.fillRect(x,40,width,230);
      c.fillStyle='#0c0924'; c.fillRect(x+width,60,25,250);
    }
  });
  env.mapping=T.EquirectangularReflectionMapping;
  return env;
}

function shape(w:number,h:number,r:number) {
  const x=w/2,y=h/2;
  const a=new T.Shape();
  a.moveTo(-x+r,-y); a.lineTo(x-r,-y);
  a.absarc(x-r,-y+r,r,-Math.PI/2,0,false);a.lineTo(x,y-r);
  a.absarc(x-r,y-r,r,0,Math.PI/2,false);a.lineTo(-x+r,y);
  a.absarc(-x+r,y-r,r,Math.PI/2,Math.PI,false);a.lineTo(-x,-y+r);
  a.absarc(-x+r,-y+r,r,Math.PI,1.5*Math.PI,false);
  return a;
}

export function orbitRenderer(canvas:HTMLCanvasElement) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
  try{return createScene(renderer,canvas);}
  catch(error){renderer.dispose();throw error;}
}

function createScene(renderer:T.WebGLRenderer,canvas:HTMLCanvasElement) {
  const scene=new T.Scene(), rig=new T.Group(), camera=new T.PerspectiveCamera(28,1,5,800);
  camera.position.z=404;
  scene.add(rig);
  const env=studio();
  scene.environment=env;
  scene.environmentIntensity=1.25;
  const key=new T.DirectionalLight('#fff3ed',1.45);
  key.position.set(70,80,80); scene.add(key);
  const rim=new T.DirectionalLight('#b3cbff',2.2);
  rim.position.set(-120,-10,-60);scene.add(rim);
  const metal=(color:string,roughness=.2,metalness=.79)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const frame=metal('#efd5eb',.16), edge=metal('#e4d4e8',.2,.59), rimMetal=metal('#9d94a1',.16,.96);
  const dark=metal('#101018',.28,.41), glass=metal('#141426',.13,.28);
  function add<M extends T.Material>(g:T.BufferGeometry,m:M,x:number,y:number,z:number) {
    const mesh=new T.Mesh(g,m); mesh.position.set(x,y,z);rig.add(mesh);return mesh;
  }
  function block(w:number,h:number,d:number,r:number,b:number,m:T.Material,x:number,y:number,z:number) {
    const g=new T.ExtrudeGeometry(shape(w-2*b,h-2*b,r-b),{depth:d-2*b,bevelSegments:4,bevelSize:b,bevelThickness:b,curveSegments:8});
    g.translate(0,0,b-d/2);return add(g,m,x,y,z);
  }
  function plate(w:number,h:number,r:number,map:T.Texture,z:number,x=0,y=0) {
    const g=new T.ShapeGeometry(shape(w,h,r),10);
    const {position,uv}=g.attributes;
    for(let i=0;i<uv.count;i++)uv.setXY(i,position.getX(i)/w+.5,position.getY(i)/h+.5);
    return add(g,new T.MeshBasicMaterial({map}),x,y,z);
  }
  const gradient=(g:CanvasGradient,...stops:string[])=>{
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
  };
  const finishMaps=new Map<Finish,T.CanvasTexture[]>();
  function paints(name:Finish) {
    const prev=finishMaps.get(name);
    if(prev)return prev;
    const {high,mid,low,shade}=finishes[name];
    const back=texture(450,944,c=>{
      c.fillStyle=gradient(c.createLinearGradient(90,0,400,960),high,mid,mid,low,shade);c.fillRect(0,0,450,944);
      c.save();c.translate(75,833);c.rotate(-Math.PI/2);c.fillStyle=name==='Black'?'#aaa8b088':shade+'aa';
      c.font='600 29px sans-serif';c.fillText('xiaomi',0,0); c.restore();
      const sh=c.createRadialGradient(151,170,94,151,170,168);
      sh.addColorStop(0,'#0d07154a');sh.addColorStop(1,'#10071b00'); c.fillStyle=sh;c.fillRect(0,0,450,500);
    });
    const face=texture(480,1024,c=>{
      c.fillStyle=gradient(c.createLinearGradient(0,120,410,910),high,mid,shade);c.fillRect(0,0,480,1024);
      for(let i=0;i<5;i++) {
        c.fillStyle=gradient(c.createLinearGradient(15,160+i*140,490,535+i*90),i%2?mid:high,low,shade,low,high);
        c.beginPath();c.moveTo(-20,135+i*151);c.bezierCurveTo(345,225+i*15,715,750-i*65,450,1100);
        c.lineTo(-20,1100);c.closePath();c.fill();
      }
      c.fillStyle='#091020';c.beginPath();c.arc(240,40,13,0,7);c.fill();c.fillStyle='#384761';c.beginPath();c.arc(243,38,4,0,7);c.fill();
    });
    const island=texture(400,400,c=>{
      c.fillStyle=gradient(c.createLinearGradient(75,0,330,390),high,mid,high,mid);c.fillRect(0,0,400,400);
      c.translate(200,200);c.rotate(-Math.PI/2);c.fillStyle=name==='Black'?'#fff':shade;
      c.textAlign='center';c.font='bold 17px sans-serif';c.fillText('LEICA',0,3);
    });
    const group=[back,face,island];finishMaps.set(name,group);return group;
  }
  const [back,face,deck]=paints('Violet');
  block(75.2,157.6,8.17,11.3,.73,frame,0,0,0);
  const rear=plate(74,156.4,10.8,back,4.1);
  block(74.7,157,.45,11,.13,dark,0,0,-4);
  const screen=plate(71.4,153.8,9.45,face,-4.25);screen.rotation.y=Math.PI;
  block(39.55,39.55,3.25,10.6,.74,edge,-13.9,54.6,5.71);
  const island=plate(38.3,38.3,9.97,deck,7.35,-13.9,54.6);
  block(2.3,7.8,.35,1.14,.11,new T.MeshBasicMaterial({color:'#fff5d5'}),10.7,54.6,4.2);
  const optic=texture(192,192,c=>{
    c.fillStyle=gradient(c.createRadialGradient(99,92,4,96,96,94),'#010109','#100d24','#4b4974','#070817','#252434','#080911','#17161c');
    c.fillRect(0,0,192,192);
    c.fillStyle=gradient(c.createRadialGradient(111,78,0,111,78,17),'white','#95aff9','#9595ff00');c.fillRect(0,0,192,192);
    c.fillStyle='#b4d8f5'; c.beginPath();c.arc(84,118,4,0,7);c.fill();
  });
  const opticMat=new T.MeshBasicMaterial({map:optic});
  for(const dx of [-9.4,9.4])for(const dy of [-9.4,9.4]) {
    const x=dx-13.9,y=dy+54.6;
    add(new T.CylinderGeometry(8.65,8.75,.92,48),rimMetal,x,y,7.73).rotation.x=Math.PI/2;
    const sensor=dy<0&&dx>0;
    add(new T.CircleGeometry(8.42,48),sensor?glass:opticMat,x,y,8.22);
    if(sensor)add(new T.CircleGeometry(1.6,20),dark,x,y,8.27);
    if(dy<0&&dx<0) {
      const glassSquare=plate(6.9,6.9,.54,optic,8.27,x,y);
      glassSquare.material.color.set('#c3ddff');
    }
    add(new T.TorusGeometry(8.36,.13,6,48),dark,x,y,8.26);
  }
  for(const [y,h] of [[30,22.5],[8,11.4]])block(3.45,h,1.1,1.7,.29,edge,-37.9,y,0).rotation.y=-Math.PI/2;
  block(9.9,2.9,.3,1.44,.08,dark,0,-78.76,0).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++)add(new T.CircleGeometry(.65,12),dark,12+i*2,-78.83,0).rotation.x=Math.PI/2;
  let colour:Finish|undefined;
  // Hold the original optics, geometry, antialiasing and textures at every tier.
  // Only the drawing buffer changes. Ignore paused tabs and deliberate idle gaps.
  const nav=navigator as Navigator & {deviceMemory?:number;connection?:{saveData?:boolean}};
  const modest=!!nav.connection?.saveData||(nav.deviceMemory??8)<=4||(nav.hardwareConcurrency||8)<=4;
  const scales=[1,1.35,1.8];
  let tier=modest?1:2,slow=0,fast=0,w=0,h=0;
  function buffer(){
    const ratio=Math.min(window.devicePixelRatio||1,scales[tier],1100/Math.max(w,h),
      Math.sqrt((modest?680000:1100000)/(w*h)));
    const x=Math.max(1,Math.round(w*ratio)),y=Math.max(1,Math.round(h*ratio));
    if(canvas.width!==x||canvas.height!==y)renderer.setSize(x,y,false);
  }
  function tune(ms:number){
    if(ms<=0||ms>160){slow=fast=0;return;}
    slow=ms>30?slow+1:Math.max(0,slow-1);
    fast=ms<20?fast+1:0;
    if(slow>=6&&tier>0){tier--;slow=fast=0;buffer();}
    else if(fast>=60&&tier<(modest?1:2)){tier++;slow=fast=0;buffer();}
  }
  return {
    resize(width:number,height:number) {
      w=width;h=height;buffer();
      camera.aspect=w/h;camera.position.z=404*Math.max(1,.71/camera.aspect); camera.updateProjectionMatrix();
    },
    draw(yaw:number,tilt:number,roll:number,focus:number,name:Finish,frameMs=0){
      tune(frameMs);
      if(name!==colour) {
        const [b,f,d]=paints(name);rear.material.map=b;screen.material.map=f;island.material.map=d;
        frame.color.set(finishes[name].mid);edge.color.set(finishes[name].high);colour=name;
      }
      rig.rotation.set(tilt,yaw,roll,'ZXY');rig.scale.setScalar(1+1.47*focus);
      rig.position.set(28*focus,-125*focus,0);
      renderer.render(scene,camera);
    },
    dispose() {
      const materials=new Set<T.Material>();
      rig.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();materials.add(o.material);}});
      materials.forEach(m=>m.dispose());env.dispose();optic.dispose();
      finishMaps.forEach(maps=>maps.forEach(map=>map.dispose()));
      renderer.dispose();
    }
  };
}
