// Cover videos: play on hover with a mouse, play while on screen on touch devices.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cards = document.querySelectorAll('[data-video-card]');

  function play(card) {
    var v = card.querySelector('video');
    if (!v || reduce) return;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    card.classList.add('playing');
  }
  function stop(card) {
    var v = card.querySelector('video');
    if (!v) return;
    v.pause();
    card.classList.remove('playing');
  }

  if (canHover) {
    cards.forEach(function (c) {
      c.addEventListener('mouseenter', function () { play(c); });
      c.addEventListener('mouseleave', function () { stop(c); });
      c.addEventListener('focus', function () { play(c); });
      c.addEventListener('blur', function () { stop(c); });
    });
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? play(e.target) : stop(e.target); });
    }, { threshold: 0.6 });
    cards.forEach(function (c) { io.observe(c); });
  }

  // Detail-page videos autoplay unless the visitor prefers reduced motion.
  if (reduce) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); v.controls = true; });
  }
})();
