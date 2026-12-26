/* Runs first. Marks that JS works, shares a tiny helper, and stops the page being framed by another site. */
(function(){
  var d=document.documentElement;
  d.classList.add('js');
  window.MM={
    reduce:window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    go:false,q:[],
    onGo:function(f){this.go?f():this.q.push(f)},
    fire:function(){if(this.go)return;this.go=true;d.classList.add('go');this.q.forEach(function(f){f()})}
  };
  try{if(window.top!==window.self){d.style.display='none';window.top.location=window.self.location}}catch(e){d.style.display='none'}
})();
