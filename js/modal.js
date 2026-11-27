/* CV POPUP: any element with data-cv opens it. Close with button, Esc or click outside. */
(function(){
const m=document.getElementById('cvModal');let opener=null;
function open(e,t){e.preventDefault();opener=t;m.hidden=false;document.body.classList.add('lock');m.querySelector('[data-close]').focus()}
function close(){m.hidden=true;document.body.classList.remove('lock');if(opener)opener.focus()}
document.querySelectorAll('[data-cv]').forEach(b=>b.addEventListener('click',e=>{
  const nav=document.getElementById('menu');if(nav)nav.classList.remove('open');open(e,b)}));
m.addEventListener('click',e=>{if(e.target===m||e.target.hasAttribute('data-close'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()});
})();
