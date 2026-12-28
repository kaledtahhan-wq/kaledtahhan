/* ==========================================================================
   downloads-data.js — بيانات "مركز التحميلات" (التطبيقات المهمة للطلاب)
   ==========================================================================
   HOW TO ADD A NEW APP (كيفية إضافة تطبيق جديد):
   ------------------------------------------------------------------
   1. افتح هذا الملف (downloads-data.js).
   2. أضف كائناً جديداً إلى مصفوفة DOWNLOADS (انسخ نموذجاً من أدناه).
   3. املأ الحقول (أي حقل فارغ "" أو null لن يُعرض في البطاقة):
      - id: معرّف فريد (حروف إنجليزية صغيرة، بدون مسافات). مثال: "jamiati"
      - name: اسم التطبيق (عربي).
      - desc: وصف قصير (سطر واحد).
      - platform: "android" | "windows" | "ios" | "web"
      - version: رقم الإصدار (اختياري). مثال: "2.1.0"
      - size: الحجم (اختياري). مثال: "12 MB"
      - updated: تاريخ التحديث (اختياري). مثال: "2026-11-20"
      - downloadUrl: رابط التحميل (مطلوب). 
      - officialUrl: رابط الموقع الرسمي (اختياري).
      - mirrorUrl: رابط بديل (اختياري).
      - sha256: بصمة SHA-256 (اختياري).
      - note: ملاحظة (اختياري).
   4. احفظ الملف. لا حاجة لتعديل downloads.html.
   5. شغّل npm run build (أو أعد تحميل الصفحة) — التطبيق سيظهر تلقائياً.
   ========================================================================== */

window.DOWNLOADS = [
  {
    id: "jamiati",
    name: "جامعتي",
    desc: "خدماتك الجامعية ونتائجك بمكان واحد",
    platform: "android",
    version: "",
    size: "",
    updated: "",
    downloadUrl: "https://mohe.gov.sy/img/uploads1/UNVI10.apk",
    officialUrl: "",
    mirrorUrl: "",
    sha256: "",
    note: "",
    icon: "assets/jamiati-logo.png"
  },
  {
    id: "svu",
    name: "الجامعة الافتراضية",
    desc: "تطبيق الجامعة الافتراضية السورية الرسمي",
    platform: "android",
    version: "",
    size: "",
    updated: "",
    downloadUrl: "https://play.google.com/store/apps/details?id=org.amralmasri.svu.official",
    downloadLabel: "▶ تحميل من Google Play",
    officialUrl: "",
    mirrorUrl: "",
    sha256: "",
    note: "",
    icon: "assets/svu-logo-original.png"
  }
];
