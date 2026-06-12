/* shared interactions — reading progress, scroll reveals, active nav */
(function () {
  // reading progress bar
  var bar = document.querySelector('.progress');
  function onScroll() {
    if (!bar) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    bar.style.width = (p * 100).toFixed(2) + '%';
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // fade sections in as they enter the viewport
  var ioEls = document.querySelectorAll('.io');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    ioEls.forEach(function (el) { obs.observe(el); });
  } else {
    ioEls.forEach(function (el) { el.classList.add('in'); });
  }

  // highlight the on-this-page link for the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.onthispage a[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (targets.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.id;
          links.forEach(function (a) {
            a.style.color = a.getAttribute('href') === '#' + id ? 'var(--gold)' : '';
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }
})();
