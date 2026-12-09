// Phone menu
(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
})();

// Home page mini case study tabs (each card has its own tabs)
(function () {
  var cards = document.querySelectorAll('.mini-card');
  cards.forEach(function (card) {
    var tabs = card.querySelectorAll('.card-tab');
    var panels = card.querySelectorAll('.card-panel');
    function show(name) {
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.getAttribute('data-tab') === name ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { show(tab.getAttribute('data-tab')); });
    });
    // tablet and below: no tabs, only the title page
    if (window.matchMedia) {
      var mq = window.matchMedia('(max-width: 1024px)');
      var reset = function () { if (mq.matches) show('Title'); };
      reset();
      if (mq.addEventListener) mq.addEventListener('change', reset);
    }
  });
})();
