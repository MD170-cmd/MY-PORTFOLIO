/* INTRO: a CPU chip powers on, turns into a globe, then forms the <MMM/> logo, then the site opens.
   Change the timings in T (milliseconds). Skip button / Esc / Enter ends it early. */
window.PF={reduce:matchMedia('(prefers-reduced-motion:reduce)').matches,accent:'#5cc8f5',onReady:[]};
(function(){
const boot=document.getElementById('boot'),cv=document.getElementById('introCv'),cap=document.getElementById('introCap'),skip=document.getElementById('skipIntro');
const cx=cv.getContext('2d');
let raf=0,done=false;
function finish(){
  if(done)return;done=true;cancelAnimationFrame(raf);
  boot.classList.add('done');
  if(!PF.reduce)document.getElementById('name').classList.add('glitch');
  PF.onReady.forEach(f=>f());
}
skip.addEventListener('click',finish);
addEventListener('keydown',e=>{if(!done&&(e.key==='Escape'||e.key==='Enter'))finish()});
if(PF.reduce||!cx){setTimeout(finish,250);return}
skip.focus({preventScroll:true});

const T={on:1500,globe:3200,text:4400,end:5100};
const small=innerWidth<700,N=small?340:640,D=3.4;
let W,H,S,dpr;
function size(){dpr=Math.min(devicePixelRatio||1,small?1.5:2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);S=Math.min(W*.28,H*.30)}
size();addEventListener('resize',size);
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* 1) chip points: outline, die, pins, traces */
function perim(h,z){const t=Math.random()*4,s=t|0,u=(t-s)*2*h-h;return[[u,-h],[h,u],[u,h],[-h,u]][s].concat(z)}
function chipPt(){
  const r=Math.random(),zz=(Math.random()<.5?-1:1)*.07;
  if(r<.36)return perim(.9,zz);
  if(r<.58)return perim(.5,zz);
  if(r<.8){const s=(Math.random()*4)|0,p=-.7+((Math.random()*8)|0)*.2,d=rnd(.9,1.18);return[[p,-d],[d,p],[p,d],[-d,p]][s].concat(rnd(-.04,.04))}
  const s=(Math.random()*4)|0,c=-.4+((Math.random()*5)|0)*.2,d=rnd(.5,.9);return[[c,-d],[d,c],[c,d],[-d,c]][s].concat(zz);
}
/* 2) logo points from text */
function textPts(){
  const c=document.createElement('canvas');c.width=700;c.height=180;const x=c.getContext('2d');
  x.fillStyle='#fff';x.font='700 130px "JetBrains Mono",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('<MMM/>',350,92);
  const d=x.getImageData(0,0,700,180).data,pts=[];
  for(let py=0;py<180;py+=3)for(let px=0;px<700;px+=3)if(d[(py*700+px)*4+3]>128)pts.push([(px-350)*.0055,(py-90)*.0055,0]);
  if(!pts.length)pts.push([0,0,0]);
  for(let i=pts.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
  return pts;
}
const tp=textPts(),P=[];
for(let i=0;i<N;i++){
  const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996;
  P.push({c:chipPt(),s:[Math.cos(th)*r*1.05,y*1.05,Math.sin(th)*r*1.05],t:tp[i%tp.length],k:Math.random()<.65,ph:Math.random()*6.28,sz:rnd(1.3,2.3)});
}
const SX=new Float32Array(N),SY=new Float32Array(N),RX=new Float32Array(N),RY=new Float32Array(N),RZ=new Float32Array(N);
let mx=0,my=0;boot.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5});
let capState=-1;
const caps=['> powering on...','> connecting to the world...','> hello, welcome'];
const t0=performance.now();

function frame(now){
  const t=now-t0;
  if(t>T.end){finish();return}
  const e1=ease(clamp((t-T.on)/(T.globe-T.on))),e2=ease(clamp((t-T.globe)/(T.text-T.globe)));
  const st=t<T.on?0:t<T.globe?1:2;if(st!==capState){capState=st;cap.textContent=caps[st]}
  const ry=(-.45+t*.00085)*(1-e2)+mx*.5*(1-e2),rx=(.4-.15*e1)*(1-e2)+my*.4*(1-e2);
  const cr=Math.cos(ry),sr=Math.sin(ry),cxr=Math.cos(rx),sxr=Math.sin(rx),cy=H*.46;
  const rot=(x,y,z,o)=>{const x1=x*cr+z*sr,z1=-x*sr+z*cr;o[0]=x1;o[1]=y*cxr-z1*sxr;o[2]=y*sxr+z1*cxr;return o};
  const o=[0,0,0],proj=(x,y,z)=>{rot(x,y,z,o);const f=D/(D+o[2]);return[W/2+o[0]*f*S,cy+o[1]*f*S,f]};
  cx.clearRect(0,0,W,H);cx.globalCompositeOperation='source-over';

  /* chip body (solid slab) fades out while it turns into a globe */
  const qa=clamp(t/500)*(1-clamp(e1*2.5));
  if(qa>0.01){
    const h=.9,zt=.07,top=[[-h,-h],[h,-h],[h,h],[-h,h]].map(c=>proj(c[0],c[1],zt)),bot=[[-h,-h],[h,-h],[h,h],[-h,h]].map(c=>proj(c[0],c[1],-zt));
    const poly=(a,fill,stroke,w)=>{cx.beginPath();a.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}cx.strokeStyle=stroke;cx.lineWidth=w;cx.stroke()};
    poly(bot,null,`rgba(92,200,245,${.3*qa})`,1);
    cx.strokeStyle=`rgba(92,200,245,${.3*qa})`;cx.lineWidth=1;cx.beginPath();for(let i=0;i<4;i++){cx.moveTo(top[i][0],top[i][1]);cx.lineTo(bot[i][0],bot[i][1])}cx.stroke();
    poly(top,`rgba(8,16,28,${.92*qa})`,`rgba(92,200,245,${.85*qa})`,1.6);
    const die=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(c=>proj(c[0],c[1],zt));
    poly(die,`rgba(0,123,167,${.18*qa})`,`rgba(255,45,149,${.7*qa})`,1.4);
  }
  /* particles */
  const sw=Math.sin(Math.PI*e1)*.35+Math.sin(Math.PI*e2)*.3;
  const wave=t/T.on*1.8;
  const pts=[];
  for(let i=0;i<N;i++){
    const p=P[i];
    let x=p.c[0]+(p.s[0]-p.c[0])*e1,y=p.c[1]+(p.s[1]-p.c[1])*e1,z=p.c[2]+(p.s[2]-p.c[2])*e1;
    x+=(p.t[0]-x)*e2;y+=(p.t[1]-y)*e2;z+=(p.t[2]-z)*e2;
    if(sw>.001){const a=p.ph*3+t*.003;x+=Math.sin(a)*sw;y+=Math.cos(a*.8)*sw;z+=Math.sin(a*1.3)*sw}
    rot(x,y,z,o);RX[i]=o[0];RY[i]=o[1];RZ[i]=o[2];
    const f=D/(D+o[2]);SX[i]=W/2+o[0]*f*S;SY[i]=cy+o[1]*f*S;
  }
  /* network lines on the globe */
  const la=clamp((e1-.3)/.5)*(1-clamp(e2*1.6));
  if(la>.01){
    cx.strokeStyle='#5cc8f5';cx.globalAlpha=la*.28;cx.lineWidth=.7;cx.beginPath();
    for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
      const dx=RX[i]-RX[j],dy=RY[i]-RY[j],dz=RZ[i]-RZ[j];
      if(dx*dx+dy*dy+dz*dz<.045){cx.moveTo(SX[i],SY[i]);cx.lineTo(SX[j],SY[j])}
    }
    cx.stroke();
  }
  /* glowing dots (additive blend gives the neon look) */
  cx.globalCompositeOperation='lighter';
  for(let i=0;i<N;i++){
    const p=P[i],d=Math.hypot(p.c[0],p.c[1])/1.1,w=clamp((wave-d)/.35);
    const f=D/(D+RZ[i]),a=w*clamp(1-RZ[i]*.35,.4,1);
    if(a<.02)continue;
    cx.globalAlpha=a;cx.fillStyle=p.k?'#5cc8f5':'#ff2d95';
    cx.beginPath();cx.arc(SX[i],SY[i],p.sz*f*(small?.9:1.15)*(1+e2*.7),0,6.2832);cx.fill();
  }
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  raf=requestAnimationFrame(frame);
}
raf=requestAnimationFrame(frame);
})();
