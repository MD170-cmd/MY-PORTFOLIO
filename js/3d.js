/* 3D BOXES: gives boxes a depth look, flip-in entrance and mouse tilt.
   To make another element 3D, add its CSS selector to the list below. */
(function(){
const sel='.card,.pillar,.stats>div,.facts>div,.links a,.tl>div,#skills .tags,#skills .certbox';
document.querySelectorAll('.rv').forEach(sec=>{
  sec.querySelectorAll(sel).forEach((el,i)=>{el.classList.add('t3d');el.style.setProperty('--i',i)});
});
const canTilt=!PF.reduce&&!matchMedia('(hover:none)').matches;
document.querySelectorAll('.t3d').forEach(el=>{
  if(!canTilt)return;
  el.addEventListener('pointermove',e=>{
    const k=el.matches('#skills .tags,#skills .certbox,.tl>div')?5:14;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.transform=`perspective(800px) rotateY(${(x-.5)*k}deg) rotateX(${(.5-y)*k}deg) scale(1.015)`;
    el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%');el.classList.add('lit');
  });
  el.addEventListener('pointerleave',()=>{el.style.transform='';el.classList.remove('lit')});
});
/* after the entrance finishes, make tilt instant */
const io=new MutationObserver(ms=>ms.forEach(m=>{
  const s=m.target;if(s.classList.contains('in')&&!s.classList.contains('settled'))setTimeout(()=>s.classList.add('settled'),2000);
}));
document.querySelectorAll('.rv').forEach(s=>io.observe(s,{attributes:true,attributeFilter:['class']}));
})();
