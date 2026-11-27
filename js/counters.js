/* COUNTERS: numbers in About count up when visible. Change data-count in index.html */
(function(){
const els=document.querySelectorAll('[data-count]');
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,to=+el.dataset.count;io.unobserve(el);
  if(PF.reduce){el.textContent=to;return}
  let n=0;const step=()=>{n+=Math.max(1,to/30);if(n>=to){el.textContent=to;return}el.textContent=Math.floor(n);setTimeout(step,45)};step();
}),{threshold:.6});
els.forEach(el=>io.observe(el));
})();
