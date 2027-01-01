(function () {
  'use strict';
  /* منشئ صفحات الإشعارات: خمس هويات كاملة داخل معاينة الجوال فقط،
     مع إزالة نهائية للشريط الأفقي الفارغ أعلى الشاشة فوق الشعار.
     الشريط عنصر/حاوية فارغة عريضة مستديرة قرب أعلى الشاشة (أو خلفية
     حاوية الترويسة أو طبقة ::before/::after)؛ نعالج الاحتمالات كلها
     دون إخفاء الشعار أو العنوان أو أي بطاقة أو زر فعلي. */

  var THEMES = {
    'الزمردي': { bg:'linear-gradient(165deg,#04241a 0%,#07503a 55%,#0a6b4e 100%)', base:'#07503a', heading:'#ffffff', muted:'#e6f2e9', card:'rgba(4,36,26,.74)', cardBorder:'rgba(233,180,76,.6)', cardHeading:'#ffffff', cardMuted:'#e6f2e9', badgeBg:'linear-gradient(135deg,#f0b64a,#e99b0c)', badgeText:'#2a1a00', btn:'linear-gradient(135deg,#f0b64a,#e99b0c)', btnText:'#2a1a00', inputBg:'rgba(255,255,255,.1)', inputText:'#ffffff', placeholder:'#cfe3d6', logoBg:'linear-gradient(145deg,#0e6b4e,#084c36)', logoText:'#f3cd7e', radius:'22px', font:'Changa,"Readex Pro",sans-serif', shadow:'0 18px 40px rgba(0,0,0,.35)' },
    'الليلي': { bg:'linear-gradient(165deg,#070d24 0%,#101a3d 55%,#1b2a5e 100%)', base:'#101a3d', heading:'#ffffff', muted:'#dbe4ff', card:'rgba(10,16,40,.82)', cardBorder:'rgba(233,180,76,.55)', cardHeading:'#ffffff', cardMuted:'#dbe4ff', badgeBg:'linear-gradient(135deg,#f0b64a,#e99b0c)', badgeText:'#2a1a00', btn:'linear-gradient(135deg,#f0b64a,#e99b0c)', btnText:'#2a1a00', inputBg:'rgba(255,255,255,.1)', inputText:'#ffffff', placeholder:'#c3cdea', logoBg:'linear-gradient(145deg,#1b2a5e,#0b1230)', logoText:'#f3cd7e', radius:'16px', font:'"Readex Pro",sans-serif', shadow:'0 18px 40px rgba(0,0,0,.45)' },
    'السماوي': { bg:'linear-gradient(165deg,#eaf6ff 0%,#d7ecff 55%,#bfe0ff 100%)', base:'#d7ecff', heading:'#0b2a4a', muted:'#24496e', card:'rgba(255,255,255,.95)', cardBorder:'rgba(201,143,46,.65)', cardHeading:'#0b2a4a', cardMuted:'#24496e', badgeBg:'linear-gradient(135deg,#f0b64a,#e99b0c)', badgeText:'#2a1a00', btn:'linear-gradient(135deg,#f0b64a,#e99b0c)', btnText:'#2a1a00', inputBg:'#ffffff', inputText:'#0b2a4a', placeholder:'#33597e', logoBg:'linear-gradient(145deg,#123c63,#0b2a4a)', logoText:'#f3cd7e', radius:'28px', font:'"Readex Pro",sans-serif', shadow:'0 18px 40px rgba(11,42,74,.22)' },
    'الفيروزي الزجاجي': { bg:'linear-gradient(165deg,#032826 0%,#06403d 55%,#0a5450 100%)', base:'#06403d', heading:'#ffffff', muted:'#eafff8', card:'rgba(2,38,36,.68)', cardBorder:'rgba(153,246,228,.65)', cardHeading:'#ffffff', cardMuted:'#eafff8', badgeBg:'linear-gradient(135deg,#f0b64a,#e99b0c)', badgeText:'#2a1a00', btn:'linear-gradient(135deg,#f0b64a,#e99b0c)', btnText:'#2a1a00', inputBg:'rgba(2,38,36,.68)', inputText:'#ffffff', placeholder:'#d7fff5', logoBg:'rgba(2,38,36,.62)', logoText:'#a7f3ea', radius:'24px', font:'"Readex Pro",sans-serif', shadow:'0 18px 40px rgba(0,0,0,.35)' },
    'الذهبي الأسود': { bg:'radial-gradient(120% 90% at 50% 0%,#2a2108 0%,#0a0a0a 55%,#050505 100%)', base:'#050505', heading:'#f5d67b', muted:'#e8d9ae', card:'rgba(24,22,18,.94)', cardBorder:'rgba(212,175,55,.6)', cardHeading:'#f7e7b4', cardMuted:'#e8d9ae', badgeBg:'linear-gradient(135deg,#f0b64a,#e99b0c)', badgeText:'#2a1a00', btn:'linear-gradient(135deg,#f0b64a,#e99b0c)', btnText:'#2a1a00', inputBg:'rgba(255,255,255,.08)', inputText:'#f7e7b4', placeholder:'#d8c690', logoBg:'linear-gradient(145deg,#1c1a14,#050505)', logoText:'#f5d67b', radius:'14px', font:'Changa,"Readex Pro",sans-serif', shadow:'0 18px 40px rgba(0,0,0,.6)' }
  };
  var NAMES = Object.keys(THEMES);
  var REMOVE_TEMPLATES = ['الغروب', 'النيون البنفسجي', 'الثلجي المضيء', 'الكروم الوردي'];
  var currentTheme = 'الزمردي';

  var style = document.createElement('style');
  style.textContent =
    '.np-no-bar::before,.np-no-bar::after{display:none!important;content:none!important}' +
    '.np-bar-hidden{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important}' +
    'html body .np-screen input::placeholder{color:var(--np-placeholder,#ffffff)!important;opacity:1!important}';
  (document.head || document.documentElement).appendChild(style);

  function textOf(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function all() { return Array.prototype.slice.call(document.querySelectorAll('body *')); }
  function containsAdmin(el) { var t = textOf(el); return t.indexOf('إدارة المركز') !== -1 || t.indexOf('توليد كود') !== -1; }

  function findSubtitle() {
    var els = all(), i;
    for (i = 0; i < els.length; i++) if (els[i].children.length === 0 && textOf(els[i]).indexOf('إشعاراتك أولاً بأول') !== -1) return els[i];
    for (i = 0; i < els.length; i++) if (textOf(els[i]) === 'إشعاراتك أولاً بأول') return els[i];
    return null;
  }

  function findScreen(sub) {
    // شاشة المعاينة نفسها لا إطار الهاتف حولها: تلوين الإطار وترك الشاشة
    // بخلفيتها الفاتحة الأصلية كان يجعل النصوص الفاتحة غير مقروءة.
    var byId = document.getElementById('screen');
    if (byId && byId.contains(sub)) return byId;
    var el = sub;
    while (el && el.parentElement && el.parentElement !== document.body) {
      var p = el.parentElement;
      if (containsAdmin(p)) break;
      if (p.classList && p.classList.contains('screen')) return p;
      if (p.getBoundingClientRect().width > 620) break;
      el = p;
    }
    return sub.parentElement || sub;
  }

  function killBar(screen, sub) {
    if (!screen || !sub) return;
    var sr = screen.getBoundingClientRect();
    if (!sr.width) return;
    var subTop = sub.getBoundingClientRect().top;
    screen.classList.add('np-no-bar');
    var desc = Array.prototype.slice.call(screen.querySelectorAll('*'));
    desc.forEach(function (el) { el.classList.add('np-no-bar'); });

    // حاويات الترويسة الحاملة للعنوان: خلفية شفافة، المحتوى يبقى
    var node = sub.parentElement;
    while (node && node !== screen && screen.contains(node)) {
      if (textOf(node).indexOf('بطاقة') === -1) {
        node.style.setProperty('background', 'transparent', 'important');
        node.style.setProperty('background-image', 'none', 'important');
        node.style.setProperty('border', '0', 'important');
        node.style.setProperty('box-shadow', 'none', 'important');
      }
      node = node.parentElement;
    }

    // أي عنصر فارغ عريض قصير قرب أعلى الشاشة فوق العنوان: إخفاء نهائي
    desc.forEach(function (el) {
      if (el === sub || el.contains(sub)) return;
      if (el.id === 'push' || el.classList.contains('push') || el.classList.contains('notch')) return;
      if (textOf(el)) return;
      if (el.querySelector('img,svg,canvas,video')) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (r.width > sr.width * 0.5 && r.height <= 120 && r.top < subTop && r.top < sr.top + 260) {
        el.classList.add('np-bar-hidden');
        el.style.setProperty('display', 'none', 'important');
      }
    });

    // عناصر فارغة عريضة في إطار الجوال حول الشاشة فوق العنوان
    var frame = screen.parentElement;
    if (frame && frame !== document.body && !containsAdmin(frame) && frame.getBoundingClientRect().width <= 700) {
      Array.prototype.slice.call(frame.querySelectorAll('*')).forEach(function (el) {
        if (screen.contains(el) || el.contains(screen) || el === screen) return;
        if (textOf(el) || el.querySelector('img,svg,canvas,video')) return;
        var r = el.getBoundingClientRect();
        if (r.width > sr.width * 0.5 && r.height >= 4 && r.height <= 120 && r.top < subTop) {
          el.classList.add('np-bar-hidden');
          el.style.setProperty('display', 'none', 'important');
        }
      });
    }
  }

  function isCard(el) {
    // كل بطاقات الخطة بما فيها الاشتراك المجاني (لا تحمل كلمة «بطاقة»)
    if (el.classList && el.classList.contains('plan')) return true;
    var t = textOf(el);
    return (t.indexOf('بطاقة') !== -1 || t.indexOf('الاشتراك المجاني') !== -1) &&
      (t.indexOf('تفعيل') !== -1 || t.indexOf('فعّل') !== -1) && t.length < 260;
  }

  function applyTheme(name) {
    var th = THEMES[name];
    if (!th) return;
    currentTheme = name;
    var sub = findSubtitle();
    if (!sub) return;
    var screen = findScreen(sub);
    if (!screen) return;

    // خلفية الشاشة الداخلية وأسلافها الضيقة حتى إطار الجوال
    var node = screen;
    while (node && node !== document.body && !containsAdmin(node) && node.getBoundingClientRect().width <= 620) {
      node.style.setProperty('background', th.bg, 'important');
      node.style.setProperty('background-color', th.base, 'important');
      node.style.setProperty('color', th.heading, 'important');
      node.style.setProperty('font-family', th.font, 'important');
      if (node === screen) break;
      node = node.parentElement;
      if (node && textOf(node).indexOf('النموذج') !== -1) break;
    }
    screen.style.setProperty('transition', 'none', 'important');
    screen.style.setProperty('background', th.bg, 'important');
    screen.style.setProperty('background-color', th.base, 'important');
    screen.classList.add('np-screen');
    screen.style.setProperty('--np-placeholder', th.placeholder || th.muted);

    var desc = Array.prototype.slice.call(screen.querySelectorAll('*'));
    desc.forEach(function (el) {
      var t = textOf(el);
      var tag = el.tagName.toLowerCase();
      el.style.setProperty('font-family', th.font, 'important');
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        el.style.setProperty('background', th.inputBg, 'important');
        el.style.setProperty('color', th.inputText, 'important');
        el.style.setProperty('border-color', th.cardBorder, 'important');
        el.style.setProperty('border-radius', th.radius, 'important');
        return;
      }
      if (tag === 'button' || (tag === 'a' && t.indexOf('تفعيل') !== -1)) {
        el.style.setProperty('background', th.btn, 'important');
        el.style.setProperty('color', th.btnText, 'important');
        el.style.setProperty('border', '0', 'important');
        el.style.setProperty('border-radius', '999px', 'important');
        return;
      }
      if (isCard(el) && !Array.prototype.some.call(el.children, isCard)) {
        el.style.setProperty('transition', 'none', 'important');
        el.style.setProperty('background', th.card, 'important');
        el.style.setProperty('border', '1px solid ' + th.cardBorder, 'important');
        el.style.setProperty('border-radius', th.radius, 'important');
        el.style.setProperty('box-shadow', th.shadow, 'important');
        el.style.setProperty('backdrop-filter', name === 'الفيروزي الزجاجي' ? 'blur(14px)' : 'none', 'important');
        return;
      }
      if ((t === 'مدفوعة' || t === 'مجانية' || t === 'مجاني') && el.children.length === 0) {
        el.style.setProperty('background', th.badgeBg, 'important');
        el.style.setProperty('color', th.badgeText, 'important');
        el.style.setProperty('border', '1px solid ' + th.cardBorder, 'important');
        el.style.setProperty('border-radius', '999px', 'important');
        return;
      }
      // إشعار المعاينة المنبثق: خلفية داكنة ونص أبيض في كل النماذج
      if (el.id === 'push' || (el.classList && el.classList.contains('push'))) {
        el.style.setProperty('background', 'rgba(12,18,16,.95)', 'important');
        el.style.setProperty('color', '#ffffff', 'important');
        return;
      }
      if (el.closest && el.closest('.push') && el.children.length === 0 && t) {
        el.style.setProperty('color', '#ffffff', 'important');
        el.style.setProperty('opacity', '1', 'important');
        return;
      }
      // العناوين حتى لو احتوت شارة (ليست عناصر ورقية): اسم المركز وعناوين البطاقات
      if (/^h[1-4]$/.test(tag) || (el.classList && el.classList.contains('center-name'))) {
        var hp = el.parentElement, hInCard = false;
        while (hp && hp !== screen) { if (isCard(hp)) { hInCard = true; break; } hp = hp.parentElement; }
        el.style.setProperty('color', hInCard ? th.cardHeading : th.heading, 'important');
        el.style.setProperty('opacity', '1', 'important');
        return;
      }
      if (el.children.length === 0 && t) {
        el.style.setProperty('opacity', '1', 'important');
        var fs = parseFloat(window.getComputedStyle(el).fontSize) || 14;
        var inCard = false, p = el.parentElement;
        while (p && p !== screen) { if (isCard(p)) { inCard = true; break; } p = p.parentElement; }
        if (t.length <= 2 && fs >= 20) { // الشعار الحرفي
          var logo = el;
          logo.style.setProperty('background', th.logoBg, 'important');
          logo.style.setProperty('color', th.logoText, 'important');
          logo.style.setProperty('border', '1px solid ' + th.cardBorder, 'important');
          logo.style.setProperty('border-radius', name === 'السماوي' ? '50%' : th.radius, 'important');
        } else if (fs >= 19) {
          el.style.setProperty('color', inCard ? th.cardHeading : th.heading, 'important');
        } else {
          el.style.setProperty('color', inCard ? th.cardMuted : th.muted, 'important');
        }
      }
    });

    // الشعار إن كان حاوية حول حرف واحد
    desc.forEach(function (el) {
      var t = textOf(el), r = el.getBoundingClientRect();
      if (t.length === 1 && r.width >= 44 && r.width <= 110 && Math.abs(r.width - r.height) < 24 && r.top < sub.getBoundingClientRect().top) {
        el.style.setProperty('background', th.logoBg, 'important');
        el.style.setProperty('color', th.logoText, 'important');
        el.style.setProperty('border', '1px solid ' + th.cardBorder, 'important');
        el.style.setProperty('border-radius', name === 'السماوي' ? '50%' : th.radius, 'important');
      }
    });

    killBar(screen, sub);
    markActiveButton(name);
  }

  function templateButtons() {
    return all().filter(function (el) {
      var t = textOf(el);
      return (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') &&
        (NAMES.indexOf(t) !== -1 || REMOVE_TEMPLATES.indexOf(t) !== -1);
    });
  }

  function markActiveButton(name) {
    templateButtons().forEach(function (b) {
      var active = textOf(b) === name;
      b.style.setProperty('outline', 'none', 'important');
      var light = document.documentElement.dataset.theme === 'light';
      b.style.setProperty('background', active ? 'linear-gradient(135deg,#f0b64a,#e99b0c)' : (light ? 'rgba(233,155,12,.16)' : 'rgba(233,155,12,.1)'), 'important');
      b.style.setProperty('color', active ? '#2a1a00' : (light ? '#7a5510' : '#f3cd7e'), 'important');
      b.style.setProperty('border', '1px solid ' + (light ? 'rgba(160,110,20,.65)' : 'rgba(233,180,76,.75)'), 'important');
    });
  }

  function cleanup() {
    // حذف أزرار النماذج الملغاة وأسماء الأمثلة (الأزرار نفسها فقط)
    all().forEach(function (el) {
      var t = textOf(el);
      if ((el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') &&
          (REMOVE_TEMPLATES.indexOf(t) !== -1 || ['مركز اقرأ', 'معهد النوابغ', 'مركز الحضارة'].indexOf(t) !== -1)) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
    // حذف فئات الإشعارات: العنوان وحاوية الفئات فقط، لا البطاقة ولا الشاشة
    var cats = document.getElementById('cats');
    if (cats) cats.style.setProperty('display', 'none', 'important');
    all().forEach(function (el) {
      if (el.children.length === 0 && textOf(el) === 'فئات الإشعارات') {
        el.style.setProperty('display', 'none', 'important');
      }
    });
    // حذف القسم التقني: أقرب section فقط إن لم يحتوِ أي حقل أو زر، وإلا النص وحده.
    // ممنوع التسلق إلى حاويات المحتوى؛ كان ذلك يخفي عمود التحكم وشاشة المعاينة كاملين.
    all().forEach(function (el) {
      if (el.children.length) return;
      var t = textOf(el);
      if (!t) return;
      if (t.indexOf('خفيفة على الحدود المجانية') !== -1 ||
          t.indexOf('الواجهة ثابتة وخفيفة') !== -1 || t.indexOf('Firebase Cloud Messaging') !== -1) {
        var section = el.closest ? el.closest('section') : null;
        if (section && !section.querySelector('input,textarea,select,button') &&
            textOf(section).indexOf('بطاقة') === -1 && textOf(section).indexOf('إدارة المركز') === -1) {
          section.style.setProperty('display', 'none', 'important');
        } else {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });
    // حاويات المحتوى لا تُخفى أبداً: استعدها إن أخفاها منطق سابق أو سكربت الترويسة
    Array.prototype.slice.call(document.querySelectorAll('.grid, .grid > div, .phone, .screen, .plan')).forEach(function (el) {
      if (el.style && el.style.display === 'none') el.style.removeProperty('display');
    });
  }

  function ensureButtons() {
    var btns = templateButtons().filter(function (b) { return NAMES.indexOf(textOf(b)) !== -1; });
    var present = btns.map(textOf);
    var missing = NAMES.filter(function (n) { return present.indexOf(n) === -1; });
    if (missing.length && btns.length) {
      var parent = btns[0].parentElement;
      missing.forEach(function (n) {
        var b = btns[0].cloneNode(true);
        b.textContent = n;
        b.style.removeProperty('display');
        parent.appendChild(b);
      });
      btns = templateButtons().filter(function (b) { return NAMES.indexOf(textOf(b)) !== -1; });
    }
    if (btns.length) {
      var row = btns[0].parentElement;
      if (row) {
        row.style.setProperty('display', 'grid', 'important');
        row.style.setProperty('grid-template-columns', 'repeat(5,1fr)', 'important');
        row.style.setProperty('gap', '8px', 'important');
      }
      // ترتيب الأزرار الخمسة
      NAMES.forEach(function (n) {
        var b = btns.filter(function (x) { return textOf(x) === n; })[0];
        if (b && row) row.appendChild(b);
      });
    }
  }

  var nameWired = false;
  function wireName() {
    if (nameWired) return;
    var inputs = Array.prototype.slice.call(document.querySelectorAll('input[type="text"],input:not([type])'));
    var input = document.getElementById('customName') || inputs.filter(function (i) {
      var v = (i.value || '').trim();
      return ['مركز اقرأ', 'معهد النوابغ', 'مركز الحضارة', 'مركز الطحّان', 'مركز الطحان'].indexOf(v) !== -1 ||
        (i.placeholder || '').indexOf('اسم المركز') !== -1;
    })[0] || inputs[0];
    if (!input) return;
    nameWired = true;
    if (['مركز اقرأ', 'معهد النوابغ', 'مركز الحضارة', ''].indexOf((input.value || '').trim()) !== -1) {
      input.value = 'مركز الطحّان';
    }
    var sync = function () {
      var title = document.getElementById('centerName');
      if (title) title.textContent = input.value;
      var logo = document.getElementById('logo');
      if (logo) {
        var words = (input.value || '').trim().split(/\s+/).filter(Boolean);
        var pick = words.length > 1 ? words[1] : words[0];
        logo.textContent = pick ? pick.charAt(0) : 'ط';
      }
    };
    input.addEventListener('input', sync);
    sync();
  }

  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document.body) {
      var t = textOf(el);
      if ((el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') && NAMES.indexOf(t) !== -1) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        applyTheme(t);
        return;
      }
      el = el.parentElement;
    }
  }, true);

  function init() {
    cleanup();
    ensureButtons();
    wireName();
    applyTheme(currentTheme);
    var sub = findSubtitle();
    if (sub) killBar(findScreen(sub), sub);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  init();
  [100, 400, 1000, 2200].forEach(function (ms) { setTimeout(init, ms); });
})();
