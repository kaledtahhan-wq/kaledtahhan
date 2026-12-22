/* لابتوبك حسب تخصصك — بحث فوري ونتيجة مباشرة */
(function(){
  'use strict';
  var DATA=window.LAPTOP_DATA||{profiles:{},majors:[]};
  var q=document.getElementById('lap-q'),sug=document.getElementById('lap-sug'),
      res=document.getElementById('lap-result'),hint=document.getElementById('lap-hint'),
      title=document.getElementById('lap-title'),progs=document.getElementById('lap-programs'),
      cards=document.getElementById('lap-cards'),avoid=document.getElementById('lap-avoid'),
      wa=document.getElementById('lap-wa'),check=document.getElementById('lap-check-list'),
      btnLap=document.getElementById('lap-type-laptop'),btnPc=document.getElementById('lap-type-pc');
  var type='laptop',major=null,level=1;
  var LV=[{n:'الأدنى',tag:'بيكفيك تبدأ',cls:'',power:38},
          {n:'الوسط',tag:'الاختيار الأذكى',cls:'mid',power:68},
          {n:'الأحسن',tag:'راحة لسنوات',cls:'top',power:96}];
  var AC=null;
  function blip(f){
    try{
      if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      AC=AC||new (window.AudioContext||window.webkitAudioContext)();
      var o=AC.createOscillator(),g=AC.createGain();
      o.type='sine';o.frequency.value=f||740;
      g.gain.setValueAtTime(.0001,AC.currentTime);
      g.gain.exponentialRampToValueAtTime(.06,AC.currentTime+.02);
      g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.22);
      o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.24);
    }catch(e){}
  }
  function norm(s){return (s||'').toLowerCase()
    .replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function matches(v){
    v=norm(v);if(!v)return[];
    return DATA.majors.filter(function(m){
      return norm(m.n).indexOf(v)>-1||(m.k||'').split(' ').some(function(w){return norm(w).indexOf(v)===0;});
    }).slice(0,8);
  }
  function showSug(list){
    if(!list.length){sug.hidden=true;sug.innerHTML='';return;}
    sug.innerHTML=list.map(function(m,i){
      return '<button type="button" data-i="'+DATA.majors.indexOf(m)+'" style="animation-delay:'+(i*40)+'ms">'+esc(m.n)+' <small>'+esc(m.g)+'</small></button>';
    }).join('');
    sug.hidden=false;
  }
  function specRows(sp){
    var rows=[['المعالج',sp.cpu],['الرام',sp.ram],['التخزين',sp.ssd],['كرت الشاشة',sp.gpu],['الشاشة',sp.screen]];
    if(sp.extra)rows.push([type==='laptop'?'البطارية والوزن':'التبريد والحماية',sp.extra]);
    return rows.map(function(r){return '<div class="lap-spec"><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></div>';}).join('');
  }
  function render(){
    if(!major)return;
    var p=DATA.profiles[major.p];
    title.textContent='مواصفات '+major.n;
    progs.textContent='برامجك الأساسية: '+(major.prog||p.prog);
    cards.innerHTML=p[type].map(function(sp,i){
      return '<article class="lap-card '+LV[i].cls+(i===level?' sel':'')+'" data-lv="'+i+'" style="animation-delay:'+(i*90)+'ms" role="button" tabindex="0" aria-pressed="'+(i===level)+'" aria-label="اختيار مستوى '+LV[i].n+'">'
        +'<div class="lvl"><b>'+LV[i].n+'</b>'+(i===level?'<span class="lap-picked">✓ مختار</span>':'<span>'+LV[i].tag+'</span>')+'</div>'
        +'<div class="lap-power" aria-hidden="true"><i data-w="'+LV[i].power+'"></i></div>'
        +specRows(sp)
        +'<p class="lap-why">'+esc(sp.why)+'</p></article>';
    }).join('');
    requestAnimationFrame(function(){
      cards.querySelectorAll('.lap-power i').forEach(function(el){el.style.width=el.getAttribute('data-w')+'%';});
    });
    avoid.textContent='⚠️ تجنّب: '+(major.avoid||p.avoid);
    check.innerHTML=(p.check||DATA.check).map(function(c){return '<li>'+esc(c)+'</li>';}).join('');
    var sp=p[type][level];
    var msg='مرحباً، أنا طالب '+major.n+'، وبدي أطلب '+(type==='laptop'?'لابتوب':'كمبيوتر PC')
      +' بمستوى «'+LV[level].n+'» بالمواصفات التالية:\n'
      +'المعالج: '+sp.cpu+'\nالرام: '+sp.ram+'\nالتخزين: '+sp.ssd
      +'\nكرت الشاشة: '+sp.gpu+'\nالشاشة: '+sp.screen
      +(sp.extra?'\n'+(type==='laptop'?'البطارية والوزن: ':'التبريد والحماية: ')+sp.extra:'');
    wa.href='https://wa.me/963960928892?text='+encodeURIComponent(msg);
    wa.textContent='اطلب '+LV[level].n+' واتساب';
    res.hidden=false;hint.hidden=true;
  }
  function pick(m,sound){
    major=m;q.value=m.n;sug.hidden=true;render();
    if(sound!==false)blip(880);
    document.querySelector('.lap-head').scrollIntoView({behavior:'smooth',block:'start'});
  }
  q.addEventListener('input',function(){
    var list=matches(q.value);
    showSug(list);
    var exact=DATA.majors.filter(function(m){return norm(m.n)===norm(q.value);})[0];
    if(exact)pick(exact,false);
  });
  q.addEventListener('keydown',function(e){
    if(e.key==='Enter'){var l=matches(q.value);if(l.length)pick(l[0]);}
  });
  sug.addEventListener('click',function(e){
    var b=e.target.closest('button[data-i]');if(!b)return;
    pick(DATA.majors[+b.getAttribute('data-i')]);
  });
  function setType(t){
    type=t;
    btnLap.classList.toggle('on',t==='laptop');
    btnPc.classList.toggle('on',t==='pc');
    blip(t==='laptop'?660:520);
    render();
  }
  btnLap.addEventListener('click',function(){setType('laptop');});
  btnPc.addEventListener('click',function(){setType('pc');});
  cards.addEventListener('click',function(e){
    var c=e.target.closest('.lap-card');if(!c)return;
    level=+c.getAttribute('data-lv');blip(740+level*120);render();
  });
  cards.addEventListener('keydown',function(e){
    if(e.key!=='Enter'&&e.key!==' ')return;
    var c=e.target.closest('.lap-card');if(!c)return;
    e.preventDefault();
    level=+c.getAttribute('data-lv');blip(740+level*120);render();
  });
  var pre=new URLSearchParams(location.search).get('major');
  if(pre){
    var m=DATA.majors.filter(function(x){return norm(x.n)===norm(pre);})[0]
       ||DATA.majors.filter(function(x){return norm(x.n).indexOf(norm(pre))>-1;})[0];
    if(m)pick(m,false);
  }
})();
