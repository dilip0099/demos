(function () {
  document.getElementById('yr').textContent = new Date().getFullYear();

  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function menu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); btn.focus(); }
  });

  // Tray sketch: 48 cells, colours taken from the greenhouse photos
  var colours = [['white', '#ffffff'], ['magenta', '#d4189a'], ['purple', '#7b4fc9'], ['red', '#e2352b'], ['pink', '#f59ac0'], ['yellow', '#f8cf2c']];
  var tray = document.getElementById('tray'), count = document.getElementById('count');
  var swatches = document.querySelector('.swatches'), current = 3, cells = [], state = [];
  function cols() { return getComputedStyle(tray).gridTemplateColumns.split(' ').length; }

  function paint(i, c) {
    state[i] = c;
    cells[i].style.color = colours[c][1];
    cells[i].setAttribute('aria-label', 'Cell ' + (i + 1) + ', ' + colours[c][0]);
  }
  function tally() {
    var parts = [];
    colours.forEach(function (c, n) {
      var t = state.filter(function (s) { return s === n; }).length;
      if (t) parts.push(t + ' ' + c[0]);
    });
    count.textContent = 'Your tray: ' + parts.join(', ');
  }
  function fill(p) {
    var w = cols(), h = 48 / w;
    cells.forEach(function (_, i) {
      var x = i % w, y = Math.floor(i / w), c;
      if (p === 'rows') c = [0, 1, 2][y % 3];
      if (p === 'check') c = (x + y) % 2 ? 0 : current || 1;
      if (p === 'border') c = (!x || !y || x === w - 1 || y === h - 1) ? 0 : current || 1;
      paint(i, c);
    });
    tally();
  }

  for (var i = 0; i < 48; i++) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cell'; b.tabIndex = i ? -1 : 0;
    b.innerHTML = '<svg aria-hidden="true"><use href="#bloom"/></svg>';
    tray.appendChild(b); cells.push(b);
  }
  tray.addEventListener('click', function (e) {
    var c = e.target.closest('.cell');
    if (c) { paint(cells.indexOf(c), current); tally(); }
  });
  tray.addEventListener('keydown', function (e) {
    var step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols(), ArrowUp: -cols() }[e.key];
    var from = cells.indexOf(document.activeElement), to = from + step;
    if (!step || !cells[to]) return;
    e.preventDefault();
    cells[from].tabIndex = -1; cells[to].tabIndex = 0; cells[to].focus();
  });

  colours.forEach(function (c, n) {
    var s = document.createElement('button');
    s.type = 'button'; s.style.background = c[1];
    s.setAttribute('aria-label', c[0]); s.setAttribute('aria-pressed', n === current);
    s.addEventListener('click', function () {
      current = n;
      [].forEach.call(swatches.children, function (k, m) { k.setAttribute('aria-pressed', m === n); });
    });
    swatches.appendChild(s);
  });
  document.querySelector('.patterns').addEventListener('click', function (e) {
    if (e.target.dataset.p) fill(e.target.dataset.p);
  });
  document.getElementById('tools').hidden = false;
  fill('rows');
})();
