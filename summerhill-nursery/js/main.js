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

  // Ivy from the logo, grown along the hero photo frame
  var svg = document.getElementById('ivy'), stem = svg.querySelector('.stem'), g = svg.querySelector('.leaves');
  var len = stem.getTotalLength(), n = 17, html = '';
  var shape = '<path class="lf" d="M0 0C-7-3-15-3-19-9-13-12-12-16-14-24-8-22-5-25 0-38 5-25 8-22 14-24 12-16 13-12 19-9 15-3 7-3 0 0Z"/><path class="lv" d="M0 5V-29M0-6-11-11M0-6 11-11"/>';
  for (var i = 0; i < n; i++) {
    var at = (i + .6) / n, p = stem.getPointAtLength(len * at), q = stem.getPointAtLength(Math.min(len, len * at + 3));
    var dir = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    var turn = dir + 90 + (i % 2 ? 62 : -58) + (i * 37 % 26 - 13), size = .72 + (i * 53 % 50) / 100;
    html += '<g transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + turn.toFixed(0) + ') scale(' + size.toFixed(2) + ')"><g class="leaf" style="--t:' + (at * 2).toFixed(2) + 's"><g transform="translate(0 -5)">' + shape + '</g></g></g>';
  }
  g.innerHTML = html;
  stem.setAttribute('pathLength', 1);
  svg.classList.add('grow');
})();
