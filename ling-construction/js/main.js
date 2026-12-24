(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function set(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); }
  });

  // Demo form: checks the two required fields and never sends anything.
  var form = document.getElementById('quote'), msg = form.querySelector('.form-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = null;
    form.querySelectorAll('[required]').forEach(function (f) {
      var empty = !f.value.trim();
      f.setAttribute('aria-invalid', String(empty));
      if (empty && !bad) bad = f;
    });
    msg.textContent = bad ? 'Add your name and phone number.' : 'Demo only: nothing was sent. On the live site this would reach the office.';
    if (bad) bad.focus();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
