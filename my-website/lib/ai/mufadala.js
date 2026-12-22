'use strict';

/*
 * مساعد المفاضلة — يقرأ mufadala-2026-data.js مباشرةً ويجيب بأرقام حقيقية.
 * الصيغة في الملف: [الفرع, المحافظة, الاختصاص, الحد الأدنى العام, الحد الأدنى الموازي]
 *   الحد الأدنى = 0  ⇦ لا حد أدنى (مفتوح لجميع المتقدمين)
 *   الحد الموازي = -1 ⇦ غير متاح في التعليم الموازي
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'mufadala-2026-data.js');

const BRANCH_IDS = { 'علمي': 'science', 'أدبي': 'literary', 'تجاري': 'commercial', 'شرعي': 'religious', 'صناعي': 'industrial', 'فنون': 'arts' };

/* كلمات يستخدمها الطالب بدل الاسم الرسمي للتخصص */
const ALIASES = {
  'طبابة': ['المعهد التقاني الطبي', 'الطب البيطري', 'الهندسة الطبية'],
  'الطبابة': ['المعهد التقاني الطبي', 'الطب البيطري', 'الهندسة الطبية'],
  'طب بشري': ['المعهد التقاني الطبي', 'الهندسة الطبية'],
  'طبيب': ['المعهد التقاني الطبي', 'الطب البيطري'],
  'حاسوب': ['هندسة الحواسيب', 'الهندسة المعلوماتية', 'الكلية التطبيقية'],
  'كمبيوتر': ['هندسة الحواسيب', 'الهندسة المعلوماتية'],
  'برمجة': ['الهندسة المعلوماتية'],
  'انكليزي': ['اللغة الإنكليزية'],
  'انكليزية': ['اللغة الإنكليزية'],
  'انكليش': ['اللغة الإنكليزية'],
  'فرنساوي': ['اللغة الفرنسية'],
  'قانون': ['المعهد التقاني القانوني', 'الشريعة'],
  'اسلامية': ['الشريعة'],
  'اسلاميه': ['الشريعة'],
  'ادارة اعمال': ['العلوم الإنسانية والإدارية'],
  'محاسبة': ['المحاسبة', 'العلوم الإنسانية والإدارية'],
  'اقتصاد': ['الاقتصاد', 'العلوم الإنسانية والإدارية'],
  'رياضيات': ['الرياضيات'],
  'فيزياء': ['الفيزياء'],
  'كيميا': ['الكيمياء'],
  'احياء': ['الأحياء'],
  'طب الأسنان': ['طب أسنان'],
  'اسنان': ['طب أسنان'],
  'تمريض': ['تمريض'],
  'صيدلة': ['صيدلة']
};

let _db = null;

function normalizeAr(s) {
  return (s || '')
    .toString()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A')
    .replace(/[^\u0621-\u064A0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/* اسم مختصر للاختصاص: يحذف القوس والتعليق بعد الشرطة ليبقى الاسم الأساسي */
function matchKey(name) {
  var s = String(name || '');
  s = s.split('—')[0];
  s = s.replace(/\([^)]*\)/g, ' ');
  s = s.replace(/\[[^\]]*\]/g, ' ');
  return normalizeAr(s).replace(/\s+/g, ' ').trim();
}

function readRows() {
  /* 1) المصدر المُولَّد كـ JSON — يُضمَّن دائماً داخل حزمة Vercel */
  try {
    var json = require('./data/mufadala-2026.json');
    if (Array.isArray(json) && json.length) return json;
  } catch (e) { /* غير موجود — نكمل بالمصدر */ }

  /* 2) قراءة الملف الأصلي مباشرة (تطوير محلي) */
  var raw = fs.readFileSync(DATA_FILE, 'utf8');
  var m = raw.match(/window\.MUFADALA_2026_ROWS\s*=\s*\[/);
  if (!m) return [];
  var lit = raw.slice(raw.indexOf('[', m.index), raw.lastIndexOf(']') + 1);
  lit = lit.replace(/\/\/[^\n\r]*/g, '').replace(/,(\s*])/g, '$1');
  return JSON.parse(lit) || [];
}

function load() {
  if (_db) return _db;
  var rows = [];
  try {
    rows = readRows();
  } catch (e) {
    rows = [];
  }

  var branchCounts = {};
  var govSet = {};
  var keyToNames = {};
  var parallelMissing = 0;

  rows.forEach(function (r) {
    if (!Array.isArray(r) || r.length < 5) return;
    branchCounts[r[0]] = (branchCounts[r[0]] || 0) + 1;
    govSet[r[1]] = true;
    var k = matchKey(r[2]);
    if (!k) return;
    if (!keyToNames[k]) keyToNames[k] = [];
    if (keyToNames[k].indexOf(r[2]) === -1) keyToNames[k].push(r[2]);
    if (r[4] === -1) parallelMissing++;
  });

  var keys = Object.keys(keyToNames).sort(function (a, b) { return a.localeCompare(b, 'ar'); });

  _db = {
    rows: rows,
    branches: Object.keys(branchCounts).sort(function (a, b) { return (branchCounts[b] || 0) - (branchCounts[a] || 0); }),
    branchCounts: branchCounts,
    governorates: Object.keys(govSet).sort(function (a, b) { return a.localeCompare(b, 'ar'); }),
    keys: keys,
    keyToNames: keyToNames,
    majorsCount: keys.length,
    namesCount: Object.keys(keyToNames).reduce(function (a, k) { return a + keyToNames[k].length; }, 0),
    parallelMissing: parallelMissing,
    ok: rows.length > 0
  };
  return _db;
}

function minOf(row, mode) {
  var v = mode === 'p' ? row[4] : row[3];
  return v === -1 ? null : v;
}

function isAvailable(row, mode) {
  return minOf(row, mode) !== null;
}

function fmtMin(row, mode) {
  var v = minOf(row, mode);
  if (v === null) return 'غير متاح في الموازي';
  if (v === 0) return 'مفتوح (بدون حد أدنى)';
  return v + '%';
}

/* ---------- استخراج عناصر السؤال ---------- */

function detectBranch(message, profile) {
  var t = ' ' + normalizeAr(message) + ' ';
  for (var b in BRANCH_IDS) {
    if (t.indexOf(' ' + normalizeAr(b) + ' ') !== -1) return b;
  }
  if (profile && profile.certType) {
    for (var b2 in BRANCH_IDS) {
      if (BRANCH_IDS[b2] === profile.certType) return b2;
    }
  }
  return null;
}

function detectGovernorate(message) {
  var db = load();
  var t = normalizeAr(message);
  var hit = null;
  db.governorates.forEach(function (g) {
    var gn = normalizeAr(g);
    if (!gn) return;
    if (t.indexOf(gn) !== -1 && (!hit || gn.length > hit.len)) hit = { name: g, len: gn.length };
  });
  return hit ? hit.name : null;
}

function detectMode(message) {
  var t = normalizeAr(message);
  if (t.indexOf('موازي') !== -1 || t.indexOf('موازى') !== -1 || t.indexOf('تعليم مواز') !== -1) return 'p';
  return 'g';
}

function detectAvg(message, profile) {
  var m = (message || '').match(/(\d{1,3}(?:\.\d+)?)\s*(?:%|٪)?/);
  if (m) {
    var v = parseFloat(m[1]);
    if (!isNaN(v) && v >= 30 && v <= 100) return v;
  }
  if (profile && typeof profile.avg === 'number' && profile.avg >= 30 && profile.avg <= 100) return profile.avg;
  return null;
}

var STOP = ['هل', 'ما', 'هو', 'هي', 'هم', 'كم', 'الحد', 'الحدود', 'الادنى', 'الادن', 'ادنى', 'ينفع', 'يناسب',
  'اكمل', 'يدخل', 'اقبل', 'معدل', 'معدلي', 'نسبة', 'مفاضلة', 'مفاضله', 'حساب', 'حاسبه', 'فرع', 'الفرع',
  'نوع', 'القبول', 'عام', 'موازي', 'تعليم', 'محافظة', 'المحافظة', 'محافظات', 'المحافظات', 'متاح', 'متاحة',
  'تخصص', 'التخصص', 'اختصاص', 'الاختصاص', 'تخصصات', 'التخصصات', 'شو', 'ايش', 'وين', 'كيف', 'ليش',
  'بدي', 'بدك', 'عندي', 'انا', 'انما', 'ممكن', 'رجاء', 'لو', 'بس', 'او', 'اريد', 'ابي', 'ابغى', 'يعني',
  'يعطيك', 'شكرا', 'بال', 'جدا', 'اكثر', 'اقل', 'عالي', 'منخفض', 'جميع', 'كل', 'الكل', 'يوجد', 'في', 'من',
  'الى', 'عن', 'عند', 'مع', 'او', 'ثم', 'بعد', 'قبل', 'ليس', 'غير', 'بين', 'حول', 'حسب', '，在这里'];

function stripDef(s) {
  return String(s || '').replace(/^(وال|لل|فال|ب|لل|ال|و)/, '');
}

function detectMajorCandidates(message) {
  var db = load();
  var t = normalizeAr(message);
  if (!t) return [];

  // 1) مطابقة الاسم الأساسي كاملاً — الأطول مطابقة داخل النص
  var best = null;
  db.keys.forEach(function (k) {
    if (k.length < 4) return;
    if (t.indexOf(k) !== -1 && (!best || k.length > best.key.length)) best = { key: k, len: k.length };
  });
  if (best) return [{ key: best.key, approx: false }];

  var tokens = t.split(' ').map(stripDef).filter(function (w) { return w.length >= 4 && STOP.indexOf(w) === -1; });
  var out = [];

  // 2) مطابقة كلمتين متتاليتين (أدق من كلمة واحدة)
  for (var i = 0; i < tokens.length - 1; i++) {
    var pair = tokens[i] + ' ' + tokens[i + 1];
    for (var kk = 0; kk < db.keys.length; kk++) {
      var kp = db.keys[kk].split(' ').map(stripDef).join(' ');
      if (kp === pair) out.push({ key: db.keys[kk], approx: true });
    }
  }
  if (out.length) return dedupeCandidates(out);

  // 3) مطابقة كلمة مميزة — نختار أقصر مفتاح (الأدق)
  var tokenBest = null;
  tokens.forEach(function (w) {
    db.keys.forEach(function (k) {
      var parts = k.split(' ').map(stripDef);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var hit = p.length >= 4 && (p === w || (w.length >= 5 && p.indexOf(w) === 0) || (p.length >= 6 && w.indexOf(p) === 0));
        if (!hit) continue;
        var better = !tokenBest || w.length > tokenBest.len || (w.length === tokenBest.len && k.length < tokenBest.key.length);
        if (better) tokenBest = { key: k, len: w.length, approx: true };
      }
    });
  });
  if (tokenBest) out.push(tokenBest);

  // 4) قاموس مرادفات الطالب — كل المرادفات المطابقة، مرتبة حسب ترتيب القاموس
  Object.keys(ALIASES).forEach(function (a) {
    var an = normalizeAr(a);
    if (!an || t.indexOf(an) === -1) return;
    var added = false;
    ALIASES[a].forEach(function (word) {
      var wn = normalizeAr(word);
      db.keys.forEach(function (k) {
        if (added) return;
        if (k.indexOf(wn) !== -1) { out.push({ key: k, approx: true, alias: a }); added = true; }
      });
    });
  });

  out.sort(function (x, y) { return x.key.length - y.key.length; });
  return dedupeCandidates(out);
}

function dedupeCandidates(list) {
  var seen = {};
  var out = [];
  list.forEach(function (c) {
    if (seen[c.key]) return;
    seen[c.key] = true;
    out.push(c);
  });
  return out;
}

function detect(message, profile) {
  var cands = detectMajorCandidates(message);
  return {
    branch: detectBranch(message, profile),
    governorate: detectGovernorate(message),
    mode: detectMode(message),
    candidates: cands,
    majorKey: cands.length ? cands[0].key : null,
    majorApprox: !!(cands.length && cands[0].approx),
    majorNames: cands.length ? (load().keyToNames[cands[0].key] || []) : [],
    avg: detectAvg(message, profile)
  };
}

function pickCandidate(q) {
  var db = load();
  var cands = q.candidates || [];
  for (var i = 0; i < cands.length; i++) {
    var probe = { branch: q.branch, governorate: q.governorate, majorNames: db.keyToNames[cands[i].key] || [] };
    if (rowsFor(probe).length) {
      q.majorKey = cands[i].key;
      q.majorNames = probe.majorNames;
      q.majorApprox = !!cands[i].approx;
      return true;
    }
  }
  if (cands.length) {
    q.majorKey = cands[0].key;
    q.majorNames = db.keyToNames[cands[0].key] || [];
    q.majorApprox = !!cands[0].approx;
  }
  return false;
}

/* ---------- بناء الإجابة ---------- */

function overview() {
  var db = load();
  if (!db.ok) return 'قاعدة بيانات مفاضلة 2026 غير متاحة حالياً.';
  var bc = db.branches.map(function (b) { return b + ' (' + db.branchCounts[b] + ' صف)'; }).join('، ');
  return 'حاسبة مفاضلة 2026 في الموقع شغّالة الآن (ليست معطّلة).\n' +
    'حجم البيانات: ' + db.rows.length + ' صف قبول، تغطي ' + db.governorates.length + ' محافظة/منطقة و' + db.namesCount + ' تخصص بصيغة ' + db.majorsCount + '.\n' +
    'توزيع الصفوف حسب الفرع: ' + bc + '.\n' +
    'المحافظات (' + db.governorates.length + '): ' + db.governorates.slice(0, 22).join('، ') + '، وغيرها.' + '.\n' +
    'دلالات الأرقام: الحد الأدنى 0 يعني مفتوح بلا حد أدنى؛ والقيمة -1 تعني أن الاختصاص غير متاح في التعليم الموازي (' + db.parallelMissing + ' صف).';
}

function rowsFor(q) {
  var db = load();
  var names = q.majorNames || [];
  return db.rows.filter(function (r) {
    if (q.branch && r[0] !== q.branch) return false;
    if (q.governorate && r[1] !== q.governorate) return false;
    if (names.length && names.indexOf(r[2]) === -1) return false;
    return true;
  });
}

function majorLabel(q) {
  var names = q.majorNames || [];
  return names.length > 1 ? '«' + names[0] + '» (و' + (names.length - 1) + ' صيغة مشابهة)' : '«' + (names[0] || '') + '»';
}

function statsRange(rows, mode) {
  var vals = rows.map(function (r) { return minOf(r, mode); }).filter(function (v) { return v !== null; });
  if (!vals.length) return null;
  var sum = 0;
  vals.forEach(function (v) { sum += v; });
  return {
    n: vals.length,
    min: Math.min.apply(null, vals),
    max: Math.max.apply(null, vals),
    avg: Math.round((sum / vals.length) * 10) / 10,
    open: vals.filter(function (v) { return v === 0; }).length
  };
}

function answer(message, profile) {
  var db = load();
  if (!db.ok) return { text: 'قاعدة بيانات مفاضلة 2026 غير متاحة في الخادم حالياً.', label: 'قاعدة مفاضلة 2026 (غير متاحة)' };

  var q = detect(message, profile || {});
  if (q.candidates && q.candidates.length) pickCandidate(q);
  var modeName = q.mode === 'p' ? 'الموازي' : 'العام';
  var scope = (q.branch ? 'فرع ' + q.branch + '، ' : '') + (q.governorate ? 'محافظة ' + q.governorate + '، ' : '');
  var out = [];

  if (q.majorKey) {
    var rows = rowsFor(q);
    if (!rows.length) {
      return { text: 'ما لقيت صفوف للاختصاص ' + majorLabel(q) + ' ' + scope + 'في بيانات مفاضلة 2026.\n' + overview(), label: 'قاعدة مفاضلة 2026' };
    }
    if (q.majorApprox) {
      out.push('ملاحظة: ما لقيت اسم التخصص حرفياً في كلامك، فبحثت على أقرب اختصاص موجود بالبيانات 2026:');
    }
    out.push('الاختصاص ' + majorLabel(q) + (scope ? ' — ' + scope.replace(/، $/, '') : '') + ':');
    var g = rows.filter(function (r) { return isAvailable(r, 'g'); });
    var p = rows.filter(function (r) { return isAvailable(r, 'p'); });
    var rg = statsRange(g, 'g');
    var rp = statsRange(p, 'p');
    if (rg) out.push('- القبول العام: ' + rg.n + ' صف، الأدنى ' + rg.min + '% والأعلى ' + rg.max + '% (المتوسط ' + rg.avg + '%)' + (rg.open ? '، منها ' + rg.open + ' صف مفتوح بلا حد أدنى' : '') + '.');
    if (rp) out.push('- القبول الموازي: ' + rp.n + ' صف، الأدنى ' + rp.min + '% والأعلى ' + rp.max + '% (المتوسط ' + rp.avg + '%)' + (rp.open ? '، منها ' + rp.open + ' صف مفتوح' : '') + '.');
    if (!rg && !rp) out.push('- غير متاح في الفرع المطلوب بهذه البيانات.');
    var seen = {};
    rows.forEach(function (r) {
      var line = r[1] + '|فرع ' + r[0] + '|' + fmtMin(r, 'g') + '|' + fmtMin(r, 'p');
      if (seen[line]) return;
      seen[line] = true;
      if (out.length < 26) out.push('- ' + r[1] + ' — فرع ' + r[0] + ' — عام: ' + fmtMin(r, 'g') + '، موازي: ' + fmtMin(r, 'p') + '.');
    });
    return { text: out.join('\n') + '\n' + overview(), label: 'قاعدة مفاضلة 2026' };
  }

  var pool = rowsFor(q).filter(function (r) { return isAvailable(r, q.mode); });

  if (q.governorate || q.branch) {
    if (!pool.length) {
      return {
        text: 'ما في صفوف بنوع القبول ' + modeName + ' لـ' + (scope || 'الفرع والمحافظة ') + 'في بيانات مفاضلة 2026.\n' + overview(),
        label: 'قاعدة مفاضلة 2026'
      };
    }
    var openN = pool.filter(function (r) { return minOf(r, q.mode) === 0; }).length;
    out.push((scope || 'كل الفروع — ') + 'القبول ' + modeName + ': ' + pool.length + ' صف، منها ' + openN + ' صف مفتوح بلا حد أدنى.');
    if (q.avg) {
      var fit = pool.filter(function (r) { var v = minOf(r, q.mode); return v === 0 || v <= q.avg; });
      out.push('بمعدّل ' + q.avg + '%: ' + fit.length + ' صف من ' + pool.length + ' يستوفي الحد الأدنى.');
      if (fit.length) {
        out.push('أعلى التخصصات التي تصلك (%):');
        fit.slice().sort(function (a, b) { return minOf(b, q.mode) - minOf(a, q.mode); }).slice(0, 8).forEach(function (r) {
          out.push('- ' + r[2] + ' (' + r[1] + ') — الحد الأدنى ' + fmtMin(r, q.mode) + '.');
        });
      } else {
        out.push('لا يوجد صف واحد يفتح خطّ الأدنى عند هذا المعدّل في النطاق المطلوب.');
      }
    } else {
      var lows = pool.filter(function (r) { return minOf(r, q.mode) > 0; })
        .sort(function (a, b) { return minOf(a, q.mode) - minOf(b, q.mode); });
      if (lows.length) {
        out.push('أقل التخصصات حداً أدنى (بدون حد أدنى تُحسب ضمن الـ' + openN + ' صف المفتوح):');
        lows.slice(0, 8).forEach(function (r) {
          out.push('- ' + r[2] + ' (' + r[1] + ') — الحد الأدنى ' + minOf(r, q.mode) + '%.');
        });
      }
    }
    return { text: out.join('\n') + '\n' + overview(), label: 'قاعدة مفاضلة 2026' };
  }

  return { text: overview(), label: 'قاعدة مفاضلة 2026' };
}

function stats() {
  var db = load();
  return {
    ok: db.ok,
    rows: db.rows.length,
    governorates: db.governorates.length,
    majors: db.majorsCount,
    branches: db.branches.map(function (b) { return { name: b, count: db.branchCounts[b] }; }),
    parallelMissing: db.parallelMissing
  };
}

module.exports = { load: load, detect: detect, answer: answer, stats: stats, normalizeAr: normalizeAr, matchKey: matchKey };