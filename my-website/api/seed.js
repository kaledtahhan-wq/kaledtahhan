'use strict';
const { Redis } = require('@upstash/redis');
const { sendJson, clientIp, rateLimit, fingerprint, requireAdmin } = require('./lib');
const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });

const SEED = {
  'virtual-u': {
    institutes: [
      { id: 'TIC', name: 'المعهد التقاني للحاسوب', code: 'TIC', level: 'معهد', specialties: 'برمجيات ونظم المعلومات', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية', totalCourses: '26 مقرر', feePerCourse: '55,000 ل.س', feeEnglish: '125,000 ل.س' },
      { id: 'TIBA', name: 'المعهد التقاني لإدارة الأعمال', code: 'TIBA', level: 'معهد', specialties: 'تسويق، موارد بشرية، مالية ومصارف', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية (60%)', totalCourses: '27 مقرر لكل اختصاص', feePerCourse: '55,000 ل.س', feeEnglish: '125,000 ل.س' },
      { id: 'TITH', name: 'المعهد التقاني للعلوم السياحية والفندقية', code: 'TITH', level: 'معهد', specialties: 'إدارة سياحية، فندقية، تسويق سياحي', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية (50% حد أدنى)', totalCourses: 'منضماً 3 مستويات لغة', feePerCourse: 'نظري 55,000 / تطبيقي 205,000 ل.س', feeEnglish: '125,000 ل.س', note: 'بالتعاون مع وزارة السياحة' },
      { id: 'TIEMD', name: 'معهد التقاني للإدارة الهندسية والرقمنة', code: 'TIEMD', level: 'معهد', specialties: 'إدارة مشاريع هندسية، نمذجة معمارية وإنشائية', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية (50%)', totalCourses: 'إدارة مشاريع 13+2، نمذجة 17+8', feePerCourse: 'نظري 55,000 / تطبيقي 105,000 ل.س', feeEnglish: '125,000 ل.س' },
      { id: 'TII', name: 'المعهد التقني للابتكار', code: 'TII', level: 'معهد', specialties: 'ابتكار رقمي، ريادة أعمال تقنية', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية (50%)', totalCourses: 'يحدد لاحقاً', feePerCourse: '55,000 ل.س', feeEnglish: '125,000 ل.س', note: 'تفاصيل القبول والمقررات قادمة' },
      { id: 'TIIS', name: 'المعهد التقني للابتكار الصناعي', code: 'TIIS', level: 'معهد', specialties: 'ابتكار صناعي، صناعة متقدمة', duration: 'سنتان', language: 'العربية والإلكترونية', englishLevels: 'ثلاث مستويات', admission: 'مفاضلة حسب معدل الثانوية (50%)', totalCourses: 'يحدد لاحقاً', feePerCourse: '55,000 ل.س', feeEnglish: '125,000 ل.س', note: 'تفاصيل القبول والمقررات قادمة' }
    ],
    bachelors: [
      { id: 'ITE', name: 'الإجازة في الهندسة المعلوماتية', code: 'ITE', specialties: 'هندسة برمجيات، ذكاء صناعي، نظم وشبكات', duration: 'خمس سنوات', minGrade: '75%', totalCourses: '75 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'SCE', name: 'الإجازة في علوم الحاسوب', code: 'SCE', specialties: 'علوم الحاسوب', duration: 'خمس سنوات', minGrade: '80%', totalCourses: '56 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BMC', name: 'الإجازة في الإعلام والاتصال', code: 'BMC', specialties: 'إعلام إلكتروني، علاقات عامة، صحافة', duration: 'أربع سنوات', minGrade: '60%', totalCourses: '52 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BAIT', name: 'الإجازة في تقانة المعلومات', code: 'BAIT', specialties: 'نظم معلومات إدارية', duration: 'أربع سنوات', minGrade: '70%', totalCourses: '54 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BACT', name: 'الإجازة في تقانة الاتصالات', code: 'BACT', specialties: 'تقانة الاتصالات', duration: 'أربع سنوات', minGrade: '60%', totalCourses: 'غير محدد', feePerCourse: '85,000 ل.س' },
      { id: 'BL', name: 'الإجازة في الحقوق', code: 'BL', specialties: 'العلوم القانونية', duration: 'أربع سنوات', minGrade: '60%', totalCourses: '51 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BSCM', name: 'الإجازة في علوم الإدارة', code: 'BSCM', specialties: 'تسويق', duration: 'أربع سنوات', minGrade: '70%', totalCourses: '54 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BTHM', name: 'الإجازة في الإدارة السياحية والفندقية', code: 'BTHM', specialties: 'إدارة سياحية، فندقية، تسويق سياحي', duration: '4 سنوات', minGrade: '60%', totalCourses: 'نظري + تطبيقي', feePerCourse: 'نظري 85,000 / تطبيقي 205,000 ل.س' },
      { id: 'BHRM', name: 'الإجازة في إدارة الموارد البشرية', code: 'BHRM', specialties: 'إدارة الموارد البشرية', duration: 'أربع سنوات', minGrade: '65%', totalCourses: '38 مقرر', feePerCourse: '85,000 ل.س' },
      { id: 'BFT', name: 'الإجازة في التكنولوجيا المالية', code: 'BFT', specialties: 'التكنولوجيا المالية (FinTech)', duration: 'أربع سنوات', minGrade: '70%', totalCourses: 'يحدد لاحقاً', feePerCourse: '85,000 ل.س', note: 'تفاصيل القبول والمقررات قادمة' }
    ],
    upgrades: [
      { id: 'UP-BAIT', name: 'ترقية في تقانة المعلومات', code: 'BAIT-UP', specialties: 'لخريجي المعاهد التقنية', duration: 'سنتان ونصف', feePerCourse: '85,000 ل.س' },
      { id: 'UP-BACT', name: 'ترقية في تقانة الاتصالات', code: 'BACT-UP', specialties: 'لخريجي المعاهد التقنية', duration: 'سنتان ونصف', feePerCourse: '85,000 ل.س' },
      { id: 'UP-BSCM', name: 'ترقية في علوم الإدارة', code: 'BSCM-UP', specialties: 'مالية ومصارف، تسويق', duration: 'سنتان ونصف', feePerCourse: '85,000 ل.س' },
      { id: 'UP-BTHM', name: 'ترقية في الإدارة السياحية والفندقية', code: 'BTHM-UP', specialties: 'إدارة سياحية، فندقية', duration: 'سنتان ونصف', feePerCourse: 'نظري 85,000 / تطبيقي 205,000 ل.س' }
    ],
    masters: [
      { id: 'MBA', name: 'ماجستير إدارة الأعمال', code: 'MBA', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MCS', name: 'ماجستير علوم الحاسوب', code: 'MCS', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MIQ', name: 'ماجستير الجودة', code: 'MIQ', duration: 'سنتان', feePerCourse: '2,005,000 ل.س' },
      { id: 'PMTM', name: 'ماجستير إدارة التقانة', code: 'PMTM', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MNT', name: 'ماجستير تقانات الشبكات', code: 'MNT', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MSAI', name: 'ماجستير علوم الويب والذكاء الصنعي', code: 'MSAI', duration: 'سنتان', feePerCourse: '2,170,000 ل.س' },
      { id: 'MIHL', name: 'ماجستير القانون الدولي الإنساني', code: 'MIHL', duration: 'سنتان', feePerCourse: '1,900,000 ل.س' },
      { id: 'MEDE', name: 'ماجستير التعليم الطبي', code: 'MEDE', duration: 'سنتان', feePerCourse: '2,110,000 ل.س' },
      { id: 'MITE', name: 'ماجستير دمج التكنولوجيا بالتعليم', code: 'MITE', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'BIS', name: 'ماجستير المعلوماتية الحيوية', code: 'BIS', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MAL', name: 'ماجستير اللسانيات التطبيقية', code: 'MAL', duration: 'سنتان', feePerCourse: '1,795,000 ل.س' },
      { id: 'BIMM', name: 'ماجستير نمذجة معلومات البناء', code: 'BIMM', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'IMNR', name: 'ماجستير الإدارة المتكاملة للموارد الطبيعية', code: 'IMNR', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' },
      { id: 'MHA', name: 'ماجستير الإدارة الصحية', code: 'MHA', duration: 'سنتان', feePerCourse: '2,320,000 ل.س' },
      { id: 'MNGO', name: 'ماجستير إدارة المنظمات غير الحكومية', code: 'MNGO', duration: 'سنتان', feePerCourse: '2,425,000 ل.س' },
      { id: 'HBIM', name: 'ماجستير نمذجة معلومات الأبنية التاريخية', code: 'HBIM', duration: 'سنتان', feePerCourse: '2,215,000 ل.س' }
    ],
    centersInside: [
      { id: 1, city: 'دمشق — الهندسة المعلوماتية', email: 'tc_fite@svuonline.org' },
      { id: 2, city: 'دمشق — الهندسة الميكانيكية', email: 'tc_hamak@svuonline.org' },
      { id: 3, city: 'التل', email: 'tc_altal@svuonline.org' },
      { id: 4, city: 'دوما', email: 'tc_douma@svuonline.org' },
      { id: 5, city: 'كفرسوسة', email: 'llc_tc@svuonline.org' },
      { id: 6, city: 'صيدنايا', email: 'tc_sydnaya@svuonline.org' },
      { id: 7, city: 'القلمون — النبك', email: 'kalamoon_tc@svuonline.org' },
      { id: 8, city: 'درعا', email: 'tc_daraa@svuonline.org' },
      { id: 9, city: 'السويداء', email: 'tc_sweida@svuonline.org' },
      { id: 10, city: 'حمص', email: 'tc_homs@svuonline.org' },
      { id: 11, city: 'حماة', email: 'tc_hama@svuonline.org' },
      { id: 12, city: 'السلمية', email: 'Salamiyah_tc@svuonline.org' },
      { id: 13, city: 'طرطوس', email: 'tc_tartus@svuonline.org' },
      { id: 14, city: 'اللاذقية', email: 'tc_lattakia@svuonline.org' },
      { id: 15, city: 'جبلة', email: 'jableh_tc@svuonline.org' },
      { id: 16, city: 'حلب', email: 'tc_aleppo@svuonline.org' },
      { id: 17, city: 'الحسكة', email: 'tc_hasakeh@svuonline.org' },
      { id: 18, city: 'دير الزور', email: 'deirezzor_tc@svuonline.org' },
      { id: 19, city: 'إدلب', email: 'idleb1_tc@svuonline.org' }
    ],
    centersOutside: [
      { id: 20, city: 'دبي', email: 'tc_dubai@svuonline.org' },
      { id: 21, city: 'الشارقة', email: 'Sharjah_tc@svuonline.org' },
      { id: 22, city: 'أبو ظبي', email: 'abudhabi_tc@svuonline.org' },
      { id: 23, city: 'عمان — الأردن', email: 'tc_amman@svuonline.org' },
      { id: 24, city: 'القاهرة — مصر', email: 'tc_cairo@svuonline.org' },
      { id: 25, city: 'بيروت — لبنان', email: 'tc_beirut@svuonline.org' },
      { id: 26, city: 'الكويت', email: 'tc_kuwait@svuonline.org' },
      { id: 27, city: 'اسطنبول', email: 'tc_istanbul@svuonline.org' },
      { id: 28, city: 'الرياض', email: 'tc_riyadh_male@svuonline.org' },
      { id: 29, city: 'جدة', email: 'tc_jeddah_male@svuonline.org' },
      { id: 30, city: 'قطر', email: 'Qatar_tc@svuonline.org' }
    ]
  },
  'open-education': {
    specializations: [
      { id: 1, icon: '⚖️', title: 'الدراسات القانونية', subtitle: 'دمشق · حلب · اللاذقية · حمص · الفرات (دير الزور) · الحسكة' },
      { id: 2, icon: '🌍', title: 'الدراسات الدولية والدبلوماسية', subtitle: 'دمشق' },
      { id: 3, icon: '🎙️', title: 'الإعلام', subtitle: 'دمشق' },
      { id: 4, icon: '🧸', title: 'رياض الأطفال (إناث حصراً)', subtitle: 'دمشق · اللاذقية · حمص · حماة · طرطوس' },
      { id: 5, icon: '🌐', title: 'الترجمة في اللغة الإنكليزية', subtitle: 'دمشق · حلب · اللاذقية · حمص' },
      { id: 6, icon: '🗼', title: 'الترجمة في اللغة الفرنسية', subtitle: 'حلب · اللاذقية' },
      { id: 7, icon: '🧭', title: 'الإرشاد السياحي', subtitle: 'حمص' },
      { id: 8, icon: '📊', title: 'المحاسبة', subtitle: 'دمشق · حلب · اللاذقية · طرطوس' },
      { id: 9, icon: '📈', title: 'إدارة المشروعات المتوسطة والصغيرة', subtitle: 'دمشق · حلب · اللاذقية · حمص · الفرات (دير الزور) · طرطوس' },
      { id: 10, icon: '🏦', title: 'الدراسات المالية والمصرفية', subtitle: 'حلب · الحسكة' },
      { id: 11, icon: '💼', title: 'إدارة الأعمال', subtitle: 'اللاذقية' },
      { id: 12, icon: '🛡️', title: 'التأمين والمصارف', subtitle: 'اللاذقية' },
      { id: 13, icon: '🛍️', title: 'التسويق والتجارة الإلكترونية', subtitle: 'حمص · حماة' }
    ],
    universities: [
      { id: 1, name: 'جامعة دمشق' },
      { id: 2, name: 'جامعة حلب' },
      { id: 3, name: 'جامعة تشرين (اللاذقية)' },
      { id: 4, name: 'جامعة البعث (حمص)' },
      { id: 5, name: 'جامعة حماة' },
      { id: 6, name: 'جامعة طرطوس' },
      { id: 7, name: 'جامعة الفرات (دير الزور)' },
      { id: 8, name: 'جامعة الحسكة' }
    ],
    faq: [
      { id: 1, question: 'هل شهادة التعليم المفتوح معترف بها ومعادلة للتعليم النظامي؟', answer: 'نعم، شهادة الإجازة الصادرة عن نظام التعليم المفتوح معادلة تماماً للشهادات الصادرة عن الجامعات الحكومية.' },
      { id: 2, question: 'كم مدة الدراسة في نظام التعليم المفتوح؟', answer: 'أربع سنوات دراسية مقسمة على فصلين دراسيين في كل عام.' },
      { id: 3, question: 'كيف تتم الدراسة والامتحانات؟', answer: 'تعتمد الدراسة على التعليم الذاتي، مع لقاءات دورية يومي الجمعة والسبت. الامتحانات حضورية.' },
      { id: 4, question: 'هل يمكن للخريجين القدامى التقديم؟', answer: 'نعم، لا يُنظر إلى العام الذي حصل فيه الطالب على الشهادة الثانوية، فالقديم والحديث مقبولان.' },
      { id: 5, question: 'كيف تتم المفاضلة وما رسم التقدم؟', answer: 'مفاضلة مركزية واحدة إلكترونية لجميع برامج التعليم المفتوح في الجامعات الحكومية؛ يرتّب الطالب رغباته ويتم التفاضل على المعدل المئوي للثانوية بعد طي التربية الدينية ودرجة اللغة الأجنبية الأدنى. رسم التقدم 10,000 ل.س يُسدَّد عبر تطبيق شام كاش (وفق إعلان 2025–2026).' }
    ]
  },
  'free-courses': {
    courses: [
      { id: 1, title: 'دورة المحادثة بالإنكليزية للمبتدئين', platform: 'منصّة فرصة', category: 'لغة إنكليزية', description: 'دورة مجانية لتعلّم المحادثة بالإنكليزية للمبتدئين', url: 'https://www.for9a.com' },
      { id: 2, title: 'تحضير لامتحان IELTS', platform: 'منصّة edX', category: 'لغة إنكليزية', description: 'دورة مجانية لتحضير IELTS', url: 'https://www.edx.org' },
      { id: 3, title: 'اختبار TOEFL التجريبي', platform: 'BestMyTest', category: 'لغة إنكليزية', description: 'اختبارات تجريبية مجانية لـ TOEFL', url: 'https://www.bestmytest.com' },
      { id: 4, title: 'شهادة جوجل للأمن السيبراني', platform: 'Skillshop', category: 'تسويق رقمي', description: 'دورات مجانية في التسويق الرقمي', url: 'https://skillshop.exceedlms.com' },
      { id: 5, title: 'عشر دورات لتصميم المواقع', platform: 'منصّة الراعي', category: 'برمجة وتصميم', description: 'عشر دورات مجانية لتصميم وتطوير المواقع', url: 'https://www.al-raaei.com' },
      { id: 6, title: 'البرمجة للجميع: Python', platform: 'منصّة الراعي', category: 'برمجة', description: 'دورة مجانية لتعلّم أساسيات Python', url: 'https://www.al-raaei.com' },
      { id: 7, title: 'أفضل دورات اللغة اليابانية', platform: 'Class Central', category: 'لغات', description: 'تجميعة لأفضل الدورات المجانية ل اليابانية', url: 'https://www.classcentral.com' },
      { id: 8, title: 'شهادة التسويق الرقمي من Google', platform: 'Google', category: 'مهارات مهنية', description: 'برامج مجانية من Google', url: 'https://grow.google/intl/mena/' }
    ]
  },
  'faq': {
    items: [
      { id: 1, icon: '📊', question: 'ما هي المفاضلات التي يمكن التقدم لها؟', answer: 'المفاضلة الحكومية العامة، الموازية، الجامعات الخاصة، التعليم المفتوح، الجامعة الافتراضية.' },
      { id: 2, icon: '🎁', question: 'هل الخدمات متاحة للجميع؟', answer: 'نعم، اختبار البوصلة والتقدير السريع والاستشارة الأولية متاحة للجميع.' },
      { id: 3, icon: '🎓', question: 'كيف أحصل على شهادة الإنكليزية؟', answer: 'عبر تقديرك السريع، ثم اختبار EF SET، ثم شهادة CEFR الموثقة دولياً.' },
      { id: 4, icon: '📅', question: 'هل حاسبة مفاضلة 2026 متاحة الآن؟', answer: 'الحاسبة متاحة الآن بأرقام مفاضلة 2026 الرسمية.' },
      { id: 5, icon: '🎯', question: 'ماذا يعني أن معدّلي فوق 80؟', answer: 'معدّلك العالي يمنحك أفضلية في المنح الدراسية الممولة.' },
      { id: 6, icon: '💬', question: 'كيف أتواصل مع المركز؟', answer: 'واتساب أو اتصال مباشر، أو عبر قنواتنا على واتساب وتيليغرام.' }
    ]
  },
  'mufadala': {
    updates: [
      { id: 1, date: '2026-09-01', title: 'إعلان مواعيد المفاضلة', body: 'وزارة التعليم العالي أعلنت عن مواعيد فتح باب التسجيل للمفاضلة العامة 2026.', importance: 'عالي' },
      { id: 2, date: '2026-09-03', title: 'تحديث المعدلات', body: 'تم تحديث جداول المعدلات الرسمية حسب آخر القرارات.', importance: 'متوسط' }
    ],
    notifications: [
      { id: 1, date: '2026-09-01', title: 'تابعنا للحصول على آخر الأخبار', body: 'اشترك في القناة ليصلك كل جديد فور صدوره.' }
    ]
  }
};

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://altahhan.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,x-admin-token');
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') { sendJson(res, 405, { error: 'method not allowed' }); return; }
  if (!(await requireAdmin(req, res, 'seed'))) { return; }
  res.setHeader('Cache-Control', 'no-store');
  if (await rateLimit('seed:' + fingerprint(clientIp(req)) + ':' + clientIp(req), 4, 60)) {
    sendJson(res, 429, { error: 'rate limit exceeded' }); return;
  }
  try {
    for (const [page, data] of Object.entries(SEED)) {
      await redis.set('content:' + page, data);
    }
    res.end(JSON.stringify({ ok: true }));
  } catch (e) {
    console.error('seed failed:', e && e.message);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: 'seed failed' }));
  }
};
