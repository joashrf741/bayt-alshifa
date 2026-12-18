/* بيت الشفاء — motion layer
   scroll reveal · counters · hero parallax · tab-visibility pause
   Everything is transform/opacity. prefers-reduced-motion = static. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = false;
  try {
    reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  function arabic(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
  }

  function countUp(el) {
    if (el.__counted) return;
    el.__counted = true;
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (reduce) { el.textContent = arabic(target); return; }
    var start = 0, dur = 950;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = arabic(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = arabic(target);
    }
    window.requestAnimationFrame(step);
  }

  function show(el) {
    el.classList.add('rv-in');
    var nums = el.querySelectorAll('[data-count]');
    for (var i = 0; i < nums.length; i++) countUp(nums[i]);
    window.setTimeout(function () { el.classList.add('rv-done'); }, 1200);
  }

  var items = [].slice.call(document.querySelectorAll('[data-rv]'));

  if (items.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      for (var k = 0; k < items.length; k++) show(items[k]);
    } else {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            io.unobserve(entries[i].target);
            show(entries[i].target);
          }
        }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
      for (var j = 0; j < items.length; j++) io.observe(items[j]);
    }
  }

  /* hero shapes drift a little with the scroll */
  var shapes = document.querySelector('.hero-shapes');
  var hero = document.querySelector('.hero');
  if (shapes && hero && !reduce) {
    var ticking = false, lastY = -1;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (y > 900 || Math.abs(y - lastY) < 3) return;
        lastY = y;
        shapes.style.transform = 'translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0)';
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* stop ambient animation while the tab is in the background */
  var hidden = false;
  document.addEventListener('visibilitychange', function () {
    var h = !!document.hidden;
    if (h === hidden) return;
    hidden = h;
    root.classList.toggle('fx-paused', h);
  });

  /* lets :active feedback work on iOS */
  document.addEventListener('touchstart', function () {}, { passive: true });
})();
