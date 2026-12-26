/* NAV: mobile menu, highlighted link for the section you are in, and the progress bar under the header. */
(function(){
  var btn=document.getElementById('menuBtn'),menu=document.getElementById('menu'),bar=document.getElementById('progress');
  var links=[].slice.call(menu.querySelectorAll('a[href^="#"]'));
  function set(open){menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu')}
  btn.addEventListener('click',function(){set(!menu.classList.contains('open'))});
  links.forEach(function(a){a.addEventListener('click',function(){set(false)})});
  menu.querySelectorAll('[data-cv]').forEach(function(b){b.addEventListener('click',function(){set(false)})});
  document.addEventListener('click',function(e){if(!menu.contains(e.target)&&!btn.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  var secs=[].slice.call(document.querySelectorAll('main section')),tick=false;
  function update(){
    tick=false;
    var cur=secs[0].id,y=window.innerHeight*.4;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=secs[secs.length-1].id;
    links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+cur?'true':'false')});
    var max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    bar.style.width=Math.min(100,window.scrollY/max*100)+'%';
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(update)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);update();
})();
