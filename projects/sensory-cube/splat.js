// 3D view of the cube. Uses Spark (sparkjs.dev) on three.js.
// Shows the real capture from data-splat if it loads, otherwise a generated placeholder cube.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const cv=document.getElementById('splat'),status=document.getElementById('splat-status');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,50);
cam.position.set(2.9,2.1,3.6);
// Auto-orbit: SPIN is the speed (2 = one turn in about 30 s; 0.6 = about 100 s).
// After someone turns the cube by hand, it waits RESUME_AFTER ms, then eases back into spinning.
const SPIN=0.6,RESUME_AFTER=8000,EASE_IN=2500;
const ctl=new OrbitControls(cam,cv);ctl.enableZoom=false;ctl.enablePan=false;ctl.enableDamping=true;ctl.autoRotate=!reduce;ctl.autoRotateSpeed=SPIN;
let resumeTimer=0,easeStart=0;
ctl.addEventListener('start',()=>{clearTimeout(resumeTimer);easeStart=0;ctl.autoRotate=false});
ctl.addEventListener('end',()=>{if(reduce)return;clearTimeout(resumeTimer);resumeTimer=setTimeout(()=>{easeStart=performance.now();ctl.autoRotateSpeed=0;ctl.autoRotate=true},RESUME_AFTER)});
const easeSpin=()=>{if(!easeStart)return;const t=Math.min(1,(performance.now()-easeStart)/EASE_IN);ctl.autoRotateSpeed=SPIN*t*t*(3-2*t);if(t>=1)easeStart=0};
const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(w&&h){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}};
new ResizeObserver(size).observe(cv);size();

// Placeholder: a pillowy cube built from ~27k gaussians, one fabric pattern per face.
function gen(){
  const S=[],V=(a)=>new THREE.Vector3(...a),Z=new THREE.Vector3(0,0,1);
  const F=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
  const pat=[
    (u,v)=>Math.sin(u*20)>0?0x8fa58c:0xb3c3ad,
    (u,v)=>((Math.floor((u+1)*2)+Math.floor((v+1)*2))%2)?0x1c1c1e:0xf1ede4,
    (u,v)=>{const a=((u+1)*3)%1-.5,b=((v+1)*3)%1-.5;return a*a+b*b<.06?0xf3ead6:0xd9a441},
    (u,v)=>(Math.abs(u-v)<.04||Math.abs(u+v)<.04)?0xb9ab90:0xd8cdb8,
    (u,v)=>Math.abs(Math.sin(v*9+Math.sin(u*6)*1.2))<.22?0xf3e4d6:0xc8674a,
    (u,v)=>u*u+v*v<.2?(u-v>.25?0xeef1f4:0xbfc6cc):0x7f9bb0];
  const N=66,SC=.72,q=new THREE.Quaternion();
  const place=(p,n,u,v)=>{const r=p.length(),o=p.clone().multiplyScalar(.68).addScaledVector(p,.32*1.42/r);o.addScaledVector(n,.12*(1-u*u)*(1-v*v));return o.multiplyScalar(SC)};
  const col=(h,m=1)=>new THREE.Color().setRGB((h>>16&255)/255*m,(h>>8&255)/255*m,(h&255)/255*m,THREE.LinearSRGBColorSpace);
  F.forEach(([n,t,b],f)=>{n=V(n);t=V(t);b=V(b);
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){
      const u=-1+2*(i+Math.random())/N,v=-1+2*(j+Math.random())/N;
      const p=n.clone().addScaledVector(t,u).addScaledVector(b,v),o=place(p,n,u,v);
      const dir=n.clone().multiplyScalar(.6).addScaledVector(o.clone().normalize(),.4).normalize();
      o.addScaledVector(dir,(Math.random()-.5)*.012);
      const edge=Math.max(Math.abs(u),Math.abs(v))>.94,s=.013*(.85+Math.random()*.45);
      S.push({p:o,s:new THREE.Vector3(s,s,s*.25),q:q.clone().setFromUnitVectors(Z,dir),o:.92,c:col(pat[f](u,v),(edge?.72:1)*(.94+Math.random()*.08))})}});
  [[[0,0,1],[1,0,0],-.3,0xff5a1f],[[0,0,1],[0,1,0],.35,0xf1ede4],[[1,0,0],[0,1,0],.1,0x7f9bb0],[[-1,0,0],[0,0,1],-.2,0xd9a441],[[0,1,0],[0,0,-1],.4,0xc8674a]].forEach(([a,b,off,h])=>{
    a=V(a);b=V(b);const e=new THREE.Vector3().crossVectors(a,b),out=a.clone().add(b).normalize(),side=new THREE.Vector3().crossVectors(out,e);
    const base=place(a.clone().add(b).addScaledVector(e,off),out,1,1);
    for(let i=0;i<=30;i++)for(let w=0;w<6;w++){const ang=Math.PI*i/30;
      const p=base.clone().addScaledVector(out,Math.sin(ang)*.17).addScaledVector(e,Math.cos(ang)*.06).addScaledVector(side,(w/5-.5)*.07);
      S.push({p,s:new THREE.Vector3(.009,.009,.003),q:q.clone().setFromUnitVectors(Z,side),o:.95,c:col(h,i%6<3&&h===0xf1ede4?.6:1)})}});
  return S}
const splats=gen();
let mesh=null;
// Real capture: set data-splat="splat/cube.sog" (or .spz/.ply) on the canvas in cube-index.html.
const url=cv.dataset.splat||'';

function fallback(why){
  if(mesh){scene.remove(mesh);mesh=null}
  scene.children.slice().forEach(c=>scene.remove(c));
  const g=new THREE.BufferGeometry(),P=new Float32Array(splats.length*3),C=new Float32Array(splats.length*3);
  splats.forEach((s,i)=>{P.set([s.p.x,s.p.y,s.p.z],i*3);C.set([s.c.r,s.c.g,s.c.b],i*3)});
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'#fff');gr.addColorStop(.6,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
  R.outputColorSpace=THREE.LinearSRGBColorSpace;
  scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:.04,vertexColors:true,map:new THREE.CanvasTexture(c),transparent:true,alphaTest:.35,depthWrite:true})));
  status.textContent='Placeholder · point preview'+(why?' (splat renderer unavailable here)':'');}


// Centre and size a real capture to fit the view. Uses the middle 90% of splats on each axis,
// so stray floaters from the capture don't throw the framing off.
function frame(m){
  const xs=[],ys=[],zs=[];
  m.forEachSplat((i,c)=>{xs.push(c.x);ys.push(c.y);zs.push(c.z)});
  if(!xs.length)return;
  const mid=a=>{a.sort((p,q)=>p-q);const lo=a[Math.floor(a.length*.05)],hi=a[Math.floor(a.length*.95)];return[(lo+hi)/2,hi-lo]};
  const [cx,sx]=mid(xs),[cy,sy]=mid(ys),[cz,sz]=mid(zs);
  const k=1.6/Math.max(sx,sy,sz,1e-6);
  m.scale.setScalar(k);
  m.position.copy(new THREE.Vector3(cx,cy,cz).applyQuaternion(m.quaternion).multiplyScalar(-k));
}

try{
  const SP=await import('@sparkjsdev/spark');
  const spark=new SP.SparkRenderer({renderer:R});scene.add(spark);
  const wait=(m,ms)=>Promise.race([m.initialized,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timed out after '+ms/1000+' s')),ms))]);
  let real=false,problem='';
  if(url&&location.protocol==='file:')problem='open the page through a local server or GitHub Pages, browsers block loading it from a file';
  else if(url){
    const name=url.split('/').pop();
    try{
      // Check the file is there first, for a clear message if the name or folder is wrong.
      const head=await fetch(url,{method:'HEAD'});
      if(!head.ok)throw new Error(head.status===404?'file not found, check the name and folder (capitals matter)':'server answered '+head.status);
      status.textContent='Loading '+name+'…';
      mesh=new SP.SplatMesh({url,onProgress:e=>{if(e.total)status.textContent=`Loading ${name}… ${Math.round(e.loaded/e.total*100)}%`}});
      mesh.quaternion.set(1,0,0,0);scene.add(mesh);await wait(mesh,120000);frame(mesh);real=true;
    }catch(e){console.warn('Could not load '+url+', showing placeholder',e);problem=e.message||String(e);if(mesh){scene.remove(mesh);mesh=null}}
  }
  if(!real){mesh=new SP.SplatMesh({constructSplats:(ps)=>{for(const s of splats)ps.pushSplat(s.p,s.s,s.q,s.o,s.c)}});scene.add(mesh);await wait(mesh,20000)}
  status.textContent=real?'3D Gaussian splat · drag to orbit':problem?`Placeholder · couldn't load ${url}: ${problem}`:`Placeholder splat · ${splats.length.toLocaleString()} gaussians · drag to orbit`;
}catch(err){console.warn('Spark unavailable, using point preview',err);fallback(true)}
addEventListener('unhandledrejection',e=>{if(mesh&&/wasm|WebAssembly/i.test(String(e.reason)))fallback(true)});

let visible=true;
new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(cv);
R.setAnimationLoop(()=>{if(!visible||document.hidden)return;easeSpin();ctl.update();R.render(scene,cam)});
