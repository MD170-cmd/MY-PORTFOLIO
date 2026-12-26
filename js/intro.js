/* INTRO: the name appears as 8-bit ASCII and decodes into letters. Change `words` or the timings. */
(function(){
  var intro=document.getElementById('intro');
  if(!intro)return;
  if(MM.reduce){intro.remove();document.body.classList.remove('lock');MM.fire();return}
  var words=['Muhammad','Mudassir','Manzoor'];
  var box=document.getElementById('introLines'),cap=document.getElementById('introCap'),skip=document.getElementById('skipIntro');
  var cells=[],n=0,i,j;
  words.forEach(function(w){
    var row=document.createElement('div');row.className='word';
    for(i=0;i<w.length;i++){
      var code=w.charCodeAt(i).toString(2);while(code.length<8)code='0'+code;
      var el=document.createElement('div');el.className='cell';
      var b=document.createElement('span');b.className='bits';
      var c=document.createElement('span');c.className='ch';c.textContent=w[i];
      el.appendChild(b);el.appendChild(c);row.appendChild(el);
      cells.push({el:el,bits:b,real:code,lock:500+n*50,dec:950+n*50,locked:false,decoded:false});n++;
    }
    box.appendChild(row);
  });
  function show(el,s){el.textContent=s.slice(0,4)+'\n'+s.slice(4)}
  function rnd(){var s='';for(j=0;j<8;j++)s+=Math.random()<.5?'0':'1';return s}
  var t0=performance.now(),last=cells[cells.length-1].dec,finished=false,iv;
  function end(){
    if(finished)return;finished=true;clearInterval(iv);
    intro.classList.add('leave');document.body.classList.remove('lock');MM.fire();
    setTimeout(function(){intro.remove()},950);
  }
  iv=setInterval(function(){
    var t=performance.now()-t0;
    cells.forEach(function(c){
      if(t<c.lock)show(c.bits,rnd());
      else if(!c.locked){c.locked=true;show(c.bits,c.real);c.el.classList.add('lock')}
      if(t>=c.dec&&!c.decoded){c.decoded=true;c.el.classList.add('dec')}
    });
    if(t>last+350)cap.textContent='Hello.';
    if(t>last+1100)end();
  },70);
  skip.addEventListener('click',end);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter')end()});
  skip.focus({preventScroll:true});
})();
