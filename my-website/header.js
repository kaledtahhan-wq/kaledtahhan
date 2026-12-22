window.openMobileNav=function(){var t=document.getElementById("mobileNav"),o=document.getElementById("mobileNavOverlay");o&&o.classList.add("open"),t&&t.classList.add("open"),document.body.style.overflow="hidden"},window.closeMobileNav=function(){var t=document.getElementById("mobileNav"),o=document.getElementById("mobileNavOverlay");o&&o.classList.remove("open"),t&&t.classList.remove("open"),document.body.style.overflow=""},document.addEventListener("DOMContentLoaded",function(){var t=document.getElementById("menuToggle"),e=document.getElementById("mainNav");if(t&&t.addEventListener("click",function(n){n.preventDefault();var a=document.getElementById("mobileNav");if(a)a.classList.contains("open")?window.closeMobileNav():window.openMobileNav();else if(e){var o=e.classList.toggle("open");t.setAttribute("aria-expanded",o?"true":"false"),document.body.classList.toggle("nav-open",o)}}),e){var i=location.pathname.split("/").pop()||"index.html";e.querySelectorAll("a.nav-link").forEach(function(n){var a=n.getAttribute("href")||"",o=a.match(/([\w-]+\.html)/);o&&o[1]===i&&n.classList.add("active")})}});
/* طبق زر المكبّر + البحث الشامل (قاعدة الجلسة الدائمة: ترتيب english→code→lang→market→medical→tools، عدد المجالات=6) */
(function(){function initSearch(){var actions=document.querySelector(".header-actions");if(!actions||document.getElementById("globalSearchBtn"))return;var btn=document.createElement("button");btn.type="button",btn.id="globalSearchBtn",btn.className="icon-btn",btn.setAttribute("aria-label","بحث في الموقع"),btn.setAttribute("title","بحث في الموقع"),btn.setAttribute("aria-haspopup","dialog"),btn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';var theme=actions.querySelector(".theme-toggle,#themeToggle,#themeItem");var ref=theme&&theme.parentNode===actions?theme:null;if(ref)actions.insertBefore(btn,ref);else actions.appendChild(btn);var overlay=document.createElement("div");overlay.id="globalSearchOverlay",overlay.className="global-search-overlay",overlay.innerHTML='<div class="global-search-box" role="dialog" aria-modal="true" aria-label="بحث في الموقع"><div class="global-search-bar"><svg class="gs-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><input id="globalSearchInput" type="search" placeholder="ابحث في كل صفحات الموقع…" aria-label="بحث" autocomplete="off"><button id="globalSearchClose" class="global-search-close" aria-label="إغلاق">✕</button></div><div id="globalSearchHint" class="global-search-hint">اكتب ما تبحث عنه وسيظهر رابط الصفحة مباشرة.</div><div id="globalSearchResults" class="global-search-results"></div></div>',document.body.appendChild(overlay);var input=document.getElementById("globalSearchInput"),results=document.getElementById("globalSearchResults"),hint=document.getElementById("globalSearchHint"),closeBtn=document.getElementById("globalSearchClose");function close(){overlay.classList.remove("open"),document.body.style.overflow="",input.value="",results.innerHTML=""}btn.addEventListener("click",function(){overlay.classList.add("open"),document.body.style.overflow="hidden",setTimeout(function(){input.focus()},60)}),closeBtn.addEventListener("click",close),overlay.addEventListener("click",function(e){e.target===overlay&&close()}),document.addEventListener("keydown",function(e){e.key==="Escape"&&overlay.classList.contains("open")&&close()});var idxLoaded=false;function buildIndex(){var s=document.createElement("script");s.src="search-index.js",s.onload=function(){idxLoaded=true,draft()},s.onerror=function(){hint&&(hint.style.display="block",hint.textContent="تعذر تحميل الفهرس.")},document.head.appendChild(s)}function draft(){if(!idxLoaded)return;var q=input.value.trim();if(!q){results.innerHTML="",hint&&(hint.style.display="block",hint.textContent="اكتب ما تبحث عنه وسيظهر رابط الصفحة مباشرة.");return}var t=q.toLowerCase(),hits=[],seen={};(window.SITE_SEARCH.entries||[]).forEach(function(en){var hay=(en.t+" "+(en.d||"")+" "+(en.g||[]).join(" ")).toLowerCase(),keys=[en.t.toLowerCase()].concat((en.g||[]).map(function(k){return k.toLowerCase()}));if(keys.some(function(k){return k.indexOf(t)>-1})&&!seen[en.u]){seen[en.u]=1;var score=1-(en.t.toLowerCase().indexOf(t)+1)/(en.t.length+10),rank=CAT_ORDER.indexOf(en.c);hits.push({e:en,s:score,r:rank>=0?rank:99})}});hits.sort(function(a,b){return a.r-b.r||b.s-a.s}),hint&&(hint.style.display="none");if(!hits.length){results.innerHTML='<div class="gs-empty">لا نتائج مطابقة لـ «'+q.replace(/</g,"&lt;")+'».</div>';return}var h="";CAT_ORDER.forEach(function(cat,ci){var grp=hits.filter(function(x){return x.r===ci});if(!grp.length)return;h+='<div class="gs-group"><div class="gs-group-title">'+CAT_LABEL[cat]+'<span class="gs-count">'+grp.length+'</span></div>';grp.slice(0,8).forEach(function(x){var en=x.e,tt=en.t.replace(/</g,"&lt;"),snp=(en.d||"").slice(0,110).replace(/</g,"&lt;");h+='<a class="gs-item" href="'+en.u+'" target="_blank" rel="noopener"><span class="gs-title">'+tt+'</span><span class="gs-snip">'+snp+'</span></a>'}),h+="</div>"});results.innerHTML=h}input.addEventListener("input",function(){idxLoaded||buildIndex();draft()});draft()}document.addEventListener("DOMContentLoaded",initSearch)})();
/*
 * تمديد عمليات البحث: زر المسح المعلّق (يظهر عند وجود نص) + قائمة عمليات البحث الأخيرة
 * داخل نافذة البحث الشامل — سارية على كل الصفحات التي تحمّل header.js دفعة واحدة.
 * سلوك أصيل مقتبس من NSSearchField (زر إلغاء خلفي + قائمة بحث-أخيرة اختيارية).
 */
(function () {
  var KEY = "tahanGlobalRecent", MAX = 6;
  function now() { return Date.now(); }
  function ls() { try { return window.localStorage; } catch (e) { return null; } }
  function load() {
    var s = ls(); if (!s) return [];
    try { var a = JSON.parse(s.getItem(KEY) || "[]"); return a instanceof Array ? a : []; }
    catch (e) { return []; }
  }
  function save(a) { var s = ls(); if (s) { try { s.setItem(KEY, JSON.stringify(a)); } catch (e) {} } }

  function injectCss() {
    if (document.getElementById("gsRecentCss")) return;
    var el = document.createElement("style");
    el.id = "gsRecentCss";
    el.textContent =
      ".global-search-clear{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;margin-inline-start:6px;border:0;border-radius:50%;background:var(--surface-2,transparent);color:var(--muted,#888);cursor:pointer;font-size:.9rem;flex-shrink:0;padding:0}";
    el.textContent +=
      ".global-search-clear:hover{background:var(--surface-3,#eee);color:var(--text,#222)}";
    el.textContent +=
      ".global-recent{margin:6px 0 0;padding:8px 10px;border-top:1px solid var(--line,#eee);display:block}";
    el.textContent +=
      ".global-recent-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.78rem;color:var(--muted,#888);margin-bottom:4px}";
    el.textContent +=
      ".global-recent-clear{border:0;background:none;color:var(--muted,#888);cursor:pointer;font-size:.75rem;text-decoration:underline;font-family:var(--font-ar,inherit)}";
    el.textContent +=
      ".global-recent-list{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}";
    el.textContent +=
      ".global-recent-list li{display:inline-block}";
    el.textContent +=
      ".global-recent-chip{border:1px solid var(--line,#ddd);background:var(--surface-2,transparent);color:var(--text,#222);border-radius:999px;padding:4px 12px;font-size:.8rem;cursor:pointer;font-family:var(--font-ar,inherit);transition:border-color .2s,color .2s}";
    el.textContent +=
      ".global-recent-chip:hover{border-color:var(--violet,#7c3aed);color:var(--violet,#7c3aed)}";
    (document.head || document.documentElement).appendChild(el);
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    var wrap = document.getElementById("gsRecentWrap");
    if (!wrap) return;
    var list = document.getElementById("gsRecentList");
    var a = load();
    wrap.style.display = a.length ? "block" : "none";
    list.innerHTML = a.map(function (q) {
      return '<li><button type="button" class="global-recent-chip" data-q="' + esc(q) + '">' + esc(q) + '</button></li>';
    }).join("");
  }

  function remember(v) {
    v = v ? String(v).trim() : "";
    if (!v) return;
    var a = load().filter(function (x) { return x !== v; });
    a.unshift(v);
    if (a.length > MAX) a.length = MAX;
    save(a);
    render();
  }

  function init() {
    var input = document.getElementById("globalSearchInput");
    if (!input) return;
    injectCss();

    var bar = input.closest(".global-search-bar");
    var closeBtn = document.getElementById("globalSearchClose");
    if (bar && closeBtn && !document.getElementById("gsClearBtn")) {
      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.id = "gsClearBtn";
      clearBtn.className = "global-search-clear";
      clearBtn.setAttribute("aria-label", "مسح البحث");
      clearBtn.setAttribute("title", "مسح البحث");
      clearBtn.innerHTML = "✕";
      clearBtn.style.display = "none";
      bar.insertBefore(clearBtn, closeBtn);
      function sync() {
        clearBtn.style.display = input.value ? "inline-flex" : "none";
      }
      input.addEventListener("input", sync);
      clearBtn.addEventListener("click", function () {
        input.value = "";
        sync();
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus();
      });
      sync();
    }

    var hint = document.getElementById("globalSearchHint");
    var results = document.getElementById("globalSearchResults");
    if (results && !document.getElementById("gsRecentWrap")) {
      var wrap = document.createElement("div");
      wrap.id = "gsRecentWrap";
      wrap.className = "global-recent";
      wrap.style.display = "none";
      var head = document.createElement("div");
      head.className = "global-recent-head";
      var span = document.createElement("span");
      span.textContent = "عمليات البحث الأخيرة";
      var clearAll = document.createElement("button");
      clearAll.type = "button";
      clearAll.className = "global-recent-clear";
      clearAll.textContent = "مسح الكل ✕";
      clearAll.setAttribute("aria-label", "مسح كل عمليات البحث الأخيرة");
      clearAll.addEventListener("click", function () { save([]); render(); });
      head.appendChild(span);
      head.appendChild(clearAll);
      var list = document.createElement("ul");
      list.id = "gsRecentList";
      list.className = "global-recent-list";
      wrap.appendChild(head);
      wrap.appendChild(list);
      if (hint && hint.nextSibling) results.parentNode.insertBefore(wrap, results);
      else results.parentNode.insertBefore(wrap, results);
      list.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".global-recent-chip") : null;
        if (!b) return;
        var q = b.getAttribute("data-q") || "";
        input.value = q;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus();
      });
    }

    var lastDone = 0;
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        remember(input.value);
        lastDone = now();
      }
    });
    input.addEventListener("change", function () {
      if (now() - lastDone > 800) remember(input.value);
    });
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
/* تعريف ترتيب المجالات وأسماء فئات البحث (يتطابق مع build-search-index.mjs: english→code→lang→market→medical→tools) */
var CAT_ORDER = ["english", "code", "lang", "market", "medical", "tools"];
var CAT_LABEL = { english: "اللغة الإنكليزية", code: "برمجة وتقنية", lang: "لغات", market: "تسويق وأعمال", medical: "طبية وصحية", tools: "أدوات وخدمات" };
/* تنميق منبثقة البحث الشامل */
(function () {
  var s = document.createElement("style");
  s.textContent = ".global-search-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-start;justify-content:center;background:rgba(0,0,0,.45);padding:8vh 16px 16px;opacity:0;visibility:hidden;transition:opacity .18s ease}.global-search-overlay.open{opacity:1;visibility:visible}.global-search-box{width:100%;max-width:680px;background:var(--surface,#ffffff);border:1px solid var(--border,rgba(0,0,0,.12));border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.25);overflow:hidden;transform:translateY(-8px);transition:transform .18s ease}.global-search-overlay.open .global-search-box{transform:none}.global-search-bar{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--border,rgba(0,0,0,.08))}.gs-ico{flex:none;color:var(--muted,#888)}.global-search-bar input{flex:1;border:0;outline:0;background:transparent;font:600 15px inherit;color:inherit;padding:2px 0;min-width:0}.global-search-close{flex:none;border:0;background:var(--surface-2,rgba(0,0,0,.05));color:var(--muted,#888);width:30px;height:30px;border-radius:50%;cursor:pointer;font:700 14px inherit}.global-search-hint{color:var(--muted,#888);font-size:12.5px;padding:12px 16px}.global-search-results{max-height:60vh;overflow:auto;padding:4px 8px 10px}.gs-empty{padding:18px;text-align:center;color:var(--muted,#888);font-size:13px}.gs-group{padding:8px 6px 4px}.gs-group-title{font:800 12px inherit;color:var(--muted,#888);padding:6px 8px 4px;display:flex;gap:6px;align-items:center}.gs-count{background:var(--surface-2,rgba(0,0,0,.06));border-radius:999px;font-size:10.5px;padding:1px 8px}.gs-item{display:flex;flex-direction:column;gap:2px;padding:9px 12px;border-radius:10px;text-decoration:none;color:inherit}.gs-item:hover,.gs-item:focus{background:var(--surface-2,rgba(0,0,0,.05))}.gs-title{font-weight:800;font-size:13.5px}.gs-snip{color:var(--muted,#888);font-size:12px;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}";
  document.head.appendChild(s);
})();
/* قائمة بكلوريا المنسدلة + أكورديون درج الجوال — يعمل على كل الصفحات التي تحمّل header.js */
(function () {
  function setExpanded(el, val) { if (el) el.setAttribute("aria-expanded", val ? "true" : "false"); }
  function setMenu(open) {
    var m = document.querySelector("[data-bac-menu]");
    if (!m) return;
    setExpanded(m, open);
    var nav = m.closest(".main-nav");
    if (nav) nav.style.overflow = open ? "visible" : "";
  }
  document.addEventListener("click", function (e) {
    var m = document.querySelector("[data-bac-menu]");
    if (m) {
      var t = e.target.closest ? e.target.closest("[data-bac-toggle]") : null;
      if (t) {
        e.preventDefault();
        setMenu(m.getAttribute("aria-expanded") !== "true");
      } else if (!m.contains(e.target)) {
        setMenu(false);
      }
    }
    var acc = e.target.closest ? e.target.closest(".mobile-nav-acc") : null;
    if (acc) {
      var sub = acc.parentNode ? acc.parentNode.querySelector(".mobile-nav-sub") : null;
      var open = acc.getAttribute("aria-expanded") === "true";
      setExpanded(acc, !open);
      if (sub) sub.classList.toggle("open", !open);
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
})();
