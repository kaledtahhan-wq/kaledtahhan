/* تسعة نماذج لتحديد المستوى: نفس منطق التقييم والنتيجة الأصلي،
   والأسئلة من بنك موسّع (الأصلي + أسئلة إضافية بنفس المستويات والمهارات). */
(function(){
"use strict";
var startBtn=document.getElementById("startEF");
var info=document.querySelector(".en-test-info");
if(!startBtn||!info||typeof EF_QUESTIONS==="undefined")return;
function Q(q,opts,a,lvl,cat,ar,sound){var o={q:q,opts:opts,a:a,lvl:lvl,cat:cat,expl:{ar:ar,en:""}};if(sound)o.sound=sound;return o}
var EXTRA=[
Q("They ___ in Aleppo now.",["lives","live","living","lived"],1,"A1","g","مع they نستخدم الفعل بصيغة المصدر: live."),
Q("___ you like coffee?",["Does","Is","Do","Are"],2,"A1","g","مع you نبدأ السؤال بـ Do."),
Q("I am thirsty. I need some ___.",["water","bread","rice","salt"],0,"A1","v","thirsty تعني عطشان، فيحتاج ماءً water."),
Q("My brother is a ___. He works in a hospital.",["teacher","doctor","driver","farmer"],1,"A1","v","من يعمل في المستشفى طبيب doctor."),
Q("We ___ football yesterday.",["play","plays","played","playing"],2,"A2","g","yesterday تدل على الماضي: played."),
Q("She is taller ___ her sister.",["then","than","that","from"],1,"A2","g","في المقارنة نستخدم than."),
Q("The train was late, ___ we missed the meeting.",["so","but","because","or"],0,"A2","g","النتيجة تُربط بـ so."),
Q("Please turn ___ the light. It is dark here.",["off","on","up","down"],1,"A2","v","turn on تعني شغّل/أضئ."),
Q("He ___ his keys, so he cannot open the door.",["has lost","lose","loses","losing"],0,"B1","g","نتيجة حاضرة لحدث ماضٍ: has lost."),
Q("The report ___ by the manager yesterday.",["wrote","was written","writes","is write"],1,"B1","g","مبني للمجهول في الماضي: was written."),
Q("I am looking forward ___ you soon.",["see","to see","to seeing","seen"],2,"B1","g","look forward to يتبعها فعل بـ ing."),
Q("She gave me some useful ___.",["advices","advice","advise","advising"],1,"B1","v","advice اسم لا يُعدّ، لا يُجمع."),
Q("You should ___ smoking for your health.",["give up","give in","give away","give back"],0,"B1","v","give up تعني يُقلع عن."),
Q("No sooner ___ than it started to rain.",["we had left","had we left","we leave","did we left"],1,"B2","g","بعد No sooner يأتي القلب: had we left."),
Q("He denied ___ the money.",["to take","take","taking","taken"],2,"B2","g","deny يتبعها فعل بـ ing."),
Q("The new law will come ___ effect next month.",["in","into","on","at"],1,"B2","v","come into effect تعني يدخل حيّز التنفيذ."),
Q("Her explanation was clear and ___.",["concise","vague","lengthy","confused"],0,"B2","v","concise تعني موجزة وواضحة."),
Q("The results were ___; nobody expected them.",["predictable","surprising","ordinary","expected"],1,"B2","v","نتائج لم يتوقعها أحد فهي surprising."),
Q("___ the bad weather, the match continued.",["Although","Despite","Because","Unless"],1,"B2","g","Despite يتبعها اسم: Despite the bad weather."),
Q("Scarcely had she sat down ___ the phone rang.",["than","when","then","that"],1,"C1","g","مع Scarcely... نستخدم when."),
Q("The proposal, ___ ambitious, was approved.",["despite","although","because","unless"],1,"C1","g","although ambitious تعني رغم طموحه."),
Q("His remarks were ___ and offended everyone.",["tactful","insensitive","polite","careful"],1,"C1","v","insensitive تعني غير مراعٍ لمشاعر الآخرين."),
Q("The evidence is ___; it proves nothing clearly.",["conclusive","inconclusive","decisive","final"],1,"C1","v","inconclusive تعني غير حاسم."),
Q("She has a ___ for detail in her work.",["eye","ear","hand","head"],0,"C1","v","have an eye for detail تعني دقيق الملاحظة."),
Q("The theory was ___ by later experiments.",["supported","refuted","repeated","ignored"],1,"C2","r","refuted تعني دُحضت بالأدلة اللاحقة."),
Q("His speech was brief yet ___; every word mattered.",["empty","meaningful","boring","unclear"],1,"C2","r","meaningful تعني ذا معنى رغم قصره."),
Q("🎧 اسمع الكلمة واختر ما سمعته",["necessary","neccessary","necesary","necessery"],0,"A2","l","الكلمة المسموعة: necessary — ضروري.","necessary"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["environment","enviroment","environmant","envaironment"],0,"B1","l","الكلمة المسموعة: environment — بيئة.","environment"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["particularly","particulary","particularily","particullarly"],0,"B2","l","الكلمة المسموعة: particularly — خصوصاً.","particularly"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["entrepreneur","entreprenuer","enterpreneur","entreprener"],0,"C1","l","الكلمة المسموعة: entrepreneur — رائد أعمال.","entrepreneur"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["vegetable","vegitable","vegetible","vejetable"],0,"A2","l","الكلمة المسموعة: vegetable — خضار.","vegetable"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["government","goverment","gouvernment","governmant"],0,"B1","l","الكلمة المسموعة: government — حكومة.","government"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["thoroughly","thoroughlyy","thorowly","thoroughley"],0,"B2","l","الكلمة المسموعة: thoroughly — بدقة تامة.","thoroughly"),
Q("🎧 اسمع الكلمة واختر ما سمعته",["miscellaneous","miscelaneous","miscellanous","misellaneous"],0,"C1","l","الكلمة المسموعة: miscellaneous — متنوّع.","miscellaneous")
];
var TEMPLATE=EF_QUESTIONS.slice();
var BANK=TEMPLATE.concat(EXTRA);
function shuffled(q,seed){
  var idx=q.opts.map(function(_,i){return i});
  for(var i=idx.length-1;i>0;i--){var j=(seed*(i+7)+i*13)%(i+1);var t=idx[i];idx[i]=idx[j];idx[j]=t}
  var copy={q:q.q,opts:idx.map(function(i){return q.opts[i]}),a:idx.indexOf(q.a),lvl:q.lvl,cat:q.cat,expl:q.expl};
  if(q.sound)copy.sound=q.sound;
  return copy;
}
function buildModel(m){
  return TEMPLATE.map(function(slot,i){
    var pool=BANK.filter(function(q){return q.cat===slot.cat&&q.lvl===slot.lvl});
    if(!pool.length)pool=BANK.filter(function(q){return q.cat===slot.cat});
    var q=pool[(m+i)%pool.length];
    return shuffled(q,m*31+i*7+3);
  });
}
var grid=document.createElement("div");grid.className="en-models";grid.setAttribute("role","group");grid.setAttribute("aria-label","اختر نموذج اختبار تحديد المستوى");
for(var m=0;m<9;m++){(function(m){
  var b=document.createElement("button");b.type="button";b.className="en-model";
  b.innerHTML='<b>نموذج '+(m+1)+'</b>';
  b.addEventListener("click",function(){
    grid.querySelectorAll(".en-model").forEach(function(x){x.classList.remove("on")});
    b.classList.add("on");
    var qs=buildModel(m);
    EF_QUESTIONS.splice(0,EF_QUESTIONS.length);
    qs.forEach(function(q){EF_QUESTIONS.push(q)});
    startBtn.setAttribute("data-click","اختبار المستوى نموذج رقم "+(m+1));
    startBtn.click();
  });
  grid.appendChild(b);
})(m)}
startBtn.style.display="none";
startBtn.insertAdjacentElement("beforebegin",grid);
})();
