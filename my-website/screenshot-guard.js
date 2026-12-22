(function () {
  'use strict';
  /* معاينة محلية (localhost/127.0.0.1) أو فتح مباشر للملف (file://) = بدون حماية ليتسنّى التعديل */
  var HOST = (location.hostname || '').toLowerCase();
  var IS_LOCAL = HOST === 'localhost' || HOST === '127.0.0.1' || HOST === '::1' || HOST === '[::1]';
  if (window.__TAHAN_UNLOCK__ || location.protocol === 'file:' || IS_LOCAL) return;
  var OPTS = window.__SG__ || {};
  var ALLOW_INPUTS = OPTS.allowInputs !== false;
  var BLOCK_COPY = OPTS.blockCopy !== false;
  var BLOCK_PRINT = OPTS.blockPrint !== false;
  var TOAST_MS = OPTS.toastMs || 2200;

  /* حماية لقطة الشاشة أُزيلت (بطلب صاحب الموقع): لا غطاء أسود عند PrtSc،
     ولا ضبابية عند فقدان النافذة للتركيز — صار التقاط الشاشة وتصويرها حرّاً.
     يبقى هذا الحارس يمنع النسخ والطباعة وأدوات المطور وقائمة النقر الأيمن. */

  /* ===== وضع العرض =====
     مفتاح سري (Ctrl+Alt+Shift+P) يعطّل الحماية مؤقتاً لهذا التبويب، والضغطة
     الثانية تعيدها. المفتاح لصاحب الموقع فقط، فالزوّار لا يعرفونه. */
  var PRESENT_KEY = 'tahan-present-mode';
  var PRESENT = false;
  try { PRESENT = sessionStorage.getItem(PRESENT_KEY) === '1'; } catch (e) {}

  var warned = {};
  function isField(t) {
    t = t && t.target;
    if (!t) return false;
    var tag = (t.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t.isContentEditable === true);
  }
  function blocked(e, kind) {
    if (PRESENT) return;
    if (!warned[kind]) warned[kind] = 0;
    warned[kind]++;
    toast(kind);
    if (e && e.preventDefault) e.preventDefault();
  }
  function toast(kind) {
    var msgs = {
      print: 'طباعة الصفحة وحفظها كـ PDF غير متاح لحماية المحتوى',
      source: 'عرض الكود المصدري غير متاح',
      save: 'حفظ الصفحة غير متاح',
      copy: 'النسخ يتم من أزرار النسخ داخل الصفحة فقط',
      ctx: 'قائمة النقر الأيمن معطّلة لحماية المحتوى',
      dev: 'أدوات المطور غير متاحة هنا',
      present: 'وضع العرض مُفعّل — الحماية معطّلة مؤقتاً',
      normal: 'عاد الوضع العادي — الحماية مُفعّلة'
    };
    var txt = msgs[kind] || '';
    var s = document.createElement('div');
    s.textContent = txt;
    s.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:rgba(15,23,42,.94);color:#fff;font:600 13px/1.5 Cairo,system-ui,sans-serif;padding:10px 18px;border-radius:12px;box-shadow:0 10px 30px rgba(15,23,42,.35);z-index:2147483646;max-width:86vw;text-align:center;direction:rtl;pointer-events:none;transition:opacity .25s';
    document.documentElement.appendChild(s);
    setTimeout(function () { s.style.opacity = '0'; setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 260); }, TOAST_MS);
  }

  function togglePresent() {
    PRESENT = !PRESENT;
    try {
      if (PRESENT) sessionStorage.setItem(PRESENT_KEY, '1');
      else sessionStorage.removeItem(PRESENT_KEY);
    } catch (e) {}
    toast(PRESENT ? 'present' : 'normal');
  }

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    var mod = e.ctrlKey || e.metaKey;
    var kCode = k.toUpperCase();
    /* المفتاح السري: Ctrl+Alt+Shift+P — يفعّل/يعطّل وضع العرض */
    if (e.ctrlKey && e.altKey && e.shiftKey && kCode === 'P') {
      e.preventDefault();
      e.stopPropagation();
      togglePresent();
      return;
    }
    if (PRESENT) return;
    if (mod && e.shiftKey && (kCode === 'S')) { blocked(e, 'save'); return; }
    if (mod && (kCode === 'U')) { blocked(e, 'source'); return; }
    if (mod && e.shiftKey && (kCode === 'I' || kCode === 'J' || kCode === 'C')) { blocked(e, 'dev'); return; }
    if (k === 'F12') { blocked(e, 'dev'); return; }
    if (mod && kCode === 'S') { blocked(e, 'save'); return; }
    if (BLOCK_PRINT && mod && kCode === 'P') { blocked(e, 'print'); return; }
    if (BLOCK_COPY && mod && kCode === 'C' && !isField(e)) { blocked(e, 'copy'); return; }
  }, true);

  document.addEventListener('contextmenu', function (e) {
    if (ALLOW_INPUTS && isField(e)) return;
    blocked(e, 'ctx', false);
  }, true);

  if (OPTS.disableCapture === true && !PRESENT) {
    var apis = ['webkitRequestFullscreen', 'requestFullscreen'];
    for (var i = 0; i < apis.length; i++) {
      if (HTMLElement.prototype[apis[i]]) {
        (function (n) { var orig = HTMLElement.prototype[n]; HTMLElement.prototype[n] = function () { return orig && orig.call(this, { navigationUI: 'hide' }); }; })(apis[i]);
      }
    }
  }

  function c2(e) {
    if (isField(e)) return;
    if (e.type === 'copy' && BLOCK_COPY) { blocked(e, 'copy'); }
  }
  if (BLOCK_COPY) {
    document.addEventListener('copy', c2, true);
    document.addEventListener('cut', function (e) { if (!isField(e)) blocked(e, 'copy'); }, true);
  }
  document.addEventListener('selectstart', function (e) { if (!isField(e) && OPTS.blockSelect === true) e.preventDefault(); }, true);
  if (OPTS.blockSelection === true) {
    document.addEventListener('mousedown', function (e) { if (!isField(e)) e.preventDefault(); }, true);
  }
})();
