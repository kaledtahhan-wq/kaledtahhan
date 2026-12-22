/* mobile-app.js — قشرة التطبيق للهاتف (مركز الطحان)
   لا يعمل إلا إذا كان <body data-mapp> وعرض الشاشة ≤ 768px.
   متوافق مع CSP الموقع (لا inline scripts ولا inline handlers). */
(function () {
  'use strict';
  if (!document.body || !document.body.hasAttribute('data-mapp')) return;

  var mq = window.matchMedia('(max-width: 768px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var NS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function icon(d) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    s.appendChild(p);
    return s;
  }
  var ICONS = {
    home:  'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
    book:  'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
    calc:  'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h8',
    route: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    university: 'M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6',
  graduation: 'M22 10 12 5 2 10l10 5zM6 12v5c3 2 9 2 12 0v-5',
  more:  'M5 12h.01M12 12h.01M19 12h.01',
    back:  'M9 6l6 6-6 6'
  };

  /* ------------------------------------------------------------------ */
  /* الورقة السفلية                                                      */
  /* ------------------------------------------------------------------ */
  var sheet, overlay, panel, grab, titleEl, toolsEl, bodyEl, closeBtn;
  var current = null;          // { id, node, holder, tools, toolsHolder, opener }
  var lastFocus = null;

  function buildSheet() {
    sheet = el('div', 'mapp-sheet', { 'aria-hidden': 'true' });
    overlay = el('div', 'mapp-sheet-overlay');
    panel = el('div', 'mapp-sheet-panel', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mappSheetTitle', tabindex: '-1' });
    grab = el('div', 'mapp-sheet-grab');
    grab.appendChild(el('div', 'mapp-sheet-handle'));
    var head = el('div', 'mapp-sheet-head');
    titleEl = el('h2', 'mapp-sheet-title', { id: 'mappSheetTitle' });
    closeBtn = el('button', 'mapp-sheet-close', { type: 'button', 'aria-label': 'إغلاق' });
    closeBtn.textContent = '✕';
    head.appendChild(titleEl);
    head.appendChild(closeBtn);
    toolsEl = el('div', 'mapp-sheet-tools');
    bodyEl = el('div', 'mapp-sheet-body');
    panel.appendChild(grab);
    panel.appendChild(head);
    panel.appendChild(toolsEl);
    panel.appendChild(bodyEl);
    sheet.appendChild(overlay);
    sheet.appendChild(panel);
    document.body.appendChild(sheet);

    overlay.addEventListener('click', closeSheet);
    closeBtn.addEventListener('click', closeSheet);
    document.addEventListener('keydown', onKey);
    bindDrag(grab);
    bindDrag(head);
  }

  function onKey(e) {
    if (!current) return;
    if (e.key === 'Escape') { closeSheet(); return; }
    if (e.key !== 'Tab') return;
    var f = panel.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,summary,[tabindex]:not([tabindex="-1"])');
    var list = [];
    for (var i = 0; i < f.length; i++) if (f[i].offsetParent !== null) list.push(f[i]);
    if (!list.length) { e.preventDefault(); return; }
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* سحب للأسفل للإغلاق (من المقبض أو العنوان فقط حتى لا يتعارض مع التمرير) */
  function bindDrag(handle) {
    var startY = 0, dy = 0, t0 = 0, active = false;
    handle.addEventListener('pointerdown', function (e) {
      if (!current || (e.target.closest && e.target.closest('button'))) return;
      active = true; startY = e.clientY; dy = 0; t0 = e.timeStamp;
      sheet.classList.add('dragging');
      try { handle.setPointerCapture(e.pointerId); } catch (_) {}
    });
    handle.addEventListener('pointermove', function (e) {
      if (!active) return;
      dy = Math.max(0, e.clientY - startY);
      panel.style.transform = 'translateY(' + dy + 'px)';
    });
    function end(e) {
      if (!active) return;
      active = false;
      sheet.classList.remove('dragging');
      var v = dy / Math.max(1, e.timeStamp - t0);
      panel.style.transform = '';
      if (dy > 120 || v > 0.5) closeSheet();
    }
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function openSheet(id, opener) {
    if (!mq.matches) return;
    if (!sheet) buildSheet();
    if (current) closeSheet(true);

    var node = null, holder = null, tools = null, toolsHolder = null, title = '';
    if (id === '__more') {
      node = buildMore();
      title = 'المزيد';
    } else {
      node = document.querySelector('[data-mapp-sheet="' + id + '"]');
      if (!node) return;
      title = node.getAttribute('data-sheet-title') || '';
      holder = document.createComment('mapp-holder:' + id);
      node.parentNode.insertBefore(holder, node);
      var sel = node.getAttribute('data-sheet-tools');
      if (sel) {
        tools = document.querySelector(sel);
        if (tools) {
          toolsHolder = document.createComment('mapp-tools-holder');
          tools.parentNode.insertBefore(toolsHolder, tools);
          tools.setAttribute('data-mapp-tools', '');
          toolsEl.appendChild(tools);
        }
      }
    }
    titleEl.textContent = title;
    // بعض الصفحات تكتب تنسيقها تحت حاوية أب (مثل main.svu): نعيد بناء هذه الحاوية حول المحتوى داخل الورقة
    var wrap = null, scope = node.getAttribute && node.getAttribute('data-sheet-scope');
    if (scope) {
      var sm = /^([a-z][a-z0-9]*)?((?:\.[\w-]+)*)$/i.exec(scope.trim());
      if (sm) {
        wrap = el(sm[1] || 'div', ((sm[2] || '').split('.').join(' ') + ' mapp-scope').trim());
        if (wrap.tagName === 'MAIN') wrap.setAttribute('role', 'group');
        bodyEl.appendChild(wrap);
      }
    }
    (wrap || bodyEl).appendChild(node);
    bodyEl.scrollTop = 0;
    current = { id: id, node: node, holder: holder, tools: tools, toolsHolder: toolsHolder, wrap: wrap, scrollY: window.pageYOffset };
    lastFocus = opener || document.activeElement;

    var go = function () {
      sheet.classList.add('open');
      sheet.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('mapp-lock');
      panel.focus({ preventScroll: true });
    };
    current.opener = opener;
    if (opener && opener.classList && opener.classList.contains('mapp-node') && !reduce.matches && panel.animate) {
      morphOpen(opener);
    } else if (document.startViewTransition && !reduce.matches) {
      try { document.startViewTransition(go); } catch (_) { go(); }
    } else { go(); }
    // دالة الصفحة التي تُهيّئ هذا القسم عند فتحه (مثال: switchTab) — اسم دالة عامة فقط
    var fn = node.getAttribute && node.getAttribute('data-sheet-call');
    if (fn && /^[A-Za-z_$][\w$]*$/.test(fn) && typeof window[fn] === 'function') {
      try { window[fn](id); } catch (err) { if (window.console) console.warn('mapp: ' + fn + ' failed', err); }
    }
    if (id !== '__more') document.dispatchEvent(new CustomEvent('mapp:open', { detail: { id: id } }));
  }

  function closeSheet(keepLock) {
    if (!current) return;
    var c = current; current = null;
    if (keepLock !== true && c.opener && c.opener.classList && c.opener.classList.contains('mapp-node') && !reduce.matches && panel.animate) morphClose(c.opener);
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    panel.style.transform = '';
    if (keepLock !== true) document.documentElement.classList.remove('mapp-lock');
    // أعد العناصر لمكانها الأصلي (مصدر واحد للمحتوى، بلا تكرار)
    if (c.holder && c.holder.parentNode) { c.holder.parentNode.insertBefore(c.node, c.holder); c.holder.parentNode.removeChild(c.holder); }
    else if (c.node.parentNode) { c.node.parentNode.removeChild(c.node); }
    if (c.wrap && c.wrap.parentNode) c.wrap.parentNode.removeChild(c.wrap);
    if (c.tools && c.toolsHolder && c.toolsHolder.parentNode) {
      c.tools.removeAttribute('data-mapp-tools');
      c.toolsHolder.parentNode.insertBefore(c.tools, c.toolsHolder);
      c.toolsHolder.parentNode.removeChild(c.toolsHolder);
    }
    // أي scrollTo للصفحة أثناء فتح الورقة (مثل دوال الاختبارات) لا يجوز أن يترك الصفحة في مكان مختلف
    if (keepLock !== true && typeof c.scrollY === 'number' && Math.abs(window.pageYOffset - c.scrollY) > 2) { try { window.scrollTo({ top: c.scrollY, behavior: 'instant' }); } catch (_) { window.scrollTo(0, c.scrollY); } }
    if (keepLock !== true && lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (_) {} }
  }

  function buildMore() {
    var wrap = el('div', 'mapp-more');
    var items = [
      ['📚', 'التخصصات', 'atlas.html'],
      ['🗺️', 'مستكشف مسارات SVU', 'svu-explorer.html'],
      ['🌐', 'تعلم الإنكليزية', 'english.html'],
      ['🎓', 'دورات مجانية', 'free-courses.html'],
      ['❓', 'الأسئلة الشائعة', 'faq.html'],
      ['📞', 'تواصل معنا', 'index.html'],
      ['⬇️', 'مركز التحميلات', 'downloads.html']
    ];
    items.forEach(function (it) {
      var a = el('a', '', { href: it[2] });
      var i = el('span'); i.textContent = it[0];
      var t = el('span'); t.textContent = it[1];
      a.appendChild(i); a.appendChild(t);
      wrap.appendChild(a);
    });

    var chWrap = el('div', 'wa-ch-more');
    var chTitle = el('h4'); chTitle.textContent = '📣 قنوات الواتساب'; chWrap.appendChild(chTitle);
    [      ['svu','تجمع طلاب الافتراضية SVU','https://whatsapp.com/channel/0029Vb85e73LSmbiWe2FnX2I'],      ['syrian','التجمع الطلابي السوري','https://whatsapp.com/channel/0029Vb8MZUwBKfhvMzgUyV0p'],      ['altahhan','مركز الطحان','https://whatsapp.com/channel/0029VajTL83GZNCiTd4Zz21Q'],      ['english','اختبار اللغة الإنجليزية','https://whatsapp.com/channel/0029Vb9BWGOI7Be8Xq5ULu0k'],      ['grants','المنح الدراسية','https://whatsapp.com/channel/0029Vb7yT0jC6ZvagEWWVQ1D']].forEach(function (c) {
      var a = el('a', '', { href: c[2], target: '_blank', rel: 'noopener' });
      var img = el('img', '', { src: 'assets/channels/' + c[0] + '.jpg', alt: '', width: '34', height: '34', loading: 'lazy' });
      var t = el('span'); t.textContent = c[1];
      a.appendChild(img); a.appendChild(t); chWrap.appendChild(a);
    });
    wrap.appendChild(chWrap);
    return wrap;
  }

  /* ------------------------------------------------------------------ */
  /* شريط التبويبات السفلي                                               */
  /* ------------------------------------------------------------------ */
  function buildTabbar() {
    var bar = el('nav', 'mapp-tabbar', { 'aria-label': 'التنقل الرئيسي' });
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var tabs = [
      { label: 'الرئيسية', href: 'index.html', ic: ICONS.home, match: ['', 'index.html'] },
      { label: 'حاسبة المفاضلة', href: 'calculator.html#mufadala', ic: ICONS.calc, match: ['calculator.html'] },
      { label: 'الافتراضية', href: 'virtual-u.html', ic: ICONS.university, match: ['virtual-u.html', 'svu-explorer.html'] },
      { label: 'التعليم المفتوح', href: 'open-education.html', ic: ICONS.graduation, match: ['open-education.html'] }
    ];
    tabs.forEach(function (t) {
      var a = el('a', 'mapp-tab', { href: t.href });
      if (t.match.indexOf(page) !== -1) { a.className += ' on'; a.setAttribute('aria-current', 'page'); }
      a.appendChild(icon(t.ic));
      var s = el('span'); s.textContent = t.label; a.appendChild(s);
      bar.appendChild(a);
    });
    var more = el('button', 'mapp-tab', { type: 'button', 'aria-haspopup': 'dialog' });
    more.appendChild(icon(ICONS.more));
    var ms = el('span'); ms.textContent = 'المزيد'; more.appendChild(ms);
    more.addEventListener('click', function () { openSheet('__more', more); });
    bar.appendChild(more);
    document.body.appendChild(bar);
  }

  /* ------------------------------------------------------------------ */
  /* زر الرجوع في الهيدر (للصفحات الداخلية)                              */
  /* ------------------------------------------------------------------ */
  function buildBack() {
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (page === '' || page === 'index.html') return;
    var host = document.querySelector('.site-header .header-actions');
    if (!host) return;
    var a = el('a', 'mapp-back', { href: 'index.html', 'aria-label': 'رجوع' });
    // في RTL السهم يشير يميناً للرجوع
    a.appendChild(icon(ICONS.back));
    a.addEventListener('click', function (e) {
      var sameOrigin = document.referrer && document.referrer.indexOf(location.origin) === 0;
      if (current) { e.preventDefault(); closeSheet(); return; }
      if (sameOrigin && history.length > 1) { e.preventDefault(); history.back(); }
    });
    host.insertBefore(a, host.firstChild);
  }

  /* ------------------------------------------------------------------ */
  /* حركة الدائرة ← ورقة (الدائرة نفسها تتمدد وتصبح الورقة)               */
  /* ------------------------------------------------------------------ */
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  function rectCss(r, radius) {
    return { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: radius };
  }
  function morphOpen(op) {
    var circle = op.querySelector('i') || op, c = circle.getBoundingClientRect();
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('mapp-lock');
    panel.style.transition = 'none'; overlay.style.transition = 'none';
    panel.style.opacity = '0'; overlay.style.opacity = '0';
    var p = panel.getBoundingClientRect();
    var m = el('div', 'mapp-morph');
    var from = rectCss(c, '50%');
    for (var k in from) m.style[k] = from[k];
    document.body.appendChild(m);
    var ov = overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    ov.onfinish = function () { overlay.style.transition = ''; overlay.style.opacity = ''; };
    var a = m.animate([from, rectCss(p, '22px 22px 0 0')], { duration: 520, easing: EASE, fill: 'forwards' });
    a.onfinish = function () {
      panel.style.transition = ''; panel.style.opacity = '';
      var f = panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
      f.onfinish = function () { m.remove(); };
      panel.focus({ preventScroll: true });
    };
  }
  function morphClose(op) {
    var circle = op.querySelector('i') || op, p = panel.getBoundingClientRect(), c = circle.getBoundingClientRect();
    var m = el('div', 'mapp-morph'), from = rectCss(p, '22px 22px 0 0');
    for (var k in from) m.style[k] = from[k];
    document.body.appendChild(m);
    panel.style.opacity = '0';
    m.animate([from, rectCss(c, '50%')], { duration: 440, easing: EASE, fill: 'forwards' }).onfinish = function () { m.remove(); panel.style.opacity = ''; };
  }

  /* ------------------------------------------------------------------ */
  /* المدار الحيّ: نوابض، سحب دائري بقوة دفع، انجذاب للمس، استطالة       */
  /* ------------------------------------------------------------------ */
  function initOrbit(nav) {
    var nodes = [].slice.call(nav.querySelectorAll('.mapp-node')), N = nodes.length, hub = nav.querySelector('.mapp-hub');
    if (!N) return;
    nav.classList.add('is-live');
    var hs = null, def = '';
    if (hub) { hs = el('span'); hs.innerHTML = hub.innerHTML; def = hs.innerHTML; hub.innerHTML = ''; hub.appendChild(hs); }
    var S = { rot: 0, vel: 0, drag: false, mx: null, my: null, hot: -1, moved: 0, a0: 0, lt: 0, dragged: false };
    var drift = (reduce.matches || navigator.webdriver) ? 0 : 3, vis = true, t0 = performance.now(), last = t0;
    nodes.forEach(function (n) { n.removeAttribute('style'); n.setAttribute('draggable', 'false'); n.p = 0; n.v = 0; n.ox = 0; n.oy = 0; n.sc = 1; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(nav);
    function setHub(txt, html) {
      if (!hs || hs.dataset.t === txt) return;
      hs.dataset.t = txt; hs.classList.add('out');
      setTimeout(function () { if (html) hs.innerHTML = def; else hs.textContent = txt; hs.classList.remove('out'); }, 140);
    }
    function tick(t) {
      requestAnimationFrame(tick);
      var dt = Math.min(.033, (t - last) / 1000); last = t;
      if (!mq.matches || !vis) return;
      var locked = document.documentElement.classList.contains('mapp-lock');
      var w = nav.clientWidth, cx = w / 2, cy = w / 2, R = w * .395, rm = reduce.matches;
      if (!locked && !S.drag) { S.rot += (S.vel + drift) * dt; S.vel *= Math.exp(-2.4 * dt); }
      var sp = Math.abs(S.vel + (S.drag || locked ? 0 : drift)), str = rm ? 0 : Math.min(.24, sp / 520), best = -1, bm = .45;
      nodes.forEach(function (n, i) {
        var tg = ((t - t0) > i * 85 + 250 || rm) ? 1 : 0;
        n.v += (170 * (tg - n.p) - 26 * n.v) * dt; n.p += n.v * dt; if (rm) n.p = tg;
        var ang = i * 360 / N + S.rot, rad = ang * Math.PI / 180, rr = R * n.p;
        var x = cx + rr * Math.sin(rad), y = cy - rr * Math.cos(rad), m = 0, tx = 0, ty = 0;
        if (S.mx !== null && !locked) {
          var dx = S.mx - x, dy = S.my - y, d = Math.hypot(dx, dy) || 1;
          m = d < 70 ? 1 - d / 70 : 0; tx = dx / d * m * 10; ty = dy / d * m * 10;
          if (m > bm) { bm = m; best = i; }
        }
        var k = 1 - Math.exp(-14 * dt);
        n.ox += (tx - n.ox) * k; n.oy += (ty - n.oy) * k; n.sc += ((1 + .12 * m) - n.sc) * k;
        n.style.transform = 'translate(' + (x + n.ox) + 'px,' + (y + n.oy) + 'px) translate(-50%,-23px) scale(' + n.sc + ')';
        n.style.opacity = Math.min(1, n.p * 1.6);
        n.firstElementChild.style.transform = 'rotate(' + ang + 'deg) scaleX(' + (1 + str) + ') scaleY(' + (1 / (1 + str * .6)) + ') rotate(' + (-ang) + 'deg)';
      });
      nav.style.setProperty('--rot', S.rot + 'deg');
      if (best !== S.hot) {
        S.hot = best;
        nodes.forEach(function (n, i) { n.classList.toggle('hot', i === best); });
        if (best > -1) { var lb = nodes[best].querySelector('span'); setHub(lb ? lb.textContent : '', false); if (navigator.vibrate) navigator.vibrate(6); }
        else setHub(def, true);
      }
    }
    requestAnimationFrame(tick);
    function rel(e) { var r = nav.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function pa(p) { var c = nav.clientWidth / 2; return Math.atan2(p[0] - c, c - p[1]) * 180 / Math.PI; }
    nav.addEventListener('pointerdown', function (e) {
      if (!mq.matches) return;
      var p = rel(e); S.drag = true; S.moved = 0; S.a0 = pa(p); S.lt = e.timeStamp; S.vel = 0; S.mx = p[0]; S.my = p[1];
    });
    window.addEventListener('pointermove', function (e) {
      if (!S.drag) return;
      var p = rel(e), a = pa(p), d = a - S.a0; d = ((d + 540) % 360) - 180; S.a0 = a;
      S.rot += d; S.moved += Math.abs(d) * nav.clientWidth * .395 * Math.PI / 180;
      var dt = Math.max(.008, (e.timeStamp - S.lt) / 1000); S.lt = e.timeStamp;
      S.vel = Math.max(-700, Math.min(700, S.vel * .6 + (d / dt) * .4)); S.mx = p[0]; S.my = p[1];
    });
    function up(e) {
      if (!S.drag) return;
      S.drag = false; if (e.pointerType !== 'mouse') S.mx = null;
      if (S.moved >= 9) { S.dragged = true; setTimeout(function () { S.dragged = false; }, 80); } else S.vel = 0;
    }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    nav.addEventListener('mouseleave', function () { if (!S.drag) S.mx = null; });
    // لا تفتح قسماً بعد سحب
    nav.addEventListener('click', function (e) { if (S.dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ------------------------------------------------------------------ */
  /* الربط                                                               */
  /* ------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-mapp-open]') : null;
    if (!t) return;
    e.preventDefault();
    openSheet(t.getAttribute('data-mapp-open'), t);
  });

  mq.addEventListener ? mq.addEventListener('change', function () { if (!mq.matches) closeSheet(); })
                      : mq.addListener(function () { if (!mq.matches) closeSheet(); });

  buildTabbar();
  buildBack();
  /* مشروع الطحان: العجلة أُلغيت — الأقسام بطاقات (tahhan-shell.css)، والضغط يفتح القسم مباشرة */
  window.MobileApp = { open: openSheet, close: closeSheet };
})();
