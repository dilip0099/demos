(function () {
  var menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Breaker panel: switched-on services are listed in the quote form.
  var breakers = [].slice.call(document.querySelectorAll('.rail button'));
  var status = document.getElementById('panel-status'), job = document.getElementById('f-job');
  var idle = status.textContent, lastFill = '';
  breakers.forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      var on = breakers.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })
        .map(function (x) { return x.textContent.replace(/\u00AD/g, '').trim(); });
      status.textContent = on.length ? on.length + ' on: ' + on.join(', ') : idle;
      var fill = on.length ? 'I need: ' + on.join(', ') + '.\n' : '';
      // Keep anything the visitor typed after the generated line.
      job.value = fill + (lastFill && job.value.indexOf(lastFill) === 0 ? job.value.slice(lastFill.length) : job.value);
      lastFill = fill;
    });
  });

  document.getElementById('f-send').addEventListener('click', function () {
    document.getElementById('form-note').textContent = 'Demo only: your request was not sent. To reach PDZ Electric, call (732) 744-9550.';
  });
})();
