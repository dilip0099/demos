(function(){
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';}
  b.addEventListener('click',function(){set(!n.classList.contains('open'));});
  n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.getElementById('y').textContent=new Date().getFullYear();
  var h=document.querySelector('.hours');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    h.classList.add('empty');
    var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){h.classList.remove('empty');o.disconnect();}},{threshold:.3});
    o.observe(h);
  }
})();
