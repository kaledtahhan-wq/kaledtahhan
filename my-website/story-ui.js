'use strict';
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.StoryUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var HOLD_MS = 400;
  var SWIPE_MIN = 45;
  var TAP_SLOP = 10;
  var DURATION_MIN = 4000;
  var DURATION_MAX = 12000;
  var DEFAULT_LIMIT = 24;

  var TONES = {
    news: ['#0ea5e9', '#6366f1'],
    tips: ['#f59e0b', '#ef4444'],
    majors: ['#10b981', '#0ea5e9']
  };

  var GROUPS = [
    { id: 'news', icon: '📰', name: 'أخبار المفاضلة' },
    { id: 'tips', icon: '🎯', name: 'نصائح القبول' },
    { id: 'majors', icon: '🎓', name: 'لمحات التخصصات' }
  ];

  var STORIES = [
    {
      id: 'news-dates',
      kind: 'news',
      icon: '🗓️',
      kicker: 'أخبار المفاضلة',
      title: 'التقديم للمفاضلة يبدأ الأحد 2026/10/4',
      body: 'يبدأ التقديم إلكترونياً عبر تطبيق المفاضلة صباح الأحد 2026/10/4 وحتى نهاية الدوام الرسمي من يوم الاثنين 2026/10/19.',
      cta: 'افتح حاسبة المفاضلة',
      href: 'calculator.html#tab2026',
      duration: 8000
    },
    {
      id: 'news-centers',
      kind: 'news',
      icon: '🏢',
      kicker: 'أخبار المفاضلة',
      title: 'مراكز الاستقبال والدعم يومياً',
      body: 'يُستقبل الطلاب في مراكز المفاضلات ومراكز الدعم يومياً من التاسعة صباحاً حتى الثانية والنصف ظهراً، عدا يومي الجمعة والسبت.',
      cta: 'تواصل معنا',
      href: '#contact',
      duration: 7500
    },
    {
      id: 'news-fee',
      kind: 'news',
      icon: '💳',
      kicker: 'أخبار المفاضلة',
      title: 'رسم التقدّم 500 ل.س جديدة',
      body: 'يُسدَّد رسم التقدّم عبر تطبيق شام كاش ومقداره 500 ل.س جديدة، ويُسدَّد مرة ثانية عند إعادة التفاضل بعد إلغاء التثبيت.',
      cta: 'احسب معدّلك',
      href: 'calculator.html#tab2026',
      duration: 7500
    },
    {
      id: 'tips-data',
      kind: 'tips',
      icon: '🪪',
      kicker: 'نصائح القبول',
      title: 'دقّق بياناتك الشخصية أولاً',
      body: 'أنت مسؤول بالكامل عن صحة الاسم واسم الأب والأم والجنس والجنسية والمعدل. راجع مركز الدعم عند أي خطأ أثناء التقدّم، فبعد انتهاء المفاضلة لن يُجرى أي تعديل.',
      cta: 'احسب معدّلك',
      href: 'calculator.html#tab2026',
      duration: 9000
    },
    {
      id: 'tips-edit',
      kind: 'tips',
      icon: '📌',
      kicker: 'نصائح القبول',
      title: 'عدّل رغباتك قبل تثبيت البطاقة',
      body: 'يحق لك التعديل أكثر من مرة ما لم تثبّت بطاقتك، وبعد التثبيت اضغط «إلغاء التثبيت» وسدّد الرسم من جديد. وتُعتبر كل البطاقات مثبّتة حكماً بنهاية التقدّم.',
      cta: 'حدّد أولويتك',
      href: 'calculator.html#guide',
      duration: 9000
    },
    {
      id: 'tips-private',
      kind: 'tips',
      icon: '⚠️',
      kicker: 'نصائح القبول',
      title: 'لا يُعتدّ بمسابقات الجامعات الخاصة',
      body: 'لتدوين رغبة الهندسة المعمارية أو الفنون الجميلة في جامعة خاصة يلزم اجتياز الاختبار وفق الإعلان رقم /1/. والنجاح فيه لا يعني القبول ما لم تتقدّم إلى المفاضلة.',
      cta: 'تواصل معنا',
      href: '#contact',
      duration: 9500
    },
    {
      id: 'majors-tests',
      kind: 'majors',
      icon: '📝',
      kicker: 'لمحة عن التخصص',
      title: 'اختبارات قبل القبول لبعض التخصصات',
      body: 'تُجرى قبل القبول للهندسة المعمارية والفنون الجميلة والتربية الرياضية والتربية الموسيقية ومدارس التمريض ومعهد الآثار والمتاحف وغيرها. ولن تُدوَّن الرغبة قبل اجتيازها.',
      cta: 'اعرف ميولك',
      href: 'quiz.html',
      duration: 9500
    },
    {
      id: 'majors-nursing',
      kind: 'majors',
      icon: '🩺',
      kicker: 'لمحة عن التخصص',
      title: 'شروط القبول في مدارس التمريض',
      body: 'للإناث فقط من حملة الجنسية العربية السورية (ومن في حكمهم)، ومن مواليد 2004 وما بعد، والعبرة للعام لا للشهر واليوم. والمبيت للعازبات فقط إن وجد.',
      cta: 'اعرف ميولك',
      href: 'quiz.html',
      duration: 9000
    },
    {
      id: 'majors-fees',
      kind: 'majors',
      icon: '🏛️',
      kicker: 'لمحة عن التخصص',
      title: 'رسوم الخدمات في القبول الموازي',
      body: 'سنوياً: 40000 ل.س للسنة التحضيرية الطبية ولكليات الطب البشري وطب الأسنان والصيدلة، و30000 للهندسة والطب البيطري والعلوم الصحية والفنون الجميلة، و20000 لباقي الكليات، و10000 للمعاهد.',
      cta: 'احسب المفاضلة',
      href: 'calculator.html#tab2026',
      duration: 11000
    }
  ];

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function clamp(n, lo, hi) {
    var v = num(n);
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  }

  function clampDuration(ms) {
    return Math.round(clamp(ms, DURATION_MIN, DURATION_MAX));
  }

  function groupOf(kind) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === kind) return GROUPS[i];
    return GROUPS[1];
  }

  function normalize(list, opts) {
    opts = opts || {};
    var src = Array.isArray(list) ? list : [];
    var limit = Math.max(0, Math.floor(num(opts.limit == null ? DEFAULT_LIMIT : opts.limit)));
    var out = [];
    var seen = {};
    for (var i = 0; i < src.length; i++) {
      if (out.length >= limit) break;
      var s = src[i];
      if (!s || typeof s !== 'object') continue;
      var id = s.id == null ? '' : String(s.id).trim();
      var title = s.title == null ? '' : String(s.title).trim();
      if (!id || !title) continue;
      if (seen[id]) continue;
      seen[id] = true;
      var kind = TONES[s.kind] ? s.kind : 'tips';
      var g = groupOf(kind);
      out.push({
        id: id,
        kind: kind,
        icon: s.icon ? String(s.icon) : g.icon,
        kicker: s.kicker ? String(s.kicker) : g.name,
        title: title,
        body: s.body == null ? '' : String(s.body),
        cta: s.cta ? String(s.cta) : '',
        href: s.href ? String(s.href) : '#',
        duration: clampDuration(s.duration == null ? 6500 : s.duration),
        tone: TONES[kind].slice()
      });
    }
    return out;
  }

  function count(list) {
    return Array.isArray(list) ? list.length : 0;
  }

  function barState(index, total) {
    var n = Math.max(0, Math.floor(num(total)));
    if (!n) return [];
    var i = clamp(Math.floor(num(index)), 0, n - 1);
    var out = [];
    for (var k = 0; k < n; k++) {
      out.push(k < i ? 'done' : k === i ? 'active' : 'todo');
    }
    return out;
  }

  function step(index, total, dir) {
    var n = Math.max(0, Math.floor(num(total)));
    if (!n) return null;
    var i = Math.floor(num(index));
    if (num(dir) < 0) return Math.max(0, i - 1);
    return Math.min(n - 1, i + 1);
  }

  function wrapStep(index, total, dir) {
    var n = Math.max(0, Math.floor(num(total)));
    if (!n) return null;
    var i = Math.floor(num(index));
    var d = num(dir) < 0 ? -1 : 1;
    return ((i + d) % n + n) % n;
  }

  function isStart(index, total) {
    return step(index, total, -1) === Math.floor(num(index));
  }

  function isEnd(index, total) {
    return step(index, total, 1) === Math.floor(num(index));
  }

  function swipeDir(dx, dy) {
    var x = num(dx);
    var y = num(dy);
    if (Math.abs(x) < SWIPE_MIN) return 'none';
    if (Math.abs(x) < Math.abs(y)) return 'none';
    return x < 0 ? 'left' : 'right';
  }

  function isHold(ms) {
    return num(ms) >= HOLD_MS;
  }

  function progress(elapsed, duration) {
    var d = num(duration);
    if (d <= 0) return 100;
    return clamp((num(elapsed) / d) * 100, 0, 100);
  }

  function fmtRemaining(ms) {
    return String(Math.max(0, Math.ceil(num(ms) / 1000)));
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function prefersReduced() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function buildViewer() {
    var wrap = el('div', 'story-viewer');
    wrap.id = 'storyViewer';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', 'القصص');
    wrap.hidden = true;

    var card = el('div', 'story-card');
    var bars = el('div', 'story-bars');
    card.appendChild(bars);

    var head = el('div', 'story-head');
    var ico = el('span', 'story-head-ico');
    var htxt = el('div', 'story-head-txt');
    var kicker = el('b', 'story-head-kicker');
    var timer = el('span', 'story-head-timer');
    htxt.appendChild(kicker);
    htxt.appendChild(timer);
    var close = el('button', 'story-x');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق القصص');
    close.textContent = '✕';
    head.appendChild(ico);
    head.appendChild(htxt);
    head.appendChild(close);
    card.appendChild(head);

    var body = el('div', 'story-body');
    var art = el('div', 'story-art');
    var big = el('span', 'story-big');
    art.appendChild(big);
    var title = el('h3', 'story-title');
    var text = el('p', 'story-text');
    body.appendChild(art);
    body.appendChild(title);
    body.appendChild(text);
    card.appendChild(body);

    var foot = el('div', 'story-foot');
    var prev = el('button', 'story-nav story-nav-prev');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'القصة السابقة');
    prev.textContent = '→';
    var cta = el('a', 'story-cta');
    var next = el('button', 'story-nav story-nav-next');
    next.type = 'button';
    next.setAttribute('aria-label', 'القصة التالية');
    next.textContent = '←';
    foot.appendChild(prev);
    foot.appendChild(cta);
    foot.appendChild(next);
    card.appendChild(foot);

    var hint = el('div', 'story-hint');
    card.appendChild(hint);
    wrap.appendChild(card);
    document.body.appendChild(wrap);

    return { wrap: wrap, card: card, bars: bars, ico: ico, kicker: kicker, timer: timer, close: close, art: art, big: big, title: title, text: text, prev: prev, next: next, cta: cta, hint: hint };
  }

  function buildRail(host, stories, groups) {
    while (host.firstChild) host.removeChild(host.firstChild);

    var head = el('div', 'story-rail-head');
    var ht = el('div', 'story-rail-txt');
    ht.appendChild(el('b', null, 'قصص اليوم'));
    ht.appendChild(el('span', null, 'اسحب أو اضغط للتنقل بين القصص'));
    var auto = el('button', 'story-rail-all');
    auto.type = 'button';
    auto.textContent = 'شاهد الكل';
    head.appendChild(ht);
    head.appendChild(auto);
    host.appendChild(head);

    var track = el('div', 'story-rail-track');
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      var items = [];
      for (var i = 0; i < stories.length; i++) if (stories[i].kind === group.id) items.push(i);
      if (!items.length) continue;
      var bub = el('button', 'story-bubble');
      bub.type = 'button';
      bub.setAttribute('data-kind', group.id);
      bub.style.setProperty('--tone-a', TONES[group.id][0]);
      bub.style.setProperty('--tone-b', TONES[group.id][1]);
      var ring = el('span', 'story-ring');
      ring.setAttribute('aria-hidden', 'true');
      var face = el('span', 'story-face');
      face.textContent = group.icon;
      var badge = el('span', 'story-ring-badge');
      badge.textContent = String(items.length);
      ring.appendChild(face);
      ring.appendChild(badge);
      bub.appendChild(ring);
      bub.appendChild(el('span', 'story-bubble-name', group.name));
      track.appendChild(bub);
    }
    host.appendChild(track);
    return { auto: auto, track: track };
  }

  function controller(opts) {
    var o = opts || {};
    var v = o.viewer || buildViewer();
    var reduced = prefersReduced();
    var items = o.stories && o.stories.length ? o.stories : normalize(STORIES);
    var total = items.length;
    var idx = Math.max(0, Math.min(num(o.index), total - 1));
    var elapsed = 0;
    var paused = false;
    var seen = o.seen || {};
    var last = 0;
    var raf = 0;
    var open = false;
    var lastFocus = null;
    var io = null;
    var visible = true;
    var holdTimer = 0;
    var builtFor = null;
    var down = null;

    function duration() {
      if (reduced) return 0;
      return items[idx] ? items[idx].duration : 0;
    }

    function buildBars() {
      while (v.bars.firstChild) v.bars.removeChild(v.bars.firstChild);
      var states = barState(idx, total);
      for (var i = 0; i < states.length; i++) {
        var b = el('span', 'story-bar story-bar-' + states[i]);
        b.appendChild(el('span', 'story-bar-fill'));
        v.bars.appendChild(b);
      }
      builtFor = idx;
    }

    function paintProgress() {
      if (builtFor !== idx) buildBars();
      var p = progress(elapsed, duration());
      var bars = v.bars.children;
      for (var i = 0; i < bars.length; i++) {
        var fill = bars[i].firstChild;
        if (!fill) continue;
        fill.style.width = (i < idx ? '100%' : i === idx ? p + '%' : '0%');
      }
    }

    function paint() {
      var s = items[idx];
      if (!s) return;
      v.kicker.textContent = s.kicker;
      v.title.textContent = s.title;
      v.text.textContent = s.body;
      v.ico.textContent = s.icon;
      v.big.textContent = s.icon;
      v.cta.textContent = s.cta || 'المزيد';
      v.cta.setAttribute('href', s.href || '#');
      v.card.style.setProperty('--tone-a', s.tone[0]);
      v.card.style.setProperty('--tone-b', s.tone[1]);
      v.timer.textContent = fmtRemaining(duration() - elapsed) + ' ث';
      v.prev.disabled = isStart(idx, total);
      v.next.disabled = isEnd(idx, total);
      v.hint.textContent = paused ? 'موقوف مؤقتاً — ارفع إصبعك للاستمرار' : 'اسحب أو اضغط · اضغط مطولاً للإيقاف';
      v.wrap.setAttribute('aria-label', s.kicker + ' — ' + s.title);
      paintProgress();
    }

    function frame(ts) {
      raf = 0;
      if (!open) return;
      if (!last) last = ts;
      var dt = Math.min(120, ts - last);
      last = ts;
      if (!paused && visible && duration() > 0) {
        elapsed += dt;
        if (elapsed >= duration()) {
          if (isEnd(idx, total)) {
            finish();
            return;
          }
          go(idx + 1);
          return;
        }
      }
      paint();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }

    function go(next, opts2) {
      if (!total) return;
      idx = clamp(Math.floor(num(next)), 0, total - 1);
      elapsed = 0;
      if (!(opts2 && opts2.keepPause)) paused = false;
      seen[items[idx].id] = true;
      paint();
    }

    function nextStory() {
      if (isEnd(idx, total)) {
        finish();
        return;
      }
      go(idx + 1);
    }

    function prevStory() {
      go(idx - 1);
    }

    function setPaused(on) {
      paused = !!on;
      paint();
    }

    function finish() {
      if (o.onFinish) o.onFinish(idx, seen);
      close();
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') nextStory();
      else if (e.key === 'ArrowRight') prevStory();
      else if (e.key === ' ' || e.key === 'Spacebar') setPaused(!paused);
      else return;
      e.preventDefault();
    }

    function onDown(e) {
      if (down) return;
      var t = e.touches && e.touches[0] ? e.touches[0] : e;
      down = { x: num(t.clientX), y: num(t.clientY), at: nowMs() };
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = setTimeout(function () {
        holdTimer = 0;
        if (down) setPaused(true);
      }, HOLD_MS);
    }

    function onMove(e) {
      if (!down) return;
      var t = e.touches && e.touches[0] ? e.touches[0] : e;
      if (Math.abs(num(t.clientX) - down.x) > TAP_SLOP || Math.abs(num(t.clientY) - down.y) > TAP_SLOP) {
        if (holdTimer) clearTimeout(holdTimer);
        holdTimer = 0;
      }
    }

    function onUp(e) {
      if (!down) return;
      var t = (e.changedTouches && e.changedTouches[0]) || e;
      var dx = num(t.clientX) - down.x;
      var dy = num(t.clientY) - down.y;
      var held = nowMs() - down.at;
      var wasPaused = paused;
      down = null;
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = 0;
      if (wasPaused) {
        setPaused(false);
        return;
      }
      if (isHold(held) && Math.abs(dx) <= TAP_SLOP) {
        return;
      }
      var dir = swipeDir(dx, dy);
      if (dir === 'left') nextStory();
      else if (dir === 'right') prevStory();
      else if (Math.abs(dx) <= TAP_SLOP) {
        var rect = v.card.getBoundingClientRect();
        var left = num(t.clientX) < rect.left + rect.width / 2;
        if (left) nextStory();
        else prevStory();
      }
    }

    function nowMs() {
      return (window.performance && performance.now) ? performance.now() : Date.now();
    }

    function onVis() {
      visible = document.visibilityState !== 'hidden';
    }

    function bind() {
      v.close.addEventListener('click', function () { close(); });
      v.next.addEventListener('click', function () { nextStory(); });
      v.prev.addEventListener('click', function () { prevStory(); });
      v.card.addEventListener('keydown', onKey);
      v.card.setAttribute('tabindex', '-1');
      v.card.addEventListener('pointerdown', onDown);
      v.card.addEventListener('pointermove', onMove);
      v.card.addEventListener('pointerup', onUp);
      v.card.addEventListener('pointercancel', onUp);
      v.card.addEventListener('pointerleave', function () { down = null; });
      if ('ontouchstart' in window) {
        v.card.addEventListener('touchstart', onDown, { passive: true });
        v.card.addEventListener('touchmove', onMove, { passive: true });
        v.card.addEventListener('touchend', onUp);
        v.card.addEventListener('touchcancel', onUp);
      }
      document.addEventListener('visibilitychange', onVis);
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) visible = entries[i].isIntersecting;
        }, { threshold: 0.35 });
        io.observe(v.card);
      }
    }

    function openAt(i) {
      go(i);
      open = true;
      lastFocus = document.activeElement;
      v.wrap.hidden = false;
      document.body.style.overflow = 'hidden';
      if (o.host) o.host.classList.add('story-open');
      v.close.focus();
      paint();
      start();
      if (o.onOpen) o.onOpen(idx);
    }

    function close() {
      if (!open) return;
      open = false;
      stop();
      v.wrap.hidden = true;
      document.body.style.overflow = '';
      if (o.host) o.host.classList.remove('story-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      if (o.onClose) o.onClose(idx, seen);
    }

    return {
      open: openAt,
      close: close,
      next: nextStory,
      prev: prevStory,
      pause: setPaused,
      repaint: paint,
      state: function () { return { index: idx, total: total, paused: paused, elapsed: elapsed, open: open, seen: seen, visible: visible }; },
      bind: bind,
      destroy: function () {
        stop();
        if (io) io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        if (v.wrap.parentNode) v.wrap.parentNode.removeChild(v.wrap);
      }
    };
  }

  function mount(opts) {
    if (typeof document === 'undefined') return null;
    var o = opts || {};
    var host = o.el || document.getElementById('storyRail');
    if (!host) return null;
    var stories = o.stories && o.stories.length ? o.stories : normalize(STORIES, o);
    var groups = o.groups && o.groups.length ? o.groups : GROUPS;
    var rail = buildRail(host, stories, groups);
    var seen = o.seen || {};
    var ctl = controller({ stories: stories, seen: seen, host: host, onFinish: o.onFinish, onOpen: o.onOpen, onClose: o.onClose });
    ctl.bind();
    var bubbles = rail.track.querySelectorAll('.story-bubble');
    function jumpTo(i, node) {
      for (var k = 0; k < bubbles.length; k++) bubbles[k].classList.remove('story-playing');
      if (node) node.classList.add('story-playing');
      ctl.open(i);
    }
    for (var b = 0; b < bubbles.length; b++) {
      (function (node) {
        var kind = node.getAttribute('data-kind');
        var first = 0;
        for (var i = 0; i < stories.length; i++) if (stories[i].kind === kind) { first = i; break; }
        node.addEventListener('click', function () { jumpTo(first, node); });
      })(bubbles[b]);
    }
    rail.auto.addEventListener('click', function () { jumpTo(0, null); });
    host.setAttribute('data-story-count', String(stories.length));
    host.setAttribute('data-story-mounted', '1');
    return ctl;
  }

  function autoMount() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    var host = document.getElementById('storyRail');
    if (!host || host.getAttribute('data-story-mounted')) return;
    var ctl = mount();
    api.instance = ctl;
  }

  var api = {
    GROUPS: GROUPS,
    STORIES: STORIES,
    TONES: TONES,
    HOLD_MS: HOLD_MS,
    SWIPE_MIN: SWIPE_MIN,
    TAP_SLOP: TAP_SLOP,
    DURATION_MIN: DURATION_MIN,
    DURATION_MAX: DURATION_MAX,
    normalize: normalize,
    count: count,
    barState: barState,
    step: step,
    wrapStep: wrapStep,
    isStart: isStart,
    isEnd: isEnd,
    swipeDir: swipeDir,
    isHold: isHold,
    progress: progress,
    fmtRemaining: fmtRemaining,
    groupOf: groupOf,
    mount: mount,
    autoMount: autoMount,
    instance: null
  };

  if (typeof document !== 'undefined' && document.addEventListener) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount);
    else autoMount();
  }

  return api;
});
