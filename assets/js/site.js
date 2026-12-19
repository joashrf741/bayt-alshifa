/* بيت الشفاء — سكربت مشترك لكل الصفحات:
   بادج «مفتوح دلوقتي» · مشاركة على واتساب · خريطة بتحمّل عند الطلب ·
   أقرب مواعيد النهاردة في صفحة الحجز · فورم الإلغاء وفورم السؤال */
(function () {
  'use strict';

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


  /* ---------- ١٠) عرض أول زيارة ---------- */
  (function offer() {
    var O = window.CLINIC_OFFER || { newCustomerPercent: 10 };
    var API = window.CLINIC_API || {};
    function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
    var bar = document.querySelector('.promo');
    var els = document.querySelectorAll('[data-offer]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = 'خصم ' + ar(O.newCustomerPercent) + '٪ لكل عميل جديد';
    }
    /* الشريط بيظهر بس لو العرض متفعّل — مفيش وعد بخصم مش متأكد منه */
    if (bar && !O.showStrip) bar.hidden = true;
    /* بيرجّع true لو الرقم أول مرة — من التخزين الحقيقي لو متظبط.
       لو مفيش تخزين، بيرجّع null (مش بيدّعي إنه عميل جديد). */
    window.ClinicOffer = {
      percent: O.newCustomerPercent,
      check: function (phone, cb) {
        phone = (phone || '').replace(/[^\d]/g, '');
        if (!phone) { cb(null); return; }
        if (API.type === 'gas' && API.url) {
          fetch(API.url + '?action=seen&phone=' + encodeURIComponent(phone))
            .then(function (r) { return r.json(); })
            .then(function (j) { cb(j && j.seen === false ? true : (j && j.seen === true ? false : null)); })
            .catch(function () { cb(null); });
          return;
        }
        if (API.type === 'firebase' && API.db) {
          var u = API.db + '/customers/' + phone + '.json';
          fetch(u).then(function (r) { return r.json(); }).then(function (v) {
            var isNew = !v;
            fetch(u, { method: 'PUT', body: JSON.stringify({ first: Date.now() }) }).catch(function () {});
            cb(isNew);
          }).catch(function () { cb(null); });
          return;
        }
        cb(null);
      }
    };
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
