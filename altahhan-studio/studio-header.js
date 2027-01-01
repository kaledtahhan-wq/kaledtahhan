(function(){
'use strict';
var path=location.pathname;
var PAGES={'/tools.html':1,'/contacts.html':1,'/svu-checker.html':1,'/notifications.html':1,'/usage.html':1};
if(!PAGES[path])return;
try{var t=localStorage.getItem('altahhan-studio-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}

var style=document.createElement('style');
style.textContent=[
'#studio-topbar{position:sticky;top:0;z-index:9999;display:flex;align-items:center;gap:12px;padding:12px 18px;background:linear-gradient(90deg,#083626,#0e4d38);color:#f5efe0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.28)}',
'#studio-topbar .st-mark{width:44px;height:44px;border-radius:14px;overflow:hidden;flex:none;display:block}',
'#studio-topbar .st-mark img{width:100%;height:100%;object-fit:cover;display:block}',
'#studio-topbar .st-name{font-size:22px;font-weight:900;letter-spacing:.2px;color:#f5efe0;text-decoration:none}',
'#studio-topbar .st-name span{color:#c9a86a}',
'#studio-topbar .st-icons{margin-inline-start:auto;display:flex;gap:9px}',
'#studio-topbar .st-btn{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-size:20px;text-decoration:none;color:#f5efe0;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);cursor:pointer;padding:0}',
'#studio-topbar .st-back{font-size:24px;font-weight:900}',
'html[data-theme="light"] #studio-topbar{background:linear-gradient(90deg,#dcefe4,#eaf6ef);color:#0b3527}',
'html[data-theme="light"] #studio-topbar .st-name{color:#0b3527}',
'html[data-theme="light"] #studio-topbar .st-btn{color:#0b3527;background:rgba(11,53,39,.07);border-color:rgba(11,53,39,.25)}',
/* إصلاح تباين الوضع النهاري في الصفحات الداخلية: نصوص داكنة واضحة على خلفيات فاتحة */
'html[data-theme="light"] body{background:#eef6f1!important;color:#0b3527!important}',
'html[data-theme="light"] body h1,html[data-theme="light"] body h2,html[data-theme="light"] body h3,html[data-theme="light"] body h4,html[data-theme="light"] body p,html[data-theme="light"] body label,html[data-theme="light"] body li,html[data-theme="light"] body td,html[data-theme="light"] body th,html[data-theme="light"] body span,html[data-theme="light"] body div{color:#0b3527}',
'html[data-theme="light"] body a{color:#0e6b4e}',
'html[data-theme="light"] body input,html[data-theme="light"] body textarea,html[data-theme="light"] body select{background:#ffffff!important;color:#0b3527!important;border-color:rgba(11,53,39,.35)!important}',
'html[data-theme="light"] body input::placeholder,html[data-theme="light"] body textarea::placeholder{color:#5a7a6c!important;opacity:1}',
'html[data-theme="light"] body button{color:#0b3527}',
'html[data-theme="light"] #studio-topbar,html[data-theme="light"] #studio-topbar *{color:#0b3527}',
'html[data-theme="light"] #svu-open-btn{color:#ffffff!important}',
/* زر ونافذة موقع الجامعة داخل فحص التسجيل */
'#svu-open-btn{display:block;margin:16px auto;padding:14px 26px;border:0;border-radius:16px;background:linear-gradient(145deg,#1d6fb8,#0e4d38);color:#fff;font-size:17px;font-weight:900;cursor:pointer;font-family:inherit;box-shadow:0 10px 26px rgba(0,0,0,.3)}',
'#svu-modal{position:fixed;inset:0;z-index:100000;background:rgba(2,21,15,.92);display:none;flex-direction:column}',
'#svu-modal.open{display:flex}',
'#svu-modal .svu-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#083626;color:#f5efe0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif}',
'#svu-modal .svu-title{font-weight:900;font-size:16px;margin-inline-end:auto}',
'#svu-modal .svu-act{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#f5efe0;border-radius:12px;padding:9px 16px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit}',
'#svu-modal .svu-close{background:#c0392b;border-color:#c0392b;color:#fff}',
'#svu-frame-wrap{flex:1;overflow:hidden;position:relative;background:#fff}',
'#svu-frame{border:0;background:#fff;transform-origin:top left;position:absolute;top:0;left:0}',
'#svu-modal.rotated #svu-frame-wrap{transform:rotate(90deg);transform-origin:center center}'
].join('\n');
document.head.appendChild(style);

function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}

function buildBar(){
  if(document.getElementById('studio-topbar'))return;
  var bar=el('div');bar.id='studio-topbar';
  var back=el('a','st-btn st-back','&#8594;');
  back.href='/';back.title='الرجوع إلى الصفحة الرئيسية';back.setAttribute('aria-label','الرجوع إلى الصفحة الرئيسية');
  var mark=el('a','st-mark','<img src="/logo.png" alt="شعار مركز الطحّان">');mark.href='/';
  var name=el('a','st-name','الطحّان <span>Studio</span>');name.href='/';
  var icons=el('div','st-icons');
  var globe=el('a','st-btn','&#127760;');globe.href='https://altahhan.vercel.app/';globe.title='موقع المركز';globe.setAttribute('aria-label','موقع المركز');
  var lamp=el('button','st-btn','&#128161;');lamp.type='button';lamp.title='تبديل الوضع الليلي والنهاري';lamp.setAttribute('aria-label','تبديل الوضع الليلي والنهاري');
  lamp.addEventListener('click',function(){
    var cur=document.documentElement.dataset.theme==='light'?'dark':'light';
    document.documentElement.dataset.theme=cur;
    try{localStorage.setItem('altahhan-studio-theme',cur);}catch(e){}
  });
  icons.appendChild(globe);icons.appendChild(lamp);
  bar.appendChild(back);bar.appendChild(mark);bar.appendChild(name);bar.appendChild(icons);
  document.body.insertBefore(bar,document.body.firstChild);
}

function removeByText(phrases){
  var nodes=document.querySelectorAll('section,article,div,li,p,span,h1,h2,h3,h4');
  nodes.forEach(function(n){
    if(n.id==='studio-topbar'||n.closest('#studio-topbar'))return;
    var txt=(n.textContent||'').trim();
    phrases.forEach(function(p){
      if(txt.indexOf(p)>-1&&txt.length<p.length+220&&!n.querySelector('input,textarea,select')){
        var host=n.closest('section,article,li')||n;
        if(host&&host!==document.body)host.style.display='none';
      }
    });
  });
}

function toolsPage(){
  removeByText(['تشييك إشعارات الطلاب']);
  document.addEventListener('click',function(ev){
    var a=ev.target.closest('a,button');if(!a)return;
    var txt=(a.textContent||'')+' '+(a.getAttribute('href')||'');
    if(txt.indexOf('altahhanpush')>-1||/نشر|فتح موقع الإشعارات/.test(txt)){
      var fields=document.querySelectorAll('input,textarea');
      var vals=[];fields.forEach(function(f){if(f.value&&f.value.trim())vals.push(f.value.trim());});
      if(!vals.length)return;
      ev.preventDefault();
      var q='?title='+encodeURIComponent(vals[0]||'')+'&body='+encodeURIComponent(vals[1]||'')+'&url='+encodeURIComponent(vals[2]||'');
      try{navigator.clipboard&&navigator.clipboard.writeText(vals.join('\n'));}catch(e){}
      window.open('https://altahhanpush.web.app/'+q,'_blank');
    }
  },true);
}

function svuPage(){
  removeByText(['ادخل اسم الطالب','أدخل اسم الطالب','طلبات جاهزة','اضغط تشغيل تشيك','تنبيه أمان','تنبيه الأمان']);
  if(document.getElementById('svu-open-btn'))return;
  var btn=el('button',null,'فتح موقع الجامعة الافتراضية');btn.id='svu-open-btn';btn.type='button';
  var modal=el('div');modal.id='svu-modal';
  modal.innerHTML='<div class="svu-bar"><span class="svu-title">الجامعة الافتراضية السورية</span>'+
    '<button type="button" class="svu-act" id="svu-rotate">تدوير &#8635;</button>'+
    '<button type="button" class="svu-act svu-close" id="svu-close">إغلاق &#10005;</button></div>'+
    '<div id="svu-frame-wrap"><iframe id="svu-frame" title="موقع الجامعة الافتراضية" src="about:blank"></iframe></div>';
  document.body.appendChild(modal);
  var frame=modal.querySelector('#svu-frame'),wrap=modal.querySelector('#svu-frame-wrap');
  function fit(){
    var W=1280,H=Math.max(720,wrap.clientHeight*(1280/Math.max(1,wrap.clientWidth)));
    frame.style.width=W+'px';frame.style.height=H+'px';
    frame.style.transform='scale('+(wrap.clientWidth/W)+')';
  }
  btn.addEventListener('click',function(){
    modal.classList.add('open');
    if(frame.src.indexOf('mof.svuonline.org')<0)frame.src='https://mof.svuonline.org/loginpage';
    fit();
  });
  modal.querySelector('#svu-close').addEventListener('click',function(){
    modal.classList.remove('open');modal.classList.remove('rotated');
    if(document.fullscreenElement)document.exitFullscreen().catch(function(){});
  });
  modal.querySelector('#svu-rotate').addEventListener('click',function(){
    var done=false;
    try{
      var p=modal.requestFullscreen&&modal.requestFullscreen();
      if(p&&p.then)p.then(function(){
        if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});
      }).catch(function(){});
      done=true;
    }catch(e){}
    if(!done||!document.fullscreenElement)modal.classList.toggle('rotated');
    setTimeout(fit,350);
  });
  window.addEventListener('resize',function(){if(modal.classList.contains('open'))fit();});
  var anchor=document.querySelector('form,main,h1');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(btn,anchor.nextSibling);
  else document.body.appendChild(btn);
}

function init(){
  buildBar();
  if(path==='/tools.html')toolsPage();
  if(path==='/svu-checker.html')svuPage();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
/* نماذج إضافية لمنشئ صفحات الإشعارات */
(function(){
if(location.pathname!=='/notifications.html')return;
var THEMES=[
 {name:'النيون البنفسجي',vars:{'--bg':'#120826','--panel':'#1d0f3d','--line':'rgba(0,229,255,.45)','--gold':'#00e5ff','--gold2':'#b388ff','--text':'#f3efff','--muted':'#bdb2e8'},bg:'radial-gradient(1000px 600px at 50% -10%,#3b1470,#120826 62%)'},
 {name:'الثلجي المضيء',vars:{'--bg':'#eef4fb','--panel':'#ffffff','--line':'rgba(56,130,246,.35)','--gold':'#2563eb','--gold2':'#7c3aed','--text':'#10233f','--muted':'#4b637f'},bg:'radial-gradient(1000px 600px at 50% -10%,#dbeafe,#eef4fb 62%)'},
 {name:'الكروم الوردي',vars:{'--bg':'#1a0b16','--panel':'#2b1224','--line':'rgba(255,105,180,.45)','--gold':'#ff7ac3','--gold2':'#ffb3d9','--text':'#fff0f7','--muted':'#e3b7cd'},bg:'radial-gradient(1000px 600px at 50% -10%,#571c46,#1a0b16 62%)'}
];
function applyTheme(th,btn){
  var root=document.documentElement;
  Object.keys(th.vars).forEach(function(k){root.style.setProperty(k,th.vars[k]);});
  document.body.style.background=th.bg;
  document.body.style.color=th.vars['--text'];
  document.querySelectorAll('[data-extra-theme]').forEach(function(b){b.style.outline='';});
  if(btn)btn.style.outline='3px solid '+th.vars['--gold'];
}
function clearExtra(){
  var root=document.documentElement;
  ['--bg','--panel','--line','--gold','--gold2','--text','--muted'].forEach(function(k){root.style.removeProperty(k);});
  document.body.style.background='';document.body.style.color='';
  document.querySelectorAll('[data-extra-theme]').forEach(function(b){b.style.outline='';});
}
function initExtra(){
  var existing=[].slice.call(document.querySelectorAll('button,a,[role="button"]')).filter(function(e){
    return /الزمردي|الليلي|السماوي|الغروب/.test(e.textContent||'');
  });
  if(!existing.length||document.querySelector('[data-extra-theme]'))return;
  var anchor=existing[existing.length-1];
  existing.forEach(function(b){b.addEventListener('click',clearExtra);});
  THEMES.forEach(function(th){
    var b=anchor.cloneNode(false);
    b.textContent=th.name;b.removeAttribute('id');
    b.setAttribute('data-extra-theme',th.name);b.type='button';
    b.addEventListener('click',function(ev){ev.preventDefault();applyTheme(th,b);});
    anchor.parentNode.insertBefore(b,anchor.nextSibling);anchor=b;
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initExtra);
else initExtra();
})();
/* حذف قسم فئات الإشعارات من منشئ صفحات الإشعارات */
(function(){
if(location.pathname!=='/notifications.html')return;
function kill(){
  var nodes=document.querySelectorAll('section,article,div,fieldset');
  var best=null;
  nodes.forEach(function(n){
    var t=(n.textContent||'');
    if(t.indexOf('فئات الإشعارات')>-1&&t.indexOf('بكالوريا')>-1){
      if(!best||t.length<best.textContent.length)best=n;
    }
  });
  if(best)best.style.display='none';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kill);
else kill();
setTimeout(kill,600);
})();
/* حذف النصوص التوضيحية الزائدة من منشئ صفحات الإشعارات */
(function(){
if(location.pathname!=='/notifications.html')return;
var PHRASES=['خفيفة على الحدود المجانية','الحدود المجانية','الواجهة ثابتة وخفيفة','الواجهة ثابتة','حدود مجانية','استهلاك','Vercel','Firebase'];
function kill(){
  document.querySelectorAll('p,li,small,span,div').forEach(function(n){
    if(n.closest('#studio-topbar'))return;
    var t=(n.textContent||'').trim();
    if(!t||t.length>320)return;
    if(n.querySelector('input,textarea,select,button'))return;
    for(var i=0;i<PHRASES.length;i++){
      if(t.indexOf(PHRASES[i])>-1){n.style.display='none';break;}
    }
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kill);
else kill();
setTimeout(kill,600);
})();
/* حذف أسماء الأمثلة الجاهزة من منشئ صفحات الإشعارات */
(function(){
if(location.pathname!=='/notifications.html')return;
var NAMES=['مركز اقرأ','معهد النوابغ','مركز الحضارة'];
function kill(){
  document.querySelectorAll('button,a,[role="button"],option,label').forEach(function(n){
    var t=(n.textContent||'').trim();
    if(NAMES.indexOf(t)>-1)n.style.display='none';
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kill);
else kill();
setTimeout(kill,600);
})();
