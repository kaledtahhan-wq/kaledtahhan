'use strict';
const path = require('path');
const { makeSource } = require('./sources');
const mufadala = require('./mufadala');
const atlas = require('./atlas');

const STATIC_DIR = path.join(__dirname, 'data');
const _cache = {};

function loadStatic(name) {
  if (_cache[name]) return _cache[name];
  try {
    _cache[name] = require(path.join(STATIC_DIR, name + '.json'));
  } catch (e) {
    _cache[name] = { _meta: { status: 'missing' }, items: [] };
  }
  return _cache[name];
}

function getSite() {
  return loadStatic('site');
}

function normalize(s) {
  return (s || '').toString().trim().toLowerCase();
}

function fitScore(major, opts) {
  var score = 0;
  var reasons = [];
  var branch = opts.branch;
  var interests = opts.interests || [];
  var q = normalize(opts.query);

  if (branch) {
    var branches = major.fit && Array.isArray(major.fit.branches) ? major.fit.branches : [];
    if (branches.indexOf(branch) !== -1) {
      score += 35;
      reasons.push('مناسب لفرعك');
    }
  }

  var added = 0;
  interests.forEach(function (word) {
    if (added >= 45) return;
    var w = normalize(word);
    var tags = (major.tags || []).map(normalize);
    if (tags.indexOf(w) !== -1) { score += 15; added += 15; reasons.push('يثير اهتمامك: ' + word); }
  });

  if (q && q.length > 1) {
    var hay = normalize(major.name + ' ' + major.about + ' ' + (major.tags || []).join(' '));
    if (hay.indexOf(q) !== -1) { score += 20; reasons.push('مطابق لكلامك'); }
  }

  return { score: Math.min(100, score), reasons: reasons };
}

function fitLabel(score) {
  if (score >= 80) return 'ملاءمة عالية';
  if (score >= 55) return 'ملاءمة جيدة';
  return 'ملاءمة متوسطة';
}

function searchMajors(opts) {
  var data = loadStatic('majors');
  var items = data.items || data;
  var labs = { science: 'علمي', literary: 'أدبي', commercial: 'تجاري', religious: 'شرعي' };
  var row = items.map(function (m) {
    var f = fitScore(m, opts);
    return {
      name: m.name,
      family: m.family,
      about: m.about,
      skills: m.skills,
      careers: m.careers,
      fit: f.score,
      fitLabel: fitLabel(f.score),
      reasons: f.reasons.slice(0, 3),
      branch: opts.branch ? (labs[opts.branch] || opts.branch) : null
    };
  }).sort(function (a, b) { return b.fit - a.fit; });

  return row.slice(0, 5);
}

function searchUniversities(query) {
  var site = getSite();
  var sysUnis = loadStatic('universities');
  var q = normalize(query);
  var rows = (sysUnis || []).filter(function (u) {
    if (!q) return true;
    return normalize(u.name).indexOf(q) !== -1 || normalize(u.city).indexOf(q) !== -1;
  });
  if (!rows.length) rows = sysUnis;
  return rows.slice(0, 6);
}

/* ---- أقسام قاعدة المعرفة الشاملة (مبنية من محتوى الموقع) ---- */

function kbContact() {
  var c = getSite().site.contact;
  return {
    text: 'تواصل مع مركز الطحان:\n- الأرقام: ' + c.phones.join(' / ') + '\n- واتساب: ' + c.whatsapp + '\n- ' + c.replyHours + '\n- تيليغرام: ' + c.telegram + '\n- إنستغرام: ' + c.instagram + '\n- فيسبوك: ' + c.facebook + '\n- قنوات واتساب: ' + c.mufadalaChannel + '، ' + c.grantsChannel,
    label: 'بيانات التواصل في الموقع'
  };
}

function kbFreeRegistration(message) {
  var low = normalize(message);
  var isTaseh = low.indexOf('تاسع') !== -1;
  var isBac = low.indexOf('بكالوريا') !== -1;
  var lines = ['خدمات التسجيل الحر في مركز الطحان (لائحة انتظار):'];
  if (!isBac || isTaseh) lines.push('- التاسع حرة: التسجيل يبدأ 3/1. لحجز اسمك على لائحة الانتظار ابعت كلمة «تاسع حرة» واتساب، ومنخبرك عند صدور قرار بدء التسجيل وبالورقيات المطلوبة.');
  if (!isTaseh || isBac) lines.push('- البكالوريا الحرة: لحجز اسمك على لائحة الانتظار ابعت كلمة «بكالوريا حرة» واتساب، ومنخبرك عند صدور قرار بدء التسجيل وبالورقيات المطلوبة.');
  lines.push('- واتساب: 0999278956');
  lines.push('- اتصال: 0947627404');
  lines.push('- لتفاصيل التسجيل والورقيات تواصل مع المركز مباشرة؛ لا تخترع ورقيات أو مواعيد غير مذكورة هنا.');
  return { text: lines.join('\n'), label: 'خدمات التسجيل الحر في مركز الطحان' };
}

function kbCalculator(message, profile) {
  var s = getSite();
  var live = mufadala.answer(message || '', profile || {});
  return {
    text: 'حاسبة المفاضلة (شغّالة الآن — بيانات 2026:\n' + live.text + '\n' + s.calculator.howItWorks + '\n' + s.calculator.disclaimer,
    label: live.label
  };
}

function kbVirtualU(message) {
  var v = getSite().virtualU;
  var low = normalize(message);
  var kb = 'الجامعة الافتراضية السورية (دليل مركز الطحان المرجعي):\n' + v.intro.replace('يقدم مركز الطحان دليلاً شاملاً ومرجعياً لها بأقسام: ', '') + '\n';

  var asksCenters = (low.indexOf('مركز') !== -1 || low.indexOf('مراكز') !== -1) && (low.indexOf('تسجيل') !== -1 || low.indexOf('أين') !== -1 || low.indexOf('وين') !== -1 || low.indexOf('العنوان') !== -1 || low.indexOf('الموقع') !== -1 || low.indexOf('بريد') !== -1);

  if (asksCenters) {
    kb += '\nمراكز التسجيل داخل سورية (' + v.centersInside.length + '):\n' + v.centersInside.join('\n') + '\n';
    kb += '\nمراكز التسجيل خارج سورية (' + v.centersOutside.length + '):\n' + v.centersOutside.join('\n') + '\n';
  } else {
    var all = []
      .concat(v.institutes.map(function (p) { return { type: 'معهد', name: p.name, spec: p.specs, extra: p.admission + ' — قسط المقرر ' + p.fee }; }))
      .concat(v.bachelors.map(function (p) { return { type: 'إجازة', name: p.name, spec: p.specs, extra: p.min + ' — قسط المقرر ' + p.fee }; }))
      .concat(v.upgrades.map(function (p) { return { type: 'ترقية', name: p.name, spec: p.specs, extra: p.admission }; }))
      .concat(v.masters.map(function (p) { return { type: 'دراسات عليا', name: p.name, spec: p.specs || 'ماجستير', extra: p.duration + ' — ' + p.admission }; }));
    var hit = all.filter(function (p) {
      return low.length > 2 && (normalize(p.name).indexOf(low) !== -1 || low.indexOf(normalize(p.name).slice(0, 14)) !== -1 || (p.code && low.indexOf(normalize(p.code)) !== -1));
    });
    if (hit.length) {
      kb += '\nنتيجة بحثك:\n' + hit.map(function (p) { return '- ' + p.type + ': ' + p.name + ' — ' + p.spec + ' — ' + p.extra; }).join('\n') + '\n';
      kb += '\nالبقية هنا في دليل الجامعة الافتراضية. وإذا أردت مركز تسجيل قريب منك قل "مراكز تسجيل".';
    } else {
      kb += '\nالمعاهد (6):\n' + v.institutes.map(function (p) { return '- ' + p.name + ' (' + p.specs + ') — ' + p.admission + ' — قسط المقرر ' + p.fee; }).join('\n') + '\n';
      kb += '\nالإجازات (10):\n' + v.bachelors.map(function (p) { return '- ' + p.name + ' (' + p.specs + ') — شروط ' + p.min + ' — قسط المقرر ' + p.fee; }).join('\n') + '\n';
      kb += '\nالترقيات (4):\n' + v.upgrades.map(function (p) { return '- ' + p.name + ' (' + p.specs + ') — ' + p.admission; }).join('\n') + '\n';
      kb += '\nالدراسات العليا (17):\n' + v.masters.map(function (p) { return '- ' + p.name + ' (' + p.code + ') — ' + p.duration + ' — ' + p.admission; }).join('\n') + '\n';
      kb += '\n' + v.feesNote;
    }
  }
  return { text: kb, label: 'دليل الجامعة الافتراضية في الموقع' };
}

function kbOpenEdu() {
  var o = getSite().openEducation;
  return {
    text: 'التعليم المفتوح في سوريا:\n' + o.about + '\n' + o.mode + '\nالرسوم: ' + o.fees + '\n' + o.registration +
      '\nالتخصصات المتاحة (' + o.specializations.length + '):\n- ' + o.specializations.join('\n- ') +
      '\nالجامعات المشاركة (7): ' + o.universities.join('، '),
    label: 'قسم التعليم المفتوح'
  };
}

function kbFreeCourses(message) {
  var f = getSite().freeCourses;
  var low = normalize(message);
  var catMap = { english: 'لغة انكليزي', code: 'برمجة', lang: 'لغات', market: 'تسويق', medical: 'طب', tools: 'خدمات' };
  var wanted = null;
  for (var k in catMap) {
    if (low.indexOf(normalize(catMap[k])) !== -1) { wanted = k; break; }
  }
  var rows = wanted
    ? f.courses.filter(function (c) { return catMap[wanted] === 'لغات' ? c.cat === 'لغات أخرى' : catMap[wanted] === 'طب' ? c.cat === 'طب وصحة' : c.cat.indexOf(catMap[wanted]) !== -1; })
    : f.courses;
  var kb = 'الدورات المجانية في الموقع: ' + f.counters.courses + ' دورة/مساراً، ' + f.counters.fields + ' مجالات، تكلفة 0 (مجاني بالكامل).\nالمجالات: ' + f.categories.map(function (c) { return c.label + ' (' + c.count + ')'; }).join('، ') + '\n';
  if (wanted) kb += '\nدورات مجال ' + (f.categories.find(function (c) { return c.id === wanted; }) || {}).label + ':\n';
  else kb += '\nالدورات:\n';
  kb += rows.map(function (c) { return '- ' + c.title + ' (من ' + c.platform + ') — ' + c.desc; }).join('\n');
  return { text: kb, label: 'قسم الدورات المجانية' };
}

function kbEnglish() {
  var e = getSite().english;
  var kb = e.intro + '\n\nالاختبار السريع: ' + e.quickTest.desc + '\nالمهارات: ' + e.quickTest.categories.join('، ') + '\n';
  kb += '\nتوزيع المستويات حسب عدد الإجابات الصحيحة من 20:\n' + e.cefrBands.map(function (b) { return '- ' + b.band + ' (' + b.range + ') — ' + b.desc; }).join('\n') + '\n';
  kb += '\nمسارات التعلّم: ' + e.paths.join('\n- ');
  return { text: kb, label: 'قسم تعلم الإنكليزية' };
}

function kbFaq() {
  var f = getSite().faq;
  return { text: 'أسئلة شائعة (' + f.length + '):\n' + f.map(function (x) { return '- ' + x.icon + ' ' + x.q + '\n  ' + x.a; }).join('\n'), label: 'صفحة الأسئلة الشائعة' };
}

function kbAdmission(message, profile) {
  var s = getSite();
  var live = mufadala.answer(message || '', profile || {});
  return {
    text: 'أنظمة المفاضلة في سوريا:\n' + s.mufadalaGeneral.whatIs + '\nالمسارات: ' + s.mufadalaGeneral.types.join('، ') + '\n' + s.mufadalaGeneral.updates2026 +
      '\nأرقام 2026 المتوفرة في قاعدة المعرفة (من الحاسبة نفسها):\n' + live.text,
    label: live.label
  };
}

function kbNews() {
  var s = getSite();
  var st = mufadala.stats();
  return {
    text: 'آخر مستجدات المفاضلة: ' + s.mufadalaGeneral.updates2026 +
      '\nجدول الأرقام المنشور في الموقع: ' + st.rows + ' صف قبول لـ' + st.governorates + ' محافظة و' + st.majors + ' تخصص، موزعة ' + st.branches.map(function (b) { return b.name + ' ' + b.count; }).join(' / ') + '.' +
      '\nما زلت لا تُخترع أخبار أو مواعيد غير موجودة في هذه الصفحة؛ الأرقام المؤكدة هي أرقام الحاسبة فقط.',
    label: 'نشرات القبول + أرقام الحاسبة 2026'
  };
}

function kbAtlas(message, opts) {
  return atlas.kbAtlas(message, opts);
}

function kbStudyHelp() {
  return {
    text: 'نصائح دراسية عامة (إرشاد وليست بيانات رسمية):\n- نظّم وقتك بتقسيم المواد إلى جلسات قصيرة مع مراجعات دورية.\n- للبكالوريا: خصص وقتاً للتمارين والنماذج السابقة أولاً بأول.\n- استخدم الملخصات وقيّد ملاحظاتك الخاصة بكل مادة.\n- لا تهمل الراحة والنوم الكافي؛ المواظبة أنفع من المذاكرة المكثفة اللحظية.',
    label: 'نصائح دراسية من المركز'
  };
}

function kbScholarship() {
  var sch = loadStatic('scholarships');
  var s = getSite();
  if (sch.items && sch.items.length) {
    return { text: 'منح متوفرة في قاعدة المنح:\n' + JSON.stringify(sch.items.slice(0, 5)), label: 'قاعدة المنح' };
  }
  return {
    text: 'قاعدة المنح حالياً غير محشوة ببيانات محددة. عند السؤال: صرّح بذلك، وأشر إلى أن المعدل المرتفع (فوق 80%) يمنح أولوية في المنح الممولة، ويمكن الانضمام إلى ' + s.site.contact.grantsChannel + ' لاستلام الإعلانات، والتحقق من المصادر الرسمية عند صدورها.',
    label: 'قاعدة المنح (فارغة حالياً)'
  };
}

function kbTechnicalInstitutes() {
  var inst = loadStatic('institutes');
  var t = inst.totals || {};
  if (t.totalInstitutes && inst.newInstitutes2026 && inst.reopened2026) {
    var items = inst.newInstitutes2026.map(function (x) { return x.name + ' (' + x.owner + ' — ' + x.city + ')'; });
    var reopened = inst.reopened2026.map(function (x) { return x.name + ' (' + x.owner + ' — ' + x.city + ')'; });
    var kb = 'أحدث إعلانات وزارة التعليم العالي والبحث العلمي — المجلس الأعلى للتعليم التقاني (مصدر موثّق):\n';
    kb += '1) الأرقام العامة حتى 2025-2026: ' + t.totalInstitutes + ' معهداً تقانياً و' + t.appliedColleges + ' كليات تطبيقية، منها ' + t.active + ' معهداً مفعّلاً، مع ' + t.new + ' معاهد جديدة و' + t.reopened + ' معاهد أعيد فتحها.\n';
    kb += '2) إحداث جديد (أبرز): ' + items.join('، ') + '\n';
    kb += '3) إعادة فتح (أبرز): ' + reopened.join('، ') + '\n';
    kb += '4) قرارات 2026/2027 الأساسية: ' + (inst.decisions2026 || []).map(function (d) { return d.title + ' (' + d.detail + ')'; }).join('؛ ') + '\n';
    kb += '5) الرسوم الموحدة لجميع المعاهد: العام ' + inst.fees2026.regular + '، الموازي ' + inst.fees2026.parallel + '، العرب والأجانب ' + inst.fees2026.foreign + '.\n';
    kb += '6) دمج: ' + inst.merger.title + '.\n';
    var dist = (inst.cityDistribution || []).map(function (c) { return c[0] + ' ' + c[1]; }).join('، ');
    kb += '7) التوزيع الجغرافي للمعاهد: ' + dist + '.\n';
    kb += 'تنبيه: هذه الإعلانات لا تتضمن نسب القطع الرسمية؛ يحتاج ذلك تحققاً من موقع التوجيه أو الأقسام.\n';
    return { text: kb, label: 'نشرات وزارة التعليم العالي (2025-2026)' };
  }
  return { text: 'لا توجد بيانات مخزنة عن المعاهد التقانية في قاعدة المعرفة المحلية حالياً.\n', label: 'لا بيانات (صراحة)' };
}

function knowledge(intent, opts) {
  var kbText = '';
  var sources = [];
  var label = null;
  var message = (opts && opts.message) || '';
  var profile = (opts && opts.profile) || {};

  function add(kb) {
    if (!kb || !kb.text) return;
    kbText += kb.text + '\n';
    if (kb.label) {
      label = kb.label;
      sources.push(makeSource(kb.label, null, 'kb', (getSite()._meta || {}).issued || null));
    }
  }

  if (intent === 'MAJOR_SELECTION') {
    var majors = searchMajors({
      branch: profile.certType || null,
      interests: profile.interests || [],
      query: message
    });
    if (majors.length) {
      kbText += 'تخصصات مقترحة (تقدير إرشادي مبني على ملف الطالب):\n';
      majors.forEach(function (m, i) {
        kbText += (i + 1) + '. ' + m.name + ' — ' + m.fitLabel + ' (' + m.fit + '/100). ' + m.about + ' وظائف: ' + (m.careers || []).join('، ') + '\n';
      });
      label = 'قاعدة تخصصاتنا (إرشادي)';
      sources.push(makeSource(label, null, 'kb', null));
    }
    add(kbAtlas(message, { brief: true }));
  }

  if (intent === 'ATLAS') add(kbAtlas(message));

  if (intent === 'TECHNICAL_INSTITUTES') add(kbTechnicalInstitutes());
  if (intent === 'FREE_REGISTRATION') add(kbFreeRegistration(message));
  if (intent === 'CONTACT') add(kbContact());
  if (intent === 'CALCULATOR') add(kbCalculator(message, profile));
  if (intent === 'GUIDE_QUIZ') {
    var g = getSite();
    var comp = g.tools.compass;
    add({ text: comp.desc + ' يمكن فتحه من قسم اختبار البوصلة بالموقع.', label: 'اختبار البوصلة' });
  }
  if (intent === 'VIRTUAL_U' || (intent === 'UNIVERSITY' && normalize(message).indexOf('افتراضية') !== -1)) add(kbVirtualU(message));
  if (intent === 'OPEN_EDU') add(kbOpenEdu());
  if (intent === 'FREE_COURSES') add(kbFreeCourses(message));
  if (intent === 'ENGLISH') add(kbEnglish());
  if (intent === 'FAQ') add(kbFaq());
  if (intent === 'ADMISSION_AND_PREFERENCE') add(kbAdmission(message, profile));
  if (intent === 'NEWS') add(kbNews());
  if (intent === 'STUDY_HELP') add(kbStudyHelp());
  if (intent === 'SCHOLARSHIP') add(kbScholarship());

  if (intent === 'UNIVERSITY' && kbText.indexOf('الجامعة الافتراضية') === -1) {
    var unis = searchUniversities(message);
    if (unis.length) {
      kbText += 'جامعات في قاعدة بياناتنا: ' + unis.map(function (u) { return u.name + ' (' + u.city + ')'; }).join('، ') + '\n';
      if (!sources.length) {
        label = 'قاعدة الجامعات';
        sources.push(makeSource(label, null, 'kb', null));
      }
    }
  }

  if (!kbText.length) kbText = 'لا توجد بيانات مرجعية لهذا السؤال.\n';

  return { kb: kbText.slice(0, 4200), sources: sources };
}

module.exports = { knowledge: knowledge, searchUniversities: searchUniversities, searchMajors: searchMajors, loadStatic: loadStatic };