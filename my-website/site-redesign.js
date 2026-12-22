/* ===== مبدّل الثيم الموحد (ليلي/نهاري) =====
   سبب العطل السابق: صفحة الرئيسية وصلتنا بصيغة مبنية جاهزة تستدعي
   assets/gen/index.gen.*.js الذي كان يحمل تعريف toggleTheme، لكن هذا
   الملف لا يُولَّد عند إعادة البناء (لا سكربتات مضمّنة بالرئيسية)،
   فصار الزر يستدعي دالة غير موجودة. هنا التعريف الموحد لكل الصفحات:
   يبدّل data-theme على html وbody، يزامن أيقونة الهلال/الشمس،
   ويحفظ اختيار الزائر في localStorage. */
(function () {
  'use strict';
  function applyTahanTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (document.body) document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
    var t = document.querySelectorAll('.theme-toggle,#themeToggle');
    for (var i = 0; i < t.length; i++) { t[i].textContent = dark ? '☀️' : '🌙'; }
    try {
      localStorage.setItem('tahan-theme', dark ? 'dark' : 'light');
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch (e) {}
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') ||
      (document.body && document.body.getAttribute('data-theme'));
    applyTahanTheme(cur === 'dark' ? 'light' : 'dark');
  }
  window.applyTahanTheme = applyTahanTheme;
  window.toggleTheme = toggleTheme;
  var saved = null;
  try { saved = localStorage.getItem('tahan-theme') || localStorage.getItem('theme'); } catch (e) {}
  if (saved !== 'dark' && saved !== 'light') {
    saved = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  applyTahanTheme(saved);
})();

/* حركة ظهور خفيفة عند التمرير — لا تمس عجلة الوجهات ولا الأدوات التفاعلية */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll(
    'main section, .faq-item, .wa-ch-banner, .footer-col'
  );
  if (!els.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('rd-in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  els.forEach(function (el) {
    if (el.closest && el.closest('.hero-wheel, #home')) return;
    el.classList.add('rd-reveal');
    io.observe(el);
  });
})();
