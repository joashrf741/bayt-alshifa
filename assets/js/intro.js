(function () {
  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var wrap = intro ? intro.querySelector('.intro-logo') : null;
  var hlogo = document.querySelector('.brand-logo');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finished = false;

  function reveal() { root.classList.add('revealed'); }

  function cleanup() {
    root.classList.remove('intro-running');
    document.body.style.overflow = '';
    if (hlogo) hlogo.style.opacity = '';
    if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
  }

  function finish() {
    if (finished) return;
    finished = true;
    if (intro) intro.classList.add('done');
    reveal();
    cleanup();
  }

  if (reduce || !intro || !wrap) { finish(); return; }

  root.classList.add('intro-running');
  document.body.style.overflow = 'hidden';

  /* الهيرو جاهز ومستقر تحت الستارة من أول لحظة */
  reveal();

  intro.addEventListener('click', finish);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
  });

  // 1) اللوجو يبان
  window.setTimeout(function () { wrap.classList.add('in'); }, 40);

  // 2) لفة واحدة
  window.setTimeout(function () { wrap.classList.add('spin'); }, 260);

  // 3) الستارة تشيل واللوجو يطير ناحية مكانه في الهيدر
  window.setTimeout(function () {
    var box = wrap.getBoundingClientRect();
    var target = hlogo ? hlogo.getBoundingClientRect() : null;

    if (!target || !box.width || !box.height || !wrap.animate) { finish(); return; }

    /* الستارة تختفي في نفس لحظة بداية الطيران — الصفحة تبان على طول */
    intro.classList.add('done');
    document.body.style.overflow = '';

    var dx = (target.left + target.width / 2) - (box.left + box.width / 2);
    var dy = (target.top + target.height / 2) - (box.top + box.height / 2);
    var scale = target.width / box.width;
    var mid = 0.45;

    var anim = wrap.animate([
      { transform: 'translate(0px, 0px) scale(1)', opacity: 1, offset: 0 },
      { transform: 'translate(' + (dx * mid) + 'px, ' + (dy * mid) + 'px) scale(' + (1 - (1 - scale) * mid) + ')', opacity: 1, offset: 0.3 },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')', opacity: 0, offset: 0.78 },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')', opacity: 0, offset: 1 }
    ], { duration: 480, easing: 'cubic-bezier(.4,0,.25,1)', fill: 'forwards' });

    /* لوجو الهيدر يظهر في نفس اللحظة اللي اللوجو الطاير يختفي فيها */
    window.setTimeout(function () { root.classList.remove('intro-running'); }, 375);

    anim.onfinish = function () {
      finished = true;
      cleanup();
    };
  }, 820);
})();
