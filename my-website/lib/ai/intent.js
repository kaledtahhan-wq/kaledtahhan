'use strict';

var GOVERNORATES = ['إدلب', 'الحسكة', 'الرقة', 'السويداء', 'القنيطرة', 'اللاذقية', 'النبك', 'حلب', 'حماة', 'حمص', 'درعا', 'دمشق', 'دير الزور', 'ريف دمشق', 'طرطوس', 'مصياف'];

var CALCULATOR_WORDS = [' حاسبة ', ' حساب المفاضلة ', ' حساب المعدل ', ' اجمالي المعدل ', ' ارصد ', ' ارصدة ',
  ' الحد الادنى ', ' حد ادنى ', ' ادنى ', ' موازي ', ' نوع القبول ', ' قبول عام ', ' عام و موازي ',
  ' ينفعني ', ' يناسبني ', ' يناسب ', ' كم يحتاج ', ' ينفع ', ' بكم ', ' كم٪ ', ' كم % ',
  ' محافظة ', ' المحافظات '];

/* توحيد الإملاء: الهمزات، الألف المقصورة، التاء المربوطة، التشكيل */
function normAr(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/[^\u0621-\u064A\u0660-\u0669a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesAny(text, words) {
  for (var i = 0; i < words.length; i++) {
    var core = normAr(words[i]);
    if (!core) continue;
    if (text.indexOf(' ' + core + ' ') !== -1) return true;
    if (text.indexOf(' ال' + core + ' ') !== -1) return true;
  }
  return false;
}

function detect(message) {
  var t = ' ' + normAr(message.replace(/[؟?!\.]/g, ' ')) + ' ';

  if (includesAny(t, [' هلا ', ' أهلا ', ' مرحبا ', ' سلام ', ' صباح الخير ', ' مساء الخير ', ' اهلين ', ' hello ', ' hi '])) return 'GREETING';
  if (includesAny(t, [' شكرا ', ' مشكور ', ' يعطيك العافية ', ' يسلمو ', ' thanks '])) return 'THANKS';
  if (includesAny(t, [' تاسع حرة ', ' بكالوريا حرة ', ' تاسع حر ', ' بكالوريا حر ', ' تسجيل حر ', ' التسجيل الحر ', ' تسجيل الاحرار ', ' تسجيل الأحرار ', ' طلبة احرار ', ' لائحة انتظار ', ' التاسع ', ' تاسع '])) return 'FREE_REGISTRATION';
  if (includesAny(t, [' منحة ', ' منح ', ' بعثة ', ' مبتعث ', ' scholarship ', ' تمويل دراسة '])) return 'SCHOLARSHIP';
  if (includesAny(t, [' هجرة علمية ', ' الدراسة في الخارج ', ' خارج سوريا ', ' تركيا ', ' ألمانيا ', ' قبرص ', ' الاردن ', ' الأردن ', ' لبنان ', ' الامارات '])) return 'STUDY_ABROAD';
  if (includesAny(t, [' virtual ', ' الافتراضية ', ' جامعة افتراضية ', ' svu ', ' تعليم عن بعد '])) return 'VIRTUAL_U';
  if (includesAny(t, CALCULATOR_WORDS)) return 'CALCULATOR';
  if (includesAny(t, [' تقاني ', ' التقانية ', ' تقانة ', ' تقني ', ' معاهد '])) return 'TECHNICAL_INSTITUTES';
  if (includesAny(t, [' مفاضلة ', ' دلعة ', ' التسجيل الجامعي ', ' قيود القبول ', ' تنافس ', ' رغبات ', ' قبول جامعي '])) return 'ADMISSION_AND_PREFERENCE';
  if (includesAny(t, [' أطلس ', ' مقررات ', ' مقرر ', ' مواد التخصص ', ' مهارات ', ' رواتب ', ' راتب ', ' فرص العمل ', ' الآفاق الوظيفية ', ' تخصصات مشابهة ', ' مشابهة ', ' مشابه ', ' شو بدرس ', ' ماذا سأدرس '])) return 'ATLAS';
  if (includesAny(t, [' تعليم مفتوح ', ' المفتوح '])) return 'OPEN_EDU';
  if (includesAny(t, [' دورة مجانية ', ' دورات مجانية ', ' كورسات ', ' كورس ', ' مدفوعات ', ' مجاني '])) return 'FREE_COURSES';
  if (includesAny(t, [' انجليزي ', ' إنجليزي ', ' ielts ', ' toefl ', ' ef set ', ' لغة انجليزية '])) return 'ENGLISH';
  if (includesAny(t, [' اختبار الأنماط ', ' بوصلة ', ' ميول ', ' اختبار الميول ', ' لوحة التخصص '])) return 'GUIDE_QUIZ';
  if (includesAny(t, [' أخبار ', ' نشرات ', ' الاخبار ', ' مستجدات ', ' جديد المفاضلة ', ' اخر التطورات '])) return 'NEWS';
  if (includesAny(t, [' مركز الطحان ', ' عنوان ', ' تواصل ', ' واتساب ', ' رقمنا ', ' وين مركزكم ', ' خدمة المركز '])) return 'CONTACT';
  if (includesAny(t, [' سؤال شائع ', ' الأسئلة الشائعة ', ' وثائق ', ' تحتاج ', ' أوراق ', ' صور شخصية ', ' ملف التقديم ', ' faq '])) return 'FAQ';
  if (includesAny(t, [' طريقة الحفظ ', ' مذاكرة ', ' دراسة ', ' تنظيم الوقت ', ' امتحان ', ' ملخصات ', ' منييور '])) return 'STUDY_HELP';
  if (includesAny(t, [' تخصص ', ' تخصصي ', ' اختار تخصص ', ' اختيار التخصص ', ' ايش بدي أدرس ', ' شو أدرس ', ' أي اختصاص ', ' اخترت ', ' بدي تخصص ', ' مجالات ', ' كليات ', ' فروع الجامعة ', ' تخصصات '])) return 'MAJOR_SELECTION';
  if (includesAny(t, [' اسمي ', ' عمري ', ' مرحلتي ', ' فرعي ', ' معدلي ', ' محافظتي ', ' انا طالب ', ' انا خريج ', ' علمي ', ' أدبي ', ' تجاري ', ' شرعي ', ' صناعي ', ' فنون '])) return 'PROFILE';
  if (includesAny(t, [' جامعة ', ' جامعات ', ' كلية ', ' كليات ', ' معهد '])) return 'UNIVERSITY';
  if (includesAny(t, [' مرحبا ', ' هيك ']) && t.indexOf('هيك ساما') !== -1) return 'UNKNOWN';
  return 'UNKNOWN';
}

function subjectOf(message) {
  var m = normAr(message);
  for (var i = 0; i < GOVERNORATES.length; i++) {
    if (m.indexOf(normAr(GOVERNORATES[i])) !== -1) return GOVERNORATES[i];
  }
  return null;
}

module.exports = { detect: detect, GOVERNORATES: GOVERNORATES, subjectOf: subjectOf, normAr: normAr };