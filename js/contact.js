/* CONTACT: email is built here so scrapers do not find it in the HTML; the form sends through Web3Forms. */
(function(){
  var email=['mudassirmanzoor170','gmail.com'].join('@');
  document.querySelectorAll('[data-mail]').forEach(function(a){
    a.setAttribute('href','mailto:'+email);
    var t=a.querySelector('[data-mail-text]');if(t)t.textContent=email;
  });

  var form=document.getElementById('cf'),msg=document.getElementById('msg'),btn=form.querySelector('button[type="submit"]');
  var modal=document.getElementById('sentModal'),log=document.getElementById('sentLog'),done=document.getElementById('sentDone'),title=document.getElementById('sentTitle');
  var timers=[],lastSent=0;

  function say(t,err){msg.textContent=t;msg.className=err?'err':''}
  function clean(v,max){return String(v||'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g,'').trim().slice(0,max)}

  /* "message sent" popup: types out for about 2 s, stays 1.5 s, fades away; Close works any time */
  function closeSent(){timers.forEach(clearTimeout);timers=[];modal.classList.remove('fade');modal.hidden=true;document.body.classList.remove('lock')}
  modal.addEventListener('click',function(e){if(e.target===modal||e.target.hasAttribute('data-close-sent'))closeSent()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeSent()});
  var LINES=[['$ send --to mudassir',''],['> reading form data...','ok'],['> sending request  POST /contact','ok'],['> waiting for response...','ok'],['> message reached inbox','ok'],['HTTP/1.1 ','200 OK']];
  function add(a,b){
    log.appendChild(document.createTextNode(a));
    if(b){var s=document.createElement('span');s.className=b==='ok'?'ok':'code';s.textContent=b==='ok'?'  [ok]':b;log.appendChild(s)}
    log.appendChild(document.createTextNode('\n'));
  }
  function showSent(name){
    timers.forEach(clearTimeout);timers=[];modal.classList.remove('fade');
    log.textContent='';done.hidden=true;modal.hidden=false;document.body.classList.add('lock');
    title.textContent='Thanks, '+(name.split(/\s+/)[0]||'friend')+'. Message sent.';
    if(MM.reduce){LINES.forEach(function(l){add(l[0],l[1])});done.hidden=false;timers.push(setTimeout(closeSent,3000));return}
    LINES.forEach(function(l,i){timers.push(setTimeout(function(){add(l[0],l[1])},150+i*230))});
    var shown=150+LINES.length*230+150;
    timers.push(setTimeout(function(){done.hidden=false},shown));
    timers.push(setTimeout(function(){modal.classList.add('fade');timers.push(setTimeout(closeSent,500))},shown+1500));
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(form.elements.botcheck.checked)return;                 /* bots tick the hidden box; people never see it */
    if(Date.now()-lastSent<20000){say('Please wait a few seconds before sending another message.',true);return}
    var name=clean(form.elements.name.value,80),mail=clean(form.elements.email.value,120),text=clean(form.elements.message.value,2000);
    if(!name||!mail||!text){say('Please fill in your name, email and message.',true);return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){say('That email address does not look right.',true);return}
    btn.disabled=true;say('Sending...');
    fetch('https://api.web3forms.com/submit',{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:form.elements.access_key.value,subject:'New message from my portfolio',from_name:name,name:name,email:mail,message:text,botcheck:false})
    }).then(function(r){return r.json()}).then(function(j){
      if(j&&j.success){lastSent=Date.now();form.reset();say('');showSent(name)}
      else say('The message was not sent. Please email me directly instead.',true);
    }).catch(function(){say('No connection. Please try again, or email me directly.',true)})
    .then(function(){btn.disabled=false});
  });
})();
