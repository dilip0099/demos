(function(){
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';}
  b.addEventListener('click',function(){set(!n.classList.contains('open'));});
  n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.getElementById('y').textContent=new Date().getFullYear();
  var f=document.getElementById('quote'),s=f.querySelector('.status');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[].find.call(f.querySelectorAll('[required]'),function(i){return !i.value.trim();});
    if(bad){s.textContent='Add your '+(bad.name==='phone'?'phone number':'name')+' so the office can reply.';bad.focus();return;}
    s.textContent='This is a demo, so nothing was sent. Call 480-454-7033 to reach the office.';
  });
  var r=document.querySelector('.roofs');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    r.classList.add('pre');
    var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){r.classList.remove('pre');o.disconnect();}},{threshold:.15});
    o.observe(r);
  }
})();
