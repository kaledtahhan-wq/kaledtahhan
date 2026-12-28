"use strict";
/* الهبوط من زر «مفاضلة 2026» في الرئيسية: ينزل الصفحة تلقائيًا إلى بداية قسم الحاسبة
   بدل البقاء في أعلى الصفحة عند بوصلة الميول.
   يعمل فقط عند القدوم من الرئيسية (?from=home)؛ أي رابط بلا هذه العلامة أو مع #hash
   يبقى على سلوكه السابق. يُرجع true إذا تولّى التمرير بنفسه. */
function muf26EntryFromHome(){
  try{
    if(location.hash)return false;
    if(new URLSearchParams(location.search).get("from")!=="home")return false;
    const target=document.getElementById("mufadala");
    if(!target)return false;
    const hdr=document.querySelector(".site-header");
    const offset=hdr?hdr.offsetHeight+12:12;
    const top=target.getBoundingClientRect().top+window.scrollY-offset;
    window.scrollTo({top:Math.max(top,0),behavior:"smooth"});
    return true;
  }catch(e){return false}
}
const I18N={ar:{"brand.title":"مركز الطحان","splash.name":"مركز الطحان","nav.home":"الرئيسية","nav.bousla":"البوصلة","nav.mufadala":"المفاضلة","nav.specs":"دليل الاختصاصات","nav.compare":"قارن تخصصين","nav.unis":"الجامعات والمعاهد","nav.news":"أخبار","nav.english":"لغة إنكليزية","nav.faq":"الأسئلة الشائعة","nav.contact":"تواصل","nav.virtual":"الجامعة الافتراضية","nav.openEdu":"التعليم المفتوح","nav.baccalaureate":"بكلوريا","hero.wheel.calc":"المفاضلة","hero.wheel.hub":"اختر وجهتك","hero.faqLink":"الأسئلة الشائعة","nav.courses":"دورات مجانية","nav.brandAria":"مركز الطحان - الرئيسية","nav.mainNavAria":"التنقل الرئيسي","about.eyebrow":"من نحن","about.title":"مركز الطحان للإرشاد الأكاديمي","about.sub":"نساعد طلاب سوريا على اتخاذ قرارات أكاديمية صحيحة منذ تأسيسنا. نؤمن بأن كل طالب يستحق تخصصاً يناسب ميوله وقدراته.","about.expTitle":"خبرة أكاديمية","about.expDesc":"فريق من المرشدين الأكاديميين المتخصصين في أنظمة القبول والمفاضلات السورية.","about.toolsTitle":"أدوات ذكية","about.toolsDesc":"اختبار تحليل الميول، حاسبة المفاضلة، مقارنة التخصصات — مبنيّة على بيانات رسمية.","about.consultTitle":"استشارة مباشرة","about.consultDesc":"استشارة أكاديمية شخصية عبر واتساب لتوضيح خياراتك ومسارك الجامعي.","tools.eyebrow":"كل أدواتك في مكان واحد","tools.title":"ثلاث خطوات لاختيار تخصصك","tools.sub":"من البوصلة إلى المفاضلة إلى شهادة اللغة — مسار متكامل صممناه لطلاب الثانوية.","tools.bouslaDesc":"10 أسئلة ذكية تحلل ميولك وتقترح التخصصات الأنسب بمعدّلك.","tools.mufadalaDesc":"أدخل فرعك ومعدّلك وسنعرض لك التخصصات المتاحة مع أرصدة القبول.","tools.englishDesc":"قدّر مستواك بسرعة ثم احصل على شهادة EF SET الرسمية.","tools.faqDesc":"إجابات سريعة وواضحة على أكثر ما يخطر ببالك عن المفاضلة والتقديم.","tools.note":"كلها متاحة للجميع — بدون تسجيل.","tools.sound":"الأصوات","tools.theme":"المظهر","tools.on":"مفعّل","tools.off":"مكتوم","tools.dark":"داكن","tools.light":"فاتح","tools.aria":"الإعدادات","tools.wa":"تواصل معنا عبر واتساب","tools.subscribe":"اشترك بالإشعارات","tools.menuToggle":"فتح القائمة","tools.backToTop":"العودة للأعلى","hero.h1_1":"ساعدنا أكثر من 5000 طالب على اختيار تخصصه الجامعي","hero.start":"بوصلة","hero.calc":"احسب مفاضلتك","hero.compare":"سبر الترشيحي","hero.faq":"الأسئلة الشائعة","hero.stat1":"أسئلة ذكية","hero.stat2":"مجالات تحليل","hero.stat3":"لغات الموقع","hero.stat4":"استشارة أكاديمية","hero.stat5":"زائراً استفادوا من الموقع","hero.tz":"بتوقيت سوريا","hero.compassLabel":"مركز الطحان","hero.cat0":"الطبي","hero.cat1":"الهندسة","hero.cat2":"الحاسوب","hero.cat3":"الأعمال","hero.cat4":"الإنسانيات","bousla.eyebrow":"اختبار التخصص","bousla.title":"اعرف تخصصك الجامعي من عقلك الباطن","bousla.sub":"١٣ سؤال سريع بيكشفولك التخصص اللي بيناسبك حسب صفاتك","quiz.intro.title":"اعرف تخصصك الجامعي من عقلك الباطن","quiz.intro.desc":"المعلومات إجبارية: القسم ومعدّلك تساعدنا نقترح عليك التخصصات المتاحة فعلاً بمعدّلك. إذا مش متأكد من المعدّل اتركه فارغاً.","quiz.section":"الفرع الدراسي","quiz.avg":"معدّلك (النسبة المئوية) — اختياري","quiz.avgPh":"مثال: 88.5","quiz.start":"ابدأ الاختبار","quiz.back":"السابق","quiz.analyzing":"بنحلّل ميولك...","quiz.analyzingSub":"مركز الطحان يقرأ نمط إجاباتك","quiz.resultTitle":"ميولك الغالبة: {cat}","quiz.resultSub":"نسبة الثبات {pct}٪ — مع قرب واضح لمجال {second} ({pct2}٪)","quiz.why":"لماذا هذا المجال؟","quiz.majors":"تخصصات تناسبك بمعدّلك","quiz.available":"متاح بمعدّلك","quiz.noMajors":"لا توجد تخصصات في مجاليك المتصدرين بمعدّلك الحالي — جرّب حاسبة المفاضلة لخيارات أوسع.","quiz.realData":"من بيانات المفاضلة الحقيقية 2026","quiz.majorsCount":"{n} تخصص متاح بمعدّلك في مجاليك المتصدرين","quiz.majorsMore":"و{n} تخصصاً آخر في الحاسبة","quiz.minLabel":"الحد الأدنى {min}٪","quiz.openToAll":"مقبول للجميع","quiz.cities":"{n} محافظة","quiz.majorsOpen":"+{n} آخر بمقبول للجميع","quiz.more":"+{n} أخرى","quiz.needAvg":"أدخل معدّلك في حاسبة المفاضلة لترى التخصصات المتاحة لك فعلياً.","quiz.note":"هذه نتيجة استرشادية عن ميولك، لا تُغني عن الاستشارة. التخصصات المقترحة هنا لأغراض توجيهك فقط؛ ولأرقام مفاضلة 2026 الرسمية حسب المحافظة ونوع القبول استخدم حاسبة المفاضلة.","quiz.again":"أعد الاختبار","quiz.share":"شارك نتيجتك","quiz.consult":"اطلب استشارة الآن","quiz.consultTpl":`مرحباً مركز الطحان، أريد استشارة.
الفرع: {branch}
المعدل: {avg}
نتيجة اختبار التخصص: {cat} ({pct}%)`,"quiz.shareTpl":`🎯 نتيجة اختباري مع مركز الطحان: {cat} ({pct}%)
ثم {cat2} ({pct2}%)
جرّب بوصلة الميول: {url}`,"quiz.mufadala":"مفاضلة مفصّلة","quiz.saveImg":"احفظ نتيجتك كصورة","quiz.saveImgFail":"تعذّر حفظ الصورة، جرّب من جديد","quiz.cardTitle":"نتيجة البوصلة — ميولك الجامعية","quiz.cardTop":"أقوى ميولك","quiz.cardNote":"نتيجة استرشادية من مركز الطحان","quiz.cardBadge":"شارتك","quiz.cardRank":"أقوى ميولك","quiz.cardStable":"نسبة الثبات","quiz.cardGrant":"شارة المعدّل","quiz.cardCta":"اعمل اختبارك على مركز الطحان","quiz.cardShare":"شارك البطاقة","quiz.cardDownload":"نزّل البطاقة","quiz.cardSaved":"تم تنزيل البطاقة — انشرها على إنستغرام أو واتساب 🎉","quiz.cardShareFail":"تعذّرت المشاركة على هذا المتصفح — نزّل البطاقة وشاركها يدوياً","quiz.cardShareCancel":"تم إلغاء المشاركة","quiz.share1":`أجبت عن اختبار مركز الطحان.
ميولي الغالبة: `,"quiz.share2":" (","mufadala.eyebrow":"الخطوة الثانية","mufadala.title":"حاسبة المفاضلة","mufadala.sub":"أدخل فرعك ومعدّلك، واعرف التخصصات المتاحة لك مرتبة من الأعلى رصيداً إلى الأقل.","mufadala.tab2026":"مفاضلة 2026","mufadala.form.title":"معلوماتك","mufadala.form.section":"الفرع الدراسي","mufadala.form.openCert":"نوع الشهادة","mufadala.form.instSpec":"اختصاص المعهد","mufadala.openCert.secondary":"شهادة ثانوية","mufadala.openCert.institute":"شهادة معهد تقاني","mufadala.form.avg":"المعدّل (٪)","mufadala.form.ph":"مثال: 88.5","mufadala.submit":"اعرض تخصصاتي","mufadala.note26":"ملاحظة: الأرقام مبنية على مفاضلة 2026، وتختلف حسب المحافظة والجامعة، والتعديل طوع عليها.","mufadala.choose":"احسب مفاضلتك","mufadala.chooseDesc":"أدخل فرعك ومعدّلك ونوع القبول والمحافظة، وسنعرض لك التخصصات المتاحة حسب أرقام مفاضلة 2026 مرتبة من الأعلى رصيداً إلى الأقل.","mufadala.your":"تخصصاتك المتاحة","mufadala.yourAvg":"معدّلك:","mufadala.empty":"لا تتوفر تخصصات جامعية ضمن هذا الفرع بمعدّلك الحالي، لكن تبقى خيارات المعاهد التقانية والتخصصات المفتوحة (يقبل جميع المتقدمين) متاحة. تواصل معنا لاستشارة حول أفضل الخيارات.","mufadala.copyLink":"نسخ رابط نتيجتك","mufadala.linkCopied":"تم نسخ رابط نتيجتك — أرسله لأهلك أو لمستشارك","mufadala.printPdf":"حفظ النتيجة PDF","mufadala.consult":"استشر مستشارك","mufadala.consultMsg":"مرحباً مركز الطحان، فرعي: {br}، معدلي: {avg}، عدد الاختصاصات المتاحة: {n}، أريد استشارة حول ترتيب رغباتي في مفاضلة {y}.","mufadala.printTitle":"ملخص تخصصاتك في المفاضلة","mufadala.printMajor":"التخصص","mufadala.printCut":"الحد الأدنى","mufadala.printFoot":"مركز الطحان — حاسبة مفاضلة وتوجيه تخصصات. التقديرات استرشادية وتخضع للملاحظات الرسمية.","toast.badAvg":"أدخل معدلاً صحيحاً","toast.range":"أدخل معدلاً بين 0 و100","mufadala.searchPh":"فلترة التخصصات…","mufadala.allCities":"كل المحافظات","mufadala.form.city":"المحافظة","mufadala.form.mode":"نوع القبول","mufadala.mode.general":"عام","mufadala.mode.parallel":"موازي","mufadala.mode.private":"خاصة","mufadala.mode.foreign":"عرب وأجانب","mufadala.mode.openEdu":"التعليم المفتوح","mufadala.mode.virtual":"الافتراضية","mufadala.soon":"قريباً","mufadala.pendingMsg":"سوف يتم تحديث القائمة عند صدور موعد التقديم للمفاضلة فعل زر الجرس ليصلك اشعار عن تفعيل الخدمة","mufadala.noForeignBranch":"إعلان مفاضلة الطلاب العرب والأجانب (رقم 9) يتضمن جداول الحدود الدنيا للفرعين العلمي والأدبي فقط. اختر الفرع العلمي أو الأدبي لعرض التخصصات.","mufadala.note26o":"البرامج المفتتحة في التعليم المفتوح في الجامعات الحكومية للعام الدراسي 2026–2027 حسب إعلان وزارة التعليم العالي والبحث العلمي. القبول بالتفاضل حسب المعدل، ولا توجد حدود دنيا معلنة.","mufadala.openNoSharia":"لا تتضمن برامج التعليم المفتوح مقبولين من الفرع الشرعي. اختر فرعاً آخر لعرض البرامج.","mufadala.openNoMin":"القبول بالتفاضل حسب المعدل، ولا يوجد حد أدنى معلن.","mufadala.openNoPrograms":"لا توجد برامج متاحة لهذا الاختيار. جرّب نوع شهادة أو فرعاً/اختصاصاً آخر.","mufadala.openAvail":"البرامج المتاحة","mufadala.openUniversities":"الجامعات المتاحة","mufadala.openCollege":"الكلية","mufadala.openNotesTitle":"ملاحظات الإعلان","mufadala.openFemaleOnly":"إناث حصراً","mufadala.openRequiresSecondary":"يشترط حيازة الشهادة الثانوية المطلوبة للتسجيل بالبرنامج","mufadala.openAllVocational":"يُقبل من جميع اختصاصات الثانوية المهنية والفنية","mufadala.openConsultMsg":"مرحباً مركز الطحان، نوع الشهادة: {cert}، الفرع/الاختصاص: {br}، عدد البرامج المتاحة: {n}، أريد استشارة حول ترتيب رغباتي في التعليم المفتوح {y}.","mufadala.note26f":"الحدود الدنيا مأخوذة من إعلان مفاضلة الطلاب العرب والأجانب رقم 9 للعام 2026 - 2027 (شهادة سورية أو غير سورية معادلة، دورة 2025 أو 2026). يُعتمد معدل الشهادة السورية بعد طي درجة اللغة الأجنبية الأقل (على أساس 2400 للعلمي و2200 للأدبي)، وهذه الحدود تخص الجامعات والمعاهد الحكومية، ويمكنك إدراج رغبات الجامعات الخاصة في نفس بطاقة المفاضلة (راجع خيار «خاصة»).","mufadala.trade":"المهنة","mufadala.tradePick":"اختر مهنتك…","mufadala.pickTrade":"اختر مهنتك من القائمة لتظهر لك الاختصاصات المتاحة في الجامعات الخاصة.","mufadala.noPrivateBranch":"إعلان مفاضلة الجامعات الخاصة لا يتضمن جدول حدود قبول للثانوية الشرعية. راجع إعلان وزارة التعليم العالي أو تواصل معنا للاستشارة.","mufadala.note26p":"حدود القبول مأخوذة من إعلان مفاضلة الجامعات الخاصة (المأجورة) رقم 7 للعام 2026 - 2027. القبول في الجامعة الخاصة نهائي، ولا يحق للطالب الاستنكاف أو تغيير القبول.","mufadala.note26v":"الحدود الدنيا مأخوذة من دليل مفاضلة خريف 2026 للجامعة الافتراضية. تُعرض التخصصات التي معدلّك فيها يوافق الحد الأدنى أو يتجاوزه، مرتبة من الأعلى حداً إلى الأدنى، مع فصل الإجازات عن المعاهد.","mufadala.grpLo":"هامش ضيق (أقل من 4 نقاط)","mufadala.grpMid":"هامش متوسط (من 4 إلى 10)","mufadala.grpHi":"هامش مريح (10 نقاط فأكثر)","mufadala.openToAll":"جميع المتقدمين","mufadala.minimum":"الحد الأدنى","mufadala.gapOpen":"مفتوح","mufadala.noMatch":"لا توجد اختصاصات مطابقة. جرّب تغيير المحافظة أو نوع القبول (عام / موازي)، أو ابحث بكلمة أخرى.","mufadala.printSub":"ملخص النتيجة","mufadala.consultMode":"نوع القبول","english.eyebrow":"بوابة اللغة","english.title":"شهادة دولية باللغة الإنكليزية","english.desc":"مسار رسمي موجّه: تقدير سريع لمستواك على مقياس CEFR، ثم اختبار EF SET الرسمي، ثم شهادة موثقة من مؤسسة EF.","english.step1.t":"تقديرك السريع","english.step1.d":"أجب عن 12 سؤالاً بتغذية راجعة فورية لتعرف مستواك التقريبي على مقياس CEFR من A1 إلى C2.","english.step2.t":"اختبار EF SET الرسمي","english.step2.d":"أكمل الاختبار الرسمي من مؤسسة EF للتعليم — يستغرق نحو 50 دقيقة ونتيجته فورية.","english.step3.t":"شهادة معتمدة دولياً","english.step3.d":"احصل على شهادتك الموثقة على مقياس CEFR المعتمد لدى الجامعات وأرباب العمل حول العالم.","english.quick.title":"ابدأ بتقديرك السريع","english.quick.desc":"خطوة تشخيصية قبل الاختبار الرسمي، تحدد مستواك التقريبي وتوجهك نحو نقطة الانطلاق الصحيحة.","english.check1":"بدون تسجيل، وبلا بيانات شخصية.","english.check2":"نتيجة فورية مع تحليل مهاراتك: القواعد والمفردات والقراءة.","english.check3":"على مقياس CEFR المعترف به عالمياً (A1 – C2).","english.try":"جرّب الآن","english.cardDesc":"12 سؤالاً · 4 دقائق · تغذية راجعة فورية لكل إجابة","english.start":"ابدأ التقدير","english.back":"السابق","english.next":"السؤال التالي","english.result":"عرض النتيجة","english.correct":"إجابة صحيحة!","english.wrong":"إجابة خاطئة","english.answerIs":"الإجابة الصحيحة:","english.expl":"التوضيح","english.bandLabel":"مستواك التقريبي","english.scoreLine":"أجبت صحيحاً عن {score} من {total} أسئلة","english.bandLabel2":"مستواك","english.grammar":"قواعد","english.vocab":"مفردات","english.reading":"قراءة","english.listening":"استماع","english.restart":"إعادة التقدير","english.efset":"اختبار EF SET الرسمي","english.reco":"نتيجتك تقريبية ولا تغني عن اختبار EF SET الرسمي للحصول على شهادة معتمدة.","contact.eyebrow":"بأي وقت","contact.title":"تواصل معنا","contact.desc":"فريق مركز الطحان جاهز يجاوب عن أسئلتك ويأخذ معك استشارة — واتساب أو اتصال.","news.eyebrow":"جديدنا","news.title":"أخبار المفاضلة 2026","news.desc":"آخر مستجدات صدور نتائج البكلوريا وملاحظات المفاضلة الجامعية — تابعها أولاً بأول.","news.when":"المتوقع: آب (أغسطس) 2026","news.item1.t":"هل صدرت مفاضلة 2026؟","news.item1.d":"نعم — حاسبة المفاضلة تعمل الآن بأرقام مفاضلة 2026 الرسمية، مع تصفية حسب المحافظة ونوع القبول (عام / موازي)، وحديث تلقائي عند صدور أي تعديل.","news.pending":"بانتظار الإعلان الرسمي","news.item2.t":"قناة أخبار مفاضلة 2026 على واتساب","news.item2.d":"انضم إلى قناة الأخبار المخصصة — تصلك لحظة صدور الملاحظات والأرقام مباشرة على واتساب، قبل أي مصدر آخر.","news.follow":"انضم للقناة","contact.wa.title":"استشارة واتساب","contact.wa.desc":"رسالة واحدة تفصلك عن استشارة أكاديمية من خبراء التوجيه الجامعي.","contact.wa.cta":"استشارة عبر واتساب","contact.call.title":"اتصل بنا","contact.callCta":"اتصال مباشر","contact.ig.title":"إنستغرام","contact.ig.desc":"نصائح توجيه جامعي ومنشورات يومية على حسابنا الرسمي.","contact.ig.cta":"تابعنا","contact.fb.title":"فيسبوك","contact.fb.desc":"صفحتنا الرسمية: أخبار المركز والمفاضلة والمحتوى التعليمي.","contact.fb.cta":"تابع الصفحة","contact.channel.title":"قناة مفاضلة 2026","contact.channel.desc":"أخبار وأرقام المفاضلة أولاً بأول، عبر واتساب.","contact.channel.cta":"قناة أخبار مفاضلة 2026","contact.grants.title":"مجموعة المنح","contact.grants.desc":"منح خارجية وفرص تعليمية محدّثة باستمرار.","contact.grants.cta":"قناة المنح","contact.svu":"طلاب الجامعة الافتراضية","contact.oedu":"طلاب التعليم المفتوح","contact.bacc":"منهاج البكلوريا التفاعلي","contact.soon":"قريباً","grants.badge":"منح دراسية ممولة","grants.title":"معدّلك العالي يمنحك أفضلية في المنح الدراسية الممولة","grants.desc":"انضم إلى قناة المنح لتصلك المنح الممولة في أسرع وقت وضمن الأولوية.","grants.cta":"انضم إلى قناة المنح","faq.eyebrow":"الأسئلة المتكررة","faq.title":"أسئلة شائعة","faq.sub":"إجابات سريعة وواضحة على أكثر ما يخطر ببالك.","faq.q1":"ما هي المفاضلات التي يمكن التقدم لها؟","faq.a1.intro":"تتعدد مسارات التقديم للتعليم الجامعي، ولكلٍّ شروطه وأرصدته ومواعيده:","faq.a1.govT":"المفاضلة الحكومية العامة","faq.a1.govD":"التقديم على الجامعات الحكومية ضمن المقاعد العامة وفق معدلات القبول الرسمية.","faq.a1.parT":"المفاضلة الموازية (الموازي)","faq.a1.parD":"مقاعد إضافية برسوم دراسية على الجامعات الحكومية.","faq.a1.priT":"الجامعات الخاصة","faq.a1.priD":"قبول مباشر من كل جامعة وفق شروطها الخاصة.","faq.a1.openT":"التعليم المفتوح","faq.a1.openD":"برامج مرنة تتيح التعلم دون الحاجة للحضور اليومي.","faq.a1.virT":"الجامعة الافتراضية","faq.a1.virD":"تعلّم عن بُعد بمناهج إلكترونية وشهادات معتمدة.","faq.a1.note":"تُنشر تفاصيل كل مفاضلة تباعاً فور صدور القرارات الرسمية الخاصة بها.","faq.q2":"هل الخدمات متاحة للجميع؟","faq.a2":"نعم، اختبار البوصلة والتقدير السريع للإنكليزية والاستشارة الأولية متاحة، والشهادة الدولية تصدر عبر مسار رسمي.","faq.q3":"كيف أحصل على شهادة الإنكليزية؟","faq.a3":"عبر ثلاث خطوات: تقديرك السريع في الموقع، ثم اختبار EF SET الرسمي، ثم شهادة CEFR الموثقة دولياً والمعتمدة لدى الجامعات وأرباب العمل.","faq.q4":"هل حاسبة مفاضلة 2026 متاحة الآن؟","faq.a4":"نعم، الحاسبة تعمل الآن بأرقام مفاضلة 2026 الرسمية، مع تصفية حسب المحافظة ونوع القبول (عام / موازي). تُحدَّث تلقائياً عند صدور أي تعديل من وزارة التعليم العالي.","faq.q5":"ماذا يعني أن معدّلي فوق 80؟","faq.a5":"معدّلك العالي يمنحك أفضلية في المنح الدراسية الممولة؛ انضم إلى قناة المنح لتكون ضمن الأولوية عند الإعلان عن أي منحة ممولة.","faq.q6":"كيف أتواصل مع المركز؟","faq.a6":"واتساب أو اتصال مباشر على الأرقام الظاهرة في قسم التواصل، أو عبر قنواتنا على واتساب وتيليغرام وإنستغرام.","footer.brand":"مركز الطحان","footer.rights":"© 2026 مركز الطحان — جميع الحقوق محفوظة","compare.title":"قارن تخصصين","compare.desc":"اختر تخصصين لترى جنباً إلى جنب الحد الأدنى ومدة الدراسة وطلب سوق العمل.","compare.major1":"التخصص الأول","compare.major2":"التخصص الثاني","compare.search":"ابحث عن تخصص…","compare.pick":"اختر تخصصاً…","compare.rows.fits":"يناسبك إذا","compare.rows.dur":"مدة الدراسة","compare.rows.type":"نوع التخصص","compare.rows.both":"في الاختصاصين معاً","specs.eyebrow":"دليل شامل","specs.title":"دليل الاختصاصات الجامعية","specs.desc":"كل الاختصاصات الجامعية والمهنية المتاحة في سوريا — التصنيف والمدة المعتادة وطبيعة الدراسة ومن يناسبه كل اختصاص.","specs.search":"ابحث عن اختصاص…","specs.all":"جميع الاختصاصات","specs.choose":"اختر فئة أعلاه لاستعراض اختصاصاتها","specs.dur":"المدة المعتادة","specs.fits":"يناسبك إذا","specs.uni":"جامعة","specs.inst":"معهد تقاني","specs.prog":"برنامج خاص","specs.found":"اختصاصاً","unis.eyebrow":"وجهتك التالية","unis.title":"الجامعات والمعاهد","unis.desc":"دليل الجامعات الحكومية والخاصة والمعاهد التقانية في سوريا، من أقدمها إلى أحدثها.","unis.search":"ابحث عن جامعة أو معهد…","unis.gov":"الجامعات الحكومية","unis.priv":"الجامعات الخاصة","unis.inst":"المعاهد","unis.chooseType":"اختر نوعاً أعلاه لاستعراض محافظاته","unis.chooseGov":"اختر محافظة لعرض مؤسساتها","unis.backGovs":"كل المحافظات","unis.govPh":"اكتب اسم المحافظة…","unis.empty":"لا نتائج مطابقة لبحثك"}};let LANG="ar";function L(e){return e==null?"":e[LANG]??e.ar??e}function t(e){const a=I18N[LANG];return a&&a[e]!=null?a[e]:I18N.ar[e]??e}function tt(e,a){let i=t(e);return a&&Object.keys(a).forEach(o=>{i=i.split("{"+o+"}").join(a[o])}),i}const CONTACT={phones:["0947627404","0999278956"],whatsapp:"963999278956",waBase:"https://wa.me/963999278956"},BRANCHES=[{id:"علمي",n:{ar:"علمي",en:"Scientific",fr:"Scientifique",es:"Científico"}},{id:"أدبي",n:{ar:"أدبي",en:"Literary",fr:"Littéraire",es:"Literario"}},{id:"صناعي",n:{ar:"صناعي",en:"Industrial",fr:"Industriel",es:"Industrial"}},{id:"تجاري",n:{ar:"تجاري",en:"Commercial",fr:"Commercial",es:"Comercial"}},{id:"شرعي",n:{ar:"شرعي",en:"Islamic Studies",fr:"Études islamiques",es:"Estudios islámicos"}},{id:"فنون",n:{ar:"فنون",en:"Arts",fr:"Arts",es:"Artes"}}],CATEGORIES=[{id:"med",name:{ar:"القطب الطبي والصحي",en:"Medical & Health",fr:"Médecine et Santé",es:"Medicina y Salud"},icon:"🩺",color:"#10b981",why:[{ar:"شغفك بمساعدة الناس وخدمتهم مباشرة",en:"Your passion for directly helping and serving people",fr:"Votre passion pour aider les gens directement",es:"Tu pasión por ayudar a las personas directamente"},{ar:"اهتمامك بصحة الإنسان والأبحاث الطبية",en:"Your interest in human health and medical research",fr:"Votre intérêt pour la santé humaine et la recherche médicale",es:"Tu interés por la salud humana y la investigación médica"},{ar:"صبرك على التفاصيل والدقة العلمية",en:"Your patience with details and scientific precision",fr:"Votre patience pour le détail et la rigueur scientifique",es:"Tu paciencia con los detalles y la precisión científica"}]},{id:"eng",name:{ar:"الهندسة والعمارة",en:"Engineering & Architecture",fr:"Ingénierie et Architecture",es:"Ingeniería y Arquitectura"},icon:"🏗️",color:"#f59e0b",why:[{ar:"حماسك للأشياء الملموسة التي تُبنى وتُنجز",en:"Your excitement for tangible things that get built",fr:"Votre enthousiasme pour les choses concrètes qui se construisent",es:"Tu entusiasmo por las cosas tangibles que se construyen"},{ar:"اهتمامك بالرياضيات والفيزياء والتصميم",en:"Your interest in mathematics, physics and design",fr:"Votre intérêt pour les maths, la physique et le design",es:"Tu interés por las matemáticas, la física y el diseño"},{ar:"قدرتك على تحويل الأفكار إلى مشاريع حقيقية",en:"Your ability to turn ideas into real projects",fr:"Votre capacité à transformer des idées en projets réels",es:"Tu capacidad para convertir ideas en proyectos reales"}]},{id:"cs",name:{ar:"الحاسوب والذكاء الاصطناعي",en:"Computer Science & AI",fr:"Informatique et IA",es:"Informática e IA"},icon:"💻",color:"#3b82f6",why:[{ar:"حبك للبرمجة وحل المشكلات بالمنطق",en:"Your love for coding and solving problems with logic",fr:"Votre amour de la programmation et de la résolution logique",es:"Tu amor por la programación y resolver problemas con lógica"},{ar:"شغفك بالتقنية وتطورها السريع",en:"Your passion for technology and its fast evolution",fr:"Votre passion pour la technologie et son évolution rapide",es:"Tu pasión por la tecnología y su rápida evolución"},{ar:"تفكيرك التحليلي القائم على البيانات",en:"Your analytical, data-driven thinking",fr:"Votre pensée analytique fondée sur les données",es:"Tu pensamiento analítico basado en datos"}]},{id:"biz",name:{ar:"الأعمال والاقتصاد",en:"Business & Economics",fr:"Affaires et Économie",es:"Negocios y Economía"},icon:"📈",color:"#8b5cf6",why:[{ar:"رغبتك في القيادة واتخاذ القرار",en:"Your desire to lead and make decisions",fr:"Votre envie de diriger et de prendre des décisions",es:"Tu deseo de liderar y tomar decisiones"},{ar:"اهتمامك بالمال والأسواق وريادة الأعمال",en:"Your interest in money, markets and entrepreneurship",fr:"Votre intérêt pour l'argent, les marchés et l'entrepreneuriat",es:"Tu interés por el dinero, los mercados y el emprendimiento"},{ar:"مهارتك في التنظيم والتخطيط والتواصل",en:"Your skills in organizing, planning and communicating",fr:"Votre sens de l'organisation, de la planification et de la communication",es:"Tu habilidad para organizar, planificar y comunicar"}]},{id:"hum",name:{ar:"الإنسانيات والآداب",en:"Humanities & Arts",fr:"Sciences humaines et Lettres",es:"Humanidades y Letras"},icon:"📚",color:"#ec4899",why:[{ar:"شغفك بالقراءة والكتابة والتعبير",en:"Your passion for reading, writing and expression",fr:"Votre passion pour la lecture, l'écriture et l'expression",es:"Tu pasión por la lectura, la escritura y la expresión"},{ar:"حساسيتك للقضايا الاجتماعية والثقافية",en:"Your sensitivity to social and cultural issues",fr:"Votre sensibilité aux enjeux sociaux et culturels",es:"Tu sensibilidad a los temas sociales y culturales"},{ar:"رؤيتك الإنسانية والاهتمام بالفن واللغة",en:"Your humanistic vision and love of art and language",fr:"Votre vision humaniste et votre goût pour l'art et la langue",es:"Tu visión humanista y tu interés por el arte y el lenguaje"}]}],QUESTIONS=[{text:{ar:"بمجموعة شغل، أي دور أكثر إغراءً لك؟",en:"In a group project, which role tempts you most?",fr:"Dans un projet de groupe, quel rôle vous attire le plus ?",es:"En un trabajo en grupo, ¿qué rol te atrae más?"},options:[{t:{ar:"قيادة الفريق وتوزيع المهام وتحقيق الأهداف",en:"Leading the team, assigning tasks and hitting goals",fr:"Diriger l'équipe, répartir les tâches et atteindre les objectifs",es:"Liderar el equipo, repartir tareas y lograr objetivos"},w:[.1,.05,.05,.6,.2]},{t:{ar:"تحليل البيانات واقتراح حلول المشكلة",en:"Analysing data and proposing solutions",fr:"Analyser les données et proposer des solutions",es:"Analizar datos y proponer soluciones"},w:[.05,.3,.4,.2,.05]},{t:{ar:"التصميم والإبداع في شكل المنتج النهائي",en:"Designing and being creative with the final product",fr:"Concevoir et créer le produit final",es:"Diseñar y ser creativo con el producto final"},w:[.05,.3,.1,.1,.45]},{t:{ar:"الوقوف بجانب الناس وتقديم المساعدة المباشرة",en:"Standing by people and helping them directly",fr:"Aider les gens directement",es:"Ayudar a las personas directamente"},w:[.6,.05,.05,.1,.2]}]},{text:{ar:"ما المادة الأكثر متعةً لك بالمدرسة؟",en:"Which school subject do you enjoy most?",fr:"Quelle matière scolaire préférez-vous ?",es:"¿Qué asignatura te gusta más?"},options:[{t:{ar:"علم الأحياء والكيمياء",en:"Biology and chemistry",fr:"La biologie et la chimie",es:"Biología y química"},w:[.7,.15,.05,.05,.05]},{t:{ar:"الرياضيات والفيزياء",en:"Mathematics and physics",fr:"Les mathématiques et la physique",es:"Matemáticas y física"},w:[.05,.6,.25,.05,.05]},{t:{ar:"المعلوماتية والبرمجة",en:"Computer science and programming",fr:"L'informatique et la programmation",es:"Informática y programación"},w:[.05,.15,.7,.05,.05]},{t:{ar:"اللغة والتاريخ والفلسفة",en:"Language, history and philosophy",fr:"Les langues, l'histoire et la philosophie",es:"Lengua, historia y filosofía"},w:[.05,.05,.05,.15,.7]}]},{text:{ar:"بعد التخرج، ما صورة العمل المثالي بالنسبة لك؟",en:"After graduation, what does your ideal job look like?",fr:"Après le diplôme, à quoi ressemble votre travail idéal ?",es:"Tras graduarte, ¿cómo es tu trabajo ideal?"},options:[{t:{ar:"في مشفى أو مختبر أو عيادة طبية",en:"In a hospital, lab or clinic",fr:"Dans un hôpital, un laboratoire ou une clinique",es:"En un hospital, laboratorio o clínica"},w:[.8,.05,.05,.05,.05]},{t:{ar:"في موقع بناء أو مصنع أو مكتب هندسي",en:"On a construction site, in a factory or an engineering office",fr:"Sur un chantier, dans une usine ou un bureau d'ingénierie",es:"En una obra, fábrica u oficina de ingeniería"},w:[.05,.75,.1,.05,.05]},{t:{ar:"خلف شاشة في شركة تقنية أو شركة ناشئة",en:"Behind a screen at a tech company or startup",fr:"Derrière un écran dans une entreprise tech ou une start-up",es:"Detrás de una pantalla en una empresa tecnológica o startup"},w:[.05,.1,.75,.05,.05]},{t:{ar:"تدريس أو إعلام أو عمل حر إبداعي",en:"Teaching, media or creative freelance work",fr:"Enseignement, médias ou travail créatif indépendant",es:"Enseñar, medios o trabajo creativo independiente"},w:[.1,.05,.05,.2,.6]}]},{text:{ar:"شو بيحفّزك أكثر؟",en:"What motivates you most?",fr:"Qu'est-ce qui vous motive le plus ?",es:"¿Qué te motiva más?"},options:[{t:{ar:"اكتشافات علمية وإنقاذ أرواح",en:"Scientific discoveries and saving lives",fr:"Les découvertes scientifiques et sauver des vies",es:"Descubrimientos científicos y salvar vidas"},w:[.75,.1,.05,.05,.05]},{t:{ar:"مشاريع ملموسة تشوفها بعينك",en:"Tangible projects you can see with your own eyes",fr:"Des projets concrets et visibles",es:"Proyectos tangibles que ves con tus propios ojos"},w:[.05,.7,.1,.1,.05]},{t:{ar:"حلول تقنية تبسّط حياة الناس",en:"Tech solutions that simplify people's lives",fr:"Des solutions tech qui simplifient la vie",es:"Soluciones tecnológicas que simplifican la vida"},w:[.05,.15,.7,.05,.05]},{t:{ar:"قصص إنسانية وتأثير بالمجتمع",en:"Human stories and social impact",fr:"Les histoires humaines et l'impact social",es:"Historias humanas e impacto social"},w:[.05,.05,.05,.25,.6]}]},{text:{ar:"أكتر شي بتنبسط لما تتعلمه خارج المدرسة؟",en:"What do you most enjoy learning outside school?",fr:"Qu'aimez-vous apprendre en dehors de l'école ?",es:"¿Qué disfrutas aprender fuera del colegio?"},options:[{t:{ar:"صحة وغذاء وإسعافات أولية",en:"Health, nutrition and first aid",fr:"La santé, la nutrition et les premiers secours",es:"Salud, nutrición y primeros auxilios"},w:[.7,.1,.05,.05,.1]},{t:{ar:"صيانة وتركيب وتفكيك الأجهزة",en:"Repairing and assembling devices",fr:"Réparer et assembler des appareils",es:"Reparar y montar dispositivos"},w:[.05,.7,.15,.05,.05]},{t:{ar:"لغات برمجة وذكاء اصطناعي",en:"Programming languages and AI",fr:"Les langages de programmation et l'IA",es:"Lenguajes de programación e IA"},w:[.05,.1,.75,.05,.05]},{t:{ar:"مهارات تواصل وتسويق وإدارة",en:"Communication, marketing and management skills",fr:"La communication, le marketing et la gestion",es:"Habilidades de comunicación, marketing y gestión"},w:[.05,.05,.05,.65,.2]}]},{text:{ar:"بيوم عطلتك، وين بتروح؟",en:"On your day off, where do you go?",fr:"Pendant votre jour de congé, où allez-vous ?",es:"En tu día libre, ¿adónde vas?"},options:[{t:{ar:"متحف علمي أو معرض صحي",en:"A science museum or health exhibition",fr:"Un musée scientifique ou une exposition santé",es:"Un museo de ciencias o una exposición de salud"},w:[.6,.2,.05,.05,.1]},{t:{ar:"معرض تقني أو موقع معماري",en:"A tech fair or an architectural site",fr:"Un salon tech ou un site architectural",es:"Una feria de tecnología o un sitio arquitectónico"},w:[.05,.6,.25,.05,.05]},{t:{ar:"هاكاثون أو ورشة برمجة",en:"A hackathon or coding workshop",fr:"Un hackathon ou un atelier de code",es:"Un hackatón o taller de programación"},w:[.05,.1,.7,.1,.05]},{t:{ar:"مقهى مع أصدقاء أو فعالية ثقافية",en:"A café with friends or a cultural event",fr:"Un café entre amis ou un événement culturel",es:"Un café con amigos o un evento cultural"},w:[.05,.05,.05,.35,.5]}]},{text:{ar:"ما رأيك بالتطور السريع بالعالم؟",en:"What do you think of the world's rapid change?",fr:"Que pensez-vous de l'évolution rapide du monde ?",es:"¿Qué opinas del rápido avance del mundo?"},options:[{t:{ar:"لازم نركز فيه على صحة الناس وسلامتهم",en:"We must focus on people's health and safety",fr:"Il faut se concentrer sur la santé et la sécurité des gens",es:"Debemos centrarnos en la salud y seguridad de las personas"},w:[.65,.1,.1,.05,.1]},{t:{ar:"بيأثر إيجاباً على البنى التحتية والمدن",en:"It positively impacts infrastructure and cities",fr:"Il améliore les infrastructures et les villes",es:"Afecta positivamente a las infraestructuras y ciudades"},w:[.05,.65,.15,.1,.05]},{t:{ar:"أساسه التقنية والبيانات الذكية",en:"Its core is technology and smart data",fr:"Son fondement est la tech et les données intelligentes",es:"Su base es la tecnología y los datos inteligentes"},w:[.05,.1,.7,.1,.05]},{t:{ar:"لازم نواكبه بمهارات الناس وإنسانيتهم",en:"We must keep up with people's skills and humanity",fr:"Il faut suivre avec les compétences et l'humanité",es:"Hay que acompañarlo con las habilidades y la humanidad"},w:[.1,.05,.05,.3,.5]}]},{text:{ar:"شو الدور اللي بتتقنه بالفريق؟",en:"Which role do you master in a team?",fr:"Quel rôle maîtrisez-vous dans une équipe ?",es:"¿Qué papel dominas en un equipo?"},options:[{t:{ar:"المخطّط والمنسّق بين الجميع",en:"The planner and coordinator",fr:"Le planificateur et coordinateur",es:"El planificador y coordinador"},w:[.05,.15,.05,.65,.1]},{t:{ar:"المنفّذ الدقيق والمتخصص",en:"The precise executor and specialist",fr:"L'exécutant précis et spécialisé",es:"El ejecutor preciso y especialista"},w:[.25,.45,.15,.1,.05]},{t:{ar:"صاحب الأفكار والمبتكر",en:"The idea person and innovator",fr:"L'innovateur et porteur d'idées",es:"El innovador con ideas"},w:[.05,.3,.5,.05,.1]},{t:{ar:"الملهم والمقنع للآخرين",en:"The inspirer and persuader",fr:"L'inspirateur et le persuasif",es:"El que inspira y convence"},w:[.05,.05,.05,.35,.5]}]},{text:{ar:"ما التحدّي اللي بتتمنى تحلّه؟",en:"What challenge do you dream of solving?",fr:"Quel défi rêvez-vous de résoudre ?",es:"¿Qué desafío sueñas con resolver?"},options:[{t:{ar:"مرض شخص قريب منك أو من مجتمعك",en:"A disease affecting someone close to you or your community",fr:"Une maladie touchant un proche ou votre communauté",es:"Una enfermedad que afecta a alguien cercano o a tu comunidad"},w:[.75,.05,.05,.05,.1]},{t:{ar:"مبنى أو طريق يخدم بلدك",en:"A building or road serving your country",fr:"Un bâtiment ou une route pour votre pays",es:"Un edificio o carretera que sirva a tu país"},w:[.05,.75,.1,.05,.05]},{t:{ar:"تطبيق بيسهّل حياة الآلاف",en:"An app that makes life easier for thousands",fr:"Une app qui simplifie la vie de milliers de gens",es:"Una app que facilite la vida a miles"},w:[.05,.1,.75,.05,.05]},{t:{ar:"مشروع بيعطي فرص عمل لأشخاص كتار",en:"A project creating jobs for many people",fr:"Un projet créant des emplois pour beaucoup",es:"Un proyecto que cree empleos para muchos"},w:[.05,.05,.05,.7,.15]}]},{text:{ar:"الرؤية اللي بتخلّيك تصحى من النوم؟",en:"What vision makes you wake up in the morning?",fr:"Quelle vision vous fait vous lever le matin ?",es:"¿Qué visión te hace levantarte por la mañana?"},options:[{t:{ar:"أساعد الناس يعيشوا أطول وبصحة أفضل",en:"Helping people live longer, healthier lives",fr:"Aider les gens à vivre plus longtemps et en meilleure santé",es:"Ayudar a la gente a vivir más y con mejor salud"},w:[.75,.1,.05,.05,.05]},{t:{ar:"أبني أشياء تليق ببلدي وبتاريخي",en:"Building things worthy of my country and history",fr:"Construire des choses dignes de mon pays et de son histoire",es:"Construir cosas dignas de mi país y su historia"},w:[.05,.7,.1,.1,.05]},{t:{ar:"أبتكر منتج تقني عالمي ينطلق من هنا",en:"Creating a global tech product launched from here",fr:"Créer un produit tech mondial lancé d'ici",es:"Crear un producto tecnológico mundial lanzado desde aquí"},w:[.05,.1,.75,.05,.05]},{t:{ar:"أؤثر بالمجتمع وأغيّر حياة الناس",en:"Impacting society and changing people's lives",fr:"Avoir un impact sur la société et changer des vies",es:"Impactar a la sociedad y cambiar vidas"},w:[.1,.05,.05,.25,.55]}]}];const EF_QUESTIONS=[{"q":"She ___ to work every day.","opts":["go","goes","going","gone"],"a":1,"lvl":"A1","cat":"g","expl":{"ar":"مع الضمير she/he/it نضيف s للفعل: goes.","en":"With she/he/it we add -s to the verb: goes.","fr":"Avec she/he/it on ajoute -s au verbe : goes.","es":"Con she/he/it añadimos -s al verbo: goes."}},{"q":"I need to ___ a doctor.","opts":["see","watch","look","meet"],"a":0,"lvl":"A1","cat":"v","expl":{"ar":"التعبير الصحيح لزيارة الطبيب هو see a doctor.","en":"The correct collocation is \"see a doctor\".","fr":"La bonne expression est « see a doctor ».","es":"La colocación correcta es \"see a doctor\"."}},{"q":"I have lived in Damascus ___ 2010.","opts":["since","for","from","at"],"a":0,"lvl":"A2","cat":"g","expl":{"ar":"مع نقطة بداية زمنية محددة (2010) نستخدم since.","en":"With a specific starting point (2010) we use \"since\".","fr":"Avec un point de départ précis (2010) on utilise « since ».","es":"Con un punto de inicio concreto (2010) usamos \"since\"."}},{"q":"Choose the correct sentence:","opts":["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],"a":2,"lvl":"A2","cat":"g","expl":{"ar":"بعد doesn't يأتي الفعل بصيغة المصدر دون s.","en":"After \"doesn't\" the verb stays in its base form without -s.","fr":"Après « doesn't » le verbe reste à la forme de base sans -s.","es":"Después de \"doesn't\" el verbo queda en infinitivo sin -s."}},{"q":"If I ___ rich, I would travel the world.","opts":["am","was","were","be"],"a":2,"lvl":"B1","cat":"g","expl":{"ar":"في الجمل الشرطية الثانية نستخدم were لجميع الضمائر.","en":"In second conditionals we use \"were\" for all subjects.","fr":"Dans les conditionnelles de type 2 on utilise « were » pour tous les sujets.","es":"En los condicionales de tipo 2 usamos \"were\" para todos los sujetos."}},{"q":"The project was postponed ___ the lack of funds.","opts":["because","due to","although","despite"],"a":1,"lvl":"B1","cat":"v","expl":{"ar":"قبل الاسم (the lack of funds) نستخدم due to.","en":"Before a noun phrase we use \"due to\".","fr":"Devant un nom on utilise « due to ».","es":"Ante un sintagma nominal usamos \"due to\"."}},{"q":"By the time we arrived, the movie ___.","opts":["started","has started","had started","starts"],"a":2,"lvl":"B2","cat":"g","expl":{"ar":"حدث وقع قبل حدث آخر في الماضي: past perfect (had started).","en":"An action before another past action needs the past perfect: had started.","fr":"Une action antérieure à une autre au passé exige le past perfect : had started.","es":"Una acción anterior a otra pasada requiere el past perfect: had started."}},{"q":"She's very ___; she always notices small details.","opts":["naive","arrogant","perceptive","gullible"],"a":2,"lvl":"B2","cat":"v","expl":{"ar":"perceptive تعني «سريعة الملاحظة» وهي المناسبة للسياق.","en":"\"Perceptive\" means quick to notice things — the right fit here.","fr":"« Perceptive » signifie « observatrice » — c'est le bon choix.","es":"\"Perceptive\" significa perspicaz — es la opción correcta."}},{"q":"Despite the rain, they ___ to complete the marathon.","opts":["succeeded","managed in","managed to","succeeded for"],"a":2,"lvl":"B2","cat":"v","expl":{"ar":"التعبير الصحيح للنجاح في شيء هو manage to + مصدر.","en":"To express success in an action we use \"manage to\" + infinitive.","fr":"Pour exprimer la réussite d'une action : « manage to » + infinitif.","es":"Para expresar éxito usamos \"manage to\" + infinitivo."}},{"q":"His argument was so ___ that nobody could refute it.","opts":["feeble","compelling","obscure","biased"],"a":1,"lvl":"C1","cat":"v","expl":{"ar":"compelling = مقنع جداً. الحجة المقنعة لا يمكن دحضها.","en":"\"Compelling\" = very convincing. A compelling argument can't be refuted.","fr":"« Compelling » = très convaincant. On ne peut le réfuter.","es":"\"Compelling\" = muy convincente. Un argumento convincente no puede refutarse."}},{"q":"The committee was ___ about the outcome; they could not reach a consensus.","opts":["adamant","reticent","divided","unanimous"],"a":2,"lvl":"C1","cat":"v","expl":{"ar":"عجزهم عن الوصول لإجماع يعني أنهم منقسمون: divided.","en":"Not reaching consensus means they were split: divided.","fr":"Ne pas aboutir à un consensus signifie « divided » (divisé).","es":"No lograr consenso significa estar divididos: divided."}},{"q":"The findings are ___ with previous research, confirming the validity of the results.","opts":["commensurate","consistent","coherent","comparable"],"a":1,"lvl":"C2","cat":"r","expl":{"ar":"consistent with = متسق مع. النتائج المتفقة تؤكد صحة الدراسة.","en":"\"Consistent with\" = in agreement with. Matching findings confirm validity.","fr":"« Consistent with » = en accord avec. La cohérence confirme la validité.","es":"\"Consistent with\" = de acuerdo con. La coherencia confirma la validez."}},{"q":"Have you ___ your homework yet?","opts":["finished","finish","finishes","finishing"],"a":0,"lvl":"B1","cat":"g","expl":{"ar":"مع yet في المضارع التام نستخدم التصريف الثالث: finished.","en":"With \"yet\" in the present perfect we use the past participle: finished."}},{"q":"The meeting was ___ because of the manager's illness.","opts":["called off","put out","taken away","given up"],"a":0,"lvl":"B2","cat":"v","expl":{"ar":"called off = أُلغيت (حدث مجدول أُلغي).","en":"\"Called off\" means cancelled (a planned event)."}},{"q":"Had I known earlier, I ___ different choices.","opts":["would have made","will make","would make","made"],"a":0,"lvl":"C1","cat":"g","expl":{"ar":"شرطية ثالثة مقلوبة: Had I known = If I had known … نستخدم would have made.","en":"Inverted third conditional: \"Had I known\" = \"If I had known … would have made\"."}},{"q":"The CEO's speech was eloquent, yet ___ in its practical implications.","opts":["vague","perspicuous","candid","explicit"],"a":0,"lvl":"C2","cat":"r","expl":{"ar":"vague = غامض/غير محدد، وهذا يناقض صفة البلاغة الواردة في الجملة.","en":"\"Vague\" means unclear, which contrasts with an eloquent speech."}},{"q":"🎧 اسمع الكلمة واختر ما سمعته","opts":["comfortable","comfortible","comfertable","comforttble"],"a":0,"lvl":"A2","cat":"l","expl":{"ar":"الكلمة المسموعة: comfortable — مُريح.","en":"The heard word is \"comfortable\"."},"sound":"comfortable"},{"q":"🎧 اسمع الكلمة واختر ما سمعته","opts":["temperature","temperture","temperatire","tempreture"],"a":0,"lvl":"B1","cat":"l","expl":{"ar":"الكلمة المسموعة: temperature — درجة الحرارة.","en":"The heard word is \"temperature\"."},"sound":"temperature"},{"q":"🎧 اسمع الكلمة واختر ما سمعته","opts":["environment","enviroment","envieronment","enviourment"],"a":0,"lvl":"B2","cat":"l","expl":{"ar":"الكلمة المسموعة: environment — البيئة.","en":"The heard word is \"environment\"."},"sound":"environment"},{"q":"🎧 اسمع الكلمة واختر ما سمعته","opts":["Wednesday","Wednesdey","Wensday","Wednseday"],"a":0,"lvl":"C1","cat":"l","expl":{"ar":"الكلمة المسموعة: Wednesday — يوم الأربعاء.","en":"The heard word is \"Wednesday\"."},"sound":"Wednesday"}],CEFR=[{"band":"A1","min":0,"max":3,"desc":{"ar":"مستوى مبتدئ: تفهم كلمات وعبارات مألوفة جداً. تحتاج بناء أساس متين في المفردات والقواعد.","en":"Beginner: you understand very familiar words and phrases. You need a solid foundation in vocabulary and grammar.","fr":"Débutant : vous comprenez des mots et expressions très courants. Il faut consolider vocabulaire et grammaire.","es":"Principiante: comprendes palabras y frases muy familiares. Necesitas una base sólida en vocabulario y gramática."}},{"band":"A2","min":4,"max":6,"desc":{"ar":"مستوى أساسي: تتواصل بجمل بسيطة في مواقف يومية. بداية جيدة وتحتاج تطوير الاستماع والقراءة.","en":"Elementary: you communicate with simple sentences in daily situations. Good start, keep improving listening and reading.","fr":"Élémentaire : vous communiquez par phrases simples au quotidien. Bon début, développez écoute et lecture.","es":"Básico: te comunicas con frases simples en situaciones diarias. Buen comienzo, sigue mejorando la escucha y lectura."}},{"band":"B1","min":7,"max":10,"desc":{"ar":"مستوى متوسط: تفهم النصوص المألوفة وتتحدث عن مواضيع معروفة. جاهز لاختبارات اللغة المتوسطة.","en":"Intermediate: you understand familiar texts and talk about known topics. Ready for intermediate exams.","fr":"Intermédiaire : vous comprenez des textes familiers et parlez de sujets connus. Prêt pour les examens intermédiaires.","es":"Intermedio: entiendes textos familiares y hablas de temas conocidos. Listo para exámenes intermedios."}},{"band":"B2","min":11,"max":14,"desc":{"ar":"مستوى فوق المتوسط: تتواصل بطلاقة نسبياً وتفهم نصوصاً معقدة. مناسب للدراسة الجامعية.","en":"Upper-intermediate: fairly fluent communication and comprehension of complex texts. Suitable for university study.","fr":"Intermédiaire-avancé : communication assez fluide, textes complexes compris. Adapté aux études universitaires.","es":"Intermedio-alto: comunicación bastante fluida y textos complejos. Adecuado para estudios universitarios."}},{"band":"C1","min":15,"max":17,"desc":{"ar":"مستوى متقدم: تستخدم اللغة بمرونة وفعالية. مستوى ممتاز للدراسة والعمل الدولي.","en":"Advanced: you use the language flexibly and effectively. Excellent for international study and work.","fr":"Avancé : usage souple et efficace de la langue. Excellent pour études et travail internationaux.","es":"Avanzado: usas el idioma con flexibilidad y eficacia. Excelente para estudios y trabajo internacional."}},{"band":"C2","min":18,"max":20,"desc":{"ar":"مستوى إتقان: فهم كامل لكل أشكال اللغة. مستوى يقارب اللغة الأم.","en":"Proficiency: full command of the language, near-native level.","fr":"Maîtrise : compréhension totale de la langue, niveau quasi natif.","es":"Maestría: dominio completo del idioma, nivel casi nativo."}}],state={theme:"dark",lang:"ar",year:2026,quiz:{section:"علمي",avg:null,idx:0,answers:[],resultOn:!1},ef:{idx:0,answers:[],locked:!1},muf:null},$=e=>document.querySelector(e),$$=e=>[...document.querySelectorAll(e)],esc=e=>String(e).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);function toast(e,a){const i=$("#toastWrap"),o=document.createElement("div");o.className="toast",o.innerHTML=(a||'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>')+"<span>"+esc(e)+"</span>",i&&i.appendChild(o),setTimeout(()=>{o.classList.add("leave"),setTimeout(()=>o.remove(),300)},2600)}function showStep(e,a){$$("[data-step]",e).forEach(i=>i.classList.toggle("on",i.dataset.step===a))}const showEFStep=e=>showStep($("#efPanel"),e);function scrollToSection(e){const a=$(e);a&&a.scrollIntoView({behavior:"smooth",block:"start"})}function scrollToPanel(e){if(!e)return;if(e.closest&&e.closest(".mapp-sheet-body")){e.scrollIntoView({behavior:"smooth",block:"start"});return}const a=document.querySelector(".site-header"),i=a?a.offsetHeight+12:12,o=e.getBoundingClientRect().top+window.scrollY-i;window.scrollTo({top:Math.max(o,0),behavior:"smooth"})}const SFX={enabled:localStorage.getItem("tahan-sound")!=="off",ctx:null,ensure(){if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()},tone(e,a,i,o,d){if(!this.enabled||!this.ctx)return;const c=this.ctx.currentTime+(d||0),l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=i||"sine",l.frequency.setValueAtTime(e,c),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(o||.12,c+.01),u.gain.exponentialRampToValueAtTime(1e-4,c+a),l.connect(u),u.connect(this.ctx.destination),l.start(c),l.stop(c+a+.03)},click(){this.tone(340,.07,"square",.05)},pop(){this.tone(520,.09,"sine",.12),this.tone(780,.08,"sine",.07,.02)},select(){this.tone(640,.06,"triangle",.1)},whoosh(){if(!this.enabled||(this.ensure(),!this.ctx))return;const e=this.ctx,a=e.currentTime,i=e.createBuffer(1,Math.floor(e.sampleRate*.22),e.sampleRate),o=i.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=(Math.random()*2-1)*Math.pow(1-u/o.length,2);const d=e.createBufferSource();d.buffer=i;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1100,c.Q.value=.8;const l=e.createGain();l.gain.setValueAtTime(.1,a),l.gain.exponentialRampToValueAtTime(1e-4,a+.22),d.connect(c),c.connect(l),l.connect(e.destination),d.start(a)},success(){[523,659,784,1046].forEach((e,a)=>this.tone(e,.16,"triangle",.12,a*.09))},fail(){[330,220,165].forEach((e,a)=>this.tone(e,.14,"sawtooth",.07,a*.08))},toggle(){this.enabled=!this.enabled,localStorage.setItem("tahan-sound",this.enabled?"on":"off");const e=$("#soundItem");e&&(e.classList.toggle("on",this.enabled),e.setAttribute("aria-checked",this.enabled));const a=$("#soundIco");a&&(a.textContent=this.enabled?"🔊":"🔇");const i=$("#soundTag");return i&&(i.dataset.on=this.enabled,i.textContent=t(this.enabled?"tools.on":"tools.off")),this.enabled}};if(document.addEventListener("pointerdown",()=>SFX.ensure(),{once:!0}),document.addEventListener("click",e=>{e.target.closest(".option-btn")?SFX.pop():(e.target.closest(".btn")||e.target.closest(".icon-btn")||e.target.closest(".tab-btn")||e.target.closest(".lang-dd-item")||e.target.closest(".lang-dd-btn"))&&SFX.click()},!0),$("#soundItem")?.addEventListener("click",()=>{SFX.toggle()}),!SFX.enabled){const e=$("#soundItem");e&&(e.classList.add("off"),e.setAttribute("aria-checked",!1));const a=$("#soundIco");a&&(a.textContent="🔇");const i=$("#soundTag");i&&(i.dataset.on=!1,i.textContent=t("tools.off"))}function syncToolTags(){const e=$("#soundTag"),a=$("#themeTag");e&&(e.dataset.on=SFX.enabled,e.textContent=t(SFX.enabled?"tools.on":"tools.off")),a&&(a.dataset.on=state.theme==="dark",a.textContent=t(state.theme==="dark"?"tools.dark":"tools.light"))}function applyTheme(e){document.body.dataset.theme=e;const a=$("#icoMoon");a&&(a.style.display=e==="dark"?"none":"block");const i=$("#icoSun");i&&(i.style.display=e==="dark"?"block":"none"),localStorage.setItem("tahan-theme",e),syncToolTags()}$("#themeItem")?.addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark",applyTheme(state.theme)});{const e=localStorage.getItem("tahan-theme");state.theme=e||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),applyTheme(state.theme)}function populateSelects(){["gpaSection","calcSection"].forEach(o=>{const d=document.getElementById(o);if(!d)return;const c=d.value;d.innerHTML=BRANCHES.map(l=>'<option value="'+esc(l.id)+'">'+esc(L(l.n))+"</option>").join(""),d.value=BRANCHES.some(l=>l.id===c)?c:BRANCHES[0].id});const a=$("#quizSectionChip"),i=BRANCHES.find(o=>o.id===state.quiz.section);a&&i&&(a.textContent=L(i.n))}function refreshDynamic(){populateSelects();const e=$(".quiz-panel"),a=e?e.querySelector('.quiz-step[data-step="result"]'):null;a&&a.classList.contains("on")&&renderResult();const i=$("#efPanel");if(i&&i.style.display!=="none"){const o=i.querySelector('.quiz-step[data-step="result"]');o&&o.classList.contains("on")&&renderEFResult()}state.muf&&calcMufadala(state.muf.section,state.muf.avg,!0),typeof updateYearLabels=="function"&&updateYearLabels()}document.documentElement.lang="ar",document.documentElement.dir="rtl",localStorage.removeItem("tahan-lang");function toggleToolsDD(e){const a=$("#toolsDD");if(!a)return;const i=e??!a.classList.contains("open");a.classList.toggle("open",i);const o=$("#toolsBtn");o&&o.setAttribute("aria-expanded",i)}$("#toolsBtn")?.addEventListener("click",e=>{e.stopPropagation(),toggleToolsDD()}),$("#toolsMenu")?.addEventListener("click",e=>{e.stopPropagation()}),document.addEventListener("click",e=>{e.target.closest("#toolsDD")||toggleToolsDD(!1)}),document.addEventListener("keydown",e=>{e.key==="Escape"&&toggleToolsDD(!1)});const navLinks=$$(".nav-link"),observer=new IntersectionObserver(e=>{e.forEach(a=>{a.isIntersecting&&navLinks.forEach(i=>i.classList.toggle("active",i.getAttribute("href")==="#"+a.target.id))})},{rootMargin:"-45% 0px -50% 0px"});["home","bousla","mufadala","news","specializations","compare","english","faq","contact"].forEach(e=>{const a=document.getElementById(e);a&&observer.observe(a)}),navLinks.forEach(e=>e.addEventListener("click",()=>{navLinks.forEach(o=>o.classList.toggle("active",o===e));const a=$("#mainNav");a&&a.classList.remove("open");const i=$("#menuToggle");i&&i.setAttribute("aria-expanded","false")})),document.addEventListener("click",e=>{const a=e.target.closest("[data-scroll]");a&&(SFX.select(),scrollToSection(a.dataset.scroll))}),(function(){document.querySelectorAll("[data-coming]").forEach(function(e){e.addEventListener("click",function(a){a.preventDefault(),toast("هذه الخدمة ستتوفر قريباً إن شاء الله 🎉","⏳")})})})();let scrollTimer=null;window.addEventListener("scroll",()=>{scrollTimer||(scrollTimer=setTimeout(()=>{scrollTimer=null;const e=$("#toBack");e&&e.classList.toggle("show",window.scrollY>600)},100))}),$("#toBack")?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));function confettiBurst(){const e=$("#confetti");if(!e)return;e.width=window.innerWidth,e.height=window.innerHeight;const a=e.getContext("2d"),i=150,o=["#4f46e5","#7c3aed","#06b6d4","#10b981","#f59e0b","#ec4899","#f43f5e"],d=[];for(let l=0;l<i;l++)d.push({x:Math.random()*e.width,y:-20-Math.random()*e.height*.4,w:6+Math.random()*7,h:8+Math.random()*8,c:o[l%o.length],vy:2+Math.random()*3.2,vx:(Math.random()-.5)*2.6,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.25,sway:Math.random()*Math.PI*2});const c=performance.now();(function l(){a.clearRect(0,0,e.width,e.height);let u=0;d.forEach(s=>{s.sway+=.05,s.x+=s.vx+Math.sin(s.sway)*1.5,s.y+=s.vy,s.r+=s.vr,s.y<e.height+20&&(u++,a.save(),a.translate(s.x,s.y),a.rotate(s.r),a.fillStyle=s.c,a.fillRect(-s.w/2,-s.h/2,s.w,s.h),a.restore())}),u>0&&performance.now()-c<4500?requestAnimationFrame(l):a.clearRect(0,0,e.width,e.height)})()}$("#gpaAvg")?.addEventListener("input",()=>{const e=$("#gpaAvg"),a=e?parseFloat(e.value):NaN,i=$("#grantsIntro");i&&(i.hidden=!(a>80))});function startQuiz(){const e=$("#gpaSection");state.quiz.section=e?e.value:"علمي";const a=$("#gpaAvg"),i=a?a.value.trim():"";if(state.quiz.avg=i?Math.max(0,Math.min(100,parseFloat(i))):null,i&&isNaN(state.quiz.avg)){SFX.fail(),toast(t("toast.badAvg"),'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>');return}state.quiz.idx=0,state.quiz.answers=[],state.quiz.resultOn=!1,SFX.whoosh(),renderQuestion(),showStep($(".quiz-panel"),"question");const o=BRANCHES.find(c=>c.id===state.quiz.section),d=$("#quizSectionChip");d&&o&&(d.textContent=L(o.n))}function renderQuestion(){const e=state.quiz.idx,a=QUESTIONS[e],i=$("#quizProgress");i&&(i.style.width=e/QUESTIONS.length*100+"%");const o=$("#quizNum");o&&(o.textContent=e+1+" / "+QUESTIONS.length);const d=$("#questionText");d&&(d.textContent=L(a.text));const c=$("#optionsBox");c&&(c.innerHTML=""),a.options.forEach((u,s)=>{const r=document.createElement("button");r.className="option-btn",r.setAttribute("data-oi",s);const n=u.w.indexOf(Math.max.apply(null,u.w)),v=CATEGORIES[n];v&&r.style.setProperty("--c",v.color),r.innerHTML='<span class="option-ico">'+v.icon+'</span><span class="option-txt">'+esc(L(u.t))+'</span><span class="option-key">'+["أ","ب","ج","د"][s]+"</span>",c&&c.appendChild(r)});const l=$("#quizBack");l&&(l.style.visibility=e===0?"hidden":"visible")}$("#optionsBox")?.addEventListener("click",e=>{const a=e.target.closest(".option-btn");if(!a)return;$$("#optionsBox .option-btn").forEach(o=>o.classList.remove("sel")),a.classList.add("sel");const i=state.quiz.idx;state.quiz.answers.push(QUESTIONS[i].options[+a.dataset.oi].w),setTimeout(()=>{state.quiz.idx++,state.quiz.idx<QUESTIONS.length?(renderQuestion(),scrollToSection("#bousla")):finishQuiz()},280)}),$("#quizBack")?.addEventListener("click",()=>{state.quiz.idx!==0&&(state.quiz.answers.pop(),state.quiz.idx--,renderQuestion(),scrollToSection("#bousla"))});function finishQuiz(){SFX.whoosh(),showStep($(".quiz-panel"),"loading"),scrollToSection("#bousla"),setTimeout(renderResult,1100)}function resultCompassSVG(e,a){const l=CATEGORIES.map((r,n)=>{const v=(270+n*72)*Math.PI/180;return{x:220+118*Math.cos(v),y:170+118*Math.sin(v),deg:270+n*72,c:r,pct:a[n]}}),u=l[e].deg-270;let s='<svg viewBox="0 0 440 360" class="rcompass" role="img" aria-label="Compass result">';s+='<defs><radialGradient id="rcGlow" cx="50%" cy="50%" r="50%"><stop stop-color="'+l[e].c.color+'" stop-opacity=".2"/><stop offset="1" stop-color="'+l[e].c.color+'" stop-opacity="0"/></radialGradient>',s+='<linearGradient id="ng2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7c3aed"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs>',s+='<circle cx="220" cy="170" r="160" fill="url(#rcGlow)"/>',s+='<circle cx="220" cy="170" r="118" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3 6"/>';for(let r=0;r<360;r+=15){const n=r%45===0?104:110;s+='<line x1="'+(220+n*Math.cos(r*Math.PI/180)).toFixed(1)+'" y1="'+(170+n*Math.sin(r*Math.PI/180)).toFixed(1)+'" x2="'+(220+118*Math.cos(r*Math.PI/180)).toFixed(1)+'" y2="'+(170+118*Math.sin(r*Math.PI/180)).toFixed(1)+'" stroke="var(--border)" stroke-width="1"/>'}return l.forEach(r=>{s+='<g class="cnode"><circle cx="'+r.x+'" cy="'+r.y+'" r="31" fill="var(--surface-solid)" stroke="'+r.c.color+'" stroke-width="2.2"/><text x="'+r.x+'" y="'+r.y+'" text-anchor="middle" dominant-baseline="central" font-size="27">'+r.c.icon+'</text><text x="'+r.x+'" y="'+(r.y+46)+'" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text-soft)">'+r.pct+"%</text></g>"}),s+='<g class="compass-needle"><path d="M220 74 L234 170 L220 266 L206 170 Z" fill="url(#ng2)" stroke="#fff" stroke-width="1.2" filter="drop-shadow(0 4px 10px rgba(79,70,229,.5))"/></g>',s+='<circle cx="220" cy="170" r="20" fill="var(--surface-solid)" stroke="var(--primary)" stroke-width="3"/>',s+='<circle cx="220" cy="170" r="5" fill="var(--accent)" class="compass-core"/>',s+="</svg>",{svg:s,deg:u}}
const BSL_OVERRIDE = {
  "العلوم (علم الحياة)":"med","العلوم البيئية":"med","العلوم (الجيولوجيا)":"eng","العلوم (الرياضيات)":"cs",
  "العلوم (الفيزياء)":"eng","العلوم (الكيمياء)":"eng","العلوم (الإحصاء الرياضي)":"cs","العلوم السياسية":"hum",
  "الجينولوجيا (علم المرأة)":"hum","الجغرافية":"hum","علم اجتماع":"hum","المعهد التقاني القانوني":"hum",
  "المعهد التقاني للعلوم القانونية والإدارية":"hum","كلية العلوم الإنسانية والإدارية — الجيش (ذكور)":"hum",
  "كلية العلوم الأمنية (ذكور)":"hum","المعهد التقاني للعلوم الأمنية (ذكور)":"hum","المعهد التقاني للإعلام والطباعة":"hum",
  "المعهد التقاني الهندسي (الصحية والمائية)":"eng","المعهد التقاني للأمن السيبراني":"cs","كلية الأمن السيبراني":"cs",
  "كلية الهندسة التقنية (هندسة الأتمتة الصناعية)":"cs","المعهد العالي للعلوم التطبيقية والتكنولوجيا (HIAST)":"eng",
  "الكلية التطبيقية (تدفئة وتبريد وتكييف)":"eng","الكلية التطبيقية (اتصالات)":"cs","الكلية التطبيقية (تقانات الاتصالات)":"cs",
  "المعهد التقاني للإدارة الرقمية ونظم المعلومات":"cs","المعهد التقاني للاتصالات":"eng",
  "المعهد التقاني لخطوط الحديدية (ذكور فقط)":"eng","المعهد التقاني للنفط والغاز (ذكور فقط)":"eng",
  "المعهد التقاني للطاقات المتجددة":"eng","المعهد التقاني للنقل البحري":"eng",
  "المعهد التقاني لشؤون البادية والتصحر (الدوام في حمص)":"eng","المعهد التقاني للصناعات النسيجية":"eng",
  "المعهد التقاني لإدارة المكاتب":"biz","المعهد التقاني للعلوم المالية والإدارية":"biz",
  "المعهد التقاني للعلوم المالية والإدارية الثاني":"biz","المعهد التقاني للعلوم المالية والمصرفية":"biz",
  "المعهد التقاني الإحصائي":"cs"
};
const BSL_RULES = [
  ["med",/أسنان|صيدل|تمريض|قبالة|تخدير|أشع|اشع|سمعيات|مخابر|تشخيص|شعاعي|العلاج\s*الفيزيائي|الأنظمة\s*الغذائية|علم\s*الحياة|الحياة|بيولوج|بيطر|الطب|طبيب|بشري|صحي|الصحة|تغذية|قسطرة|الغدد|جراحة|عيون|أنف|أذن|حنجرة|صدر|قلب|عم\.ص|تصوير\s*طبي|الأطراف\s*الاصطناعية/],
  ["cs",/أمن\s*سيبراني|السيبراني|حاسوب|حواسيب|برمج|شبكات|تقانات\s*حاسوب|ذكاء\s*اصطناعي|إلكترون|ميكاترونكس|أتمتة|روبوت|تقانة\s*المعلومات|معلوماتية|الترجمة\s*التطبيقية|ترجمة\s*تطبيقية|الإحصاء\s*الرياضي|الإحصاء|إحصائي|الرياضيات|الاتصالات/],
  ["eng",/هندس|إنشاءات|عمارة|معمار|ميكانيك|كهربائ|مدني|بترول|زراع|طاقة|مصفاة|تصنيع|معدن|معادن|نووي|مركبات|آلات|غزل|نسيج|صناعات|النقل\s*البحري|خطوط\s*الحديدية|بادية\s*وتصحر|مكننة|آليات|جيولوجيا|بيئية|بيئية|النفط\s*والغاز|حربية|عسكرية|طيران|الكيمياء|الغذائي|صناعية|هندسي|تصميم|تجهيزات\s*طبية/],
  ["biz",/اقتصاد|مالي|مصرفي|مصرف|محاسب|بنوك|تجار|تسويق|إدارة\s*أعمال|العلوم\s*المالية|العلوم\s*المصرفية|مكتبات|مصارف/],
  ["hum",/لغة|لغات|ترجمة|تاريخ|فلسفة|اجتماع|حقوق|شرعية|شريعة|قرآن|حديث|تربية|إرشاد|إعلام|سياحة|فندقية|آثار|فنون|موسيقي|جغراف|سياس|جینولوجيا|مناهج|علم\s*النفس|أسري|نقد|تحرير|قانون|إنسانية|إدارية|العلوم\s*الأمنية/]
];
const bslCat = (name) => {
  if (BSL_OVERRIDE[name]) return BSL_OVERRIDE[name];
  for (const [id, re] of BSL_RULES) if (re.test(name)) return id;
  return "";
};
function bouslaMajors(section, cats, avg) {
  const want = cats.filter(Boolean);
  const map = new Map();
  for (const r of MUF26_ROWS) {
    if (r[0] !== section || r[3] < 0) continue;
    if (want.indexOf(bslCat(r[2])) === -1) continue;
    if (avg !== null && r[3] > avg) continue;
    let e = map.get(r[2]);
    if (!e) map.set(r[2], e = { name: r[2], min: r[3], cities: [] });
    else if (r[3] < e.min) e.min = r[3];
    if (e.cities.indexOf(r[1]) === -1) e.cities.push(r[1]);
  }
  const list = [...map.values()].sort((a, b) => (b.min || -1) - (a.min || -1) || a.name.localeCompare(b.name, "ar"));
  return list;
}
function bouslaRenderMajors(el, section, cats, avg) {
  if (!el) return;
  const list = bouslaMajors(section, cats, avg);
  const head = '<div class="bm-head"><span class="bm-head-t">' + esc(t("quiz.realData")) + "</span>" +
    (avg !== null && list.length ? '<span class="bm-count">' + esc(tt("quiz.majorsCount", { n: list.length })) + "</span>" : "") + "</div>";
  let body;
  if (avg === null) {
    body = '<li class="bm-empty">' + esc(t("quiz.needAvg")) + "</li>";
  } else if (!list.length) {
    body = '<li class="bm-empty">' + esc(t("quiz.noMajors")) + "</li>";
  } else {
    const real = list.filter((r) => r.min !== 0).sort((a, b) => (a.min - b.min) || a.name.localeCompare(b.name, "ar"));
    const openN = list.filter((r) => r.min === 0).length;
    const show = real.slice(0, 8);
    body = show.map((r) => {
      const gap = avg - r.min;
      const cities = r.cities.length > 3 ? tt("quiz.cities", { n: r.cities.length }) : r.cities.join(" · ");
      return '<li class="bm-row">' +
        '<div class="bm-main"><span class="bm-name">' + esc(r.name) + "</span>" +
        '<span class="bm-tags">' + (cities ? '<span class="bm-city">' + esc(cities) + "</span>" : "") +
        '<span class="bm-badge">' + esc(tt("quiz.minLabel", { min: r.min.toFixed(0) })) + '</span><span class="bm-gap ' + (gap < 4 ? "down" : "up") + '">+' + gap.toFixed(1) + "</span>" +
        "</span></div>" +
        '<span class="bm-test">' + (muf26Tags(section, r.name).map((x) => '<span class="tst">' + esc(x) + "</span>").join("")) + "</span>" +
        "</li>";
    }).join("");
    const rest = real.length - show.length;
    const foot = [];
    if (rest > 0) foot.push(tt("quiz.majorsMore", { n: rest }));
    if (openN) foot.push(tt("quiz.majorsOpen", { n: openN }));
    if (foot.length) body += '<li class="bm-more">' + esc(foot.join(" · ")) + "</li>";
  }
  el.innerHTML = head + body;
}function renderResult(){const e=$("#quizProgress");e&&(e.style.width="100%");const a=[0,0,0,0,0];state.quiz.answers.forEach(f=>f.forEach((g,w)=>{a[w]+=g}));const i=a.reduce((f,g)=>f+g,0)||1,o=a.map(f=>Math.round(f/i*100)),d=[0,1,2,3,4].sort((f,g)=>o[g]-o[f]),c=d[0],l=d[1],u=CATEGORIES[c],s=$("#resultTitle");s&&(s.textContent=tt("quiz.resultTitle",{cat:L(u.name)}));const r=$("#resultSub");r&&(r.textContent=tt("quiz.resultSub",{pct:o[c],second:L(CATEGORIES[l].name),pct2:o[l]}));const _ac=window.AchievementCards,_rb=$("#resultBadge");if(_rb){if(_ac&&_ac.pickBadge){const _b=_ac.pickBadge(u.id,o[c]);_rb.innerHTML='<span class="achieve-ico">'+esc(_b.icon)+'</span><div class="achieve-txt"><b>'+esc(_b.title)+'</b><span>'+esc(_b.tag)+'</span></div>'}_rb.hidden=false}const n=resultCompassSVG(c,o),v=$("#resultCompass");v&&(v.innerHTML=n.svg);const x=v?v.querySelector(".compass-needle"):null;x&&(x.style.transform="rotate(0deg)",requestAnimationFrame(()=>setTimeout(()=>{x.style.transform="rotate("+n.deg+"deg)"},80)));const y=$("#resultBars");y&&(y.innerHTML="",d.forEach(f=>{const g=CATEGORIES[f],w=document.createElement("div");w.className="dom-row"+(f===c?" top":""),w.style.color=f===c?g.color:"inherit",w.innerHTML='<div class="dom-name"><span class="dot" style="background:'+g.color+'"></span>'+esc(g.icon)+" "+esc(L(g.name))+'</div><div class="dom-track"><div class="dom-fill" data-w="'+o[f]+'" style="background:'+g.color+'"></div></div><div class="dom-pct" style="color:'+(f===c?g.color:"var(--text-soft)")+'">'+o[f]+"%</div>",y.appendChild(w)})),requestAnimationFrame(()=>setTimeout(()=>{$$("#resultBars .dom-fill").forEach(f=>{f.style.width=f.dataset.w+"%"})},80));const b=$("#resultWhy");b&&(b.innerHTML=u.why.map(f=>"<li>"+esc(L(f))+"</li>").join(""));bouslaRenderMajors($("#resultMajors"), state.quiz.section, [u.id, CATEGORIES[l].id], state.quiz.avg);state.quiz.resultOn=!0;const h=$("#grantsResult");h&&(h.hidden=!(state.quiz.avg!=null&&state.quiz.avg>=80)),showStep($(".quiz-panel"),"result"),scrollToSection("#bousla"),SFX.success(),confettiBurst()}function cardModel(){const e=window.AchievementCards;return e&&e.buildModel?e.buildModel({answers:state.quiz.answers,categories:CATEGORIES,avg:state.quiz.avg,L:x=>L(x)}):(()=>{const m=[0,0,0,0,0];state.quiz.answers.forEach((f,g)=>f.forEach((v,w)=>{m[w]+=v}));const i=m.reduce((f,g)=>f+g,0)||1,o=m.map(f=>Math.round(f/i*100)),d=[0,1,2,3,4].sort((f,g)=>o[g]-o[f]),c=CATEGORIES[d[0]];return{top:{id:c.id,icon:c.icon,color:c.color,name:L(c.name),pct:o[d[0]]},second:{id:CATEGORIES[d[1]].id,name:L(CATEGORIES[d[1]].name),pct:o[d[1]]},pct:o[d[0]],pct2:o[d[1]],ranked:d.map(f=>({id:CATEGORIES[f].id,icon:CATEGORIES[f].icon,color:CATEGORIES[f].color,name:L(CATEGORIES[f].name),pct:o[f]})),badge:{icon:c.icon,title:L(c.name),tag:""},grant:{icon:"📊",title:"",pending:!0},avg:state.quiz.avg,fileName:"tahan-bousla-"+c.id+".png"}})()}
function roundRect(n,x,y,w,h,r){const a=Math.min(r,w/2,h/2);n.beginPath(),n.moveTo(x+a,y),n.arcTo(x+w,y,x+w,y+h,a),n.arcTo(x+w,y+h,x,y+h,a),n.arcTo(x,y+h,x,y,a),n.arcTo(x,y,x+w,y,a),n.closePath()}
function fillRound(n,x,y,w,h,r,style){if(w<=0)return;roundRect(n,x,y,Math.max(w,h),h,r),n.fillStyle=style,n.fill()}
function cardCanvas(){const m=cardModel(),c=m.top,u=1080,s=1350,r=document.createElement("canvas");r.width=u,r.height=s;const n=r.getContext("2d"),ft='"Segoe UI", Tahoma, Arial, sans-serif',fe='"Segoe UI Emoji", "Segoe UI Symbol", sans-serif';
const bg=n.createLinearGradient(0,0,u,s);bg.addColorStop(0,"#0b1026"),bg.addColorStop(.45,"#241a52"),bg.addColorStop(1,"#4c1d95"),n.fillStyle=bg,n.fillRect(0,0,u,s);
n.save(),n.globalAlpha=.5;for(let y=0;y<s;y+=46)for(let x=((y/46)%2)*23;x<u;x+=46){n.fillStyle="rgba(255,255,255,.045)",n.beginPath(),n.arc(x,y,2.1,0,Math.PI*2),n.fill()}n.restore();
n.save(),n.globalCompositeOperation="lighter";const g1=n.createRadialGradient(880,180,20,880,180,620);g1.addColorStop(0,c.color),g1.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g1,n.globalAlpha=.5,n.beginPath(),n.arc(880,180,620,0,Math.PI*2),n.fill();
const g2=n.createRadialGradient(150,1180,20,150,1180,520);g2.addColorStop(0,"#f472b6"),g2.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g2,n.globalAlpha=.32,n.beginPath(),n.arc(150,1180,520,0,Math.PI*2),n.fill(),n.restore();
n.textAlign="right",n.fillStyle="#fff",n.font="900 44px "+ft,n.fillText(t("brand.title"),u-72,96),n.fillStyle="rgba(255,255,255,.62)",n.font="700 22px "+ft,n.fillText(t("quiz.cardTitle"),u-72,136),n.textAlign="left",n.fillStyle="rgba(255,255,255,.7)",n.font="700 22px "+ft,n.fillText("altahhan.vercel.app",72,136);
n.save(),roundRect(n,72,168,u-144,944,44),n.fillStyle="rgba(255,255,255,.07)",n.fill(),n.strokeStyle="rgba(255,255,255,.16)",n.lineWidth=2,n.stroke(),n.restore();
const bd=m.badge,bdw=Math.min(u-200,n.measureText(bd.title).width||0),_bw=0;
n.save(),n.font="800 30px "+ft;const bt=bd.icon+"   "+bd.title;let bwid=0;try{bwid=n.measureText(bt).width}catch(x){bwid=380}bwid=Math.min(u-220,bwid+120);const bxx=(u-bwid)/2;roundRect(n,bxx,204,bwid,76,38),n.fillStyle=c.color,n.globalAlpha=.92,n.fill(),n.globalAlpha=1,n.textAlign="center",n.fillStyle="#fff",n.font="800 30px "+ft,n.fillText(bt,u/2,254),n.restore();
n.textAlign="center",n.fillStyle="rgba(255,255,255,.72)",n.font="700 23px "+ft,n.fillText(bd.tag||"",u/2,312);
n.save(),n.beginPath(),n.arc(u/2,470,148,0,Math.PI*2),n.fillStyle="rgba(255,255,255,.08)",n.fill();
n.lineWidth=18,n.lineCap="round",n.strokeStyle="rgba(255,255,255,.14)",n.beginPath(),n.arc(u/2,470,140,-Math.PI/2,Math.PI*1.5);n.stroke();
n.strokeStyle=c.color,n.beginPath(),n.arc(u/2,470,140,-Math.PI/2,-Math.PI/2+Math.PI*2*(m.pct/100));n.stroke();
n.shadowColor=c.color,n.shadowBlur=28,n.fillStyle=c.color,n.beginPath(),n.arc(u/2,470,112,0,Math.PI*2),n.fill(),n.shadowBlur=0,n.fillStyle="#0b1026",n.font="900 104px "+fe,n.fillText(c.icon||"",u/2,470+38),n.restore();
n.fillStyle="#fff",n.font="900 42px "+ft,n.fillText(c.name||"",u/2,690),n.fillStyle="rgba(255,255,255,.7)",n.font="700 22px "+ft,n.fillText(t("quiz.cardStable"),u/2,726),n.fillStyle=c.color,n.font="900 62px "+ft,n.fillText(m.pct+"%",u/2,796);
n.fillStyle="rgba(255,255,255,.8)",n.font="900 26px "+ft,n.fillText(t("quiz.cardTop"),u/2,868);
const rows=m.ranked.slice(0,3);let y=898;rows.forEach((row,idx)=>{const col=row.color||c.color;fillRound(n,u-792,y+30,720,16,8,"rgba(255,255,255,.1)");fillRound(n,u-792,y+30,720*Math.max(0,Math.min(100,row.pct))/100,16,8,col);n.textAlign="right",n.fillStyle=idx===0?"#fff":"rgba(255,255,255,.82)",n.font=(idx===0?"900 ":"700 ")+"24px "+ft,n.fillText((row.icon||"")+"  "+row.name,u-120,y+24);n.textAlign="left",n.fillStyle=col,n.font="900 26px "+ft,n.fillText(row.pct+"%",120,y+26);y+=86});
let gy=m.avg!=null?1076:1020;if(m.grant&&m.grant.title){n.save(),n.font="800 26px "+ft;const gt=(m.grant.icon||"")+"  "+(m.grant.pending?t("quiz.cardGrant")+": "+m.grant.title:m.grant.title);let gw=0;try{gw=n.measureText(gt).width}catch(x){gw=420}gw=Math.min(u-260,gw+130);roundRect(n,(u-gw)/2,gy,gw,84,26),n.fillStyle=m.grant.pending?"rgba(255,255,255,.08)":c.color,n.globalAlpha=m.grant.pending?1:.28,n.fill(),n.globalAlpha=1,n.strokeStyle=m.grant.pending?"rgba(255,255,255,.22)":c.color,n.lineWidth=2,n.stroke(),n.textAlign="center",n.fillStyle=m.grant.pending?"#fff":c.color,n.font="800 26px "+ft,n.fillText(gt,u/2,gy+40),n.fillStyle="rgba(255,255,255,.6)",n.font="600 19px "+ft,n.fillText(m.grant.tag||"",u/2,gy+70),n.restore()}
n.save(),roundRect(n,72,1178,u-144,96,28),n.fillStyle="rgba(255,255,255,.06)",n.fill(),n.textAlign="center",n.fillStyle="#fff",n.font="800 26px "+ft,n.fillText("altahhan.vercel.app/quiz.html",u/2,1222),n.fillStyle="rgba(255,255,255,.6)",n.font="600 20px "+ft,n.fillText(t("quiz.cardCta")+" · "+t("quiz.cardNote"),u/2,1254),n.restore();
n.textAlign="center",n.fillStyle="rgba(255,255,255,.5)",n.font="700 19px "+ft,n.fillText("© 2026 — "+(m.avg!=null?tt("mufadala.yourAvg")+" "+Number(m.avg).toFixed(2)+"% · ":""),u/2,1318);return r}
function resultBlob(){const r=cardCanvas();return new Promise(e=>r.toBlob(b=>b?e(b):Promise.reject(new Error("blob")),"image/png"))}
function saveBlob(blob,file){const h=URL.createObjectURL(blob),f=document.createElement("a");f.href=h,f.download=file,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(h),1500)}
function downloadResultCard(){try{const e=cardModel();return resultBlob().then(f=>{saveBlob(f,e.fileName),toast(t("quiz.cardSaved"));return f}).catch(()=>{toast(t("quiz.saveImgFail"),"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4m0 4h.01\"/></svg>")})}catch(x){toast(t("quiz.saveImgFail"),"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4m0 4h.01\"/></svg>");return Promise.resolve(null)}}
function shareResultCard(){try{const e=cardModel(),r=window.AchievementCards,n=r&&r.shareText?r.shareText(e,"https://altahhan.vercel.app/"):e.shareLine;return resultBlob().then(f=>{const h=new File([f],e.fileName,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[h]})&&navigator.share)return navigator.share({files:[h],title:t("quiz.cardTitle"),text:n}).then(()=>{toast(t("quiz.cardSaved")),SFX.select()}).catch(x=>{x&&"AbortError"!==x.name&&toast(t("quiz.cardShareFail"),"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4m0 4h.01\"/></svg>")});return saveBlob(f,e.fileName),window.open(CONTACT.waBase+"?text="+encodeURIComponent(n),"_blank"),toast(t("quiz.cardSaved")),SFX.select()}).catch(()=>{toast(t("quiz.saveImgFail"),"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4m0 4h.01\"/></svg>")})}catch(x){toast(t("quiz.saveImgFail"),"<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4m0 4h.01\"/></svg>");return Promise.resolve()}}
$("#introForm")?.addEventListener("submit",e=>{e.preventDefault(),startQuiz()}),$("#restartQuiz")?.addEventListener("click",()=>{state.quiz.answers=[],state.quiz.avg=null,state.quiz.resultOn=!1;const e=$("#gpaAvg");e&&(e.value="");const a=$("#grantsIntro");a&&(a.hidden=!0),showStep($(".quiz-panel"),"intro"),scrollToSection("#bousla")}),$("#goMufadala")?.addEventListener("click",()=>{const e=$("#calcSection");if(e&&(e.value=state.quiz.section),state.quiz.avg!=null){const a=$("#calcAvg");a&&(a.value=state.quiz.avg),calcMufadala(state.quiz.section,state.quiz.avg,!0);const i=$("#grantsMuf");i&&(i.hidden=!1)}}),$("#downloadResult")?.addEventListener("click",()=>{try{downloadResultCard(),SFX.select()}catch{toast(t("quiz.saveImgFail"),'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>')}});function currentTop(){const e=[0,0,0,0,0];state.quiz.answers.forEach(d=>d.forEach((c,l)=>{e[l]+=c}));const a=e.reduce((d,c)=>d+c,0)||1,i=e.map(d=>Math.round(d/a*100)),o=[0,1,2,3,4].sort((d,c)=>i[c]-i[d]);return{top:o[0],second:o[1],pct:i[o[0]],pct2:i[o[1]]}}function consultMessage(){const e=BRANCHES.find(d=>d.id===state.quiz.section),a=e?L(e.n):"",i=state.quiz.avg!=null?state.quiz.avg.toFixed(2)+"%":"—",o=currentTop();return tt("quiz.consultTpl",{branch:a,avg:i,cat:L(CATEGORIES[o.top].name),pct:o.pct})}$("#shareResult")?.addEventListener("click",()=>{window.open(CONTACT.waBase+"?text="+encodeURIComponent(consultMessage()),"_blank")}),$("#shareCardBtn")?.addEventListener("click",()=>{shareResultCard(),SFX.select()}),$("#shareResultBtn")?.addEventListener("click",()=>{const e=currentTop(),a=tt("quiz.shareTpl",{cat:L(CATEGORIES[e.top].name),pct:e.pct,cat2:L(CATEGORIES[e.second].name),pct2:e.pct2,url:"https://altahhan.vercel.app/"});window.open(CONTACT.waBase+"?text="+encodeURIComponent(a),"_blank")});/* ============================================================
   محرّك مفاضلة 2026 — يقرأ mufadala-2026-data.js
   البيانات: [الفرع, المحافظة, الاختصاص, حد القبول العام, حد القبول الموازي]
   - الحد = 0  ⇦ يقبل جميع المتقدمين
   - الموازي = -1 ⇦ غير متاح في التعليم الموازي
   ============================================================ */
const MUF26_ROWS = (typeof window !== "undefined" && Array.isArray(window.MUFADALA_2026_ROWS)) ? window.MUFADALA_2026_ROWS : [];
const MUF26_READY = MUF26_ROWS.length > 0;
const MUF26P_ROWS = (typeof window !== "undefined" && Array.isArray(window.MUFADALA_PRIVATE_2026_ROWS)) ? window.MUFADALA_PRIVATE_2026_ROWS : [];
const MUF26F_ROWS = (typeof window !== "undefined" && Array.isArray(window.MUFADALA_FOREIGN_2026_ROWS)) ? window.MUFADALA_FOREIGN_2026_ROWS : [];
const MUF26F_ANY = "\u062c\u0645\u064a\u0639 \u0627\u0644\u062c\u0627\u0645\u0639\u0627\u062a";
const MUF26V_DATA = (typeof window !== "undefined" && window.MUFADALA_VIRTUAL_2026) ? window.MUFADALA_VIRTUAL_2026 : { certs: [], rows: [], notes: [] };
const MUF26V_ROWS = Array.isArray(MUF26V_DATA.rows) ? MUF26V_DATA.rows : [];
const MUF26V_CERTS = Array.isArray(MUF26V_DATA.certs) ? MUF26V_DATA.certs : [];
const MUF26V_NOTES = Array.isArray(MUF26V_DATA.notes) ? MUF26V_DATA.notes : [];
const MUF26O_DATA = (typeof window !== "undefined" && window.MUFADALA_OPEN_2026) ? window.MUFADALA_OPEN_2026 : { certs: [], secondaryBranches: [], instituteSpecializations: [], programs: [], notes: [], source: null };
const MUF26O_CERTS = Array.isArray(MUF26O_DATA.certs) ? MUF26O_DATA.certs : [];
const MUF26O_SECONDARY = Array.isArray(MUF26O_DATA.secondaryBranches) ? MUF26O_DATA.secondaryBranches : [];
const MUF26O_INSTITUTES = Array.isArray(MUF26O_DATA.instituteSpecializations) ? MUF26O_DATA.instituteSpecializations : [];
const MUF26O_PROGRAMS = Array.isArray(MUF26O_DATA.programs) ? MUF26O_DATA.programs : [];
const MUF26O_NOTES = Array.isArray(MUF26O_DATA.notes) ? MUF26O_DATA.notes : [];
const MUF26P_VOC = { "صناعي": 1, "تجاري": 1, "فنون": 1 };
const MUF26_MODE = () => {
  const c = document.querySelector('input[name="calcMode"]:checked');
  return c && (c.value === "p" || c.value === "s" || c.value === "f" || c.value === "o") ? c.value : "g";
};
const MUF26_RAW_MODE = () => {
  const c = document.querySelector('input[name="calcMode"]:checked');
  const v = c ? c.value : "g";
  return v === "j" ? "g" : v;
};
const MUF26_MODE_LABEL = (m) => m === "o" ? t("mufadala.mode.openEdu") : m === "v" ? t("mufadala.mode.virtual") : t(m === "f" ? "mufadala.mode.foreign" : m === "s" ? "mufadala.mode.private" : m === "p" ? "mufadala.mode.parallel" : "mufadala.mode.general");
const MUF26_YEAR = 2026;
const MUF26_CITY_FIRST = ["\u062f\u0645\u0634\u0642"];
function muf26pRows(branch, trade) {
  const out = [];
  for (const r of MUF26P_ROWS) {
    if (r[0] === branch) {
      if (branch === "صناعي" && (!trade || !r[1] || r[1].indexOf(trade) === -1)) continue;
      out.push(r);
    } else if (r[0] === "*" && MUF26P_VOC[branch]) {
      if (branch === "صناعي" && !trade) continue;
      out.push(r);
    }
  }
  return out;
}
function muf26pGate(branch) {
  if (branch === "شرعي") return "mufadala.noPrivateBranch";
  if (branch === "صناعي" && !(($("#calcTrade") || {}).value)) return "mufadala.pickTrade";
  return "";
}
function muf26pTags(r) {
  const out = [];
  if (r.exam) out.push(r.exam === "امتحان قبول" ? r.exam : "امتحان: " + r.exam);
  if (/قرطبة الخاصة \(فرع حلب\)|الاتحاد الخاصة|^جامعة المنارة$/.test(r.uni)) out.push("مقر مؤقت 2026–2027");
  if (r.uni === "جامعة المعارف للعلوم التطبيقية") out.push("الدراسة بالإنكليزية");
  return out;
}
function muf26ComputePrivate(branch, avg) {
  const trade = ($("#calcTrade") || {}).value || "";
  const rows = [], seen = new Set();
  for (const r of muf26pRows(branch, trade)) {
    const gap = avg - r[6];
    if (gap < 0) continue;
    const key = r[3] + "|" + r[4] + "|" + r[5];
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({ city: r[2], name: r[5], min: r[6], gap: gap, uni: r[3], loc: r[4], exam: r[7] });
  }
  rows.sort((x, y) => x.gap - y.gap || x.uni.localeCompare(y.uni, "ar"));
  return rows;
}
function muf26fGate(branch) {
  return (branch === "علمي" || branch === "أدبي") ? "" : "mufadala.noForeignBranch";
}
function muf26fTags(r) {
  return r.exam ? [r.exam] : [];
}
function muf26ComputeForeign(branch, avg) {
  const rows = [];
  for (const r of MUF26F_ROWS) {
    if (r[0] !== branch) continue;
    const gap = avg - r[3];
    if (gap < 0) continue;
    rows.push({ city: r[1], name: r[2], min: r[3], gap: gap, exam: r[4], any: r[1] === MUF26F_ANY });
  }
  rows.sort((x, y) => x.gap - y.gap || x.city.localeCompare(y.city, "ar"));
  return rows;
}
function muf26Trades() {
  const seen = [];
  for (const r of MUF26P_ROWS) if (r[0] === "صناعي" && r[1]) for (const x of r[1]) if (seen.indexOf(x) === -1) seen.push(x);
  return seen;
}
function muf26PopulateTrades() {
  const sel = $("#calcTrade");
  if (!sel) return;
  const prev = sel.value, groups = [];
  for (const x of muf26Trades()) {
    const i = x.indexOf("|"), g = x.slice(0, i);
    let G = groups.find((q) => q.g === g);
    if (!G) groups.push(G = { g: g, items: [] });
    G.items.push({ v: x, n: x.slice(i + 1) });
  }
  sel.innerHTML = '<option value="">' + esc(t("mufadala.tradePick")) + "</option>" +
    groups.map((G) => '<optgroup label="' + esc(G.g) + '">' + G.items.map((it) => '<option value="' + esc(it.v) + '">' + esc(it.n) + "</option>").join("") + "</optgroup>").join("");
  sel.value = prev && [...sel.options].some((o) => o.value === prev) ? prev : "";
}
function muf26VirtualTrades() {
  const seen = [];
  for (const r of MUF26V_ROWS) if (Array.isArray(r.trades)) for (const x of r.trades) if (seen.indexOf(x) === -1) seen.push(x);
  return seen;
}
function muf26PopulateVirtualTrades() {
  const sel = $("#calcTrade");
  if (!sel) return;
  const prev = sel.value;
  const trades = muf26VirtualTrades();
  sel.innerHTML = '<option value="">' + esc(t("mufadala.tradePick")) + "</option>" +
    trades.map((x) => '<option value="' + esc(x) + '">' + esc(x) + "</option>").join("");
  sel.value = trades.indexOf(prev) !== -1 ? prev : "";
}
function muf26ComputeVirtual(branch, avg) {
  const trade = ($("#calcTrade") || {}).value || "";
  const rows = [];
  for (const r of MUF26V_ROWS) {
    if (r.cert !== branch) continue;
    if (branch === "مهني صناعي") {
      if (!trade) continue;
      if (r.trades !== "*" && (!Array.isArray(r.trades) || r.trades.indexOf(trade) === -1)) continue;
    }
    const gap = avg - r.min;
    if (gap < 0) continue;
    rows.push({ name: r.name, type: r.type, min: r.min, gap: gap });
  }
  rows.sort((a, b) => b.min - a.min || a.name.localeCompare(b.name, "ar"));
  return rows;
}
function muf26RenderVirtual(branch, rows) {
  const frag = document.createDocumentFragment();
  const groups = [
    { type: "إجازة", label: "الإجازات الجامعية" },
    { type: "معهد", label: "المعاهد التقانية" }
  ];
  let shown = 0;
  for (const g of groups) {
    const items = rows.filter((r) => r.type === g.type);
    if (!items.length) continue;
    const h = document.createElement("div");
    h.className = "muf-group grp-hi";
    h.innerHTML = "<span>" + esc(g.label) + '</span><span class="grp-count">' + items.length + "</span>";
    frag.appendChild(h);
    for (const r of items) {
      const row = document.createElement("div");
      row.className = "muf-row";
      row.setAttribute("data-search", (r.name + " " + r.type).toLowerCase());
      row.innerHTML =
        '<span class="m-name">' + esc(r.name) +
        '<span class="m-uni">' + esc(r.type) + "</span>" +
        "</span>" +
        '<span class="m-cut"><span class="m-min">' + r.min.toFixed(0) + "%</span><span>" + esc(t("mufadala.minimum")) + "</span>" +
        '<span class="m-gap up">+' + r.gap.toFixed(1) + "</span></span>";
      frag.appendChild(row);
      shown++;
    }
  }
  if (branch === "شرعي" || branch === "مهني فندقي") {
    for (const n of MUF26V_NOTES) {
      if (n.certs && n.certs.indexOf(branch) !== -1 && n.text) {
        const note = document.createElement("div");
        note.className = "empty-state";
        note.style.cssText = "margin-top:14px;padding:14px 16px";
        note.innerHTML = '<p style="margin:0">' + esc(n.text) + "</p>";
        frag.appendChild(note);
      }
    }
  }
  if (!shown) {
    const e = document.createElement("div");
    e.className = "empty-state muf-nores";
    e.innerHTML = '<div class="big">🔍</div><p>' + esc(t("mufadala.noMatch")) + "</p>";
    frag.appendChild(e);
  }
  return frag;
}
function muf26SyncPrivateUI() {
  const mode = MUF26_MODE();
  const rawMode = MUF26_RAW_MODE();
  const isOpen = rawMode === "o";
  const secSel = $("#calcSection");
  const secLabel = document.querySelector('label[for="calcSection"]');
  const certField = $("#calcCertField");
  if (certField) certField.hidden = !isOpen;

  if (isOpen) {
    const cert = muf26oCert();
    const opts = cert === "institute" ? MUF26O_INSTITUTES : MUF26O_SECONDARY;
    const scope = "open:" + cert;
    const prev = secSel ? secSel.value : "";
    if (secSel && (secSel.dataset.scope !== scope || !secSel.options.length)) {
      secSel.innerHTML = opts.map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("");
      secSel.dataset.scope = scope;
    }
    if (secSel) secSel.value = opts.indexOf(prev) !== -1 ? prev : (opts[0] || "");
    if (secLabel) secLabel.textContent = cert === "institute" ? t("mufadala.form.instSpec") : t("mufadala.form.section");
  } else if (rawMode === "v") {
    const prev = secSel ? secSel.value : "";
    if (secSel) {
      secSel.innerHTML = MUF26V_CERTS.map((c) => '<option value="' + esc(c) + '">' + esc(c) + "</option>").join("");
      secSel.value = MUF26V_CERTS.indexOf(prev) !== -1 ? prev : (MUF26V_CERTS[0] || "");
      secSel.dataset.scope = "virtual";
    }
    if (secLabel) secLabel.textContent = t("mufadala.form.section");
  } else {
    const prev = secSel ? secSel.value : "";
    if (secSel && (secSel.dataset.scope !== "branches" || !secSel.options.length)) {
      secSel.innerHTML = BRANCHES.map((l) => '<option value="' + esc(l.id) + '">' + esc(L(l.n)) + "</option>").join("");
      secSel.dataset.scope = "branches";
    }
    if (secSel) secSel.value = BRANCHES.some((l) => l.id === prev) ? prev : BRANCHES[0].id;
    if (secLabel) secLabel.textContent = t("mufadala.form.section");
  }

  const tf = $("#calcTradeField");
  if (tf) tf.hidden = !((mode === "s" && ($("#calcSection") || {}).value === "صناعي") || (rawMode === "v" && ($("#calcSection") || {}).value === "مهني صناعي"));
  if (rawMode === "v" && ($("#calcSection") || {}).value === "مهني صناعي") muf26PopulateVirtualTrades();
  const gf = $("#calcGenderField");
  if (gf) gf.style.display = isOpen ? "" : "none";
  const avgField = $("#calcAvgField");
  if (avgField) avgField.hidden = isOpen;
  const cityField = $("#calcCityField");
  if (cityField) cityField.hidden = isOpen || rawMode === "v";
  // عند مغادرة «التعليم المفتوح» إلى وضع يحتاج معدّلاً: لا نُبقي بطاقات التعليم المفتوح
  // معروضة تحت نوع قبول آخر. تُستبدل بالحالة الأولية حتى يُدخل المعدّل ويُعاد الحساب.
  if (!isOpen && state.muf && state.muf.mode === "o") {
    const empty = $("#calcEmpty");
    if (empty) empty.style.display = "";
    const list = $("#calcList");
    if (list) { list.style.display = "none"; list.innerHTML = ""; }
    const sw = $("#calcSearchWrap");
    if (sw) sw.style.display = "none";
    const grants = $("#grantsMuf");
    if (grants) grants.hidden = true;
  }
  muf26PopulateCities();
  updateYearLabels();
}
function muf26Cities(branch) {
  const out = [];
  if (MUF26_RAW_MODE() === "v") return out;
  if (MUF26_MODE() === "o") return [];
  if (MUF26_MODE() === "f") {
    for (const r of MUF26F_ROWS) if (r[0] === branch && r[1] !== MUF26F_ANY && out.indexOf(r[1]) === -1) out.push(r[1]);
    out.sort((x, y) => x.localeCompare(y, "ar"));
    const hf = MUF26_CITY_FIRST.filter((c) => out.indexOf(c) !== -1);
    return hf.concat(out.filter((c) => MUF26_CITY_FIRST.indexOf(c) === -1));
  }
  if (MUF26_MODE() === "s") {
    for (const r of MUF26P_ROWS) if ((r[0] === branch || (r[0] === "*" && MUF26P_VOC[branch])) && out.indexOf(r[2]) === -1) out.push(r[2]);
    out.sort((x, y) => x.localeCompare(y, "ar"));
    const hd = MUF26_CITY_FIRST.filter((c) => out.indexOf(c) !== -1);
    return hd.concat(out.filter((c) => MUF26_CITY_FIRST.indexOf(c) === -1));
  }
  for (const r of MUF26_ROWS) if (r[0] === branch && out.indexOf(r[1]) === -1) out.push(r[1]);
  out.sort((a, b) => a.localeCompare(b, "ar"));
  const head = MUF26_CITY_FIRST.filter((c) => out.indexOf(c) !== -1);
  return head.concat(out.filter((c) => MUF26_CITY_FIRST.indexOf(c) === -1));
}
function muf26PopulateCities() {
  const sel = $("#calcCity");
  if (!sel) return;
  const branch = ($("#calcSection") || {}).value;
  const prev = sel.value;
  const cities = muf26Cities(branch);
  sel.innerHTML = '<option value="">' + esc(t("mufadala.allCities")) + "</option>" +
    cities.map((c) => '<option value="' + esc(c) + '">' + esc(c) + "</option>").join("");
  sel.value = cities.indexOf(prev) !== -1 ? prev : "";
}
const MUF26_TX = new Set(["علمي|العلوم السياسية", "علمي|معهد الآثار والمتاحف (معهد تقاني)"]);
function muf26TestTag(name) {
  return name === "الإعلام" ||
    /الفنون الجميلة|التربية الموسيقية|التربية الرياضية|الفنون التطبيقية|السياحية والفندقية|الآثار والمتاحف|القانوني|للإعلام \(إدلب|الأمنية|الأمن السيبراني|الحربية|الإنسانية والإدارية|HIAST|الهندسة المعلوماتية/.test(name);
}
function muf26Tags(branch, name) {
  const out = [];
  if (/التقاني القانوني|القانونية والإدارية/.test(name)) { /* لا وسم اختبار */ }
  else if (/الفنون الجميلة/.test(name)) out.push("اختبار");
  else if (/التربية الموسيقية/.test(name)) out.push("اختبار موسيقي");
  else if (/التربية الرياضية/.test(name)) out.push("فحص طبي ولياقة بدنية");
  else if (/فنون التطبيقية/.test(name)) out.push("اختبار");
  else if (/السياحية والفندقية|الآثار والمتاحف|للإعلام \(إدلب/.test(name)) out.push("اختبار");
  else if (/العلوم السياسية|^الإعلام \(/.test(name)) out.push("مقابلة + امتحان تحريري");
  else if (/الهندسة المعلوماتية/.test(name) && branch === "علمي") out.push("اختبار");
  else if (MUF26_TX.has(branch + "|" + name)) out.push("اختبار");
  else if (/الأمنية|الأمن السيبراني|الحربية|الإنسانية والإدارية|HIAST/.test(name)) out.push("امتحان قبول");
  else if (muf26TestTag(name)) out.push("اختبار قبول");
  if (/التقاني الطبي|التقاني الصحي|طب أسنان/.test(name)) out.push("فحص بعد القبول");
  if (/نفط والغاز|خطوط الحديدية/.test(name)) out.push("فحص بعد القبول (مواليد 2003 وما بعد)");
  if (/التقاني القانوني/.test(name)) out.push("مقابلة بعد القبول");
  return out;
}
/* ============================================================
   التعليم المفتوح — مفاضلة 2026 / 2027
   المصدر: إعلان وزارة التعليم العالي والبحث العلمي (البرامج المفتتحة
   في الجامعات الحكومية للعام الدراسي 2026–2027).
   لا حدود دنيا معلنة: القبول بالتفاضل حسب المعدل، لذلك تُعرض
   البرامج المسموحة فقط دون نسب أو توقعات قبول.
   ============================================================ */
function muf26CityOk(r, city) {
  return !city || r.city === city || r.any || (r.govs && r.govs.indexOf(city) !== -1);
}
function muf26oCert() {
  const el = $("#calcCert");
  return el && el.value === "institute" ? "institute" : "secondary";
}
function muf26oCertLabel() {
  const c = MUF26O_CERTS.find((x) => x.id === muf26oCert());
  return c ? c.label : "";
}
function muf26oMatch(p, branch, cert) {
  if (cert === "institute") return Array.isArray(p.institute) && p.institute.indexOf(branch) !== -1;
  return Array.isArray(p.secondary) && p.secondary.indexOf(branch) !== -1;
}
function muf26oPrograms(branch, cert) {
  const gender = ($("#calcGender") || {}).value || "";
  const out = [];
  for (const p of MUF26O_PROGRAMS) {
    if (p.femaleOnly && gender === "m") continue;
    if (!muf26oMatch(p, branch, cert)) continue;
    out.push(p);
  }
  return out;
}
function muf26oProgramNotes(p, cert, branch) {
  const notes = [];
  if (p.femaleOnly) notes.push(t("mufadala.openFemaleOnly"));
  if (cert === "institute" && p.requiresSecondary) notes.push(t("mufadala.openRequiresSecondary"));
  if (cert === "secondary" && p.vocational && branch !== "علمي" && branch !== "أدبي") notes.push(t("mufadala.openAllVocational"));
  return notes;
}
function muf26oRender(programs) {
  const frag = document.createDocumentFragment();
  const colleges = [];
  programs.forEach((p) => {
    let g = colleges.find((x) => x.name === p.college);
    if (!g) colleges.push(g = { name: p.college, items: [] });
    g.items.push(p);
  });
  const cert = muf26oCert();
  colleges.forEach((g) => {
    const block = document.createElement("div");
    block.className = "open-college-block";
    const h = document.createElement("div");
    h.className = "muf-group grp-mid";
    h.innerHTML = "<span>" + esc(g.name) + '</span><span class="grp-count">' + g.items.length + "</span>";
    block.appendChild(h);
    const grid = document.createElement("div");
    grid.className = "open-programs-grid";
    g.items.forEach((p) => {
      const card = document.createElement("div");
      card.className = "open-program";
      card.setAttribute("data-search", (p.name + " " + p.college + " " + p.universities.join(" ")).toLowerCase());
      const notes = muf26oProgramNotes(p, cert, ($("#calcSection") || {}).value || "");
      card.innerHTML =
        '<div class="open-program-head"><h4>' + esc(p.name) + "</h4></div>" +
        '<div class="open-unis"><span class="open-unis-label">' + esc(t("mufadala.openUniversities")) + "</span>" +
        '<div class="open-uni-list">' + p.universities.map((u) => '<span class="m-city">' + esc(u) + "</span>").join("") + "</div></div>" +
        (notes.length ? '<div class="open-program-note">' + notes.map(esc).join(" · ") + "</div>" : "");
      grid.appendChild(card);
    });
    block.appendChild(grid);
    frag.appendChild(block);
  });
  return frag;
}
function muf26oNotesBlock() {
  const box = document.createElement("div");
  box.className = "open-notes";
  const src = MUF26O_DATA.source;
  box.innerHTML = "<h4>" + esc(t("mufadala.openNotesTitle")) + "</h4><ul>" +
    MUF26O_NOTES.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>" +
    (src ? '<div class="open-source">' + esc(src.label) + ' <a href="' + esc(src.href) + '" target="_blank" rel="noopener">' + esc(src.text) + "</a></div>" : "");
  return box;
}
function muf26Compute(branch, avg, mode) {
  if (mode === "s") return muf26ComputePrivate(branch, avg);
  if (mode === "f") return muf26ComputeForeign(branch, avg);
  const idx = mode === "p" ? 4 : 3;
  const rows = [];
  for (const r of MUF26_ROWS) {
    if (r[0] !== branch) continue;
    const min = r[idx];
    if (min < 0) continue;
    const gap = avg - min;
    if (gap < 0) continue;
    rows.push({ city: r[1], name: r[2], min: min, gap: gap });
  }
  rows.sort((a, b) => a.gap - b.gap || a.city.localeCompare(b.city, "ar"));
  return rows;
}
const MUF26_GROUPS = [
  { key: "lo", label: "mufadala.grpLo", test: (g) => g < 4 },
  { key: "mid", label: "mufadala.grpMid", test: (g) => g >= 4 && g < 10 },
  { key: "hi", label: "mufadala.grpHi", test: (g) => g >= 10 }
];
function muf26RenderRows(branch, mode, rows, query, city) {
  if (mode === "o") return muf26oRender(rows, query, city);
  const q = query.trim();
  const frag = document.createDocumentFragment();
  let shown = 0;
  for (const grp of MUF26_GROUPS) {
    const g = rows.filter((r) => grp.test(r.gap)).filter((r) =>
      muf26CityOk(r, city) && (!q || (r.name + " " + r.city).indexOf(q) !== -1));
    if (!g.length) continue;
    const h = document.createElement("div");
    h.className = "muf-group grp-" + grp.key;
    h.innerHTML = "<span>" + esc(t(grp.label)) + '</span><span class="grp-count">' + g.length + "</span>";
    frag.appendChild(h);
    for (const r of g) {
      const tags = mode === "s" ? muf26pTags(r) : mode === "f" ? muf26fTags(r) : muf26Tags(branch, r.name);
      const open = r.min === 0;
      const row = document.createElement("div");
      row.className = "muf-row";
      row.setAttribute("data-search", (r.name + " " + r.city + " " + (r.uni || "")).toLowerCase());
      row.innerHTML =
        '<span class="m-name"><span class="m-city">' + esc(r.city) + "</span>" + esc(r.name) +
        (r.uni ? '<span class="m-uni">' + esc(r.uni) + "</span>" : "") +
        (tags.length ? '<span class="m-tags">' + tags.map((x) => '<span class="tst">' + esc(x) + "</span>").join("") + "</span>" : "") +
        "</span>" +
        '<span class="m-cut">' +
        (open
          ? (mode === "o" ? '<span class="muf-open">—</span>' : '<span class="muf-open">' + esc(t("mufadala.openToAll")) + "</span>")
          : '<span class="m-min">' + r.min.toFixed(0) + "%</span><span>" + esc(t("mufadala.minimum")) + "</span>") +
        '<span class="m-gap ' + (grp.key === "hi" ? "down" : "up") + '">' +
        (open ? esc(t("mufadala.gapOpen")) : "+" + r.gap.toFixed(1)) + "</span>" +
        "</span>";
      frag.appendChild(row);
      shown++;
    }
  }
  if (!shown) {
    const e = document.createElement("div");
    e.className = "empty-state muf-nores";
    e.innerHTML = '<div class="big">🔍</div><p>' + esc(t("mufadala.noMatch")) + "</p>";
    frag.appendChild(e);
  }
  return frag;
}
function calcMufadala(branch, avg, silent) {
  const calcListEl = $("#calcList");
  const rawMode = MUF26_RAW_MODE();
  // أوضاع المفاضلة (عدا التعليم المفتوح) تحتاج معدّلاً رقمياً. عند تبديل نوع القبول
  // من «التعليم المفتوح» يكون state.muf.avg = null، فنقرأ الحقل بدل تمرير null.
  if (rawMode !== "o" && (avg === null || avg === undefined || avg === "")) {
    const avgEl = $("#calcAvg");
    avg = avgEl ? parseFloat(avgEl.value) : NaN;
  }
  if (rawMode === "v") {
    const cEmpty = $("#calcEmpty"); if (cEmpty) cEmpty.style.display = "none";
    const cSw = $("#calcSearchWrap"); if (cSw) cSw.style.display = "none";
    const cGrants = $("#grantsMuf"); if (cGrants) cGrants.hidden = true;
    state.muf = { section: branch, avg: avg, mode: rawMode, city: "" };
    if (!calcListEl) return;
    if (branch === "مهني صناعي" && !($("#calcTrade") || {}).value) {
      calcListEl.style.display = "block";
      calcListEl.innerHTML = '<div class="empty-state muf-nores"><div class="big">🏛️</div><p>' + esc(t("mufadala.pickTrade")) + "</p></div>";
      updateYearLabels();
      if (!silent) scrollToPanel($("#calcResults"));
      return;
    }
    if (isNaN(avg) || avg < 0 || avg > 100) {
      if (!silent) { SFX.fail(); toast(t("toast.range"), '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>'); }
      return;
    }
    const vRows = muf26ComputeVirtual(branch, avg);
    calcListEl.style.display = "block";
    calcListEl.innerHTML = "";
    const head = document.createElement("div");
    head.className = "avail-head";
    const chips = [esc(branch), esc(t("mufadala.yourAvg")) + " " + avg.toFixed(2) + "%", esc(MUF26_MODE_LABEL("v"))];
    if (branch === "مهني صناعي") { const tr = ($("#calcTrade") || {}).value; if (tr) chips.push(esc(tr)); }
    head.innerHTML = "<h3>" + esc(t("mufadala.your")) + " (" + vRows.length + ')</h3><span class="chip">' + chips.join(" · ") + "</span>";
    calcListEl.appendChild(head);
    updateYearLabels();
    calcListEl.appendChild(muf26RenderVirtual(branch, vRows));
    if (!silent) { SFX.select(); scrollToPanel($("#calcResults")); }
    return;
  }
  const mode = MUF26_MODE();
  if (mode === "o") {
    const cEmpty = $("#calcEmpty"); if (cEmpty) cEmpty.style.display = "none";
    const cert = muf26oCert();
    const programs = muf26oPrograms(branch, cert);
    state.muf = { section: branch, avg: null, mode: "o", city: "" };
    if (!calcListEl) return;
    calcListEl.style.display = "block";
    calcListEl.innerHTML = "";
    const head = document.createElement("div");
    head.className = "avail-head";
    const chips = [esc(muf26oCertLabel())];
    if (branch) chips.push(esc(branch));
    chips.push(esc(MUF26_MODE_LABEL("o")));
    head.innerHTML = "<h3>" + esc(t("mufadala.openAvail")) + " (" + programs.length + ')</h3><span class="chip">' + chips.join(" · ") + "</span>";
    calcListEl.appendChild(head);
    const hint = document.createElement("p");
    hint.className = "open-nomin";
    hint.textContent = t("mufadala.openNoMin");
    calcListEl.appendChild(hint);
    updateYearLabels();
    calcListEl.appendChild(muf26oRender(programs));
    const noRes = document.createElement("div");
    noRes.className = "empty-state muf-nores";
    noRes.style.display = programs.length ? "none" : "";
    noRes.innerHTML = '<div class="big">🎓</div><p>' + esc(t("mufadala.openNoPrograms")) + "</p>";
    calcListEl.appendChild(noRes);
    calcListEl.appendChild(muf26oNotesBlock());
    const sw = $("#calcSearchWrap");
    if (sw) sw.style.display = programs.length ? "block" : "none";
    const grants = $("#grantsMuf");
    if (grants) grants.hidden = !programs.length;
    calcListEl.appendChild(buildMufToolbar(branch, 0, "o", "", programs.length));
    const sb = $("#calcSearch");
    if (sb) {
      sb.value = "";
      sb.oninput = function () {
        const q = this.value.trim().toLowerCase();
        calcListEl.querySelectorAll(".open-program").forEach((el) => {
          el.style.display = !q || (el.getAttribute("data-search") || "").indexOf(q) !== -1 ? "" : "none";
        });
        calcListEl.querySelectorAll(".open-college-block").forEach((b) => {
          const any = [...b.querySelectorAll(".open-program")].some((c) => c.style.display !== "none");
          b.style.display = any ? "" : "none";
        });
        const vis = [...calcListEl.querySelectorAll(".open-program")].some((c) => c.style.display !== "none");
        noRes.style.display = vis ? "none" : "";
      };
    }
    if (!silent) { SFX.success(); scrollToPanel($("#calcResults")); }
    return;
  }
  if (isNaN(avg) || avg < 0 || avg > 100) {
    if (!silent) { SFX.fail(); toast(t("toast.range"), '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>'); }
    return;
  }
  const cityEl = $("#calcCity");
  const city = cityEl ? cityEl.value : "";
  state.muf = { section: branch, avg: avg, mode: mode, city: city };
  const sb = $("#calcSearch");
  if (sb) sb.value = "";
  const empty = $("#calcEmpty");
  if (empty) empty.style.display = "none";
  const list = calcListEl;
  if (!list) return;
  const gate = mode === "s" ? muf26pGate(branch) : mode === "f" ? muf26fGate(branch) : "";
  if (gate) {
    list.style.display = "block";
    list.innerHTML = '<div class="empty-state muf-nores"><div class="big">🏛️</div><p>' + esc(t(gate)) + "</p></div>";
    const sw0 = $("#calcSearchWrap"); if (sw0) sw0.style.display = "none";
    const g0 = $("#grantsMuf"); if (g0) g0.hidden = true;
    updateYearLabels();
    if (!silent) scrollToPanel($("#calcResults"));
    return;
  }
  const rows = muf26Compute(branch, avg, mode);
  list.style.display = "block";
  list.innerHTML = "";
  const br = BRANCHES.find((b) => b.id === branch);
  const head = document.createElement("div");
  head.className = "avail-head";
  const chips = [];
  chips.push(br ? esc(L(br.n)) : esc(branch));
  chips.push(esc(t("mufadala.yourAvg")) + " " + avg.toFixed(2) + "%");
  chips.push(esc(MUF26_MODE_LABEL(mode)));
  if (city) chips.push(esc(city));
  if (mode === "s" && branch === "صناعي") { const tr = ($("#calcTrade") || {}).value; if (tr) chips.push(esc(tr.split("|")[1])); }
  head.innerHTML = "<h3>" + esc(t("mufadala.your")) + " (" + rows.length + ')</h3><span class="chip">' + chips.join(" · ") + "</span>";
  list.appendChild(head);
  updateYearLabels();
  list.appendChild(muf26RenderRows(branch, mode, rows, "", city));
  const sw = $("#calcSearchWrap");
  if (sw) sw.style.display = "block";
  list.appendChild(buildMufToolbar(branch, avg, mode, city, rows.length));
  if (sb) {
    sb.oninput = function () {
      const q = this.value.trim().toLowerCase();
      list.querySelectorAll(".muf-row").forEach((el) => {
        el.style.display = !q || (el.getAttribute("data-search") || "").indexOf(q) !== -1 ? "" : "none";
      });
      list.querySelectorAll(".muf-group").forEach((g) => {
        let any = false, n = g.nextElementSibling;
        while (n && !n.classList.contains("muf-group")) {
          if (n.classList.contains("muf-row") && n.style.display !== "none") { any = true; break; }
          n = n.nextElementSibling;
        }
        g.style.display = any ? "" : "none";
      });
      const noRes = list.querySelector(".muf-nores");
      if (noRes) {
        const vis = [...list.querySelectorAll(".muf-row")].some((r) => r.style.display !== "none");
        noRes.style.display = vis ? "none" : "";
      }
    };
  }
  if (!silent) {
    const g = $("#grantsMuf");
    if (g) g.hidden = false;
    SFX.success();
    scrollToPanel($("#calcResults"));
  }
}
function buildMufToolbar(branch, avg, mode, city, count) {
  const bar = document.createElement("div");
  bar.className = "muf-toolbar";
  const qs = new URLSearchParams({ branch: branch, mode: mode });
  if (mode !== "o") qs.set("score", avg.toFixed(2));
  if (city) qs.set("gov", city);
  if (mode === "s") { const tr0 = ($("#calcTrade") || {}).value; if (tr0) qs.set("trade", tr0); }
  if (mode === "o") { const g0 = ($("#calcGender") || {}).value; if (g0) qs.set("gender", g0); qs.set("cert", muf26oCert()); }
  const link = location.origin + location.pathname + "?" + qs.toString();
  const br = BRANCHES.find((b) => b.id === branch);
  const ok = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  const mk = (cls, label, ico) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "muf-btn " + cls;
    b.innerHTML = ico + "<span>" + esc(label) + "</span>";
    return b;
  };
  const copy = mk("ghost", t("mufadala.copyLink"), '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>');
  const copied = () => toast(t("mufadala.linkCopied"), ok);
  copy.addEventListener("click", () => {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(link).then(copied).catch(() => {});
    else {
      const ta = document.createElement("textarea");
      ta.value = link; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); copied(); } catch (e) {}
      ta.remove();
    }
  });
  const print = mk("ghost", t("mufadala.printPdf"), '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>');
  print.addEventListener("click", () => {
    const w = window.open("", "_blank", "width=760,height=820");
    if (!w) return;
    let bodyRows, thead, meta;
    if (mode === "o") {
      const programs = muf26oPrograms(branch, muf26oCert());
      bodyRows = programs.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.college)}</td><td>${p.universities.map((u) => esc(u)).join("، ")}</td></tr>`).join("");
      thead = `<tr><th>${esc(t("mufadala.printMajor"))}</th><th>${esc(t("mufadala.openCollege"))}</th><th>${esc(t("mufadala.openUniversities"))}</th></tr>`;
      meta = [esc(muf26oCertLabel()), esc(branch), esc(MUF26_MODE_LABEL("o"))];
    } else {
      bodyRows = muf26Compute(branch, avg, mode).filter((r) => muf26CityOk(r, city))
        .map((r) => `<tr><td>${esc(r.name)}${r.uni ? "<br><small>" + esc(r.uni) + "</small>" : ""}</td><td>${esc(r.city)}</td><td style="direction:ltr">${r.min ? r.min.toFixed(0) + "%" : esc(t("mufadala.openToAll"))}</td></tr>`).join("");
      thead = `<tr><th>${esc(t("mufadala.printMajor"))}</th><th>${esc(t("mufadala.form.city"))}</th><th>${esc(t("mufadala.printCut"))}</th></tr>`;
      meta = [esc(br ? L(br.n) : branch), avg.toFixed(2) + "%", esc(MUF26_MODE_LABEL(mode))];
      if (city) meta.push(esc(city));
    }
    w.document.write(`<!DOCTYPE html><html lang="${document.documentElement.lang}" dir="${document.documentElement.dir}"><head><meta charset="utf-8"><title>${esc(t("mufadala.printTitle"))}</title><style>body{font-family:Tahoma,Arial,sans-serif;padding:22px;background:#fff;color:#111}h1{font-size:19px;margin:0 0 4px}p{color:#555;font-size:13px;margin:0 0 16px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ddd;padding:8px;text-align:right}th{background:#f2f2f2}footer{margin-top:18px;font-size:11px;color:#666}</style></head><body><h1>${esc(t("mufadala.printTitle"))}</h1><p>${esc(t("mufadala.printSub"))} — ${meta.join(" · ")}</p><table>${thead}${bodyRows}</table><footer>${esc(t("mufadala.printFoot"))}</footer></body></html>`);
    w.document.close();
  });
  const consult = mk("wa", t("mufadala.consult"), '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.7 9.7 0 0 1-4.95-1.35l-.36-.21-3.68.96.98-3.59-.23-.37a9.72 9.72 0 1 1 8.25 4.56zM20.3 3.7A11.7 11.7 0 0 0 12.05.3C5.63.3.37 5.57.37 11.98c0 2.06.54 4.07 1.56 5.85L.1 24l6.34-1.66a11.68 11.68 0 0 0 5.6 1.42h.01c6.41 0 11.68-5.26 11.68-11.67 0-3.12-1.21-6.05-3.43-8.28z"/></svg>');
  consult.addEventListener("click", () => {
    let msg;
    if (mode === "o") {
      msg = tt("mufadala.openConsultMsg", {
        cert: muf26oCertLabel(),
        br: branch,
        n: String(count),
        y: String(MUF26_YEAR)
      }) + "\n" + t("mufadala.consultMode") + ": " + MUF26_MODE_LABEL("o");
    } else {
      msg = tt("mufadala.consultMsg", {
        br: br ? L(br.n) : branch,
        avg: avg.toFixed(2) + "%",
        n: String(count),
        y: String(MUF26_YEAR)
      }) + "\n" + t("mufadala.consultMode") + ": " + (MUF26_MODE_LABEL(mode)) +
        (city ? "\n" + t("mufadala.form.city") + ": " + city : "");
    }
    window.open(CONTACT.waBase + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
  bar.appendChild(copy);
  bar.appendChild(print);
  bar.appendChild(consult);
  return bar;
}
function currentMufYear() { return MUF26_YEAR; }
function updateYearLabels() {
  const el = $("#mufNote");
  if (el) el.textContent = MUF26_RAW_MODE() === "v" ? t("mufadala.note26v") : t(MUF26_MODE() === "o" ? "mufadala.note26o" : MUF26_MODE() === "f" ? "mufadala.note26f" : MUF26_MODE() === "s" ? "mufadala.note26p" : "mufadala.note26");
}
$("#calcForm")?.addEventListener("submit",e=>{e.preventDefault();const a=$("#calcSection"),i=$("#calcAvg");calcMufadala(a?a.value:"علمي",parseFloat(i?i.value:"0"),!1)});$("#calcSection")?.addEventListener("change",()=>{muf26SyncPrivateUI();const m=state.muf;if(m)calcMufadala($("#calcSection").value,parseFloat(($("#calcAvg")||{}).value||0),!0)});$("#calcCity")?.addEventListener("change",()=>{const m=state.muf;if(m)calcMufadala($("#calcSection").value,m.avg,!0)});$("#calcTrade")?.addEventListener("change",()=>{const m=state.muf;if(m)calcMufadala($("#calcSection").value,m.avg,!0)});$("#calcGender")?.addEventListener("change",()=>{const m=state.muf;if(m&&m.mode==="o")calcMufadala($("#calcSection").value,m.avg,!0)});$("#calcCert")?.addEventListener("change",()=>{muf26SyncPrivateUI();const m=state.muf;if(m&&m.mode==="o")calcMufadala($("#calcSection").value,0,!0)});$$('input[name="calcMode"]').forEach(function(rb){rb.addEventListener("change",function(){muf26SyncPrivateUI();const m=state.muf;if(m)calcMufadala($("#calcSection").value,m.avg,!0)})});const EF_CATS=[{id:"g",key:"english.grammar",icon:"📐"},{id:"v",key:"english.vocab",icon:"📚"},{id:"r",key:"english.reading",icon:"📖"},{id:"l",key:"english.listening",icon:"🎧"}];$("#startEF")?.addEventListener("click",()=>{state.ef.idx=0,state.ef.answers=[],state.ef.locked=!1;const e=$("#efPanel");e&&(e.style.display="block"),renderEFQuestion(),showEFStep("q"),SFX.whoosh(),scrollToPanel($("#efPanel"))});function renderEFQuestion(){const e=state.ef.idx,a=EF_QUESTIONS[e];state.ef.locked=!1;const i=$("#efProgress");i&&(i.style.width=e/EF_QUESTIONS.length*100+"%");const o=$("#efNum");o&&(o.textContent=e+1+" / "+EF_QUESTIONS.length);const d=EF_CATS.find(v=>v.id===a.cat),c=$("#efCatChip");c&&(c.textContent=(d?d.icon+" ":"")+(d?t(d.key):""));const l=$("#efQuestion");l&&(l.textContent=a.q,l.dir=/[\u0600-\u06FF]/.test(a.q)?"rtl":"ltr");const sb=document.querySelector("#efQuestion+.ef-sound");sb&&sb.remove();if(a&&a.sound){const b=document.createElement("button");b.type="button",b.className="ef-sound",b.setAttribute("aria-label","استمع للنطق"),b.innerHTML="🔊 اسمع الكلمة",b.addEventListener("click",()=>{b.classList.add("playing");setTimeout(()=>b.classList.remove("playing"),1600);try{window.speechSynthesis&&(window.speechSynthesis.cancel(),(()=>{const u=new SpeechSynthesisUtterance(a.sound);u.lang="en-US",u.rate=.85;const vs=window.speechSynthesis.getVoices&&window.speechSynthesis.getVoices()||[],v=vs.find(x=>/^en[-_]/.test(x.lang))||vs[0];v&&(u.voice=v);window.speechSynthesis.speak(u)})())}catch(e){}}),l.insertAdjacentElement("afterend",b);setTimeout(()=>{b.isConnected&&b.click()},450)}const u=$("#efExpl");u&&(u.style.display="none",u.className="ef-expl",u.innerHTML="");const s=$("#efOptions");s&&(s.innerHTML="",a.opts.forEach((v,x)=>{const y=document.createElement("button");y.className="option-btn",y.style.direction="ltr",y.style.textAlign="left",y.setAttribute("data-oi",x),y.innerHTML='<span class="option-ico" style="font-size:13px;direction:ltr">'+["A","B","C","D"][x]+"</span><span>"+esc(v)+"</span>",s.appendChild(y)}));const r=$("#efBack");r&&(r.style.visibility=e===0?"hidden":"visible",r.style.display="");const n=$("#efNext");n&&(n.style.display="none")}$("#efOptions")?.addEventListener("click",e=>{const a=e.target.closest(".option-btn");if(!a||state.ef.locked)return;state.ef.locked=!0;const i=EF_QUESTIONS[state.ef.idx],o=+a.dataset.oi;state.ef.answers.push(o);const d=o===i.a;$$("#efOptions .option-btn").forEach(r=>{const n=+r.dataset.oi;r.classList.remove("sel"),n===i.a?r.classList.add("correct"):n===o&&r.classList.add("wrong")});const l=$("#efExpl"),u=d?'<span class="ef-tag" style="color:var(--success)">✓ '+esc(t("english.correct"))+"</span>":'<span class="ef-tag" style="color:var(--danger)">✗ '+esc(t("english.wrong"))+"</span>";l&&(l.innerHTML=u+'<div style="direction:ltr;text-align:left">'+esc(i.opts[i.a])+'</div><div style="margin-top:4px;opacity:.9"><b>'+esc(t("english.expl"))+":</b> "+esc(L(i.expl))+"</div>",l.className="ef-expl "+(d?"correct":"wrong"),l.style.display="block"),d?SFX.success():SFX.fail();const s=$("#efNext");s&&(s.style.display="inline-flex",s.innerHTML=(state.ef.idx===EF_QUESTIONS.length-1?"<span>"+esc(t("english.result"))+"</span>":"<span>"+esc(t("english.next"))+"</span>")+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>')}),$("#efNext")?.addEventListener("click",()=>{state.ef.idx++,state.ef.idx<EF_QUESTIONS.length?(renderEFQuestion(),scrollToPanel($("#efPanel"))):renderEFResult()}),$("#efBack")?.addEventListener("click",()=>{state.ef.idx!==0&&(state.ef.answers.pop(),state.ef.idx--,renderEFQuestion(),scrollToPanel($("#efPanel")))});function renderEFResult(){const e=$("#efProgress");e&&(e.style.width="100%");const a=EF_QUESTIONS.reduce((s,r,n)=>s+(state.ef.answers[n]===r.a?1:0),0),i=CEFR.find(s=>a>=s.min&&a<=s.max),o=$("#efBand");o&&(o.textContent=i.band);const bb=$("#efBbcBtn");bb&&(bb.href="https://www.bbc.co.uk/learningenglish/"+(i.band[0]==="A"?"easy_course":i.band[0]==="B"?"medium_course":"hard_course"));const d=$("#efScoreLine");d&&(d.innerHTML=tt("english.scoreLine",{score:a,total:EF_QUESTIONS.length}));const c=$("#efDesc");c&&(c.textContent=L(i.desc));const l=$("#efSkills");if(l){l.innerHTML="";const s={};EF_QUESTIONS.forEach((r,n)=>{s[r.cat]||(s[r.cat]={ok:0,total:0}),s[r.cat].total++,state.ef.answers[n]===r.a&&s[r.cat].ok++}),EF_CATS.forEach(r=>{const n=s[r.id]||{ok:0,total:0},v=Math.round(n.ok/n.total*100),x=document.createElement("div");x.className="ef-skill",x.innerHTML="<b>"+r.icon+" "+esc(t(r.key))+'</b><div class="bar"><i data-w="'+v+'"></i></div><small>'+n.ok+" / "+n.total+" · "+v+"%</small>",l.appendChild(x)})}requestAnimationFrame(()=>setTimeout(()=>{$$("#efSkills .bar i").forEach(s=>{s.style.width=s.dataset.w+"%"})},90));const u=$("#efScale");if(u){u.innerHTML="",CEFR.forEach(n=>{const v=n.band===i.band;u.innerHTML+='<div class="cefr-cell" style="'+(v?"border-color:var(--primary);background:rgba(79,70,229,.1)":"")+'"><b>'+n.band+"</b><small>"+(v?esc(t("english.bandLabel2")):"")+"</small></div>"});const s=document.createElement("p");s.style.cssText="text-align:center;color:var(--text-soft);font-size:13px;max-width:520px;margin:0 auto",s.textContent=t("english.reco"),s.id="efReco";const r=$("#efReco");r&&r.remove(),u.after(s)}showEFStep("result"),SFX.success(),confettiBurst(),scrollToPanel($("#efPanel"))}$("#restartEF")?.addEventListener("click",()=>{state.ef.idx=0,state.ef.answers=[],state.ef.locked=!1,renderEFQuestion(),showEFStep("q")}),populateSelects(),muf26PopulateTrades(),muf26SyncPrivateUI(),"scrollRestoration"in history&&(history.scrollRestoration="manual"),(function(){const a=location.hash;if(a){const i=document.getElementById(a.slice(1));if(i){i.scrollIntoView({behavior:"instant",block:"start"});return}}muf26EntryFromHome()||window.scrollTo(0,0)})(),window.addEventListener("hashchange",function(){const e=document.getElementById(location.hash.slice(1));e&&e.scrollIntoView({behavior:"smooth",block:"start"})}),(function(){const e=document.getElementById("clockTime"),a=document.getElementById("clockDate");if(!e||!a)return;const i={ar:"ar-SY",en:"en-GB",fr:"fr-FR",es:"es-ES"},o=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function d(){const c=new Date,l=o.formatToParts(c),u=s=>(l.find(r=>r.type===s)||{value:"00"}).value;e.textContent=u("hour")+":"+u("minute")+":"+u("second"),a.textContent=new Intl.DateTimeFormat(i[LANG]||"ar-SY",{timeZone:"Asia/Damascus",weekday:"long",day:"numeric",month:"long"}).format(c)}d(),setInterval(d,1e3)})();const splash=document.getElementById("splash");if(splash){const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=()=>{splash.classList.add("hide"),setTimeout(()=>splash.remove(),750),document.removeEventListener("keydown",a);const i=location.hash;if(i){const o=document.getElementById(i.slice(1));setTimeout(()=>{o?o.scrollIntoView({behavior:"instant",block:"start"}):window.scrollTo(0,0)},100)}else muf26EntryFromHome()||window.scrollTo(0,0)};e?splash.remove():(setTimeout(a,1200),document.addEventListener("keydown",a,{once:!0}))}(function(){try{const a=new URLSearchParams(location.search),i=a.get("branch"),o=parseFloat(a.get("score"));if(!i||isNaN(o)||o<0||o>100)return;const d=$("#calcSection");if(!d||!BRANCHES.some(u=>u.id===i))return;d.value=i,populateSelects(),muf26PopulateCities();const c=$("#calcAvg");c&&(c.value=o);const g=a.get("gov")||"",md=["p","s","f"].indexOf(a.get("mode"))!==-1?a.get("mode"):"g";if(g){const ce=$("#calcCity");ce&&(ce.value=g)}const mr=document.querySelector('input[name="calcMode"][value="'+md+'"]');mr&&(mr.checked=!0),(function(){const tr=a.get("trade");if(tr){const te=$("#calcTrade");te&&(te.value=tr)}muf26SyncPrivateUI();const c2=$("#calcCity");c2&&g&&(c2.value=g)})(),setTimeout(function(){calcMufadala(i,o,!1)},80)}catch{}})(),"serviceWorker"in navigator&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});
