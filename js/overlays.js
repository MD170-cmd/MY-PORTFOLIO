/* OVERLAYS: CV viewer, quick-contact popup, back-to-top. */
(function(){
  var body=document.body;
  function trap(box,e){
    if(e.key!=='Tab')return;
    var f=[].slice.call(box.querySelectorAll('a[href],button:not([disabled])')).filter(function(x){return x.offsetParent!==null});
    if(!f.length)return;
    var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
  /* CV */
  var cv=document.getElementById('cvModal'),opener=null;
  function openCv(b){opener=b;cv.hidden=false;body.classList.add('lock');cv.querySelector('[data-close]').focus()}
  function closeCv(){cv.hidden=true;body.classList.remove('lock');if(opener)opener.focus()}
  document.querySelectorAll('[data-cv]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openCv(b)})});
  cv.addEventListener('click',function(e){if(e.target===cv||e.target.hasAttribute('data-close'))closeCv()});
  cv.addEventListener('keydown',function(e){trap(cv.firstElementChild,e)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!cv.hidden)closeCv()});
  /* back to top */
  var top=document.getElementById('toTop');
  addEventListener('scroll',function(){top.classList.toggle('show',window.scrollY>window.innerHeight*.6)},{passive:true});
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:MM.reduce?'auto':'smooth'})});
  /* quick contact popup: once per visit, after 14 seconds on the page */
  var toast=document.getElementById('toast'),seen=false;
  try{seen=!!sessionStorage.getItem('mm-toast')}catch(e){}
  function closeToast(){toast.hidden=true;try{sessionStorage.setItem('mm-toast','1')}catch(e){}}
  document.getElementById('toastX').addEventListener('click',closeToast);
  toast.querySelector('a').addEventListener('click',closeToast);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!toast.hidden)closeToast()});
  if(!seen)MM.onGo(function(){setTimeout(function(){if(cv.hidden)toast.hidden=false},14000)});
})();
