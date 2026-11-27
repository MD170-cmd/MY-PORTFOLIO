/* NAV: mobile menu, click-to-scroll, active link highlight, progress bar */
(function(){
const btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
const links=[...menu.querySelectorAll('a')];
function setMenu(open){menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu')}
btn.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!btn.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* any link that points to #section scrolls smoothly (header, hero buttons) */
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const t=document.querySelector(a.getAttribute('href'));
  if(!t)return;
  e.preventDefault();setMenu(false);
  t.scrollIntoView({behavior:PF.reduce?'auto':'smooth',block:'start'});
  history.replaceState(null,'',a.getAttribute('href'));
}));
/* active link follows scroll */
const accents={home:'#5cc8f5',about:'#5cc8f5',skills:'#ff2d95',journey:'#5cc8f5',projects:'#ff2d95',contact:'#5cc8f5'};
const secs=[...document.querySelectorAll('main section')];
function spy(){
  let cur=secs[0].id;
  for(const s of secs){if(s.getBoundingClientRect().top<=innerHeight*0.4)cur=s.id}
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=secs[secs.length-1].id;
  links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+cur));
  PF.accent=accents[cur]||PF.accent;
}
const bar=document.getElementById('bar');
function onScroll(){
  const h=document.documentElement;
  bar.style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+'%';
  spy();
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
})();
