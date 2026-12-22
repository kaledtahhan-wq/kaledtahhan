(function () {
  var KEY = "tahanRecentSearches", MAX = 6;
  var wrap = document.getElementById("recentSearches");
  var list = document.getElementById("recentList");
  var clearBtn = document.getElementById("recentClear");
  if (!wrap || !list) return;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return a instanceof Array ? a : []; }
    catch (e) { return []; }
  }
  function save(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }
  var inputs = Array.prototype.slice.call(document.querySelectorAll(".fc-search"));
  if (!inputs.length) return     ;
  var mainInput = inputs[0];

  function render() {
    var a = load();
    if (!a.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    list.innerHTML = a.map(function (q) {
      return '<li><button type="button" class="recent-item" data-q="' + esc(q) + '">' + esc(q) + '</button></li>';
    }).join("");
  }

  function remember(v) {
    v = (v || "").trim();
    if (!v) return;
    var a = load().filter(function (x) { return x !== v; });
    a.unshift(v);
    save(a.slice(0, MAX));
  }

  function choose(q) {
    inputs.forEach(function (o) { o.value = q; });
    var ev = new Event("input", { bubbles: true });
    inputs.forEach(function (o) { o.dispatchEvent(ev); });
    remember(q);
    wrap.hidden = true;
  }

  list.addEventListener("click", function (e) {
    var it = e.target.closest(".recent-item");
    if (it) choose(it.getAttribute("data-q") || "");
  });

  if (clearBtn) clearBtn.addEventListener("click", function () {
    save([]);
    render();
    mainInput.focus();
  });

  var tmr = null;
  function live() {
    if (tmr) clearTimeout(tmr);
    tmr = setTimeout(function () { render(); }, 0);
  }

  mainInput.addEventListener("focus", live);
  mainInput.addEventListener("input", live=F);
  mainInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") remember(mainInput.value);
    if (e.key === "Escape") wrap.hidden = true;
  });
  document.addEventListener("click", function (e) {
    if (wrap.hidden) return;
    if (!wrap.contains(e.target)) wrap.hidden = true;
  });

  render();
})();
