/*!
 * shortlist.js — «قائمتي المفضّلة» لحاسبة المفاضلة (مركز الطحان)
 *
 * ميزة مستقلة تماماً: لا تعدّل app.js ولا التصميم.
 * - تضيف نجمة ☆ بجانب كل تخصص في نتائج الحاسبة.
 * - تجمع التخصصات المختارة في «قائمتي» (ترتيب أولويات + ملاحظة لكل تخصص).
 * - تصدّر القائمة: معاينة + PDF (طباعة)، ملف نصي TXT، نسخ، مشاركة.
 * - تحفظ الاختيارات في المتصفح (localStorage) حتى لو أُغلقت الصفحة.
 *
 * التركيب: سطر واحد في calculator.html قبل </body>:
 *   <script src="shortlist.js" defer></script>
 */
(function () {
  "use strict";

  var STORE_KEY = "tahan-shortlist-v1";
  var META_KEY = "tahan-shortlist-meta-v1";
  var MAX_ITEMS = 100;

  /* ---------- أدوات صغيرة ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* التخزين غير متاح */ }
  }

  var items = load(STORE_KEY, []);
  if (!Array.isArray(items)) items = [];
  var meta = load(META_KEY, { student: "" });
  if (!meta || typeof meta !== "object") meta = { student: "" };

  var MODE_LABELS = { g: "عام", p: "موازي", s: "خاصة", f: "عرب وأجانب" };
  function modeLabel(m) {
    try { if (typeof MUF26_MODE_LABEL === "function") return MUF26_MODE_LABEL(m); } catch (e) {}
    return MODE_LABELS[m] || MODE_LABELS.g;
  }

  function say(msg) {
    /* toast الأصلية من app.js إن وُجدت، وإلا بديل بسيط */
    try { if (typeof window.toast === "function") { window.toast(msg); return; } } catch (e) {}
    var wrap = $("#toastWrap");
    if (!wrap) return;
    var d = document.createElement("div");
    d.className = "toast";
    d.textContent = msg;
    wrap.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }

  /* سياق الحاسبة الحالي (الفرع/المعدل/النوع) */
  function currentCtx() {
    var c = { branch: "", avg: "", mode: "g" };
    try {
      var st = (typeof state !== "undefined" && state && state.muf) ? state.muf : null;
      if (st) { c.branch = st.section || ""; c.avg = st.avg != null ? Number(st.avg).toFixed(2) : ""; c.mode = st.mode || "g"; }
    } catch (e) {}
    return c;
  }

  function keyOf(it) { return [it.mode, it.branch, it.city, it.name, it.uni].join("|"); }

  function rowToItem(row) {
    var nameEl = $(".m-name", row);
    var name = "";
    if (nameEl) {
      for (var i = 0; i < nameEl.childNodes.length; i++) {
        if (nameEl.childNodes[i].nodeType === 3) name += nameEl.childNodes[i].nodeValue;
      }
    }
    var ctx = currentCtx();
    var minEl = $(".m-min", row), openEl = $(".muf-open", row), gapEl = $(".m-gap", row);
    return {
      name: name.trim(),
      city: ($(".m-city", row) || {}).textContent || "",
      uni: ($(".m-uni", row) || {}).textContent || "",
      cut: minEl ? minEl.textContent.trim() : (openEl ? openEl.textContent.trim() : ""),
      gap: gapEl && /^\+?\d/.test(gapEl.textContent.trim()) ? gapEl.textContent.trim() : "",
      branch: ctx.branch,
      avg: ctx.avg,
      mode: ctx.mode,
      note: "",
      t: Date.now()
    };
  }

  function indexOfKey(k) {
    for (var i = 0; i < items.length; i++) if (keyOf(items[i]) === k) return i;
    return -1;
  }

  /* ---------- CSS (يرث متغيرات الموقع ويدعم الوضع الليلي) ---------- */
  var css = [
    ".sl-star{flex:none;width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid var(--border,rgba(15,23,42,.12));background:var(--surface-solid,#fff);color:var(--text-soft,#64748b);cursor:pointer;transition:transform .18s,background .18s,color .18s,border-color .18s;padding:0;margin-inline-end:2px}",
    ".sl-star:hover{transform:scale(1.08);border-color:var(--accent,#e99b0c);color:var(--accent,#e99b0c)}",
    ".sl-star svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round}",
    ".sl-star[aria-pressed=true]{background:linear-gradient(135deg,#e99b0c,#f6c344);border-color:transparent;color:#fff}",
    ".sl-star[aria-pressed=true] svg{fill:currentColor}",
    ".sl-star:focus-visible,.sl-fab:focus-visible,.sl-btn:focus-visible,.sl-ico:focus-visible{outline:3px solid var(--accent,#e99b0c);outline-offset:2px}",
    ".muf-row.sl-picked{border-color:var(--accent,#e99b0c);box-shadow:inset 0 0 0 1px var(--accent,#e99b0c)}",

    ".sl-fab{position:fixed;left:22px;bottom:84px;z-index:55;display:inline-flex;align-items:center;gap:8px;padding:12px 16px;border-radius:999px;border:0;cursor:pointer;font:inherit;font-weight:800;font-size:14px;color:#fff;background:linear-gradient(135deg,#0e6b4e,#b97b02);box-shadow:0 12px 30px rgba(14,107,78,.35);transition:transform .2s,filter .2s}",
    ".sl-fab:hover{transform:translateY(-2px);filter:brightness(1.07)}",
    ".sl-fab svg{width:18px;height:18px;fill:currentColor}",
    ".sl-fab .sl-count{min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#fff;color:#0e6b4e;font-size:12.5px;display:inline-flex;align-items:center;justify-content:center;font-weight:900}",
    ".sl-fab.sl-bump{animation:slBump .45s var(--ease,ease)}",
    "@keyframes slBump{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}",

    ".sl-panel{max-width:100vw;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}",
    "@media(max-width:760px){.sl-input{font-size:16px;min-height:44px}.sl-ico{width:44px;height:44px;min-width:44px}.sl-btn{min-height:44px}}",
    ".sl-overlay{position:fixed;inset:0;z-index:10040;background:rgba(2,8,23,.55);backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}",
    ".sl-overlay.open{opacity:1;visibility:visible}",
    ".sl-panel{position:fixed;top:0;bottom:0;left:0;z-index:10050;width:min(470px,100vw);display:flex;flex-direction:column;background:var(--surface-solid,#fff);color:var(--text,#0f172a);border-right:1px solid var(--border,rgba(15,23,42,.1));box-shadow:var(--shadow-lg,0 20px 50px rgba(15,23,42,.25));transform:translateX(-102%);transition:transform .32s var(--ease,ease);direction:rtl;font-family:inherit}",
    ".sl-panel.open{transform:none}",
    ".sl-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px;border-bottom:1px solid var(--border,rgba(15,23,42,.1));background:linear-gradient(135deg,rgba(14,107,78,.12),rgba(185,123,2,.12))}",
    ".sl-head h2{margin:0;font-size:17px;font-weight:900;display:flex;align-items:center;gap:8px}",
    ".sl-head h2 small{font-size:12.5px;font-weight:800;color:var(--text-soft,#475569)}",
    ".sl-ico{width:44px;height:44px;min-width:44px;min-height:44px;border-radius:10px;border:1px solid var(--border,rgba(15,23,42,.1));background:var(--surface-2,rgba(15,23,42,.05));color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;font:inherit;font-size:16px;line-height:1}",
    ".sl-ico:hover{background:var(--surface,rgba(15,23,42,.1))}",
    ".sl-ico[disabled]{opacity:.35;cursor:default}",
    ".sl-meta{padding:12px 18px;border-bottom:1px solid var(--border,rgba(15,23,42,.1))}",
    ".sl-meta label{display:block;font-size:12.5px;font-weight:800;color:var(--text-soft,#475569);margin-bottom:6px}",
    ".sl-input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid var(--border,rgba(15,23,42,.14));background:var(--surface-2,rgba(15,23,42,.04));color:inherit;font:inherit;font-size:14px}",
    ".sl-input:focus{outline:2px solid var(--accent,#e99b0c);outline-offset:1px}",
    ".sl-body{flex:1;overflow-y:auto;padding:14px 18px;-webkit-overflow-scrolling:touch}",
    ".sl-item{border:1px solid var(--border,rgba(15,23,42,.1));background:var(--surface-2,rgba(15,23,42,.04));border-radius:14px;padding:12px;margin-bottom:10px}",
    ".sl-item-top{display:flex;align-items:flex-start;gap:10px}",
    ".sl-num{flex:none;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#0e6b4e,#b97b02);color:#fff;font-weight:900;font-size:13px;display:inline-flex;align-items:center;justify-content:center}",
    ".sl-info{flex:1;min-width:0}",
    ".sl-name{font-weight:900;font-size:14.5px;line-height:1.5}",
    ".sl-sub{font-size:12.5px;color:var(--text-soft,#475569);margin-top:2px;line-height:1.6}",
    ".sl-sub b{color:var(--primary,#0e6b4e)}",
    ".sl-acts{display:flex;gap:6px;flex:none}",
    ".sl-note{margin-top:10px}",
    ".sl-empty{text-align:center;padding:40px 18px;color:var(--text-soft,#475569);line-height:1.9}",
    ".sl-empty .big{font-size:42px;margin-bottom:6px}",
    ".sl-foot{padding:14px 18px;border-top:1px solid var(--border,rgba(15,23,42,.1));display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".sl-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:11px 12px;border-radius:12px;border:1px solid var(--border,rgba(15,23,42,.12));cursor:pointer;font:inherit;font-weight:800;font-size:13.5px;color:inherit;background:var(--surface-2,rgba(15,23,42,.05));transition:transform .15s,filter .15s}",
    ".sl-btn:hover{transform:translateY(-1px)}",
    ".sl-btn.main{grid-column:1/-1;color:#fff;border:0;background:linear-gradient(135deg,#0e6b4e,#b97b02)}",
    ".sl-btn.danger{color:var(--danger,#ef4444)}",
    ".sl-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",

    ".sl-prev{position:fixed;inset:0;z-index:10060;display:none;flex-direction:column;background:rgba(2,8,23,.72);backdrop-filter:blur(4px);direction:rtl}",
    ".sl-prev.open{display:flex}",
    ".sl-prev-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;background:var(--surface-solid,#fff);border-bottom:1px solid var(--border,rgba(15,23,42,.1))}",
    ".sl-prev-bar h3{margin:0;font-size:15px;font-weight:900;flex:1;min-width:140px;color:var(--text,#0f172a)}",
    ".sl-prev-bar .sl-btn{padding:9px 12px}",
    ".sl-prev-frame{flex:1;width:min(860px,100%);margin:12px auto;border:0;border-radius:12px;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.4)}",
    "@media(max-width:560px){.sl-fab{left:14px;bottom:80px;padding:11px 14px}.sl-foot{grid-template-columns:1fr}.sl-prev-frame{margin:0;border-radius:0}}",
    "@media print{.sl-star,.sl-fab,.sl-overlay,.sl-panel,.sl-prev{display:none!important}}"
  ].join("\n");

  var st = document.createElement("style");
  st.id = "sl-style";
  st.textContent = css;
  document.head.appendChild(st);

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';

  /* ---------- نجمة داخل كل صف ---------- */
  function decorateRow(row) {
    if (row.getAttribute("data-sl") === "1") return;
    row.setAttribute("data-sl", "1");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "sl-star";
    b.innerHTML = STAR;
    row.insertBefore(b, row.firstChild);
    syncRow(row);
  }
  function syncRow(row) {
    var b = $(".sl-star", row);
    if (!b) return;
    var it = rowToItem(row);
    var on = indexOfKey(keyOf(it)) !== -1;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.setAttribute("aria-label", (on ? "إزالة من قائمتي: " : "إضافة إلى قائمتي: ") + it.name);
    b.title = on ? "إزالة من قائمتي" : "أضِف إلى قائمتي";
    row.classList.toggle("sl-picked", on);
  }
  function syncAllRows() { $$(".muf-row").forEach(syncRow); }

  var scanQueued = false;
  function scan() {
    if (scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(function () {
      scanQueued = false;
      $$(".muf-row").forEach(decorateRow);
      $$(".muf-toolbar").forEach(decorateToolbar);
    });
  }

  function decorateToolbar(bar) {
    if (bar.getAttribute("data-sl") === "1") return;
    bar.setAttribute("data-sl", "1");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "muf-btn ghost sl-open-btn";
    b.innerHTML = STAR + "<span>قائمتي (<span class=\"sl-count-inline\">" + items.length + "</span>)</span>";
    b.querySelector("svg").setAttribute("style", "width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2");
    b.addEventListener("click", openPanel);
    bar.insertBefore(b, bar.firstChild);
  }

  document.addEventListener("click", function (e) {
    var star = e.target.closest && e.target.closest(".sl-star");
    if (!star) return;
    e.preventDefault();
    e.stopPropagation();
    var row = star.closest(".muf-row");
    if (!row) return;
    var it = rowToItem(row), k = keyOf(it), idx = indexOfKey(k);
    if (idx !== -1) {
      items.splice(idx, 1);
      say("أُزيل من قائمتي");
    } else {
      if (items.length >= MAX_ITEMS) { say("وصلت للحد الأقصى (" + MAX_ITEMS + " تخصص)"); return; }
      items.push(it);
      say("أُضيف إلى قائمتي ⭐");
      bump();
    }
    persist();
    syncRow(row);
  }, true);

  function persist() {
    save(STORE_KEY, items);
    updateCounts();
    if (panel.classList.contains("open")) renderPanel();
  }

  /* ---------- الزر العائم + اللوحة ---------- */
  var fab = document.createElement("button");
  fab.type = "button";
  fab.className = "sl-fab";
  fab.setAttribute("aria-label", "فتح قائمتي المفضلة");
  fab.innerHTML = STAR + "<span>قائمتي</span><span class=\"sl-count\" aria-hidden=\"true\">0</span>";
  fab.addEventListener("click", openPanel);

  var overlay = document.createElement("div");
  overlay.className = "sl-overlay";
  overlay.addEventListener("click", closePanel);

  var panel = document.createElement("div");
  panel.className = "sl-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "قائمتي المفضلة");

  var prev = document.createElement("div");
  prev.className = "sl-prev";
  prev.setAttribute("role", "dialog");
  prev.setAttribute("aria-modal", "true");
  prev.setAttribute("aria-label", "معاينة القائمة");

  function mount() {
    document.body.appendChild(fab);
    document.body.appendChild(overlay);
    document.body.appendChild(panel);
    document.body.appendChild(prev);
    renderPanel();
    updateCounts();
    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }

  function bump() {
    fab.classList.remove("sl-bump");
    void fab.offsetWidth;
    fab.classList.add("sl-bump");
  }
  function updateCounts() {
    var n = items.length;
    var c = $(".sl-count", fab);
    if (c) c.textContent = n;
    $$(".sl-count-inline").forEach(function (x) { x.textContent = n; });
    var h = $(".sl-head-count", panel);
    if (h) h.textContent = "(" + n + ")";
  }

  function openPanel() {
    renderPanel();
    overlay.classList.add("open");
    panel.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    var c = $(".sl-close", panel);
    if (c) c.focus();
  }
  function closePanel() {
    overlay.classList.remove("open");
    panel.classList.remove("open");
    document.documentElement.style.overflow = "";
    syncAllRows();
    fab.focus({ preventScroll: true });
  }

  var IC = {
    up: "▲", down: "▼", del: "✕",
    pdf: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
    txt: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14"/></svg>'
  };

  function renderPanel() {
    var h = '<div class="sl-head"><h2>⭐ قائمتي المفضلة <small class="sl-head-count">(' + items.length + ')</small></h2>' +
      '<button type="button" class="sl-ico sl-close" aria-label="إغلاق">✕</button></div>';

    if (!items.length) {
      h += '<div class="sl-body"><div class="sl-empty"><div class="big">☆</div>' +
        '<b>قائمتك فارغة</b><br>اضغط على النجمة بجانب أي تخصص في نتائج المفاضلة لتضيفه هنا،<br>ثم صدّر القائمة كملف PDF أو نصي.</div></div>';
      panel.innerHTML = h;
      bindPanel();
      return;
    }

    h += '<div class="sl-meta"><label for="slStudent">اسم الطالب (اختياري — يظهر في الملف المصدّر)</label>' +
      '<input id="slStudent" class="sl-input" type="text" maxlength="60" placeholder="مثال: أحمد محمد" value="' + esc(meta.student || "") + '"></div>';
    h += '<div class="sl-body">';
    items.forEach(function (it, i) {
      h += '<div class="sl-item" data-i="' + i + '"><div class="sl-item-top">' +
        '<span class="sl-num">' + (i + 1) + '</span>' +
        '<div class="sl-info"><div class="sl-name">' + esc(it.name) + '</div>' +
        '<div class="sl-sub">' + (it.uni ? esc(it.uni) + ' · ' : '') + esc(it.city) + '<br>' +
        esc(modeLabel(it.mode)) + (it.branch ? ' · ' + esc(it.branch) : '') +
        (it.cut ? ' · الحد: <b dir="ltr">' + esc(it.cut) + '</b>' : '') +
        (it.gap ? ' · فارقك: <b dir="ltr">' + esc(it.gap) + '</b>' : '') + '</div></div>' +
        '<div class="sl-acts">' +
        '<button type="button" class="sl-ico" data-act="up" aria-label="رفع الأولوية"' + (i === 0 ? ' disabled' : '') + '>' + IC.up + '</button>' +
        '<button type="button" class="sl-ico" data-act="down" aria-label="خفض الأولوية"' + (i === items.length - 1 ? ' disabled' : '') + '>' + IC.down + '</button>' +
        '<button type="button" class="sl-ico" data-act="del" aria-label="حذف">' + IC.del + '</button></div></div>' +
        '<div class="sl-note"><input class="sl-input" type="text" maxlength="140" data-note="' + i + '" placeholder="ملاحظة (اختياري): مثلاً «الخيار الأول» أو «أحتاج امتحان قبول»" value="' + esc(it.note || "") + '"></div></div>';
    });
    h += '</div>';
    h += '<div class="sl-foot">' +
      '<button type="button" class="sl-btn main" data-do="preview">' + IC.pdf + 'معاينة وتصدير PDF</button>' +
      '<button type="button" class="sl-btn" data-do="txt">' + IC.txt + 'ملف نصي TXT</button>' +
      '<button type="button" class="sl-btn" data-do="copy">' + IC.copy + 'نسخ النص</button>' +
      (navigator.share ? '<button type="button" class="sl-btn" data-do="share">' + IC.share + 'مشاركة</button>' : '') +
      '<button type="button" class="sl-btn danger" data-do="clear">' + IC.trash + 'مسح الكل</button></div>';
    panel.innerHTML = h;
    bindPanel();
  }

  function bindPanel() {
    var c = $(".sl-close", panel);
    if (c) c.addEventListener("click", closePanel);
    var s = $("#slStudent", panel);
    if (s) s.addEventListener("input", function () { meta.student = s.value; save(META_KEY, meta); });
    $$("[data-note]", panel).forEach(function (inp) {
      inp.addEventListener("input", function () {
        var i = +inp.getAttribute("data-note");
        if (items[i]) { items[i].note = inp.value; save(STORE_KEY, items); }
      });
    });
    $$("[data-act]", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.closest(".sl-item").getAttribute("data-i"), a = b.getAttribute("data-act");
        if (a === "del") items.splice(i, 1);
        else if (a === "up" && i > 0) { var t = items[i - 1]; items[i - 1] = items[i]; items[i] = t; }
        else if (a === "down" && i < items.length - 1) { var t2 = items[i + 1]; items[i + 1] = items[i]; items[i] = t2; }
        persist();
        syncAllRows();
      });
    });
    $$("[data-do]", panel).forEach(function (b) {
      b.addEventListener("click", function () { doAction(b.getAttribute("data-do")); });
    });
  }

  /* ---------- التصدير ---------- */
  function dateStr() {
    try { return new Date().toLocaleDateString("ar-SY-u-nu-latn", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  function buildText() {
    var L = [];
    L.push("قائمة التخصصات المفضلة — مفاضلة 2026");
    L.push("مركز الطحان — altahhan.vercel.app");
    L.push("التاريخ: " + dateStr());
    if (meta.student && meta.student.trim()) L.push("الطالب: " + meta.student.trim());
    var last = items[items.length - 1] || {};
    if (last.avg) L.push("المعدل: " + last.avg + "%" + (last.branch ? " — الفرع: " + last.branch : ""));
    L.push("عدد التخصصات: " + items.length);
    L.push("------------------------------------------");
    items.forEach(function (it, i) {
      L.push((i + 1) + ". " + it.name);
      L.push("   الجامعة/المحافظة: " + (it.uni ? it.uni + " — " : "") + it.city);
      L.push("   نوع القبول: " + modeLabel(it.mode) + (it.branch ? " — الفرع: " + it.branch : ""));
      if (it.cut) L.push("   الحد الأدنى: " + it.cut + (it.gap ? "   (فارقك: " + it.gap + ")" : ""));
      if (it.note && it.note.trim()) L.push("   ملاحظة: " + it.note.trim());
      L.push("");
    });
    L.push("------------------------------------------");
    L.push("الأرقام استرشادية بحسب إعلانات وزارة التعليم العالي ويُعتمد الإعلان الرسمي.");
    return L.join("\r\n");
  }

  function buildHtml(forPrint) {
    var last = items[items.length - 1] || {};
    var rows = items.map(function (it, i) {
      return "<tr><td class=\"n\">" + (i + 1) + "</td><td><b>" + esc(it.name) + "</b>" +
        (it.uni ? "<br><small>" + esc(it.uni) + "</small>" : "") +
        "<br><small class=\"m\">" + esc(modeLabel(it.mode)) + (it.branch ? " · " + esc(it.branch) : "") + "</small>" +
        (it.note && it.note.trim() ? "<div class=\"note\">ملاحظة: " + esc(it.note.trim()) + "</div>" : "") +
        "</td><td>" + esc(it.city) + "</td><td class=\"l\">" + esc(it.cut || "—") + "</td><td class=\"l\">" + esc(it.gap || "—") + "</td></tr>";
    }).join("");
    var info = [];
    if (meta.student && meta.student.trim()) info.push("الطالب: <b>" + esc(meta.student.trim()) + "</b>");
    if (last.avg) info.push("المعدل: <b>" + esc(last.avg) + "%</b>" + (last.branch ? " — الفرع: <b>" + esc(last.branch) + "</b>" : ""));
    info.push("التاريخ: " + esc(dateStr()));
    info.push("عدد التخصصات: <b>" + items.length + "</b>");
    var origin = location.origin && location.origin !== "null" ? location.origin : "";
    var font = origin ? "@font-face{font-family:Cairo;src:url(" + origin + "/assets/fonts/cairo-arabic.woff2) format('woff2');font-weight:200 1000}" : "";
    return "<!DOCTYPE html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><title>قائمة التخصصات المفضلة</title><style>" + font +
      "@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Cairo,Tahoma,Arial,sans-serif;color:#111827;margin:0;padding:24px;background:#fff;line-height:1.6}" +
      ".top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:3px solid #0e6b4e;padding-bottom:12px;margin-bottom:14px}" +
      "h1{margin:0;font-size:21px;color:#0e6b4e}.brand{font-size:12.5px;color:#b97b02;font-weight:700}" +
      ".info{font-size:13px;color:#374151;display:flex;flex-wrap:wrap;gap:6px 18px;margin-bottom:14px}" +
      "table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #d1d5db;padding:8px 9px;text-align:right;vertical-align:top}" +
      "th{background:#ecfdf5;color:#065f46;font-weight:800}tr{page-break-inside:avoid}td.n{width:34px;text-align:center;font-weight:800;color:#0e6b4e}" +
      "td.l{direction:ltr;text-align:center;white-space:nowrap}small{color:#6b7280}small.m{color:#b97b02}.note{margin-top:5px;padding:4px 8px;background:#fffbeb;border-right:3px solid #e99b0c;font-size:12px;color:#92400e}" +
      "footer{margin-top:16px;font-size:11px;color:#6b7280;border-top:1px dashed #d1d5db;padding-top:8px}" +
      "</style></head><body><div class=\"top\"><div><h1>قائمة التخصصات المفضلة — مفاضلة 2026</h1><div class=\"brand\">مركز الطحان — altahhan.vercel.app</div></div></div>" +
      "<div class=\"info\">" + info.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      "<table><thead><tr><th>#</th><th>التخصص</th><th>المحافظة</th><th>الحد الأدنى</th><th>فارقك</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      "<footer>الأرقام استرشادية بحسب إعلانات وزارة التعليم العالي، ويُعتمد الإعلان الرسمي عند التقديم.</footer>" +
      (forPrint ? "<script>window.addEventListener('load',function(){setTimeout(function(){window.print()},500)})<\/script>" : "") +
      "</body></html>";
  }

  function download(name, text, mime) {
    var blob = new Blob(["\uFEFF" + text], { type: mime + ";charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { say("تم نسخ القائمة"); }).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); say("تم نسخ القائمة"); } catch (e) { say("تعذّر النسخ"); }
    ta.remove();
  }

  function printPdf() {
    var w = null;
    try { w = window.open("", "_blank"); } catch (e) {}
    if (w) {
      w.document.open();
      w.document.write(buildHtml(true));
      w.document.close();
      return;
    }
    /* النوافذ المنبثقة محجوبة: اطبع من إطار المعاينة */
    var f = $(".sl-prev-frame", prev);
    try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { say("اسمح بالنوافذ المنبثقة لحفظ PDF"); }
  }

  function openPreview() {
    prev.innerHTML = '<div class="sl-prev-bar"><h3>معاينة القائمة</h3>' +
      '<button type="button" class="sl-btn main" style="grid-column:auto;color:#fff" data-p="pdf">' + IC.pdf + 'حفظ PDF / طباعة</button>' +
      '<button type="button" class="sl-btn" data-p="txt">' + IC.txt + 'TXT</button>' +
      '<button type="button" class="sl-ico" data-p="close" aria-label="إغلاق المعاينة">✕</button></div>' +
      '<iframe class="sl-prev-frame" title="معاينة القائمة"></iframe>';
    prev.classList.add("open");
    var f = $(".sl-prev-frame", prev);
    f.srcdoc = buildHtml(false);
    $$("[data-p]", prev).forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-p");
        if (a === "close") prev.classList.remove("open");
        else if (a === "pdf") printPdf();
        else if (a === "txt") doAction("txt");
      });
    });
  }

  function doAction(a) {
    if (!items.length) return;
    if (a === "preview") openPreview();
    else if (a === "txt") { download("قائمتي-المفضلة-مفاضلة-2026.txt", buildText(), "text/plain"); say("تم تنزيل الملف النصي"); }
    else if (a === "copy") copyText(buildText());
    else if (a === "share") {
      navigator.share({ title: "قائمتي المفضلة — مفاضلة 2026", text: buildText() }).catch(function () {});
    } else if (a === "clear") {
      if (window.confirm("هل تريد مسح كل التخصصات من قائمتك؟")) {
        items = [];
        persist();
        syncAllRows();
      }
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (prev.classList.contains("open")) prev.classList.remove("open");
    else if (panel.classList.contains("open")) closePanel();
  });

  /* مزامنة بين التبويبات */
  window.addEventListener("storage", function (e) {
    if (e.key !== STORE_KEY) return;
    items = load(STORE_KEY, []);
    updateCounts(); syncAllRows();
    if (panel.classList.contains("open")) renderPanel();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  /* واجهة اختيارية للمطوّر */
  window.TahanShortlist = {
    open: openPanel,
    count: function () { return items.length; },
    clear: function () { items = []; persist(); syncAllRows(); }
  };
})();
