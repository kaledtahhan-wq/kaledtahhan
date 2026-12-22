'use strict';
/*
 * جسر المساعد الذكي إلى "موسوعة الاختصاصات".
 *
 * المصدر الوحيد للحقيقة هو atlas-data.js في جذر المشروع. نقرأ نسخة JSON
 * (lib/ai/data/atlas.json) وُلِّدت منه بـ scripts/build-atlas-data.mjs ليضمن
 * تضمينها داخل حزمة Vercel، مع قراءة الملف الأصلي كخطة بديلة في التطوير المحلي.
 */
const fs = require('fs');
const path = require('path');
const { normAr } = require('./intent');

const SOURCE_FILE = path.join(__dirname, '..', '..', 'atlas-data.js');

/* كلمات عامة لا تصلح لتحديد تخصص بمفردها */
const GENERIC_TOKENS = [
  'طبيه', 'عامه', 'اساسيه', 'رئيسيه', 'مشابهه', 'الدراسيه', 'الوظيفيه',
  'المهنيه', 'الفرعيه', 'متقدمه', 'عليا', 'الحاسوب', 'التقنيه', 'الحديثه',
  'التطبيقيه', 'الاساسيات', 'المكونات', 'المجالات', 'التخصصات', 'الدراسه'
];

let _tree = null;
let _index = null;

function loadTree() {
  if (_tree) return _tree;
  try {
    const json = require('./data/atlas.json');
    if (json && Array.isArray(json.children) && json.children.length) { _tree = json; return _tree; }
  } catch (e) { /* غير موجود — نقرأ المصدر الأصلي */ }
  try {
    const vm = require('vm');
    const src = fs.readFileSync(SOURCE_FILE, 'utf8').replace(/^\uFEFF/, '');
    const box = {};
    vm.createContext(box);
    vm.runInContext(src + '\n;this.__ATLAS = treeData;', box);
    if (box.__ATLAS && Array.isArray(box.__ATLAS.children)) { _tree = box.__ATLAS; return _tree; }
  } catch (e) { /* تجاهل: نرجع شجرة فارغة */ }
  _tree = { title: 'موسوعة الاختصاصات', children: [] };
  return _tree;
}

const s = (x) => (typeof x === 'string' ? x.trim() : '');

function buildIndex() {
  if (_index) return _index;
  const tree = loadTree();
  const majors = [];
  (tree.children || []).forEach(function (college) {
    (college.children || []).forEach(function (major) {
      majors.push({
        college: s(college.title),
        collegeIcon: s(college.icon),
        title: s(major.title),
        icon: s(major.icon),
        color: s(major.color),
        sections: (major.children || []).map(function (sec) {
          return {
            title: s(sec.title),
            items: (Array.isArray(sec.children) ? sec.children : []).map(s).filter(Boolean)
          };
        })
      });
    });
  });
  _index = { tree: tree, majors: majors, tokens: tokenIndex(majors) };
  return _index;
}

function tokens(text) {
  return normAr(text).split(' ').filter(Boolean);
}

/* إزالة "ال" التعريف من بداية الكلمة لتوحيد المطابقة */
function stripAl(w) {
  return w.length > 3 && w.slice(0, 2) === 'ال' ? w.slice(2) : w;
}

function keysOf(title) {
  const clean = title.replace(/\([^)]*\)/g, ' ').replace(/\//g, ' ');
  return { full: normAr(clean), loose: tokens(clean).map(stripAl).join(' ') };
}

/* فهرس الكلمات المميّزة: كلمة ← تخصص وحيد يحملها */
function tokenIndex(majors) {
  const map = {};
  majors.forEach(function (m) {
    const seen = {};
    tokens(m.title).map(stripAl).forEach(function (w) {
      if (seen[w] || w.length < 5 || GENERIC_TOKENS.indexOf(w) !== -1) return;
      seen[w] = true;
      if (map[w] === undefined) map[w] = m;
      else if (map[w] !== m) map[w] = null; // ليست مميّزة
    });
  });
  return map;
}

function stats() {
  const idx = buildIndex();
  let sections = 0;
  idx.majors.forEach(function (m) { sections += m.sections.length; });
  return { colleges: (idx.tree.children || []).length, majors: idx.majors.length, sections: sections };
}

function allMajors() {
  return buildIndex().majors;
}

function colleges() {
  return (loadTree().children || []).map(function (c) {
    return { title: s(c.title), icon: s(c.icon), majors: (c.children || []).map(function (m) { return s(m.title); }) };
  });
}

/* أقرب تخصص مذكور في نص السؤال (أو null) */
function findMajor(message) {
  const idx = buildIndex();
  const t = ' ' + normAr(message) + ' ';
  const words = tokens(message);
  const wordSet = {};
  words.forEach(function (w) { wordSet[w] = true; wordSet[stripAl(w)] = true; });

  let best = null;
  idx.majors.forEach(function (m) {
    const k = keysOf(m.title);
    let score = 0;
    if (k.full && t.indexOf(' ' + k.full + ' ') !== -1) score = 100;
    else if (k.loose && t.indexOf(' ' + k.loose + ' ') !== -1) score = 95;
    else {
      const kt = k.loose.split(' ').filter(Boolean);
      if (kt.length >= 2) {
        const hit = kt.filter(function (w) { return wordSet[w] === true; }).length;
        if (hit === kt.length) score = 70;
      } else if (kt.length === 1 && wordSet[kt[0]] === true) {
        score = 60;
      }
      if (!score) {
        /* كلمة مميّزة واحدة تكفي للتعرف على التخصص */
        const uniq = kt.filter(function (w) { return idx.tokens[w] === m && wordSet[w] === true; }).length;
        if (uniq) score = 65;
      }
    }
    if (score > 0) {
      score += Math.min(4, k.full.split(' ').length);
      if (!best || score > best.score) best = { score: score, major: m };
    }
  });

  return best && best.score >= 60 ? best.major : null;
}

/* ---- اختيار الأقسام المناسبة للسؤال ---- */

const ASPECTS = [
  { id: 'courses', re: /مقرر|مقررات|مواد|منهاج|منهج|موضوعات|ستدرس|ستتعلم|دراسي/ },
  { id: 'skills', re: /مهار/ },
  { id: 'salary', re: /راتب|رواتب|اجور|معاش|دخل/ },
  { id: 'jobs', re: /وظائف|وظيف|شغل|عمل|مهني|مهنه|الافاق|مسار/ },
  { id: 'grad', re: /دراسات عليا|ماجستير|دكتوراه|تخصصات فرعيه|متقدمه|اختصاص/ },
  { id: 'similar', re: /مشابه|بدائل|شبيه/ },
  { id: 'about', re: /لمحه|تعريف|معلومات|نبذه|ما هو|شو هو|تعرف/ }
];

function wantedAspects(message) {
  const n = normAr(message);
  const out = [];
  ASPECTS.forEach(function (a) { if (a.re.test(n)) out.push(a.id); });
  return out;
}

function sectionAspect(title) {
  const n = normAr(title);
  if (/مقرر|مواد|منهاج|منهج|موضوعات|دراسي|ستدرس|ستتعلم/.test(n)) return 'courses';
  if (/مهار/.test(n)) return 'skills';
  if (/رواتب|راتب/.test(n)) return 'salary';
  if (/فرص العمل|وظائف|الوظائف|الافاق الوظيفيه|مسار|مهنيه|المهنيه|المجالات المهنيه|الوظائف المتاحه/.test(n)) return 'jobs';
  if (/دراسات عليا|تخصصات متقدمه|تخصصات فرعيه|اختصاصات/.test(n)) return 'grad';
  if (/مشابه/.test(n)) return 'similar';
  return 'about';
}

function clip(text, max) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).trim() + '…' : t;
}

const LIMITS = { about: 3, courses: 8, skills: 6, jobs: 6, salary: 3, grad: 4, similar: 6 };

function sectionLines(major, aspect, maxChars) {
  const out = [];
  major.sections.forEach(function (sec) {
    if (sectionAspect(sec.title) !== aspect) return;
    if (!sec.items.length) return;
    const items = sec.items.slice(0, LIMITS[aspect]).map(function (it) { return clip(it, 160); });
    out.push('• ' + sec.title + ': ' + items.join('، '));
  });
  return out;
}

function majorText(major, message, brief) {
  const head = 'موسوعة الاختصاصات — ' + major.college + ' ← ' + major.title;
  const lines = [head];
  let total = head.length;

  const wanted = wantedAspects(message);
  const briefOrder = ['about', 'courses', 'salary', 'jobs', 'similar'];
  const fullOrder = wanted.length ? wanted.concat(['about', 'similar']) : ['about', 'courses', 'skills', 'jobs', 'salary', 'similar'];
  const order = (brief ? briefOrder : fullOrder).filter(function (v, i, a) { return a.indexOf(v) === i; });

  for (let i = 0; i < order.length; i++) {
    const aspect = order[i];
    const add = sectionLines(major, aspect, brief ? 320 : 700);
    for (let j = 0; j < add.length; j++) {
      if (total + add[j].length > (brief ? 700 : 2000)) return lines.join('\n');
      lines.push(add[j]);
      total += add[j].length + 1;
    }
    if (brief && lines.length >= 4) break;
  }
  return lines.join('\n');
}

function listText() {
  const st = stats();
  const lines = ['موسوعة الاختصاصات في الموقع: ' + st.colleges + (st.colleges > 10 ? ' كلية و' : ' كليات و') + st.majors + ' تخصصاً و' + st.sections + ' قسماً تفصيلياً (مقررات، مهارات، فرص عمل، رواتب، دراسات عليا، تخصصات مشابهة).'];
  colleges().forEach(function (c) {
    lines.push('• ' + (c.icon ? c.icon + ' ' : '') + c.title + ' (' + c.majors.length + '): ' + c.majors.join('، '));
  });
  lines.push('اسأل عن أي تخصص بالاسم لتأخذ تفاصيله (مثال: مقررات هندسة الطيران، رواتب الصيدلة، تخصصات مشابهة لعلم البيانات).');
  return lines.join('\n');
}

/*
 * kbAtlas: يُرجع { text, label } لقسم قاعدة المعرفة، أو null إذا لا صلة.
 * opts.brief = true → ملخص قصير (لتخصيب نية اختيار التخصص).
 */
function kbAtlas(message, opts) {
  const brief = !!(opts && opts.brief);
  const idx = buildIndex();
  if (!idx.majors.length) return null;

  const major = findMajor(message || '');
  if (major) {
    return { text: majorText(major, message || '', brief), label: 'موسوعة الاختصاصات في الموقع' };
  }
  if (brief) return null;
  return { text: listText(), label: 'موسوعة الاختصاصات في الموقع' };
}

module.exports = {
  kbAtlas: kbAtlas,
  findMajor: findMajor,
  stats: stats,
  colleges: colleges,
  allMajors: allMajors,
  loadTree: loadTree
};
