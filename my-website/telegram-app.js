(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TahanTelegram = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var SDK_URL = 'https://telegram.org/js/telegram-web-app.js?58';
  var CHAT_ENDPOINT = '/api/ai-chat';
  var FULL_CALC_URL = 'calculator.html';
  var SITE_URL = 'https://altahhan.vercel.app/';
  var MAX_MESSAGE = 2000;
  var MAX_HISTORY = 10;
  var MAX_HISTORY_ITEM = 1000;
  var DEVICE_KEY = 'tahan.tg.device';
  var VIEWPORT_KEY = '--tg-vh';
  var HEX_RE = /^#[0-9a-f]{3,8}$/i;
  var TRACKS = {
    science: { id: 'science', label: 'علمي', total: 2400 },
    literary: { id: 'literary', label: 'أدبي', total: 2100 }
  };
  var BANDS = [
    { min: 90, id: 'excellent', label: 'ممتاز' },
    { min: 80, id: 'vgood', label: 'جيد جداً' },
    { min: 70, id: 'good', label: 'جيد' },
    { min: 60, id: 'ok', label: 'مقبول' },
    { min: 0, id: 'low', label: 'دون المستوى المرغوب' }
  ];
  var PROMPTS = [
    'ما هي أقسام البكالوريا؟',
    'اشرح لي خطوات التسجيل الجامعي',
    'قارن لي بين تخصصين'
  ];

  function isHex(value) {
    return typeof value === 'string' && HEX_RE.test(value.trim());
  }

  function pickHex(value, fallback) {
    return isHex(value) ? value.trim() : fallback;
  }

  function clampNumber(value, min, max, fallback) {
    var n = typeof value === 'number' ? value : parseFloat(value);
    if (!isFinite(n)) return fallback;
    if (n < min) return min;
    if (n > max) return max;
    return n;
  }

  function toHalf(n) {
    return Math.round(n * 100) / 100;
  }

  function formatNumber(n) {
    try {
      return new Intl.NumberFormat('ar-SY', { maximumFractionDigits: 2 }).format(n);
    } catch (e) {
      return String(n);
    }
  }

  function themeVars(params) {
    var p = params || {};
    return {
      '--tg-bg': pickHex(p.bg_color, '#17212b'),
      '--tg-text': pickHex(p.text_color, '#f5f5f5'),
      '--tg-hint': pickHex(p.hint_color, '#7d8b99'),
      '--tg-link': pickHex(p.link_color, '#62aeef'),
      '--tg-button': pickHex(p.button_color, '#3b82c4'),
      '--tg-button-text': pickHex(p.button_text_color, '#ffffff'),
      '--tg-secondary': pickHex(p.secondary_bg_color, '#0e1621'),
      '--tg-section-bg': pickHex(p.section_bg_color, '#0b141d'),
      '--tg-header': pickHex(p.header_bg_color, pickHex(p.bg_color, '#17212b'))
    };
  }

  function webapp() {
    var t = root.Telegram;
    return t && t.WebApp ? t.WebApp : null;
  }

  function env() {
    var wa = webapp();
    var unsafe = (wa && wa.initDataUnsafe) || {};
    var user = unsafe.user || {};
    var platform = wa ? String(wa.platform || 'unknown') : 'browser';
    return {
      isTelegram: !!wa,
      outsideTelegram: !wa || platform === 'unknown',
      platform: platform,
      version: wa ? String(wa.version || '0') : '0',
      colorScheme: wa ? String(wa.colorScheme || 'dark') : 'dark',
      supportsMainButton: !!(wa && wa.MainButton),
      supportsBackButton: !!(wa && wa.BackButton),
      supportsHaptics: !!(wa && wa.HapticFeedback),
      user: user && user.id ? {
        id: String(user.id),
        name: [user.first_name, user.last_name].filter(Boolean).join(' '),
        username: user.username ? String(user.username) : ''
      } : null
    };
  }

  function memoryStorage() {
    var map = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
      setItem: function (k, v) { map[k] = String(v); },
      removeItem: function (k) { delete map[k]; }
    };
  }

  function randomId(len) {
    var out = '';
    var alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var i = 0; i < len; i++) out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    return out;
  }

  function deviceId(storage) {
    var store = storage || null;
    if (!store) {
      try { store = root.localStorage; } catch (e) { store = memoryStorage(); }
    }
    var value = '';
    try { value = store.getItem(DEVICE_KEY) || ''; } catch (e) { value = ''; }
    if (/^[A-Za-z0-9_-]{8,64}$/.test(value)) return value;
    var ua = '';
    try { ua = String((root.navigator && root.navigator.userAgent) || ''); } catch (e) { ua = ''; }
    var id = 'tg' + randomId(8) + '_' + (ua.length % 97);
    try { store.setItem(DEVICE_KEY, id); } catch (e) {}
    return id;
  }

  function buildChatRequest(state) {
    var s = state || {};
    var message = typeof s.message === 'string' ? s.message.trim().slice(0, MAX_MESSAGE) : '';
    var raw = Array.isArray(s.history) ? s.history : [];
    var history = [];
    for (var i = Math.max(0, raw.length - MAX_HISTORY); i < raw.length; i++) {
      var h = raw[i];
      if (!h || typeof h.text !== 'string' || !h.text) continue;
      history.push({
        role: h.role === 'assistant' ? 'assistant' : 'user',
        text: h.text.slice(0, MAX_HISTORY_ITEM)
      });
    }
    var device = typeof s.device === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(s.device) ? s.device : deviceId();
    var body = { message: message, history: history, device: device };
    if (s.profile && typeof s.profile === 'object') body.profile = s.profile;
    return body;
  }

  function parseChatResponse(raw) {
    if (typeof raw !== 'string' || !raw) return { ok: false, status: 0, error: 'رد فارغ من الخادم' };
    var data = null;
    try { data = JSON.parse(raw); } catch (e) {
      return { ok: false, status: 0, error: 'تعذّر قراءة رد الخادم' };
    }
    if (!data || typeof data !== 'object') return { ok: false, status: 0, error: 'رد غير متوقع من الخادم' };
    if (typeof data.reply === 'string' && data.reply) {
      return {
        ok: true,
        reply: data.reply,
        provider: typeof data.provider === 'string' ? data.provider : '',
        intent: typeof data.intent === 'string' ? data.intent : '',
        sources: Array.isArray(data.sources) ? data.sources.slice(0, 6) : [],
        profileProposal: Array.isArray(data.profileProposal) ? data.profileProposal.slice(0, 6) : []
      };
    }
    var msg = typeof data.error === 'string' && data.error ? data.error : 'تعذّر إتمام الطلب';
    return { ok: false, status: 0, error: msg };
  }

  function bandFor(percent) {
    for (var i = 0; i < BANDS.length; i++) {
      if (percent >= BANDS[i].min) return BANDS[i];
    }
    return BANDS[BANDS.length - 1];
  }

  function computeScore(input) {
    var data = input || {};
    var track = TRACKS[data.track] ? data.track : 'science';
    var meta = TRACKS[track];
    var totalRaw = typeof data.total === 'number' ? data.total : parseFloat(data.total);
    var total = isFinite(totalRaw) && totalRaw > 1 ? clampNumber(totalRaw, 1, 10000, meta.total) : meta.total;
    var sumRaw = typeof data.sum === 'number' ? data.sum : parseFloat(data.sum);
    if (!isFinite(sumRaw)) return { ok: false, error: 'أدخل مجموع الدرجات' };
    var sum = clampNumber(sumRaw, 0, total, 0);
    var percent = toHalf((sum / total) * 100);
    var band = bandFor(percent);
    return {
      ok: true,
      track: track,
      trackLabel: meta.label,
      sum: toHalf(sum),
      total: toHalf(total),
      percent: percent,
      bandId: band.id,
      bandLabel: band.label,
      clamped: isFinite(sumRaw) && sumRaw !== sum
    };
  }

  function isDarkScheme(scheme) {
    return String(scheme || 'dark').toLowerCase() !== 'light';
  }

  function applyTheme(params, doc) {
    var d = doc || root.document;
    if (!d || !d.documentElement) return null;
    var vars = themeVars(params);
    var el = d.documentElement;
    Object.keys(vars).forEach(function (k) { el.style.setProperty(k, vars[k]); });
    el.setAttribute('data-tg-scheme', isDarkScheme((params || {}).colorScheme) ? 'dark' : 'light');
    return vars;
  }

  function haptic(kind) {
    var wa = webapp();
    var H = wa && wa.HapticFeedback;
    if (!H) return false;
    try {
      if (kind === 'select') { H.selectionChanged && H.selectionChanged(); return true; }
      if (kind === 'success' || kind === 'error' || kind === 'warning') {
        H.notificationOccurred && H.notificationOccurred(kind);
        return true;
      }
      H.impactOccurred && H.impactOccurred(kind || 'light');
      return true;
    } catch (e) {
      return false;
    }
  }

  function openLink(url, wa) {
    var w = wa || webapp();
    var target = /^https?:\/\//i.test(url) ? url : new URL(url, SITE_URL).toString();
    try {
      if (w && typeof w.openLink === 'function') { w.openLink(target); return true; }
      if (root.open) { root.open(target, '_blank', 'noopener'); return true; }
    } catch (e) {}
    return false;
  }

  function boot(wa) {
    var w = wa || webapp();
    if (!w) return false;
    var calls = 0;
    function once(fn) {
      return function () { if (calls++ > 4) return; fn.apply(null, arguments); };
    }
    try {
      w.ready && w.ready();
      w.expand && w.expand();
      if (w.disableVerticalSwipes) w.disableVerticalSwipes();
      if (w.enableClosingConfirmation) w.enableClosingConfirmation();
      if (w.setHeaderColor) w.setHeaderColor(themeVars(w.themeParams)['--tg-bg']);
      if (w.setBackgroundColor) w.setBackgroundColor(themeVars(w.themeParams)['--tg-bg']);
      if (w.isVersionAtLeast && w.isVersionAtLeast('6.1') && w.requestFullscreen) w.requestFullscreen();
      if (w.onEvent) {
        w.onEvent('themeChanged', function () {
          applyTheme(w.themeParams);
          if (w.setHeaderColor) w.setHeaderColor(themeVars(w.themeParams)['--tg-bg']);
        });
        w.onEvent('viewportChanged', function () {
          if (!root.document || !root.document.documentElement) return;
          var h = w.viewportStableHeight || (root.innerHeight || 0);
          root.document.documentElement.style.setProperty(VIEWPORT_KEY, Math.round(h) + 'px');
        });
      }
      if (w.BackButton) w.BackButton.offClick && w.BackButton.offClick(once(function () {}));
      if (w.MainButton && w.MainButton.offClick) w.MainButton.offClick(once(function () {}));
      return true;
    } catch (e) {
      return false;
    }
  }

  function sendChat(state, deps) {
    var d = deps || {};
    var fetchFn = d.fetch || (root.fetch ? root.fetch.bind(root) : null);
    if (!fetchFn) return Promise.resolve({ ok: false, error: 'المتصفح لا يدعم الاتصال' });
    var payload = buildChatRequest(state);
    if (!payload.message) return Promise.resolve({ ok: false, error: 'اكتب رسالتك أولاً' });
    return fetchFn(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'same-origin'
    }).then(function (res) {
      return res.text().then(function (text) {
        var parsed = parseChatResponse(text);
        if (res && res.ok === false) {
          if (res.status === 429) return { ok: false, status: 429, error: 'تجاوزت الحد المسموح من الرسائل، انتظر قليلاً ثم أعد المحاولة' };
          if (res.status === 403) return { ok: false, status: 403, error: 'تعذّر التحقق من المصدر' };
          if (res.status === 401 || res.status === 403) return { ok: false, status: res.status, error: 'غير مصرّح' };
          if (res.status >= 500) return { ok: false, status: res.status, error: 'الخدمة غير متاحة مؤقتاً، حاول لاحقاً' };
        }
        return parsed;
      });
    }).catch(function () {
      return { ok: false, error: 'انقطع الاتصال، تحقّق من الشبكة' };
    });
  }

  function mount(options) {
    var opts = options || {};
    var doc = opts.document || root.document;
    if (!doc) return null;
    var app = doc.getElementById('tgApp');
    if (!app) return null;
    var wa = webapp();
    var info = env();
    boot(wa);
    applyTheme(wa ? wa.themeParams : null, doc);
    if (wa && wa.viewportStableHeight) {
      doc.documentElement.style.setProperty(VIEWPORT_KEY, Math.round(wa.viewportStableHeight) + 'px');
    }

    var state = {
      view: 'chat',
      busy: false,
      history: [],
      track: 'science',
      total: TRACKS.science.total,
      sum: '',
      device: deviceId()
    };

    var el = {};
    ['tgGreeting', 'tgUser', 'tgBadge', 'tabChat', 'tabCalc', 'viewChat', 'viewCalc',
     'chatLog', 'chatForm', 'chatInput', 'sendBtn', 'chatHint', 'quickRow', 'calcTrack', 'calcTotal',
     'calcSum', 'calcRun', 'calcOut', 'calcNote', 'openFullCalc', 'calcRing', 'ringValue', 'bandLabel'
    ].forEach(function (id) { el[id] = doc.getElementById(id); });

    function setText(node, text) { if (node) node.textContent = text == null ? '' : String(text); }
    function show(node, on) { if (node) node.hidden = !on; }

    function addBubble(role, text) {
      if (!el.chatLog) return null;
      var bubble = doc.createElement('p');
      bubble.className = 'bubble ' + (role === 'user' ? 'me' : 'bot');
      bubble.textContent = text;
      el.chatLog.appendChild(bubble);
      el.chatLog.scrollTop = el.chatLog.scrollHeight;
      return bubble;
    }

    function setBusy(on) {
      state.busy = !!on;
      if (el.sendBtn) { el.sendBtn.disabled = !!on; el.sendBtn.textContent = on ? 'جارٍ الإرسال…' : 'إرسال'; }
      if (el.chatInput) el.chatInput.disabled = !!on;
      if (wa && wa.MainButton) {
        if (on) { wa.MainButton.show(); wa.MainButton.setText('جارٍ الانتظار…'); wa.MainButton.disable(); }
        else { wa.MainButton.hide(); }
      }
    }

    function setMainButton() {
      if (!wa || !wa.MainButton) return;
      var text = state.view === 'chat' ? 'إرسال' : 'احسب النسبة';
      wa.MainButton.setText(text);
      wa.MainButton.enable();
      wa.MainButton.show();
    }

    function setBackButton() {
      if (!wa || !wa.BackButton) return;
      if (state.view === 'chat') { wa.BackButton.hide(); return; }
      wa.BackButton.show();
    }

    function setView(view) {
      state.view = view === 'calc' ? 'calc' : 'chat';
      show(el.viewChat, state.view === 'chat');
      show(el.viewCalc, state.view === 'calc');
      if (el.tabChat) el.tabChat.setAttribute('aria-selected', state.view === 'chat' ? 'true' : 'false');
      if (el.tabCalc) el.tabCalc.setAttribute('aria-selected', state.view === 'calc' ? 'true' : 'false');
      setMainButton();
      setBackButton();
      haptic('select');
    }

    function submitChat() {
      if (state.busy) return;
      var value = el.chatInput ? el.chatInput.value : '';
      var body = buildChatRequest({ message: value, history: state.history, device: state.device });
      if (!body.message) { haptic('warning'); return; }
      addBubble('user', body.message);
      state.history.push({ role: 'user', text: body.message });
      if (el.chatInput) el.chatInput.value = '';
      setBusy(true);
      var pending = addBubble('bot', '…');
      sendChat({ message: body.message, history: state.history.slice(0, -1), device: state.device }, opts.deps)
        .then(function (res) {
          if (pending) pending.remove();
          if (res && res.ok) {
            addBubble('bot', res.reply);
            state.history.push({ role: 'assistant', text: res.reply.slice(0, MAX_HISTORY_ITEM) });
            if (state.history.length > MAX_HISTORY * 2) state.history = state.history.slice(-MAX_HISTORY * 2);
            haptic('success');
          } else {
            addBubble('bot', (res && res.error) || 'تعذّر إتمام الطلب');
            haptic('error');
          }
        })
        .then(function () { setBusy(false); });
    }

    function runCalc() {
      var out = computeScore({
        track: el.calcTrack ? el.calcTrack.value : state.track,
        total: el.calcTotal ? el.calcTotal.value : state.total,
        sum: el.calcSum ? el.calcSum.value : state.sum
      });
      if (!el.calcOut) return out;
      if (!out.ok) {
        el.calcOut.hidden = false;
        setText(el.calcNote, out.error || 'أدخل مجموع درجاتك');
        setText(el.ringValue, '—');
        setText(el.bandLabel, 'أدخل القيم');
        if (el.calcRing) el.calcRing.style.setProperty('--pct', '0');
        haptic('error');
        return out;
      }
      el.calcOut.hidden = false;
      setText(el.ringValue, formatNumber(out.percent) + '%');
      setText(el.bandLabel, out.bandLabel);
      setText(el.calcNote, 'المسار ' + out.trackLabel + ' · مجموعك ' + formatNumber(out.sum) + ' من ' + formatNumber(out.total));
      if (el.calcRing) el.calcRing.style.setProperty('--pct', String(out.percent));
      haptic('success');
      return out;
    }

    if (el.tgGreeting) setText(el.tgGreeting, info.user ? ('أهلاً ' + info.user.name) : 'أهلاً بك');
    if (el.tgUser) setText(el.tgUser, info.user ? (info.user.username ? '@' + info.user.username : 'حساب تيليجرام') : 'وضع المتصفح');
    if (el.tgBadge) {
      setText(el.tgBadge, info.outsideTelegram ? 'المتصفح' : ('تيليجرام ' + info.platform + ' · ' + info.version));
      el.tgBadge.classList.toggle('is-tg', !info.outsideTelegram);
    }
    if (el.chatHint) {
      setText(el.chatHint, info.outsideTelegram
        ? 'نسخة المتصفح: يعمل المساعد عبر نفس الـ API.'
        : 'اسأل عن الأقسام أو التسجيل أو المقارنة بين التخصصات.');
    }

    if (el.quickRow) {
      PROMPTS.forEach(function (text) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = text;
        b.addEventListener('click', function () {
          if (el.chatInput) { el.chatInput.value = text; el.chatInput.focus(); }
          haptic('light');
        });
        el.quickRow.appendChild(b);
      });
    }

    addBubble('bot', info.outsideTelegram
      ? 'أنت خارج تيليجرام؛ تعمل هذه الواجهة بنفس الـ API.'
      : 'أنت خارج تيليجرام؛ تعمل هذه الواجهة بنفس الـ API.');

    if (el.tabChat) el.tabChat.addEventListener('click', function () { setView('chat'); });
    if (el.tabCalc) el.tabCalc.addEventListener('click', function () { setView('calc'); });
    if (el.chatForm) el.chatForm.addEventListener('submit', function (e) { e.preventDefault(); submitChat(); });
    if (el.sendBtn) el.sendBtn.addEventListener('click', function () { submitChat(); });
    if (el.calcRun) el.calcRun.addEventListener('click', function () { runCalc(); });
    if (el.openFullCalc) el.openFullCalc.addEventListener('click', function () { openLink(FULL_CALC_URL, wa); });
    if (wa && wa.BackButton) wa.BackButton.onClick(function () { setView('chat'); });
    if (wa && wa.MainButton) wa.MainButton.onClick(function () {
      if (state.view === 'chat') submitChat(); else runCalc();
    });

    setView('chat');
    return { state: state, info: info, setView: setView, submitChat: submitChat, runCalc: runCalc, compute: computeScore };
  }

  function autoMount() {
    if (!root.document) return;
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', function () { mount(); });
    } else {
      mount();
    }
  }

  var api = {
    SDK_URL: SDK_URL,
    CHAT_ENDPOINT: CHAT_ENDPOINT,
    FULL_CALC_URL: FULL_CALC_URL,
    MAX_MESSAGE: MAX_MESSAGE,
    MAX_HISTORY: MAX_HISTORY,
    TRACKS: TRACKS,
    BANDS: BANDS,
    PROMPTS: PROMPTS,
    isHex: isHex,
    themeVars: themeVars,
    isDarkScheme: isDarkScheme,
    env: env,
    webapp: webapp,
    deviceId: deviceId,
    buildChatRequest: buildChatRequest,
    parseChatResponse: parseChatResponse,
    computeScore: computeScore,
    bandFor: bandFor,
    formatNumber: formatNumber,
    applyTheme: applyTheme,
    haptic: haptic,
    openLink: openLink,
    boot: boot,
    sendChat: sendChat,
    mount: mount,
    autoMount: autoMount
  };
  if (typeof document !== 'undefined') api.autoMount();
  return api;
});
