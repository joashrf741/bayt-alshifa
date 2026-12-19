/* بيت الشفاء — سكربت مشترك لكل الصفحات:
   بادج «مفتوح دلوقتي» · مشاركة على واتساب · خريطة بتحمّل عند الطلب ·
   أقرب مواعيد النهاردة في صفحة الحجز · فورم الإلغاء وفورم السؤال */
(function () {
  'use strict';

  /* ---------- ٠) إنترو أول ما الموقع يفتح — الفيديو نفسه بصوته، مرة واحدة في الجلسة ---------- */
  (function intro() {
    if (!document.documentElement.className.match(/bs-intro-on/)) return;

    var wrap = document.createElement('div');
    wrap.className = 'bs-intro';
    wrap.setAttribute('aria-hidden', 'true');

    var v = document.createElement('video');
    v.src = 'assets/video/intro.mp4?v=3';
    v.playsInline = true;
    v.preload = 'auto';
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    var soundBtn = document.createElement('button');
    soundBtn.type = 'button';
    soundBtn.className = 'bs-intro-sound';
    soundBtn.setAttribute('aria-label', 'تشغيل الصوت');
    soundBtn.innerHTML = '\uD83D\uDD0A <span>تشغيل الصوت</span>';

    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'bs-intro-skip';
    skipBtn.setAttribute('aria-label', 'تخطي');
    skipBtn.innerHTML = '\u2715';

    wrap.appendChild(v);
    wrap.appendChild(soundBtn);
    wrap.appendChild(skipBtn);
    document.body.appendChild(wrap);

    var done = false, safety = null;
    function end() {
      if (done) return;
      done = true;
      if (safety) clearTimeout(safety);
      try { clearTimeout(kick); } catch (e) {}
      wrap.className = 'bs-intro out';
      document.documentElement.className = document.documentElement.className.replace(/\s*bs-intro-on/g, '');
      setTimeout(function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        try { v.pause(); } catch (e) {}
      }, 460);
    }
    var started = false;
    /* لو الفيديو ماشتغلش في أول ٣ ثواني (نت بطيء أو الملف مش راضي يحمّل) الصفحة تفتح عادي */
    var kick = setTimeout(function () { if (!started) end(); }, 3000);
    function arm() {
      var ms = (v.duration && isFinite(v.duration) ? v.duration * 1000 : 7000) + 1500;
      if (safety) clearTimeout(safety);
      safety = setTimeout(end, ms);
    }
    function startMuted() {
      v.muted = true;
      v.setAttribute('muted', '');
      soundBtn.className = 'bs-intro-sound on';
      var p = v.play();
      if (p && p.catch) p.catch(function () { if (!started) end(); });
    }

    v.addEventListener('playing', function () {
      started = true;
      clearTimeout(kick);
      arm();
    });
    v.addEventListener('ended', end);
    v.addEventListener('error', end);
    skipBtn.addEventListener('click', end);
    soundBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      v.muted = false;
      v.removeAttribute('muted');
      v.volume = 1;
      soundBtn.className = 'bs-intro-sound';
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });

    /* جرّب الصوت الأول، ولو المتصفح رفض شغّله صامت وكمّل عادي */
    var play = v.play();
    if (play && play.catch) {
      play.catch(function () { if (!done) startMuted(); });
    }
  })();

  var WA = '201099639498';
  var OPEN_H = 17, CLOSE_H = 23;

  function $(id) { return document.getElementById(id); }
  function waOpen(text) {
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
    var w = window.open(url, '_blank');
    if (!w) location.href = url;
  }

  /* ---------- ١) مفتوح دلوقتي ---------- */
  (function openBadge() {
    var els = document.querySelectorAll('[data-open]');
    if (!els.length) return;
    var now = new Date();
    var h = now.getHours() + now.getMinutes() / 60;
    var open = h >= OPEN_H && h < CLOSE_H;
    var txt = open ? 'مفتوح دلوقتي — لحد ١١ مساءً' : 'مقفول دلوقتي — بنفتح ٥ مساءً';
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = txt;
      if (open) els[i].className += ' is-open';
    }
  })();

  /* ---------- ٢) مشاركة لينك الحجز على واتساب ---------- */
  (function share() {
    var btns = document.querySelectorAll('[data-share]');
    if (!btns.length) return;
    var base = location.href.replace(/[^\/]*$/, '');
    var text = 'احجز دورك في عيادة بيت الشفاء: ' + base + 'booking.html';
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        e.preventDefault();
        if (navigator.share) {
          navigator.share({ title: 'بيت الشفاء', text: text, url: base + 'booking.html' }).catch(function () {});
          return;
        }
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
      });
    }
  })();

  /* ---------- ٣) الخريطة: بتتحمّل لما تضغط (عشان السرعة) ---------- */
  (function map() {
    var btn = document.querySelector('[data-map]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var q = btn.getAttribute('data-map');
      var box = document.createElement('div');
      box.className = 'map-frame';
      var f = document.createElement('iframe');
      f.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=16&hl=ar&output=embed';
      f.loading = 'lazy';
      f.title = 'خريطة مكان العيادة';
      f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      box.appendChild(f);
      btn.parentNode.replaceChild(box, btn);
    });
  })();

  /* ---------- ٤) أقرب ٣ مواعيد النهاردة (صفحة الحجز) ---------- */
  (function quick() {
    var box = $('quickChips');
    if (!box) return;
    function fill() {
      var slots = document.querySelectorAll('#slots .slot:not(:disabled)');
      box.innerHTML = '';
      if (!slots.length) {
        box.innerHTML = '<p class="quick-none">مفيش مواعيد فاضلة النهاردة — اختار يوم تاني من تحت.</p>';
        return;
      }
      for (var i = 0; i < slots.length && i < 3; i++) {
        (function (src) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'quick-chip';
          b.textContent = src.textContent;
          b.addEventListener('click', function () {
            var all = document.querySelectorAll('#slots .slot');
            for (var k = 0; k < all.length; k++) all[k].classList.remove('is-on');
            src.click();
            b.classList.add('is-on');
            try { $('slots').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
          });
          box.appendChild(b);
        })(slots[i]);
      }
    }
    fill();
    var dates = $('dates');
    if (dates) dates.addEventListener('click', function () { setTimeout(fill, 60); });
  })();

  /* ---------- ٥) فورم تعديل/إلغاء الحجز ---------- */
  (function cancelForm() {
    var f = $('cancelForm');
    if (!f) return;
    var err = $('cancelErr');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var phone = ($('cPhone').value || '').replace(/[^\d+]/g, '');
      var num = ($('cNum').value || '').trim();
      var type = $('cType').value;
      var when = ($('cWhen').value || '').replace(/\s+/g, ' ').trim();
      if (phone.length < 10) {
        err.hidden = false; err.textContent = 'اكتب رقم الموبايل اللي حجزت بيه.';
        $('cPhone').focus(); return;
      }
      err.hidden = true;
      var L = ['طلب ' + type + ' — عيادة بيت الشفاء', '', 'الموبايل: ' + phone];
      if (num) L.push('رقم الحجز: ' + num);
      if (when) L.push('التفاصيل: ' + when);
      L.push('', '(من صفحة تعديل أو إلغاء الحجز)');
      waOpen(L.join('\n'));
    });
  })();

  /* ---------- ٦) فورم «اسأل قبل ما تيجي» ---------- */
  (function askForm() {
    var f = $('askForm');
    if (!f) return;
    var err = $('askErr');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('aName').value || '').replace(/\s+/g, ' ').trim();
      var phone = ($('aPhone').value || '').replace(/[^\d+]/g, '');
      var q = ($('aQ').value || '').replace(/\s+/g, ' ').trim();
      if (name.length < 2) { err.hidden = false; err.textContent = 'اكتب اسمك.'; $('aName').focus(); return; }
      if (phone.length < 10) { err.hidden = false; err.textContent = 'اكتب رقم موبايل صحيح.'; $('aPhone').focus(); return; }
      if (q.length < 5) { err.hidden = false; err.textContent = 'اكتب سؤالك.'; $('aQ').focus(); return; }
      err.hidden = true;
      waOpen(['سؤال قبل الحضور — عيادة بيت الشفاء', '', 'الاسم: ' + name, 'الموبايل: ' + phone, '', q, '', '(من صفحة اسأل قبل ما تيجي)'].join('\n'));
    });
  })();

  /* ---------- ٧) عدد الحجوزات الحقيقي (من غير أرقام وهمية) ---------- */
  (function stats() {
    var API = window.CLINIC_API || {};
    var box = document.getElementById('proof');
    var numEl = document.getElementById('proofNum');
    if (!box || !numEl) return;
    function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
    function today() {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
    function show(n) {
      if (!(n > 0)) { box.hidden = true; return; }
      numEl.textContent = ar(n);
      box.hidden = false;
    }
    function load() {
      if (API.type === 'gas' && API.url) {
        fetch(API.url + '?action=count&date=' + today()).then(function (r) { return r.json(); })
          .then(function (j) { show(parseInt(j && j.count, 10) || 0); }).catch(function () {});
      } else if (API.type === 'firebase' && API.db) {
        fetch(API.db + '/bookings/' + today() + '.json').then(function (r) { return r.json(); })
          .then(function (v) { show(parseInt(v && v.n, 10) || 0); }).catch(function () {});
      }
    }
    window.ClinicStats = {
      bump: function () {
        if (API.type === 'gas' && API.url) {
          fetch(API.url + '?action=book&date=' + today()).catch(function () {});
        } else if (API.type === 'firebase' && API.db) {
          var u = API.db + '/bookings/' + today() + '.json';
          fetch(u).then(function (r) { return r.json(); }).then(function (v) {
            var n = (parseInt(v && v.n, 10) || 0) + 1;
            return fetch(u, { method: 'PUT', body: JSON.stringify({ n: n }) });
          }).catch(function () {});
        }
      }
    };
    load();
  })();


  /* ---------- ١١) صورة الهيرو: تظهر لما تجهز من غير ما توقف الصفحة ---------- */
  (function heroImg() {
    var img = document.querySelector('.hero-photo img');
    if (!img || !img.classList) return;
    if (img.complete && img.naturalWidth) return;
    img.classList.add('img-pending');
    function done() { img.classList.remove('img-pending'); }
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  })();

})();
