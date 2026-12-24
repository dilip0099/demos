(function () {
  var menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Summer / winter switch on the site plan
  var hero = document.querySelector('.hero'), seasons = document.querySelectorAll('.season button');
  seasons.forEach(function (b) {
    b.addEventListener('click', function () {
      hero.dataset.season = b.dataset.set;
      seasons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });

  document.getElementById('f-send').addEventListener('click', function () {
    document.getElementById('form-note').textContent = 'Demo only: your request was not sent. To reach BSK Landscapes, call 0161 633 3553.';
  });
})();
