/* CONTACT FORM via Web3Forms (key is in index.html) + terminal-style "sent" popup */
(function(){
const f=document.getElementById('cf'),m=document.getElementById('msg');
const modal=document.getElementById('sentModal'),log=document.getElementById('sentLog'),done=document.getElementById('sentDone'),title=document.getElementById('sentTitle');
let timers=[];
function autoClose(){modal.classList.add('fade');timers.push(setTimeout(closeSent,500))}
function closeSent(){modal.classList.remove('fade');modal.hidden=true;document.body.classList.remove('lock');timers.forEach(clearTimeout);timers=[]}
modal.addEventListener('click',e=>{if(e.target===modal||e.target.hasAttribute('data-close-sent'))closeSent()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeSent()});

/* Edit these lines to change what the popup types out */
function lines(name){return [
  ['$ send --to mudassir',''],
  ['> reading form data...','ok'],
  ['> sending request  POST /contact','ok'],
  ['> waiting for response...','ok'],
  ['> message reached inbox','ok'],
  ['HTTP/1.1 ','200 OK']
]}
function showSent(name){
  name=(name||'').trim().split(/\s+/)[0]||'friend';
  timers.forEach(clearTimeout);timers=[];modal.classList.remove('fade');log.textContent='';done.hidden=true;modal.hidden=false;document.body.classList.add('lock');
  title.textContent='Thanks, '+name+'! Message sent.';
  const L=lines(name);
  const add=(a,b)=>{
    log.append(document.createTextNode(a));
    if(b){const s=document.createElement('span');s.className=b==='200 OK'?'code':'ok';s.textContent=b==='ok'?'  [ok]':b;log.append(s)}
    log.append(document.createTextNode('\n'));
  };
  if(PF.reduce){L.forEach(l=>add(l[0],l[1]));done.hidden=false;timers.push(setTimeout(closeSent,2500));return}
  L.forEach((l,i)=>timers.push(setTimeout(()=>add(l[0],l[1]),150+i*230)));
  const shown=150+L.length*230+150;
  timers.push(setTimeout(()=>{done.hidden=false},shown));
  /* stays about 1.5 s, then fades out and closes by itself (Close button still works) */
  timers.push(setTimeout(autoClose,shown+1500));
}
PF.showSent=showSent;

f.addEventListener('submit',async e=>{
  e.preventDefault();m.style.color='var(--sky)';m.textContent='Sending...';
  const name=f.elements.name.value;
  try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
    const j=await r.json();
    if(j.success){m.textContent='';f.reset();showSent(name)}
    else{m.style.color='var(--rose)';m.textContent='Message not sent. Please email me directly.'}
  }catch(err){m.style.color='var(--rose)';m.textContent='No connection. Please try again or email me directly.'}
});
})();
