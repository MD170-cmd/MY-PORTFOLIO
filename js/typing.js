/* TYPING effect in hero. Edit the roles list. */
(function(){
const roles=['Software Engineer','Web Developer','AI Enthusiast','Python & C++ Programmer'];
const el=document.getElementById('typed');
let ri=0,ci=0,del=false;
function type(){
  const w=roles[ri];
  el.textContent='> '+w.slice(0,ci);
  if(!del&&ci<w.length){ci++;setTimeout(type,80)}
  else if(!del){del=true;setTimeout(type,1300)}
  else if(ci>0){ci--;setTimeout(type,40)}
  else{del=false;ri=(ri+1)%roles.length;setTimeout(type,300)}
}
if(PF.reduce)el.textContent='> '+roles.join(' | ');
else PF.onReady.push(type);
})();
