(function () {
  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var wrap = intro ? intro.querySelector('.intro-logo') : null;
  var hlogo = document.querySelector('.brand-logo');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finished = false;
  var started = false;

  function reveal() { root.classList.add('revealed'); }

  function cleanup() {
    root.classList.remove('intro-running');
    document.body.style.overflow = '';
    if (hlogo) { hlogo.style.opacity = ''; hlogo.style.transition = ''; }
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

  /* الهيرو يتبني ويستقر تحت الستارة من أول لحظة — مفيش لحظة شاشة فاضية */
  reveal();

  intro.addEventListener('click', finish);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
  });

  /* الحركة كلها في WAAPI واحدة: ظهور + لفة linear بسرعة ثابتة + طيران.
     نفس توقيت النسخة القديمة: ظهور 320 · لفة 780 · طيران 620 = 1890 مللي */
  var T = 1890;

  function start() {
    if (started || finished) return;
    started = true;

    var box = wrap.getBoundingClientRect();
    var target = hlogo ? hlogo.getBoundingClientRect() : null;
    if (!target || !box.width || !box.height || !wrap.animate) { finish(); return; }

    var dx = (target.left + target.width / 2) - (box.left + box.width / 2);
    var dy = (target.top + target.height / 2) - (box.top + box.height / 2);
    var scale = target.width / box.width;

    var anim = wrap.animate([
      { transform: 'translate(0px, 0px) rotate(0deg) scale(.82)', opacity: 0, offset: 0, easing: 'cubic-bezier(.22,.9,.3,1.2)' },
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1)', opacity: 1, offset: 0.169, easing: 'linear' },
      { transform: 'translate(0px, 0px) rotate(0deg) scale(1)', opacity: 1, offset: 0.228, easing: 'linear' },
      { transform: 'translate(0px, 0px) rotate(360deg) scale(1)', opacity: 1, offset: 0.640, easing: 'linear' },
      { transform: 'translate(0px, 0px) rotate(360deg) scale(1)', opacity: 1, offset: 0.672, easing: 'cubic-bezier(.45,0,.25,1)' },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) rotate(360deg) scale(' + scale + ')', opacity: 1, offset: 1 }
    ], { duration: T, fill: 'forwards' });

    anim.onfinish = function () {
      if (finished) return;
      finished = true;

      /* لوجو الهيدر يظهر في مكانه بالظبط */
      if (hlogo) { hlogo.style.transition = 'none'; hlogo.style.opacity = '1'; }
      root.classList.remove('intro-running');

      /* نستنى فريمين لحد ما لوجو الهيدر والمحتوى يترسموا فعلًا، وبعدها الستارة تشيل */
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (intro) intro.classList.add('done');
          document.body.style.overflow = '';
          window.setTimeout(cleanup, 420);
        });
      });
    };
  }

  /* الصور والفونتس جاهزة قبل ما الحركة تبدأ (بحد أقصى 200 مللي) */
  var jobs = [];
  var logoImg = wrap.querySelector('img');
  if (logoImg && logoImg.decode) jobs.push(logoImg.decode().catch(function () {}));
  if (document.fonts && document.fonts.ready) jobs.push(document.fonts.ready.catch(function () {}));
  var go = function () { window.setTimeout(start, 60); };
  if (jobs.length) {
    Promise.all(jobs).then(go);
    window.setTimeout(go, 200);
  } else {
    go();
  }
})();
