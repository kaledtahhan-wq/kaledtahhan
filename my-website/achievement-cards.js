'use strict';
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.AchievementCards = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var HIGH_PCT = 45;
  var MID_PCT = 30;

  var BADGES = {
    med: {
      high: { icon: '🩺', title: 'طبيب المستقبل', tag: 'الدقة عندك وقلبك على الناس' },
      mid: { icon: '💉', title: 'دارس الطب الواعد', tag: 'كل حالة بتخليك إنسان أفضل' },
      low: { icon: '🫀', title: 'نبض البداية', tag: 'كل مدير عظيم بدأ بخطوة واحدة' }
    },
    eng: {
      high: { icon: '🏗️', title: 'مهندس المستقبل', tag: 'أفكارك تتحوّل لمشاريع حقيقية' },
      mid: { icon: '📐', title: 'صاحب المخططات', tag: 'بنتكلّم، إنت بتبني' },
      low: { icon: '🧱', title: 'حجر الأساس', tag: 'كل بناء عظيم يبدأ بحجر' }
    },
    cs: {
      high: { icon: '🤖', title: 'نابغة الذكاء الاصطناعي', tag: 'إنت ببرمج المستقبل' },
      mid: { icon: '💻', title: 'مبرمج المستقبل', tag: 'السطر اللي بتكتبه بيشتغل فعلياً' },
      low: { icon: '⌨️', title: 'مستكشف الأكواد', tag: 'أول ملف لازم ينفتح عندك هو الكود' }
    },
    biz: {
      high: { icon: '🏆', title: 'قائد الأعمال', tag: 'الأرقام بتحكي قصتك' },
      mid: { icon: '🚀', title: 'رائد المشاريع', tag: 'من فكرة على الورق إلى مشروع بالواقع' },
      low: { icon: '🌱', title: 'مستثمر مبتدئ', tag: 'كل مستثمر كبير بدأ بسؤال واحد' }
    },
    hum: {
      high: { icon: '✒️', title: 'صاحب الكلمة', tag: 'أقوى أسلحتك الكلمة' },
      mid: { icon: '📜', title: 'باحث الثقافة', tag: 'فهمك للناس بيفتحلك أبواب' },
      low: { icon: '📖', title: 'قارئ وشغوف', tag: 'الصفحة الأولى بحدي' }
    }
  };

  var FALLBACK = {
    high: { icon: '🧭', title: 'مستكشف جديد', tag: 'كل رحلة تبدأ بخطوة' },
    mid: { icon: '🧭', title: 'مستكشف جديد', tag: 'كل رحلة تبدأ بخطوة' },
    low: { icon: '🧭', title: 'مستكشف جديد', tag: 'كل رحلة تبدأ بخطوة' }
  };

  var GRANTS = [
    { min: 90, icon: '🎓', title: 'صائد المنح', tag: 'معدّلك يفتح لك باب المنح الدراسية' },
    { min: 80, icon: '🔑', title: 'مفتاح القبول', tag: 'معدّلك أعلى من الحد الأدنى للقبول' },
    { min: 60, icon: '📈', title: 'خطوة قوية', tag: 'المعدّل يحكي قصة صاعدة' },
    { min: 0, icon: '🌱', title: 'البداية تبدا', tag: 'كل بدير مرتفع بدأ من تحت' }
  ];

  var NO_AVG = { icon: '📊', title: 'أكمل المفاضلة', tag: 'احسب معدّلك لتفتح شارة إضافية', pending: true };

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function clampPct(p) {
    var n = Math.round(num(p));
    if (n < 0) return 0;
    if (n > 100) return 100;
    return n;
  }

  function tierForPct(pct) {
    var p = clampPct(pct);
    if (p >= HIGH_PCT) return 'high';
    if (p >= MID_PCT) return 'mid';
    return 'low';
  }

  function pickBadge(catId, pct) {
    var tier = tierForPct(pct);
    var set = BADGES[catId] || FALLBACK;
    var b = set[tier] || set.mid || FALLBACK.low;
    return { key: catId || 'other', tier: tier, icon: b.icon, title: b.title, tag: b.tag };
  }

  function pickGrantBadge(avg) {
    if (avg === null || avg === undefined || avg === '' || !isFinite(Number(avg))) return NO_AVG;
    var a = num(avg);
    for (var i = 0; i < GRANTS.length; i++) {
      if (a >= GRANTS[i].min) return { min: GRANTS[i].min, icon: GRANTS[i].icon, title: GRANTS[i].title, tag: GRANTS[i].tag, pending: false };
    }
    return { min: 0, icon: GRANTS[GRANTS.length - 1].icon, title: GRANTS[GRANTS.length - 1].title, tag: GRANTS[GRANTS.length - 1].tag, pending: false };
  }

  function label(name, L) {
    if (typeof L === 'function') return L(name);
    if (name && typeof name === 'object') return name.ar != null ? name.ar : (name.en || '');
    return name == null ? '' : String(name);
  }

  function buildModel(opts) {
    opts = opts || {};
    var cats = opts.categories || [];
    var answers = Array.isArray(opts.answers) ? opts.answers : [];
    var L = opts.L;
    var totals = [];
    var i, j;
    for (i = 0; i < cats.length; i++) totals.push(0);
    answers.forEach(function (row) {
      if (!Array.isArray(row)) return;
      row.forEach(function (v, idx) {
        if (idx < totals.length) totals[idx] += num(v);
      });
    });
    var sum = totals.reduce(function (a, b) { return a + b; }, 0) || 1;
    var pcts = totals.map(function (v) { return clampPct((v / sum) * 100); });
    var ranked = cats.map(function (c, idx) {
      return { index: idx, id: c.id, icon: c.icon, color: c.color, name: label(c.name, L), pct: pcts[idx] };
    });
    ranked.sort(function (a, b) { return b.pct - a.pct || a.index - b.index; });
    var top = ranked[0] || { id: 'other', icon: '🧭', color: '#7c3aed', name: '', pct: 0 };
    var second = ranked[1] || { id: 'other', icon: '', color: '#7c3aed', name: '', pct: 0 };
    var avg = (typeof opts.avg === 'number' && isFinite(opts.avg)) ? opts.avg : null;
    var badge = pickBadge(top.id, top.pct);
    var grant = pickGrantBadge(avg);
    var shareLine = badge.icon + ' ' + badge.title + ' — ' + top.name + ' (' + top.pct + '%)';
    return {
      top: top,
      second: second,
      pct: top.pct,
      pct2: second.pct,
      ranked: ranked.slice(0, 3),
      all: ranked,
      badge: badge,
      grant: grant,
      avg: avg,
      shareLine: shareLine,
      fileName: 'tahan-bousla-' + (top.id || 'card') + '.png'
    };
  }

  function shareText(model, url) {
    var m = model || buildModel({});
    var lines = [
      m.shareLine,
      m.second && m.second.pct ? 'ثانياً: ' + m.second.name + ' (' + m.second.pct + '%)' : '',
      m.grant && !m.grant.pending && m.avg != null ? 'معدّلي بالمفاضلة: ' + Number(m.avg).toFixed(2) + '% — ' + m.grant.title : '',
      url || 'https://altahhan.vercel.app/quiz.html'
    ];
    return lines.filter(Boolean).join('\n');
  }

  return {
    BADGES: BADGES,
    GRANTS: GRANTS,
    HIGH_PCT: HIGH_PCT,
    MID_PCT: MID_PCT,
    tierForPct: tierForPct,
    pickBadge: pickBadge,
    pickGrantBadge: pickGrantBadge,
    buildModel: buildModel,
    shareText: shareText
  };
});
