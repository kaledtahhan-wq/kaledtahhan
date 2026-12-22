/* =====================================================================
   مركز الطحان — محرك الحركات الاحترافي v2
   دخول البطل + Reveal بأنماط + تدرّج تلقائي + عدّادات + هيدر منكمش
   + توهج تتبع المؤشر + ميلان ثلاثي + شريط متحرك + خلفية حيوية.
   آمن: لا يكسر أي سكربت آخر، ويحترم prefers-reduced-motion.
   ===================================================================== */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var html = document.documentElement;
    var REDUCED = false;
    try { REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

    if (REDUCED || !('IntersectionObserver' in window)) {
      html.classList.add('premium-ready', 'no-anim');
      var all = document.querySelectorAll('[data-reveal], [data-hero] > *');
      for (var x = 0; x < all.length; x++) all[x].classList.add('in-view');
      var finals = document.querySelectorAll('[data-count]');
      for (var f = 0; f < finals.length; f++) {
        var fe = finals[f];
        var fv = parseFloat(fe.getAttribute('data-count')) || 0;
        var ff = fe.getAttribute('data-count-format') || '{v}';
        fe.textContent = ff.replace(/\{v\}/g, function () {
          return ff.indexOf('.') > -1 ? fv.toFixed(1) : Math.round(fv).toLocaleString('en-US');
        });
      }
      return;
    }
    html.classList.add('premium-ready');

    /* ---------- 1) دخول البطل بتتالٍ ---------- */
    var heroEls = document.querySelectorAll('[data-hero]');
    for (var h = 0; h < heroEls.length; h++) {
      var kids = heroEls[h].children;
      for (var c = 0; c < kids.length; c++) {
        var k = kids[c];
        if (k.hasAttribute('data-hero-delay')) continue;
        k.style.setProperty('--hi', (c * 130 + 120) + 'ms');
      }
    }
    try {
    var splitEls = document.querySelectorAll('[data-split-words]');
    for (var sw = 0; sw < splitEls.length; sw++) {
      (function (el) {
        var nodes = Array.prototype.slice.call(el.childNodes);
        var frag = document.createDocumentFragment();
        for (var n = 0; n < nodes.length; n++) {
          var node = nodes[n];
          if (node.nodeType === 3) {
            var parts = node.nodeValue.split(/(\s+)/);
            for (var pi = 0; pi < parts.length; pi++) {
              var seg = parts[pi];
              if (seg === '') continue;
              if (/^\s+$/.test(seg)) { frag.appendChild(document.createTextNode(seg)); }
              else { var wsp = document.createElement('span'); wsp.className = 'hw'; wsp.textContent = seg; frag.appendChild(wsp); }
            }
          } else if (node.nodeType === 1) {
            node.classList.add('hw');
            frag.appendChild(node);
          }
        }
        el.innerHTML = '';
        el.appendChild(frag);
        var words = el.querySelectorAll('.hw');
        for (var wi = 0; wi < words.length; wi++) {
          words[wi].style.setProperty('--wd', (200 + wi * 60) + 'ms');
        }
      })(splitEls[sw]);
    }
    } catch (e) {}
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { html.classList.add('hero-in'); });
    });

    /* ---------- 2) حالة التمرير (هيدر منكمش) ---------- */
    function onScroll() { html.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- 3) تدرّج تلقائي داخل المجموعات ---------- */
    var groups = document.querySelectorAll('[data-reveal-group]');
    for (var g = 0; g < groups.length; g++) {
      var kidsG = groups[g].querySelectorAll('[data-reveal]');
      for (var i = 0; i < kidsG.length; i++) {
        if (!kidsG[i].hasAttribute('data-reveal-delay')) {
          kidsG[i].style.setProperty('--rd', (i * 110) + 'ms');
        }
      }
    }

    /* ---------- 4) Reveal بأنماط ---------- */
    var revealEls = document.querySelectorAll('[data-reveal]');
    if (revealEls.length && 'IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var d = en.target.getAttribute('data-reveal-delay');
          if (d) en.target.style.setProperty('--rd', d + 'ms');
          en.target.classList.add('in-view');
          revealObserver.unobserve(en.target);
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -44px 0px' });
      for (var r = 0; r < revealEls.length; r++) revealObserver.observe(revealEls[r]);
    } else {
      for (var rr = 0; rr < revealEls.length; rr++) revealEls[rr].classList.add('in-view');
    }

    /* ---------- 5) طبقة النجوم (الوضع الليلي) ---------- */
    (function addStars() {
      if (document.querySelector('.stars')) return;
      var s = document.createElement('div');
      s.className = 'stars';
      s.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(s, document.body.firstChild);
    })();

    /* ---------- 6) عدّادات متحركة data-count ---------- */
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          if (el.getAttribute('data-counted') === '1') { counterObserver.unobserve(el); return; }
          el.setAttribute('data-counted', '1');
          counterObserver.unobserve(el);

          var to = parseFloat(el.getAttribute('data-count')) || 0;
          var from = parseFloat(el.getAttribute('data-count-from')) || 0;
          var dur = parseInt(el.getAttribute('data-count-dur'), 10) || 1400;
          var fmt = el.getAttribute('data-count-format') || '{v}';
          var t0 = null;

          function ease(t) { return 1 - Math.pow(1 - t, 3); }
          function render(p) {
            var val = p >= 1 ? to : from + (to - from) * ease(p);
            var s = fmt.replace(/\{v\}/g, function () {
              return fmt.indexOf('.') > -1 ? val.toFixed(1) : Math.round(val).toLocaleString('en-US');
            });
            el.textContent = s;
          }
          function tick(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min((ts - t0) / dur, 1);
            render(p);
            if (p < 1) requestAnimationFrame(tick);
            else render(1);
          }
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.5 });
      for (var ctr = 0; ctr < counters.length; ctr++) counterObserver.observe(counters[ctr]);
    }

    /* ---------- 6) شريط متحرك: مضاعفة المحتوى لعرض سلس ---------- */
    var marquees = document.querySelectorAll('[data-marquee]');
    for (var m = 0; m < marquees.length; m++) {
      var tr = marquees[m].querySelector('.marquee-track');
      if (tr && tr.dataset.ready !== '1') {
        try { tr.innerHTML += tr.innerHTML; tr.dataset.ready = '1'; } catch (e) {}
      }
    }

    /* ---------- 7) توهج يتبع المؤشر data-glow ---------- */
    var glowCards = document.querySelectorAll('[data-glow]');
    for (var gl = 0; gl < glowCards.length; gl++) (function (card) {
      card.classList.add('card-glow');
      card.addEventListener('pointermove', function (ev) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        card.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      });
    })(glowCards[gl]);

    /* ---------- 8) ميلان ثلاثي خفيف data-tilt ---------- */
    if (!('ontouchstart' in window)) {
      var tiltCards = document.querySelectorAll('[data-tilt]');
      for (var tl = 0; tl < tiltCards.length; tl++) (function (card) {
        var active = false;
        card.addEventListener('pointerenter', function () { active = true; });
        card.addEventListener('pointerleave', function () {
          active = false;
          card.style.transform = '';
        });
        card.addEventListener('pointermove', function (ev) {
          if (!active) return;
          var r = card.getBoundingClientRect();
          var rx = -((ev.clientY - r.top) / r.height - 0.5) * 7;
          var ry = ((ev.clientX - r.left) / r.width - 0.5) * 7;
          card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg) translateY(-4px)';
        });
      })(tiltCards[tl]);
    }

    /* ---------- 9) خلفية حيوية خفيفة (Ambient) ---------- */
    (function addAmbient() {
      if (document.getElementById('tahan-ambient')) return;
      var wrap = document.createElement('div');
      wrap.id = 'tahan-ambient';
      wrap.className = 'tahan-ambient';
      wrap.setAttribute('aria-hidden', 'true');
      var inner = '';
      for (var i = 0; i < 2; i++) {
        inner += '<i class="blob blob-a"></i><i class="blob blob-b"></i><i class="blob blob-c"></i>';
      }
      inner += '<i class="dot-g" style="top:18%;inset-inline-start:12%"></i><i class="dot-g" style="top:64%;inset-inline-start:78%;animation-delay:2s"></i>';
      wrap.innerHTML = inner;
      document.body.insertBefore(wrap, document.body.firstChild);
    })();

    /* ---------- 10) تقطيع العناوين إلى كلمات بتدرّج (لمسة 21dive) ---------- */
    var splits = document.querySelectorAll('[data-split]');
    for (var sp = 0; sp < splits.length; sp++) (function (el) {
      if (el.dataset.split === '1') return;
      el.dataset.split = '1';
      var textNodes = [];
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      while (walker.nextNode()) textNodes.push(walker.currentNode);
      var idx = 0;
      for (var tn = 0; tn < textNodes.length; tn++) {
        var node = textNodes[tn];
        if (!node.textContent.trim()) continue;
        var parts = node.textContent.split(/(\s+)/);
        for (var pp = 0; pp < parts.length; pp++) {
          var part = parts[pp];
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            var spEl = document.createElement('span');
            spEl.className = 'ws-sp';
            spEl.textContent = part;
            node.parentNode.insertBefore(spEl, node);
          } else {
            var ww = document.createElement('span');
            ww.className = 'ws-word';
            var inn = document.createElement('span');
            inn.className = 'ws-inner';
            inn.style.setProperty('--wsd', (idx * 55) + 'ms');
            inn.textContent = part;
            ww.appendChild(inn);
            node.parentNode.insertBefore(ww, node);
            idx++;
          }
        }
        node.parentNode.removeChild(node);
      }
    })(splits[sp]);

    /* ---------- 11) باراللاكس ناعم عند التمرير ---------- */
    var pEls = document.querySelectorAll('[data-parallax]');
    if (pEls.length) {
      var par = [];
      for (var pi = 0; pi < pEls.length; pi++) {
        par.push({ el: pEls[pi], speed: parseFloat(pEls[pi].getAttribute('data-parallax-speed')) || 0.09 });
      }
      var pRunning = false;
      function updParallax() {
        pRunning = false;
        var vh = window.innerHeight;
        for (var k = 0; k < par.length; k++) {
          var r = par[k].el.getBoundingClientRect();
          var y = (r.top + r.height / 2 - vh / 2) * par[k].speed;
          y = Math.max(-140, Math.min(140, y));
          par[k].el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
        }
      }
      function reqP() { if (!pRunning) { pRunning = true; requestAnimationFrame(updParallax); } }
      window.addEventListener('scroll', reqP, { passive: true });
      window.addEventListener('resize', reqP);
      reqP();
    }

    /* ---------- 12) جولة أفقية: تشغيل أزرار التنقل ---------- */
    var hwraps = document.querySelectorAll('[data-hscroll]');
    for (var hw = 0; hw < hwraps.length; hw++) (function (wrap) {
      var view = wrap.querySelector('.hscroll-view');
      if (!view) return;
      var prevBtn = wrap.querySelector('[data-hscroll-prev]');
      var nextBtn = wrap.querySelector('[data-hscroll-next]');
      var rtl = false;
      try { rtl = getComputedStyle(view).direction === 'rtl'; } catch (e) {}
      function step(dir) {
        var card = view.querySelector('.journey-card');
        var amount = card ? card.offsetWidth + 18 : 300;
        var sign = dir === 'next' ? 1 : -1;
        var base = rtl ? -1 : 1;
        view.scrollBy({ left: sign * base * amount, behavior: 'smooth' });
      }
      if (prevBtn) prevBtn.addEventListener('click', function (e) { e.preventDefault(); step('prev'); });
      if (nextBtn) nextBtn.addEventListener('click', function (e) { e.preventDefault(); step('next'); });
    })(hwraps[hw]);
  });
})();