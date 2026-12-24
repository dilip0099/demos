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

  // Floor plan: show one system's wiring at a time.
  var texts = {
    av: ['Theater and audio.', 'Home theater, multi-room audio and antenna systems.'],
    sec: ['Security.', 'Security camera systems and closed circuit TV.'],
    tel: ['Phone and intercom.', 'Telephone and intercom systems.'],
    ctl: ['Control.', 'Control systems for a whole house or an office.']
  };
  var house = document.querySelector('.house'), out = document.querySelector('.run-text');
  var picks = document.querySelectorAll('.picks button');
  picks.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.run, strong = document.createElement('strong');
      picks.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      house.dataset.on = k;
      house.appendChild(house.querySelector('.' + k));
      house.appendChild(house.querySelector('.rack'));
      strong.textContent = texts[k][0];
      out.replaceChildren(strong, ' ' + texts[k][1]);
    });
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
    msg.textContent = bad ? 'Add your name and phone number.' : 'Demo only: nothing was sent. On the live site this would reach Brentwood Communications.';
    if (bad) bad.focus();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
