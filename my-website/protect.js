(function () {
  "use strict";

  /* معاينة محلية (localhost/127.0.0.1) أو فتح مباشر للملف (file://) = بدون قفل ليسمح بتعديل الكود وفتح أدوات المطوّر */
  var HOST = (location.hostname || "").toLowerCase();
  var IS_LOCAL = HOST === "localhost" || HOST === "127.0.0.1" || HOST === "::1" || HOST === "[::1]";
  if (window.__TAHAN_UNLOCK__ || location.protocol === "file:" || IS_LOCAL) return;

  /* وضع العرض / التسجيل: يُبدَّل من screenshot-guard.js بالمفتاح السري Ctrl+Alt+Shift+P،
     ويُقرأ هنا من جلسة التبويب مباشرةً كي تتوقّف قيود هذا الحارس أيضاً أثناء تسجيل الشاشة. */
  var PRESENT_KEY = "tahan-present-mode";
  var present = function () {
    try { return sessionStorage.getItem(PRESENT_KEY) === "1"; } catch (e) { return false; }
  };

  var isCopyable = function (el) {
    return !!el && !!el.closest &&
      !!el.closest("a[href^='tel:'], a[href*='wa.me'], .ts-contact, [data-copyable]");
  };

  var isEditable = function (el) {
    return !!el && !!el.closest &&
      !!el.closest("input, textarea, select, [contenteditable='true'], [contenteditable='plaintext-only']");
  };

  document.addEventListener("contextmenu", function (e) {
    if (present()) return;
    e.preventDefault();
  }, false);

  document.addEventListener("selectstart", function (e) {
    if (present()) return;
    if (!isEditable(e.target) && !isCopyable(e.target)) e.preventDefault();
  }, false);

  document.addEventListener("dragstart", function (e) {
    if (present()) return;
    var t = e.target;
    if (t && t.tagName === "IMG") e.preventDefault();
  }, false);

  document.addEventListener("copy", function (e) {
    if (present()) return;
    var sel = String(window.getSelection ? window.getSelection() : "");
    if (!isEditable(e.target) && !isCopyable(e.target) && !/0?9\d{8}/.test(sel)) e.preventDefault();
  }, false);

  document.addEventListener("cut", function (e) {
    if (present()) return;
    if (!isEditable(e.target)) e.preventDefault();
  }, false);

  var MODIFIERS = { x: 1, u: 1, s: 1 }; /* النسخ والتحديد والطباعة مسموحة للطالب */
  var DEVTOOLS = { i: 1, j: 1, c: 1, k: 1, s: 1 };

  document.addEventListener("keydown", function (e) {
    if (present()) return;
    var k = (e.key || "").toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;

    if (e.key === "F12") { e.preventDefault(); return; }

    if (ctrl && e.shiftKey && DEVTOOLS[k]) { e.preventDefault(); return; }
    if (ctrl && e.altKey && (k === "i" || k === "d")) { e.preventDefault(); return; }

    if (ctrl && !isEditable(e.target) && MODIFIERS[k]) {
      e.preventDefault();
      return;
    }
  }, false);

  /* منع مفتاح لقطة الشاشة أُزيل (بطلب صاحب الموقع) — صار التقاط الشاشة حرّاً. */

  var blocked = [];

  try {
    var detect = function () {
      if (window.outerWidth - window.innerWidth > 160 || window.outerHeight - window.innerHeight > 160) {
        if (blocked.length === 0) {
          blocked.push(document.body.childElementCount);
          document.body.style.opacity = "1";
        }
      }
    };
    detect();
    /* فحص محدود المدة: يغطي لحظة فتح الصفحة فقط ثم يتوقف، بدلاً من مؤقّت يعمل للأبد */
    var checks = 0;
    var timer = setInterval(function () {
      detect();
      if (++checks >= 10) clearInterval(timer);
    }, 2000);
  } catch (err) {}
})();