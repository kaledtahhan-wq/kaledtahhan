'use strict';

var INTEREST_WORDS = {
  'برمجة': ['برمجة', 'حاسوب', 'كمبيوتر', 'كود', 'برمجيات', 'coding', 'برمجة'],
  'ذكاء اصطناعي': ['ذكاء اصطناعي', 'ai', 'تعلم آلي'],
  'طب': ['طب', 'أسنان', 'صيدلة', 'طبي', 'طب بشري', 'صحة'],
  'مساعدة الناس': ['مساعدة الناس', 'مساعدة', 'مساعدة الاخرين', 'اجتماعي', 'مساعد'],
  'هندسة': ['هندسة', 'اختراع', 'تصميم ميكانيكي', 'سيارات', 'محركات'],
  'ربي ودقة': ['ريب', 'برمجة ويب', 'جافاسكريبت', 'تطبيقات', 'موبايل'],
  'إدارة وأعمال': ['إدارة', 'أعمال', 'تجارة', 'تسويق', 'بيع', 'ريادة', 'startup'],
  'مال وأرقام': ['مالية', 'أرقام', 'محاسبة', 'بنوك', 'استثمار', 'اقتصاد'],
  'لغة أجنبية': ['لغة', 'إنجليزية', 'ترجمة', 'لغات', 'english', 'سفر'],
  'فنون وتصميم': ['فن', 'رسم', 'تصميم', 'غرافيك', 'تصميم داخلي', 'مونتاج', 'تصوير'],
  'إعلام': ['إعلام', 'صحافة', 'يوتيوب', 'محتمع', 'محتوى', 'شهرة'],
  'قانون': ['قانون', 'محاماة', 'حقوق', 'قضاء', 'قضائي'],
  'زراعة وطبيعة': ['زراعة', 'طبيعة', 'بيئة', 'أرض', 'نباتات'],
  'رياضيات وفيزياء': ['رياضيات', 'فيزياء', 'تحليل', 'علوم'],
  'تدريس': ['تدريس', 'تعليم', 'تربية', 'تعلّم', 'تدريب']
};

function normalize(val) {
  return (val || '').toString().trim().toLowerCase();
}

function hasArabic(msg, word) {
  return msg.indexOf(word) !== -1;
}

function propose(message) {
  var msg = ' ' + message.replace(/\s+/g, ' ').trim() + ' ';
  var low = ' ' + msg.toLowerCase() + ' ';
  var proposal = { fields: {} };

  if (hasArabic(low, 'ثانوية') || hasArabic(low, 'بكالوريا') || hasArabic(low, 'طالب ثانوي')) proposal.fields.stage = 'secondary';
  if (hasArabic(low, 'معهد')) proposal.fields.stage = msg.indexOf('جامعة') !== -1 ? 'undergrad' : 'institute';
  if (hasArabic(low, 'جامعي') || hasArabic(low, 'طالب جامعة') || hasArabic(low, 'سنة أولى') || hasArabic(low, 'سنة ثانية')) proposal.fields.stage = 'undergrad';
  if (hasArabic(low, 'خريج') || hasArabic(low, 'متخرج') || hasArabic(low, 'بكالوريوس')) proposal.fields.stage = proposal.fields.stage === 'undergrad' ? 'undergrad' : 'graduate';

  if (hasArabic(low, 'علمي')) proposal.fields.certType = 'science';
  if (hasArabic(low, 'أدبي') || hasArabic(low, 'ادبي')) proposal.fields.certType = 'literary';
  if (hasArabic(low, 'تجاري')) proposal.fields.certType = 'commercial';
  if (hasArabic(low, 'شرعي')) proposal.fields.certType = 'religious';

  var gradeMatch = msg.match(/معدل(?:ي)?\s*(?:هو\s*)?([0-9]{1,4}(?:[.,][0-9]+)?)/);
  var gradePct = msg.match(/([0-9]{2})%?\s*من\s*2400/);
  if (gradeMatch) proposal.fields.grade = sanitizeNumber(gradeMatch[1]);
  else if (gradePct) proposal.fields.grade = sanitizeNumber(gradePct[1]);

  var govs = require('./intent').GOVERNORATES;
  for (var g = 0; g < govs.length; g++) {
    if (low.indexOf(govs[g]) !== -1) { proposal.fields.gov = govs[g]; break; }
  }

  var interests = [];
  for (var key in INTEREST_WORDS) {
    var words = INTEREST_WORDS[key];
    for (var w = 0; w < words.length; w++) {
      if (low.indexOf(words[w]) !== -1) { interests.push(key); break; }
    }
  }
  if (interests.length) proposal.fields.interests = interests;

  var uniMatch = msg.match(/(جامعة\s*[^،.؟!]{2,40})/);
  if (uniMatch) {
    var u = uniMatch[1].replace(/\s+/g, ' ').trim();
    proposal.fields.university = u.replace(/^(جامعة\s+)/, '').replace(/\s+/g, ' ').replace(/[،.]$/, '').trim();
  }

  var goalMatch = msg.match(/(بدي\s+أصير\s+[^،.؟!]{2,30})/);
  if (goalMatch) proposal.fields.goalCareer = goalMatch[1].replace(/^بدي\s+أصير\s+/, '').trim();

  proposal.changed = Object.keys(proposal.fields);
  return proposal;
}

function sanitizeNumber(v) {
  var n = parseFloat(String(v).replace(',', '.'));
  if (isNaN(n)) return null;
  return Math.min(2400, Math.max(0, Math.round(n)));
}

function merge(current, proposal) {
  var merged = {};
  var changed = [];
  var base = current && typeof current === 'object' ? current : {};

  ['stage', 'certType', 'grade', 'gov', 'university', 'major', 'goalStudy', 'goalCareer', 'languages'].forEach(function (f) {
    if (base[f] !== undefined && base[f] !== null && base[f] !== '') merged[f] = base[f];
  });

  var baseInterests = Array.isArray(base.interests) ? base.interests.slice() : [];
  if (Array.isArray(proposal.interests)) {
    proposal.interests.forEach(function (i) {
      if (baseInterests.indexOf(i) === -1) { baseInterests.push(i); changed.push('interests'); }
    });
  }
  merged.interests = baseInterests;

  var prop = proposal || {};
  Object.keys(prop).forEach(function (f) {
    var v = prop[f];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) return;
    if (f === 'interests') return;
    var prev = merged[f];
    merged[f] = v;
    if (String(prev) !== String(v)) changed.push(f);
  });

  return { profile: merged, changed: changed };
}

function validateProfile(p) {
  var out = {};
  if (!p || typeof p !== 'object') return out;
  ['stage', 'certType', 'gov', 'university', 'major', 'goalStudy', 'goalCareer', 'languages'].forEach(function (f) {
    var v = p[f];
    if (typeof v === 'string') v = v.trim().slice(0, 60);
    if (v !== undefined && v !== null && v !== '') out[f] = v;
  });
  if (typeof p.grade === 'number' && isFinite(p.grade)) {
    var g = Math.round(p.grade);
    if (g >= 0 && g <= 2400) out.grade = g;
  }
  if (Array.isArray(p.interests)) {
    var arr = p.interests.map(function (x) { return (x || '').toString().slice(0, 30); }).filter(Boolean).slice(0, 12);
    if (arr.length) out.interests = arr;
  }
  return out;
}

module.exports = { propose: propose, merge: merge, validateProfile: validateProfile };