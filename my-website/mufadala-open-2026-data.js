/* mufadala-open-2026-data.js — بيانات التعليم المفتوح 2026–2027
 * المصدر: إعلان وزارة التعليم العالي والبحث العلمي في الجمهورية العربية السورية
 *         «أسماء البرامج المفتتحة في التعليم المفتوح في الجامعات الحكومية للعام الدراسي 2026–2027».
 * البنية:
 *   certs:                  نوعا الشهادة المعروضان في حقل «نوع الشهادة».
 *   secondaryBranches:      فروع الشهادة الثانوية المقبولة في حقل «الفرع الدراسي».
 *   instituteSpecializations: اختصاصات المعاهد التقانية المقبولة في حقل «اختصاص المعهد».
 *   programs:               [{ college, name, universities, secondary, institute, femaleOnly, vocational, requiresSecondary }]
 *     - college:           اسم الكلية كما ورد في الجدول.
 *     - name:              اسم البرنامج كما ورد في الجدول.
 *     - universities:      الجامعات/المواقع المتاحة كما وردت في الجدول.
 *     - secondary:         فروع الثانوية المقبولة (معرّفات من secondaryBranches).
 *     - institute:         اختصاصات المعاهد المقبولة (معرّفات من instituteSpecializations).
 *     - femaleOnly:        إناث حصراً.
 *     - vocational:        يُقبل من جميع اختصاصات الثانوية المهنية والفنية.
 *     - requiresSecondary: يشترط حيازة الشهادة الثانوية المطلوبة للتسجيل بالبرنامج.
 *   notes:                  ملاحظات الإعلان التي تظهر أسفل النتائج.
 *   source:                 رابط الإعلان الرسمي.
 * ملاحظة: يجب إبقاء هذا الملف بترميز UTF-8.
 */
(function () {
  var SECONDARY = ["علمي", "أدبي", "تجاري", "مهني (صناعي/زراعي/نسوي/تجاري...)", "فندقي", "فنون نسوية"];
  var INSTITUTES = ["القانوني", "العلوم المالية والمصرفية", "إدارة الأعمال والتسويق", "الإحصائي", "المالي", "التجاري"];
  var ECO_INST = ["العلوم المالية والمصرفية", "إدارة الأعمال والتسويق", "الإحصائي", "المالي", "التجاري"];
  var SME_SECONDARY = ["علمي", "أدبي", "تجاري", "مهني (صناعي/زراعي/نسوي/تجاري...)", "فندقي", "فنون نسوية"];

  var programs = [
    // كلية الحقوق
    {
      college: "كلية الحقوق",
      name: "الدراسات القانونية",
      universities: ["دمشق", "حلب", "اللاذقية", "حمص", "الفرات (دير الزور)", "الحسكة"],
      secondary: ["علمي", "أدبي"],
      institute: ["القانوني"],
      requiresSecondary: true
    },

    // كلية العلوم السياسية
    {
      college: "كلية العلوم السياسية",
      name: "الدراسات الدولية والدبلوماسية",
      universities: ["دمشق"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },

    // كلية الإعلام
    {
      college: "كلية الإعلام",
      name: "الإعلام",
      universities: ["دمشق"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },

    // كلية التربية
    {
      college: "كلية التربية",
      name: "رياض الأطفال (إناث حصراً)",
      universities: ["دمشق", "حلب", "اللاذقية", "حمص", "حماة", "طرطوس"],
      secondary: ["علمي", "أدبي", "فنون نسوية"],
      institute: [],
      femaleOnly: true
    },

    // كلية الآداب
    {
      college: "كلية الآداب",
      name: "علم الاجتماع",
      universities: ["حلب / عين عرب"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },
    {
      college: "كلية الآداب",
      name: "الترجمة في اللغة الإنكليزية",
      universities: ["دمشق", "حلب", "اللاذقية", "حمص"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },
    {
      college: "كلية الآداب",
      name: "الترجمة في اللغة الفرنسية",
      universities: ["حلب", "اللاذقية"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },
    {
      college: "كلية الآداب",
      name: "الترجمة إنكليزي-عربي",
      universities: ["حلب / عين عرب"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },
    {
      college: "كلية الآداب",
      name: "الترجمة عربي-كردي",
      universities: ["حلب / عين عرب"],
      secondary: ["علمي", "أدبي"],
      institute: []
    },

    // كلية السياحة
    {
      college: "كلية السياحة",
      name: "السياحة والضيافة",
      universities: ["دمشق"],
      secondary: ["علمي", "أدبي", "فندقي", "تجاري", "فنون نسوية"],
      institute: []
    },
    {
      college: "كلية السياحة",
      name: "الإرشاد السياحي",
      universities: ["حمص"],
      secondary: ["علمي", "أدبي", "فندقي"],
      institute: []
    },

    // كلية الاقتصاد
    {
      college: "كلية الاقتصاد",
      name: "المحاسبة",
      universities: ["دمشق", "حلب", "اللاذقية", "طرطوس"],
      secondary: ["علمي", "تجاري"],
      institute: ECO_INST,
      requiresSecondary: true
    },
    {
      college: "كلية الاقتصاد",
      name: "إدارة المشروعات المتوسطة والصغيرة",
      universities: ["دمشق", "اللاذقية", "الفرات (دير الزور)", "طرطوس"],
      secondary: SME_SECONDARY,
      institute: ECO_INST,
      vocational: true,
      requiresSecondary: true
    },
    {
      college: "كلية الاقتصاد",
      name: "الإدارة والمحاسبة في المشروعات الصغيرة والمتوسطة",
      universities: ["حلب"],
      secondary: SME_SECONDARY,
      institute: ECO_INST,
      vocational: true,
      requiresSecondary: true
    },
    {
      college: "كلية الاقتصاد",
      name: "إدارة المشاريع الصغيرة والمتوسطة",
      universities: ["حمص"],
      secondary: SME_SECONDARY,
      institute: ECO_INST,
      vocational: true,
      requiresSecondary: true
    },
    {
      college: "كلية الاقتصاد",
      name: "الدراسات المالية والمصرفية",
      universities: ["حلب", "طرطوس", "الحسكة"],
      secondary: ["علمي", "تجاري"],
      institute: ECO_INST,
      requiresSecondary: true
    },
    {
      college: "كلية الاقتصاد",
      name: "إدارة الأعمال",
      universities: ["اللاذقية"],
      secondary: ["علمي", "أدبي", "تجاري"],
      institute: []
    },
    {
      college: "كلية الاقتصاد",
      name: "التأمين والمصارف",
      universities: ["اللاذقية"],
      secondary: ["علمي", "تجاري"],
      institute: []
    },
    {
      college: "كلية الاقتصاد",
      name: "التسويق والتجارة الإلكترونية",
      universities: ["حمص", "حماة"],
      secondary: ["علمي", "تجاري"],
      institute: []
    }
  ];

  window.MUFADALA_OPEN_2026 = {
    year: "2026-2027",
    certs: [
      { id: "secondary", label: "شهادة ثانوية" },
      { id: "institute", label: "شهادة معهد تقاني" }
    ],
    secondaryBranches: SECONDARY,
    instituteSpecializations: INSTITUTES,
    programs: programs,
    notes: [
      "رسوم التقدم للمفاضلة: 500 ل.س عبر تطبيق شام كاش.",
      "الرسوم الجامعية: 500 ل.س عن كل مقرر للسوري ومن في حكمه، و150 دولاراً عن كل مقرر للعرب والأجانب.",
      "فترة التقدم: من 3/12/2026 إلى 10/12/2026 عبر التطبيق الإلكتروني للوزارة. مراكز الدعم تعمل من التاسعة صباحاً حتى الثانية والنصف ظهراً، عدا الجمعة والسبت.",
      "لا يحق التقدم على أساس الثانوية وعلى أساس المعهد معاً (تحت طائلة شطب القيد من المفاضلتين).",
      "يتم قبول ما نسبته 15% من خريجي المعاهد التقانية زيادة على الأعداد المحددة، ويُعفى المقبولون من المقررات المكافئة بما لا يزيد على 25%.",
      "الدراسة مسموحة لحملة الثانوية منذ عام 2026 وما قبل، بغض النظر عن المعدل.",
      "ملاحظة لذوي الإعاقة: يُقبل خمسة طلاب كحد أقصى في كل اختصاص، والرسم 80% من الرسم المحدد."
    ],
    source: {
      label: "رابط الإعلان الرسمي:",
      text: "www.mhe.gov.sy",
      href: "https://www.mhe.gov.sy"
    }
  };
})();
