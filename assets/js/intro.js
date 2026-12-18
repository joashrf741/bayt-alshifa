(function () {
  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var wrap = intro ? intro.querySelector('.intro-logo') : null;
  var hlogo = document.querySelector('.brand-logo');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finished = false;

  function reveal() { root.classList.add('revealed'); }

  function finish() {
    if (finished) return;
    finished = true;
    if (intro && intro.parentNode) {
      intro.classList.add('done');
      window.setTimeout(function () {
        if (intro.parentNode) intro.parentNode.removeChild(intro);
      }, 500);
    }
    root.classList.remove('intro-running');
    document.body.style.overflow = '';
    if (hlogo) hlogo.style.opacity = '';
    reveal();
  }

  if (reduce || !intro || !wrap) { finish(); return; }

  root.classList.add('intro-running');
  document.body.style.overflow = 'hidden';

  intro.addEventListener('click', finish);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
  });

  // 1. logo fades in
  window.setTimeout(function () { wrap.classList.add('in'); }, 60);

  // 2. logo does one full turn
  window.setTimeout(function () { wrap.classList.add('spin'); }, 430);

  // 3. logo flies up into the header, then the hero builds itself
  window.setTimeout(function () {
    var box = wrap.getBoundingClientRect();
    var target = hlogo ? hlogo.getBoundingClientRect() : null;

    if (!target || !box.width || !box.height || !wrap.animate) {
      finish();
      return;
    }

    var dx = (target.left + target.width / 2) - (box.left + box.width / 2);
    var dy = (target.top + target.height / 2) - (box.top + box.height / 2);
    var scale = target.width / box.width;

    var anim = wrap.animate(
      [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')' }
      ],
      { duration: 620, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' }
    );

    // start revealing the hero while the overlay is still fading out
    window.setTimeout(reveal, 400);

    anim.onfinish = function () {
      if (hlogo) hlogo.style.opacity = '1';
      if (intro) intro.classList.add('done');
      root.classList.remove('intro-running');
      document.body.style.overflow = '';
      finished = true;
      window.setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 480);
    };
  }, 1270);
})();
