/* موسوعة الاختصاصات — نسخة مرتبة: هيكل ثابت لكل تخصص، كل المعلومات الحالية محفوظة.
   الشارات (أين يوجد) مؤكدة من بيانات المشروع الرسمية: study-options-data.js (افتراضية/مفتوح)،
   mufadala-2026-data.js (حكومية/موازي)، mufadala-private-2026-data.js (خاصة). غير المؤكد بلا شارة. */
(function(){
  'use strict';
  var root=document.getElementById('atl-root');
  if(!root||typeof treeData==='undefined')return;
  var SO=window.STUDY_OPTIONS||{};
  var BADGES={"الهندسة الطبية":["حكومي","خاص"],"الهندسة المعمارية":["حكومي","خاص"],"الهندسة الكيميائية":["حكومي","خاص"],"الهندسة الكهربائية":["افتراضي","حكومي"],"الهندسة الميكانيكية":["افتراضي","حكومي"],"هندسة الطيران":["حكومي"],"الهندسة المعلوماتية":["افتراضي","حكومي","خاص"],"الهندسة المدنية":["حكومي","خاص"],"علم الروبوت":["خاص"],"علم البيانات":["افتراضي"],"الذكاء الاصطناعي":["افتراضي","حكومي","خاص"],"إنترنت الأشياء":[],"البرمجيات":["افتراضي","حكومي","خاص"],"أمن الشبكات":[],"تقانة المعلومات":["افتراضي"],"تقانة الاتصالات":["افتراضي"],"هندسة المدن الذكية والاستدامة":["افتراضي"],"العلوم البيطرية":["حكومي"],"التمريض":["حكومي","خاص"],"الصيدلة":["حكومي","خاص"],"طب الأسنان":["حكومي","خاص"],"الطب البشري":["حكومي","خاص"],"المخابر":["حكومي","خاص"],"علم الأحياء":["حكومي"],"الفيزياء":["حكومي"],"علم الفلك":[],"الرياضيات":["حكومي"],"الكيمياء":["حكومي"],"الجيولوجيا":["حكومي"],"الرياضة واللياقة":["حكومي"],"الزراعة":["افتراضي","حكومي"],"علوم الأغذية":["حكومي","خاص"],"الديكور الداخلي":["خاص"],"فنون الموسيقى":["حكومي"],"الأزياء":[],"فنون الرسم":["حكومي"],"الأداء والفنون المسرحية":["خاص"],"فنون التصميم":["حكومي","خاص"],"المحاماة":["افتراضي","حكومي","خاص"],"قانون الإجراءات الجنائية":[],"قانون العمل":[],"القانون الخاص":["افتراضي","حكومي","خاص"],"القانون العام":["افتراضي","حكومي","خاص"],"علم الاجتماع":["حكومي"],"السياسة":["حكومي"],"الإعلام والاتصال":["افتراضي","حكومي"],"الإعلام المعاصر والاتصال":["افتراضي"],"البرمجة اللغوية العصبية":[],"اللغات":["افتراضي","حكومي","خاص"],"علم النفس":["حكومي","خاص"],"الفلسفة":["حكومي"],"التاريخ":["حكومي","خاص"],"علم الآثار":["حكومي"],"الأديان واللاهوت":["حكومي","خاص"],"رياض الأطفال":["حكومي","خاص"],"التربية":["افتراضي","حكومي","خاص"],"التسويق":["افتراضي","حكومي","خاص"],"الاقتصاد":["حكومي","خاص"],"إدارة الأعمال":["افتراضي","حكومي","خاص"],"المحاسبة والمالية":["افتراضي","حكومي","خاص"],"التكنولوجيا المالية وتحليل الأعمال":["افتراضي"],"إدارة الموارد البشرية":["افتراضي"],"السياحة والفندقة":["افتراضي","حكومي","خاص"],"المعهد التقاني للحاسوب":["افتراضي","حكومي","خاص"],"المعهد التقاني لإدارة الأعمال":["افتراضي","حكومي"],"المعهد التقاني للعلوم السياحية والفندقية":["افتراضي","حكومي"],"المعهد التقاني للإدارة الهندسية والرقمنة":["افتراضي"],"المعهد التقاني للابتكار الزراعي وريادة الأعمال":["افتراضي"],"المعهد التقاني للابتكار الصناعي وريادة الأعمال":["افتراضي"],"دبلوم التأهيل التربوي":["افتراضي"],"ماجستير إدارة الأعمال (MBA)":["افتراضي"],"ماجستير علوم الحاسوب (MCS)":["افتراضي"],"ماجستير الجودة (MIQ)":["افتراضي"],"ماجستير إدارة التقانة (PMTM)":["افتراضي"],"ماجستير تقانات الشبكات (MNT)":["افتراضي"],"ماجستير علوم الويب والذكاء الصنعي (MSAI)":["افتراضي"],"ماجستير القانون الدولي الإنساني (MIHL)":["افتراضي"],"ماجستير التعليم الطبي (MEDE)":["افتراضي"],"ماجستير دمج التكنولوجيا بالتعليم (MITE)":["افتراضي"],"ماجستير المعلوماتية الحيوية (BIS)":["افتراضي"],"ماجستير اللسانيات التطبيقية (MAL)":["افتراضي"],"ماجستير نمذجة معلومات البناء وإدارتها (BIMM)":["افتراضي"],"ماجستير الإدارة المتكاملة للموارد الطبيعية (IMNR)":["افتراضي"],"ماجستير الإدارة الصحية (MHA)":["افتراضي"],"ماجستير إدارة المنظمات غير الحكومية (MNGO)":["افتراضي"],"ماجستير نمذجة معلومات الأبنية التاريخية (HBIM)":["افتراضي"]};
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var isS=function(x){return typeof x==='string'};
  function rank(t){
    if(/لمحة عامة/.test(t))return 0;
    if(/أهمي|أهمية|ما هي|دوره|رحلة|مزايا|أسباب|مميزات|مستقبل|نمط الحياة|الإبداع|بدائل|كيف تصبح/.test(t))return 2;
    if(/شروط القبول|من يحق|آلية القبول/.test(t))return 3;
    if(/مهارات|صفات|سمات/.test(t))return 5;
    if(/فرص العمل|آفاق|وظائف|مجالات مهنية|مسارات مهنية|فوائد مهنية/.test(t))return 6;
    if(/رواتب/.test(t))return 7;
    if(/دراسات عليا/.test(t))return 8;
    if(/مشاهير/.test(t))return 9;
    if(/تخصصات مشابهة/.test(t))return 10;
    return 4;
  }
  var byTitle={},byId={};
  var cats=treeData.children.map(function(c,ci){
    return {id:ci,i:c.icon,n:c.title,m:c.children.map(function(m,mi){
      var flat=[];
      (function walk(list,prefix){list.forEach(function(s){
        var L=s.children.filter(isS),nested=s.children.filter(function(x){return x&&typeof x==='object'});
        if(L.length)flat.push({t:prefix?prefix+' — '+s.title:s.title,L:L,r:rank(s.title),o:flat.length});
        nested.forEach(function(n){walk([n],prefix?prefix+' — '+s.title:s.title)});
      })})(m.children,'');
      var secs=flat.sort(function(a,b){return a.r-b.r||a.o-b.o});
      var o={id:ci+'-'+mi,i:m.icon,n:m.title,g:c.title,s:secs,b:BADGES[m.title]||[]};
      o.sum=(secs[0]&&secs[0].L[0])||'';
      o.t=(m.title+' '+c.title+' '+o.b.join(' ')+' '+secs.map(function(s){return s.t+' '+s.L.join(' ')}).join(' ')).toLowerCase();
      byTitle[m.title]=o;byId[o.id]=o;return o;})};
  });
  var total=cats.reduce(function(a,c){return a+c.m.length},0);
  function badgeBtns(m,cls){
    if(!m.b.length)return '';
    return '<span class="atl-badges '+cls+'" role="group" aria-label="أين يوجد هذا التخصص">'
      +m.b.map(function(b){return '<button type="button" class="atl-badge" data-mode="'+esc(b)+'" title="عرض تخصصات: '+esc(b)+'">'+esc(b)+'</button>'}).join('')
      +'</span>';
  }
  function years(m){
    var out=[],so=SO[m.n];
    if(so)(so.svu||[]).filter(Boolean).forEach(function(x){var mm=String(x.d).match(/(\d+)\s*سنوات/);if(mm){var v=mm[1]+' سنوات · افتراضية';if(out.indexOf(v)<0)out.push(v)}});
    m.s.forEach(function(s){s.L.forEach(function(x){
      var mm=x.match(/مدة الدراسة:\s*([0-9]+\s*إلى\s*[0-9]+\s*سنوات)/)||x.match(/\((\d+)\s*سنوات(?:[،)]|$)/);
      if(mm&&!/افتراضية/.test(x)){var v=/سنوات/.test(mm[1])?mm[1]:mm[1]+' سنوات';if(out.indexOf(v)<0)out.push(v)}
    })});
    return out;
  }
  function list(s){
    var L=s.L;
    if(/تخصصات مشابهة/.test(s.t)&&L.every(function(x){return byTitle[x]}))
      return '<div class="atl-chips">'+L.map(function(x){return '<a href="#m-'+byTitle[x].id+'">'+esc(x)+'</a>'}).join('')+'</div>';
    if(/الرواتب/.test(s.t)&&L.every(function(x){return x.indexOf(':')>0}))
      return '<div class="atl-tiles">'+L.map(function(x){var k=x.indexOf(':');return '<div><span>'+esc(x.slice(0,k))+'</span><b>'+esc(x.slice(k+1).trim())+'</b></div>'}).join('')+'</div>';
    if(L.every(function(x){return x.length<=30}))
      return '<div class="atl-chips">'+L.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>';
    return '<ul class="atl-rows">'+L.map(function(x){
      var k=x.indexOf(':');
      if(k>2&&k<=34)return '<li><b>'+esc(x.slice(0,k))+'</b><span>'+esc(x.slice(k+1).trim())+'</span></li>';
      return '<li><span>'+esc(x)+'</span></li>';
    }).join('')+'</ul>';
  }
  function where(m){
    var o=SO[m.n];if(!o||(!((o.svu||[]).length)&&!((o.open||[]).length)))return '';
    var a=(o.svu||[]).filter(Boolean).map(function(x){return '<li><b>'+esc(x.n)+'</b><span>'+esc(x.d)+'</span></li>'}).join('');
    var b=(o.open||[]).filter(Boolean).map(function(x){return '<li><b>'+esc(x.n)+'</b><span>'+esc(x.u)+' ('+esc(x.b)+')</span></li>'}).join('');
    return '<section class="atl-sec atl-where"><h3>أين أدرسه؟</h3>'
      +(a?'<h4>الجامعة الافتراضية السورية</h4><ul class="atl-rows">'+a+'</ul>':'')
      +(b?'<h4>التعليم المفتوح 2025–2026</h4><ul class="atl-rows">'+b+'</ul>':'')
      +'<p class="atl-where-links"><a href="virtual-u.html">تفاصيل الافتراضية والرسوم</a><a href="open-education.html">صفحة التعليم المفتوح</a></p>'
      +'<small>تحقق من الإعلان الرسمي لكل فصل.</small></section>';
  }
  function facts(m){
    var y=years(m),tiles=['<div><span>المجموعة</span><b>'+esc(m.g)+'</b></div>'];
    if(y.length)tiles.push('<div><span>سنوات الدراسة</span><b>'+esc(y.join(' · '))+'</b></div>');
    return '<div class="atl-facts">'+tiles.join('')+'</div>';
  }
  function body(m){
    var h='<div class="atl-detail-head">'
      +'<button type="button" class="atl-close" data-close aria-label="تسكير تفاصيل '+esc(m.n)+'">✕</button></div>'
      +facts(m),inserted=false;
    m.s.forEach(function(s,i){
      h+='<section class="atl-sec" style="--d:'+(i*45)+'ms"><h3>'+esc(s.t)+'</h3>'+list(s)+'</section>';
      if(!inserted){h+=where(m);inserted=true}
    });
    if(!inserted)h+=where(m);
    h+='<div class="atl-detail-foot"><a class="atl-share" href="laptop.html?major='+encodeURIComponent(m.n)+'">💻 شو الجهاز اللي بيكفيني؟</a><button type="button" class="atl-share" data-share>مشاركة هذا التخصص</button>'
      +'</div>';
    return h;
  }
  function fill(d){var b=d.querySelector('.atl-body');if(b&&!b.firstChild)b.innerHTML=body(byId[d.id.slice(2)])}
  root.innerHTML='<div class="atl-bar"><label class="atl-search"><span aria-hidden="true">🔍</span><input id="atl-q" type="search" placeholder="ابحث باسم تخصص أو بأي معلومة…" autocomplete="off" aria-label="بحث في الموسوعة"><button type="button" class="atl-clear" id="atl-clear" aria-label="مسح البحث" hidden>✕</button></label>'
    +'<nav class="atl-rail" id="atl-rail" aria-label="تصفية بالمجموعات"><button type="button" data-g="all" class="on">الكل <b>'+total+'</b></button>'+cats.map(function(c){return '<button type="button" data-g="'+c.id+'">'+c.i+' '+esc(c.n.replace('الكليات ',''))+' <b>'+c.m.length+'</b></button>'}).join('')+'</nav></div>'
    +'<p class="atl-status" id="atl-st" role="status"></p>'
    +cats.map(function(c){
      return '<section class="atl-col" id="c-'+c.id+'"><h2><span>'+c.i+'</span>'+esc(c.n)+'<small>'+c.m.length+'</small></h2><div class="atl-list">'
        +c.m.map(function(m){return '<details class="atl-mj" id="m-'+m.id+'"><summary><span class="ic" aria-hidden="true">'+m.i+'</span><span class="tx"><b>'+esc(m.n)+'</b>'+badgeBtns(m,'in-card')+'<em>'+esc(m.sum)+'</em></span><span class="chev" aria-hidden="true"></span></summary><div class="atl-body"></div></details>'}).join('')
        +'</div></section>';
    }).join('')+'<p class="atl-empty" id="atl-no" hidden>لا توجد نتائج. جرّب كلمة أقصر.</p>';
  var st=document.getElementById('atl-st'),qi=document.getElementById('atl-q'),no=document.getElementById('atl-no'),clr=document.getElementById('atl-clear'),group='all',mode='';
  function status(n,q){
    st.innerHTML=(q||group!=='all'||mode?'<b>'+n+'</b> تخصصاً مطابقاً':'')
      +(mode?' <button type="button" class="atl-mode-on" data-mode-clear>أين يوجد: '+esc(mode)+' ✕</button>':'');
    st.hidden=!st.innerHTML;
  }
  function filter(){
    var q=qi.value.trim().toLowerCase(),n=0;clr.hidden=!q;
    cats.forEach(function(c){
      var k=0,inG=group==='all'||group===String(c.id);
      c.m.forEach(function(m){var d=document.getElementById('m-'+m.id),ok=inG&&(!mode||m.b.indexOf(mode)>-1)&&(!q||m.t.indexOf(q)>-1);d.hidden=!ok;if(ok)k++});
      document.getElementById('c-'+c.id).hidden=!k;n+=k;
    });
    no.hidden=n>0;status(n,q);
    document.querySelectorAll('[data-g]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-g')===group)});
    document.querySelectorAll('.atl-badge').forEach(function(b){b.classList.toggle('on',!!mode&&b.getAttribute('data-mode')===mode)});
  }
  root.addEventListener('click',function(e){
    var badge=e.target.closest('.atl-badge');
    if(badge){e.preventDefault();e.stopPropagation();
      var md=badge.getAttribute('data-mode');mode=(mode===md?'':md);filter();
      document.getElementById('atl-st').scrollIntoView({block:'nearest'});return}
    if(e.target.closest('[data-mode-clear]')){mode='';filter();return}
    var close=e.target.closest('[data-close]');
    if(close){var d=close.closest('.atl-mj');if(d){d.open=false;d.scrollIntoView({block:'nearest'})}return}
    var g=e.target.closest('[data-g]');if(!g)return;
    group=g.getAttribute('data-g');filter();
    document.getElementById('atl-st').scrollIntoView({block:'nearest'});
  });
  clr.addEventListener('click',function(){qi.value='';filter();qi.focus()});
  var tm;qi.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(filter,120)});
  root.addEventListener('toggle',function(e){
    var d=e.target;if(!d.classList||!d.classList.contains('atl-mj')||!d.open)return;
    fill(d);try{history.replaceState(null,'','#'+d.id)}catch(_){}
  },true);
  root.addEventListener('click',function(e){
    var b=e.target.closest('[data-share]');if(!b)return;
    var d=b.closest('.atl-mj'),u=location.origin+location.pathname+'#'+d.id,t=d.querySelector('b').textContent+' | موسوعة الاختصاصات';
    if(navigator.share){navigator.share({title:t,url:u}).catch(function(){})}
    else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){b.textContent='✓ تم نسخ الرابط'})}
  });
  function openHash(){
    var h=location.hash.slice(1);if(!/^m-/.test(h))return;
    var d=document.getElementById(h);if(!d)return;
    d.hidden=false;document.getElementById('c-'+h.slice(2).split('-')[0]).hidden=false;
    fill(d);d.open=true;d.scrollIntoView({block:'start'});
  }
  addEventListener('hashchange',openHash);
  try{var p=new URLSearchParams(location.search).get('q');if(p){qi.value=p;}}catch(_){}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&'IntersectionObserver' in window){
    var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('atl-in');rio.unobserve(en.target)}})},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
    document.querySelectorAll('.atl-col').forEach(function(el,i){el.classList.add('atl-reveal');el.style.transitionDelay=(i%6*60)+'ms';rio.observe(el)});
  }
  filter();openHash();
  /* شريط التصنيفات: نبضة بطيئة مستمرة بلا سكون بين النبضات،
     ويقف فقط عند اللمس/المؤشر/اختيار تصنيف، ويرجع يمشي فوراً بعدها.
     البحث فوقه يبقى شغالاً كما هو، والاختيار من الشريط أو الكتابة بالبحث لا يلغي أحدهما الآخر. */
  (function(){
    var rail=document.getElementById('atl-rail');if(!rail)return;
    var AVG_SPEED=12; /* متوسط بكسل بالثانية: نبضة بطيئة وهادئة */
    /* اتجاه التمرير الذي يكشف بقية التصنيفات (يختلف بين المتصفحات في RTL) */
    var sign=1,first=rail.querySelector('button');
    if(first&&rail.scrollWidth>rail.clientWidth+4){
      var before=first.getBoundingClientRect().left,sl0=rail.scrollLeft;
      rail.scrollLeft=sl0-10;
      var moved=first.getBoundingClientRect().left-before;
      rail.scrollLeft=sl0;
      sign=moved>0?-1:1;
    }
    var hover=false,down=false,focused=false,last=performance.now();
    /* موضع كسري وطور نبضي يتقدم بلا توقف: السرعة تتسارع وتتباطأ تدريجياً
       لكنها لا تصل للصفر أبداً (أدناها ربع المتوسط عند الطرف)، فلا وقفة
       مجدولة ولا سكون بين نبضة ونبضة، والانعكاس عند الطرف فوري وناعم. */
    var phase=0;
    function maxScroll(){return Math.max(0,rail.scrollWidth-rail.clientWidth)}
    function pulse(tri){return tri-0.75*Math.sin(2*Math.PI*tri)/(2*Math.PI)}
    function syncFromScroll(){
      var max=maxScroll();if(max<=4)return;
      var target=Math.min(1,Math.max(0,sign*rail.scrollLeft/max));
      var lo=0,hi=1,mid=target;
      for(var i=0;i<24;i++){mid=(lo+hi)/2;if(pulse(mid)<target)lo=mid;else hi=mid}
      /* حافظ على اتجاه الحركة الحالي: النصف الأول من الطور ذهاب، والثاني رجوع */
      phase=(phase%(2*Math.PI))<=Math.PI?Math.PI*mid:2*Math.PI-Math.PI*mid;
    }
    rail.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
    rail.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false});
    rail.addEventListener('focusin',function(){focused=true});
    rail.addEventListener('focusout',function(){focused=false;syncFromScroll()});
    /* سحب يدوي بالماوس (اللمس تمرير طبيعي)، مع منع ضغطة بالغلط بعد السحب */
    var dragX=0,dragSL=0,dragged=false;
    rail.addEventListener('pointerdown',function(e){
      down=true;
      if(e.pointerType==='mouse'){dragX=e.clientX;dragSL=rail.scrollLeft;dragged=false}
    });
    rail.addEventListener('pointermove',function(e){
      if(!down||e.pointerType!=='mouse')return;
      var dx=e.clientX-dragX;
      if(Math.abs(dx)>6)dragged=true;
      if(dragged)rail.scrollLeft=dragSL-sign*dx;
    });
    function up(){if(!down)return;down=false;syncFromScroll()}
    rail.addEventListener('pointerup',up);
    rail.addEventListener('pointercancel',up);
    rail.addEventListener('wheel',function(){syncFromScroll()},{passive:true});
    rail.addEventListener('click',function(e){
      if(dragged){e.preventDefault();e.stopPropagation();dragged=false}
    },true);
    if(reduce)return; /* تقليل الحركة: شريط قابل للسحب بلا مشي تلقائي */
    function step(now){
      var dt=Math.min(50,now-last);last=now;
      var max=maxScroll();
      if(max>4&&!hover&&!down&&!focused&&group==='all'&&!document.hidden){
        /* طور كامل = ذهاب ورجوع؛ مدته من المسافة والسرعة المتوسطة */
        phase+=Math.PI*AVG_SPEED*dt/(1000*max);
        if(phase>=2*Math.PI)phase-=2*Math.PI;
        var tri=phase<=Math.PI?phase/Math.PI:2-phase/Math.PI;
        rail.scrollLeft=sign*max*pulse(tri);
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  })();
})();
