/* BACKGROUND: network of dots that follows the mouse; colour changes per section */
(function(){
const cv=document.getElementById('bg'),cx=cv.getContext('2d');
const glow=document.getElementById('glow');
let W,H,pts=[],mx=-999,my=-999,dpr=1;
function size(){
  dpr=Math.min(devicePixelRatio||1,2);
  W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.min(90,Math.floor(W*H/(W<700?26000:17000)));
  pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;glow.style.left=mx+'px';glow.style.top=my+'px'},{passive:true});
const syms=['{ }','</>','01','&&','=>','#','[ ]','if'];
function draw(){
  cx.clearRect(0,0,W,H);
  cx.fillStyle=cx.strokeStyle=PF.accent;
  for(const a of pts){
    if(!PF.reduce){a.x+=a.vx;a.y+=a.vy}
    if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
    if(Math.hypot(a.x-mx,a.y-my)<140){a.x+=(a.x-mx)*.012;a.y+=(a.y-my)*.012}
    cx.globalAlpha=.7;cx.beginPath();cx.arc(a.x,a.y,1.7,0,7);cx.fill();
  }
  cx.lineWidth=.6;
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
    if(d<130){cx.globalAlpha=(1-d/130)*.28;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}
  }
  /* code symbols drifting down; they also move with scroll */
  cx.globalAlpha=.08;cx.font='14px JetBrains Mono, monospace';cx.fillStyle='#ff2d95';
  const t=Date.now()/40+scrollY*.3;
  for(let k=0;k<8;k++)cx.fillText(syms[k],(k*W/8+30)%W,(t+k*260)%(H+80));
  if(!PF.reduce)requestAnimationFrame(draw);
}
draw();
})();
