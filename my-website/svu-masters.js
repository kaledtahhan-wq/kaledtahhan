/* اختبار إنكليزية للماجستير SVU — مركز الطحان
   28 اختباراً × 40 سؤالاً × 50 دقيقة، تصحيح فوري وشرح عربي.
   المحتوى مولّد من بنك مفردات وقواعد أصلي بأسلوب المركز. */
(function(){
'use strict';
var VOCAB=[
['meticulous','دقيق جداً','very careful about small details'],['inevitable','لا مفرّ منه','certain to happen'],
['substantial','كبير / جوهري','large in amount or importance'],['reluctant','متردد / غير راغب','unwilling and hesitant'],
['comprehensive','شامل','including everything'],['ambiguous','غامض','having more than one possible meaning'],
['crucial','حاسم / بالغ الأهمية','extremely important'],['sufficient','كافٍ','enough for a purpose'],
['accurate','دقيق / صحيح','correct and exact'],['approximately','تقريباً','almost, but not exactly'],
['consequence','نتيجة / عاقبة','a result of an action'],['evidence','دليل','facts that show something is true'],
['significant','مهم / ذو دلالة','important or noticeable'],['approach','منهج / مقاربة','a way of dealing with something'],
['require','يتطلب','to need something'],['obtain','يحصل على','to get something'],
['maintain','يحافظ على','to keep something at the same level'],['demonstrate','يُظهر / يبرهن','to show clearly'],
['contribute','يساهم','to help cause or give something'],['establish','يؤسس / يثبت','to set up or prove'],
['fundamental','أساسي','basic and important'],['temporary','مؤقت','lasting for a short time'],
['permanent','دائم','lasting forever'],['complex','معقّد','difficult to understand'],
['obvious','واضح','easy to see or understand'],['rare','نادر','not common'],
['frequent','متكرر','happening often'],['previous','سابق','happening before'],
['current','حالي','happening now'],['available','متاح','able to be used or obtained'],
['responsible','مسؤول','having a duty to do something'],['independent','مستقل','not depending on others'],
['efficient','فعّال / كفؤ','working well without waste'],['accumulate','يتراكم / يجمع','to collect gradually'],
['anticipate','يتوقع','to expect something'],['assess','يقيّم','to judge the value or quality'],
['assume','يفترض','to suppose without proof'],['attribute','ينسب إلى','to say something is caused by'],
['circumstance','ظرف','a condition or fact affecting a situation'],['conclude','يستنتج / يختم','to decide after thinking'],
['conduct','يجري / يدير','to carry out an activity'],['confirm','يؤكد','to prove something is true'],
['considerable','كبير / معتبر','large in size or amount'],['consistent','متسق / ثابت','always behaving the same way'],
['constant','ثابت / مستمر','happening all the time'],['context','سياق','the situation around something'],
['decline','ينخفض / يرفض','to become less, or refuse'],['define','يعرّف','to explain the meaning'],
['derive','يشتق / يستمد','to get something from a source'],['distribute','يوزّع','to give out to many people'],
['diverse','متنوع','very different from each other'],['emphasize','يؤكد / يشدد','to give special importance'],
['enable','يمكّن','to make something possible'],['enhance','يحسّن / يعزز','to improve quality'],
['estimate','يقدّر','to guess an amount roughly'],['evaluate','يقيّم','to judge how good something is'],
['expand','يتوسع','to become larger'],['factor','عامل','one of the things affecting a result'],
['feature','ميزة / خاصية','an important part or quality'],['generate','يولّد / ينتج','to produce something'],
['identify','يحدد / يتعرف','to recognize and name'],['illustrate','يوضّح بمثال','to explain with examples'],
['impact','تأثير','a strong effect'],['implement','ينفّذ / يطبق','to put a plan into action'],
['imply','يُلمّح / يعني ضمناً','to suggest without saying directly'],['indicate','يشير إلى','to show or point out'],
['individual','فرد / فردي','a single person'],['initial','أولي / ابتدائي','happening at the beginning'],
['interpret','يفسّر','to explain the meaning'],['involve','يتضمن / يشمل','to include as a part'],
['issue','قضية / مسألة','an important topic or problem'],['justify','يبرّر','to give a good reason'],
['method','طريقة / منهج','a way of doing something'],['notion','فكرة / مفهوم','an idea or belief'],
['occur','يحدث','to happen'],['particular','معيّن / خاص','specific'],
['perceive','يدرك / يتصور','to notice or understand'],['potential','محتمل / إمكانية','possible in the future'],
['predict','يتنبأ','to say what will happen'],['primary','رئيسي / أولي','most important'],
['principle','مبدأ','a basic rule or belief'],['procedure','إجراء','a set of steps to do something'],
['process','عملية','a series of actions'],['promote','يعزز / يروّج','to encourage or support'],
['range','نطاق / مدى','a set of different things'],['relevant','ذو صلة','connected to the topic'],
['requirement','متطلب','something that is needed'],['research','بحث','careful study to find facts'],
['resource','مورد','something useful that can be used'],['respond','يستجيب / يرد','to react or answer'],
['role','دور','the function of someone or something'],['significant','مهم','important'],
['similar','مشابه','almost the same'],['source','مصدر','where something comes from'],
['specific','محدد','exact and clear'],['strategy','استراتيجية','a plan to achieve a goal'],
['structure','بنية / هيكل','the way parts are organized'],['survey','استطلاع / مسح','asking many people questions'],
['theory','نظرية','an idea explaining something'],['vary','يختلف / يتفاوت','to be different or change'],
['whereas','بينما','in contrast to'],['widespread','واسع الانتشار','existing in many places']];
var VERBS=[['go','goes','went','gone'],['write','writes','wrote','written'],['take','takes','took','taken'],
['see','sees','saw','seen'],['give','gives','gave','given'],['speak','speaks','spoke','spoken'],
['choose','chooses','chose','chosen'],['break','breaks','broke','broken'],['drive','drives','drove','driven'],
['forget','forgets','forgot','forgotten'],['begin','begins','began','begun'],['drink','drinks','drank','drunk'],
['teach','teaches','taught','taught'],['buy','buys','bought','bought'],['think','thinks','thought','thought'],
['bring','brings','brought','brought'],['catch','catches','caught','caught'],['find','finds','found','found'],
['leave','leaves','left','left'],['meet','meets','met','met'],['pay','pays','paid','paid'],
['send','sends','sent','sent'],['build','builds','built','built'],['grow','grows','grew','grown'],
['know','knows','knew','known'],['draw','draws','drew','drawn'],['wear','wears','wore','worn'],
['win','wins','won','won'],['lose','loses','lost','lost'],['keep','keeps','kept','kept']];
var NAMES=['Ahmad','Sara','Omar','Layla','Karim','Nour','Huda','Sami','Rana','Tarek'];
function rng(seed){var s=seed%2147483647;if(s<=0)s+=2147483646;return function(){s=s*16807%2147483647;return (s-1)/2147483646;};}
function pick(r,arr){return arr[Math.floor(r()*arr.length)];}
function shuffle(r,a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function opts(r,correct,wrongs){var o=shuffle(r,[correct].concat(wrongs.slice(0,3)));return{options:o,answer:o.indexOf(correct)};}
function vocabQ(r,i){
  var v=VOCAB[Math.floor(r()*VOCAB.length)],kind=i%3,o;
  var others=shuffle(r,VOCAB.filter(function(x){return x[0]!==v[0];}));
  if(kind===0){o=opts(r,v[1],[others[0][1],others[1][1],others[2][1]]);
    return{cat:'Vocabulary',q:'What does the word "'+v[0]+'" mean?',options:o.options,answer:o.answer,
      ar:'كلمة '+v[0]+' معناها: '+v[1]+' — '+v[2]+'.'};}
  if(kind===1){o=opts(r,v[0],[others[0][0],others[1][0],others[2][0]]);
    return{cat:'Vocabulary',q:'Which word means "'+v[2]+'"?',options:o.options,answer:o.answer,
      ar:'الكلمة الصحيحة هي '+v[0]+' ومعناها بالعربي: '+v[1]+'.'};}
  o=opts(r,v[0],[others[0][0],others[1][0],others[2][0]]);
  return{cat:'Vocabulary',q:'The report was ___ : it covered every aspect of the topic. ('+v[1]+')',options:o.options,answer:o.answer,
    ar:'الإجابة '+v[0]+' أي: '+v[1]+'.'};
}
function grammarQ(r,i){
  var v=pick(r,VERBS),n=pick(r,NAMES),kind=i%8,o;
  if(kind===0){o=opts(r,v[1],[v[0],v[2],v[3]]);
    return{cat:'Grammar',q:n+' ___ to the university every day. ('+v[0]+')',options:o.options,answer:o.answer,
      ar:'مع المفرد الغائب بالحاضر البسيط نضيف s للفعل: '+v[1]+'.'};}
  if(kind===1){o=opts(r,v[2],[v[0],v[1],v[3]]);
    return{cat:'Grammar',q:'Yesterday, '+n+' ___ the task early. ('+v[0]+')',options:o.options,answer:o.answer,
      ar:'كلمة Yesterday تدل على الماضي البسيط: '+v[2]+'.'};}
  if(kind===2){o=opts(r,v[3],[v[0],v[1],v[2]]);
    return{cat:'Grammar',q:n+' has already ___ the work. ('+v[0]+')',options:o.options,answer:o.answer,
      ar:'بعد has نستخدم التصريف الثالث: '+v[3]+'.'};}
  if(kind===3){var adj=pick(r,[['big','bigger','biggest'],['easy','easier','easiest'],['important','more important','most important'],['good','better','best'],['bad','worse','worst'],['happy','happier','happiest'],['difficult','more difficult','most difficult']]);
    o=opts(r,adj[1],[adj[0],adj[2],'more '+adj[0]]);
    return{cat:'Grammar',q:'This exam is ___ than the previous one. ('+adj[0]+')',options:o.options,answer:o.answer,
      ar:'عند المقارنة بين شيئين مع than نستخدم صيغة المقارنة: '+adj[1]+'.'};}
  if(kind===4){var prep=pick(r,[['interested','in'],['good','at'],['afraid','of'],['responsible','for'],['different','from'],['similar','to'],['proud','of'],['famous','for']]);
    o=opts(r,prep[1],shuffle(r,['in','at','of','for','from','to','on','with'].filter(function(x){return x!==prep[1];})));
    return{cat:'Grammar',q:n+' is '+prep[0]+' ___ this subject.',options:o.options,answer:o.answer,
      ar:'الصفة '+prep[0]+' تأتي مع حرف الجر '+prep[1]+'.'};}
  if(kind===5){o=opts(r,'will',[ 'would yesterday','has yesterday','did tomorrow']);
    return{cat:'Grammar',q:'Tomorrow, '+n+' ___ start the new course.',options:['will','would yesterday','has','did'],answer:0,
      ar:'كلمة Tomorrow تدل على المستقبل، نستخدم will + الفعل الأساسي.'};}
  if(kind===6){var cond=pick(r,[['If it rains, we ___ at home.','will stay'],['If you study hard, you ___ the exam.','will pass'],['If she calls, I ___ her.','will answer']]);
    o=opts(r,cond[1],['would stayed','stays yesterday','has stay']);
    return{cat:'Grammar',q:cond[0],options:o.options,answer:o.answer,
      ar:'الجملة الشرطية الأولى: If + حاضر بسيط، والجواب will + فعل أساسي.'};}
  o=opts(r,'was written',['wrote','has write','writing']);
  return{cat:'Grammar',q:'The report ___ by the student last week.',options:o.options,answer:o.answer,
    ar:'المبني للمجهول بالماضي: was/were + التصريف الثالث.'};
}
function buildExam(num){
  var r=rng(num*7919+13),qs=[],type=num<=10?'vocab':(num<=20?'grammar':'mixed');
  for(var i=0;i<40;i++){
    if(type==='vocab')qs.push(vocabQ(r,i));
    else if(type==='grammar')qs.push(grammarQ(r,i));
    else qs.push(i%2?grammarQ(r,i):vocabQ(r,i));
  }
  return{num:num,type:type,questions:qs};
}
/* ---------- الواجهة ---------- */
var root=document.getElementById('enMasters');if(!root)return;
var listEl=document.getElementById('enMastersList'),examEl=document.getElementById('enMastersExam');
var filter='all',timer=null,state=null;
function done(){try{return JSON.parse(localStorage.getItem('tahhan-masters')||'{}');}catch(e){return{};}}
function setExamMode(on){var sec=root.closest?root.closest('section,.program-section'):null;if(sec)sec.classList.toggle('enm-exam-active',!!on);root.classList.toggle('enm-exam-active',!!on);}
function scrollToExam(){var sc=examEl.closest?examEl.closest('.mapp-sheet-body'):null;requestAnimationFrame(function(){if(sc){var top=examEl.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-2;sc.scrollTo({top:Math.max(top,0),behavior:'auto'});}else examEl.scrollIntoView({block:'start'});});}
function renderList(){setExamMode(false);
  var d=done(),doneCount=Object.keys(d).length,html='';
  html+='<div class="enm-head"><h3>🎓 اختبار إنكليزية للماجستير SVU</h3><p>28 اختباراً · كل اختبار 40 سؤالاً · 50 دقيقة · 100 علامة</p>';
  html+='<p class="enm-prog">أنجزت '+doneCount+' من 28 اختباراً</p>';
  html+='<div class="enm-filters">'+[['all','الكل'],['vocab','Vocabulary'],['grammar','Grammar']].map(function(f){
    return '<button type="button" class="enm-filter'+(filter===f[0]?' on':'')+'" data-enm-filter="'+f[0]+'">'+f[1]+'</button>';}).join('')+'</div></div>';
  html+='<div class="enm-grid">';
  for(var n=1;n<=28;n++){var t=n<=10?'vocab':(n<=20?'grammar':'mixed');
    if(filter!=='all'&&t!==filter&&t!=='mixed')continue;
    var label=t==='vocab'?'Vocabulary':(t==='grammar'?'Grammar':'Vocabulary + Grammar');
    html+='<button type="button" class="enm-card" data-enm-exam="'+n+'" data-click="اختبار الماجستير Exam '+n+'"><strong>Exam '+n+'</strong><span>'+label+'</span><span>40 سؤالاً · 50 دقيقة</span>'+(d[n]?'<em>✓ '+d[n]+' / 100</em>':'')+'</button>';}
  html+='</div>';
  listEl.innerHTML=html;listEl.style.display='';examEl.style.display='none';
}
function startExam(num){
  state={exam:buildExam(num),i:0,score:0,left:50*60,answered:false};
  setExamMode(true);listEl.style.display='none';examEl.style.display='';
  clearInterval(timer);
  timer=setInterval(function(){state.left--;var t=document.getElementById('enmTimer');
    if(t)t.textContent=fmt(state.left);if(state.left<=0)finish();},1000);
  renderQ();
}
function fmt(s){var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x;}
function renderQ(){
  var q=state.exam.questions[state.i];
  examEl.innerHTML='<div class="enm-exam-head"><button type="button" class="enm-back" data-enm-back>← الاختبارات</button>'+
    '<span>Exam '+state.exam.num+'</span><span id="enmTimer">⏱ '+fmt(state.left)+'</span></div>'+
    '<div class="enm-bar"><i style="width:'+((state.i)/40*100)+'%"></i></div>'+
    '<p class="enm-meta" dir="ltr">Question '+(state.i+1)+' of 40 · '+q.cat+'</p>'+
    '<h4 class="enm-q" dir="ltr">'+q.q+'</h4>'+
    '<div class="enm-expl" id="enmExpl" style="display:none"></div><div class="enm-opts" dir="ltr">'+
    q.options.map(function(o,idx){return '<button type="button" class="enm-opt" data-enm-opt="'+idx+'"><b>'+'ABCD'[idx]+'</b> '+o+'</button>';}).join('')+
    '</div>'+
    '<button type="button" class="btn btn-primary enm-next" data-enm-next style="display:none">'+(state.i===39?'إنهاء وعرض النتيجة':'السؤال التالي ←')+'</button>';
  state.answered=false;
  scrollToExam();
}
function answer(idx){
  if(state.answered)return;state.answered=true;
  var q=state.exam.questions[state.i],ok=idx===q.answer;
  if(ok)state.score+=2.5;
  var btns=examEl.querySelectorAll('.enm-opt');
  btns.forEach(function(b,j){b.disabled=true;if(j===q.answer)b.classList.add('ok');else if(j===idx)b.classList.add('bad');});
  var ex=document.getElementById('enmExpl');
  ex.style.display='';ex.innerHTML=(ok?'✅ إجابة صحيحة':'❌ إجابة خاطئة')+'<br>'+q.ar;
  var nb=examEl.querySelector('[data-enm-next]');nb.style.display='';
  setTimeout(function(){nb.scrollIntoView({behavior:'smooth',block:'nearest'});},60);
}
function finish(){
  clearInterval(timer);
  var d=done();d[state.exam.num]=state.score;
  try{localStorage.setItem('tahhan-masters',JSON.stringify(d));}catch(e){}
  setExamMode(true);examEl.innerHTML='<div class="enm-result"><h3>نتيجتك بـ Exam '+state.exam.num+'</h3>'+
    '<div class="enm-score">'+state.score+' / 100</div>'+
    '<p>'+(state.score>=60?'أحسنت، مستواك جاهز للامتحان 🎉':'تابع التدريب، كل اختبار بيقربك أكتر 💪')+'</p>'+
    '<button type="button" class="btn btn-primary" data-enm-back>عودة للاختبارات</button></div>';scrollToExam();
}
root.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-enm-filter],[data-enm-exam],[data-enm-opt],[data-enm-next],[data-enm-back]'):null;
  if(!t)return;
  if(t.hasAttribute('data-enm-filter')){filter=t.getAttribute('data-enm-filter');renderList();}
  else if(t.hasAttribute('data-enm-exam'))startExam(+t.getAttribute('data-enm-exam'));
  else if(t.hasAttribute('data-enm-opt'))answer(+t.getAttribute('data-enm-opt'));
  else if(t.hasAttribute('data-enm-next')){if(state.i>=39)finish();else{state.i++;renderQ();}}
  else if(t.hasAttribute('data-enm-back')){clearInterval(timer);renderList();}
});
var openBtn=document.getElementById('enMastersOpen');
if(openBtn)openBtn.addEventListener('click',function(){
  root.style.display='';renderList();
  root.scrollIntoView({behavior:'smooth',block:'start'});
});
if(/masters/.test(location.hash)&&openBtn)setTimeout(function(){openBtn.click();},350);
})();
