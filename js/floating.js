/* FLOATING ITEMS: back-to-top button and the welcome popup (shown once per visit) */
(function(){
const top=document.getElementById('toTop'),toast=document.getElementById('toast');
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>innerHeight*.6),{passive:true});
top.addEventListener('click',()=>scrollTo({top:0,behavior:PF.reduce?'auto':'smooth'}));
let seen=false;try{seen=sessionStorage.getItem('toast')}catch(e){}
function close(){toast.hidden=true;try{sessionStorage.setItem('toast','1')}catch(e){}}
document.getElementById('toastX').addEventListener('click',close);
if(!seen)setTimeout(()=>{if(document.getElementById('cvModal').hidden)toast.hidden=false},14000);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!toast.hidden)close()});
})();
