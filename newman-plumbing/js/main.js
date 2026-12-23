(function(){
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';}
  b.addEventListener('click',function(){set(!n.classList.contains('open'));});
  n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.getElementById('y').textContent=new Date().getFullYear();

  var plan=document.querySelector('.plan'),jobs=[].slice.call(document.querySelectorAll('details[data-part]'));
  jobs.forEach(function(d){d.addEventListener('toggle',function(){
    if(d.open){plan.dataset.on=d.dataset.part;jobs.forEach(function(x){if(x!==d)x.open=false;});}
    else if(plan.dataset.on===d.dataset.part)plan.dataset.on='';
  });});
  plan.addEventListener('click',function(e){
    var g=e.target.closest('[data-g]');
    if(g)jobs.forEach(function(d){if(d.dataset.part===g.dataset.g)d.open=true;});
  });

  var f=document.getElementById('quote'),s=f.querySelector('.status');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[].find.call(f.querySelectorAll('[required]'),function(i){return !i.value.trim();});
    if(bad){s.textContent='Add your '+(bad.name==='phone'?'phone number':'name')+' so Russell can ring back.';bad.focus();return;}
    s.textContent='This is a demo, so nothing was sent. Call 0418 328 767 instead.';
  });
})();
