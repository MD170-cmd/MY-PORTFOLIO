/* REVEAL: things appear once as you reach them. The motion for each kind is in the CSS:
   data-r="rule" (section rule draws), "up" (rises), "rows" (journey and project rows follow one by one). */
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-r]:not([data-r="hero"])'));
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
