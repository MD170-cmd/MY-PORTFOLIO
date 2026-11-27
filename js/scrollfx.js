/* SCROLL EFFECTS: photo parallax + sections lean back in 3D as you scroll */
(function(){
if(PF.reduce)return;
const photo=document.querySelector('.photo');
const secs=[...document.querySelectorAll('section.rv')];
function frame(){
  if(photo&&scrollY<innerHeight*1.2)photo.style.transform=`translateY(${scrollY*.1}px)`;
  for(const s of secs){
    if(!s.classList.contains('settled'))continue;
    const r=s.getBoundingClientRect();
    if(r.bottom<-200||r.top>innerHeight+200){s.style.transform='';continue}
    const d=Math.max(-1,Math.min(1,(r.top-innerHeight*.25)/innerHeight));
    s.style.transform=`perspective(1400px) rotateX(${(d*5).toFixed(2)}deg)`;
  }
  requestAnimationFrame(frame);
}
frame();
})();
