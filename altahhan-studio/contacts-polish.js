(function(){'use strict';
function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();}
ready(function(){
 var style=document.createElement('style');
 style.textContent=[
 '.panel{border-radius:28px!important;padding:26px!important;box-shadow:0 24px 60px rgba(0,0,0,.28)}',
 'button{border-radius:999px!important;letter-spacing:.2px}',
 'textarea,input[type=text],input[type=search]{border-radius:18px!important}',
 '#studio-delete-all{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(145deg,#ff7a6b,#d93a2b)!important;color:#fff!important;border:0;padding:11px 20px;font-weight:800;cursor:pointer;box-shadow:0 12px 28px rgba(217,58,43,.35)}',
 '#studio-delete-all:disabled{opacity:.45;cursor:default;box-shadow:none}',
 '.studio-scrollbox{max-height:340px!important;overflow-y:auto!important;overscroll-behavior:contain;padding-inline-end:6px;scrollbar-width:thin}',
 '.studio-scrollbox::-webkit-scrollbar{width:8px}.studio-scrollbox::-webkit-scrollbar-thumb{background:rgba(233,155,12,.55);border-radius:99px}'
 ].join('');
 document.head.appendChild(style);

 function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
 // حذف الشروحات الزائدة وزر المثال
 document.querySelectorAll('button,a').forEach(function(el){
   var t=txt(el);
   if(/مثال/.test(t)&&/تجرب/.test(t)) el.remove();
 });
 document.querySelectorAll('.sub,.hint,.note,.help,.desc,.description,.subtitle,small,p').forEach(function(el){
   if(el.closest('#studio-topbar'))return;
   if(el.querySelector('button,input,textarea,select,a'))return;
   var t=txt(el);
   if(!t)return;
   if(/^\d+$/.test(t))return;
   // إبقاء عدّادات/حالات قصيرة فقط
   if(t.length<=28&&/(رقم|أرقام|جهة|تم|جاهز)/.test(t)&&!/(الصق|استورد|صدّر|حذف|تكرار|واتساب|Google)/.test(t))return;
   el.style.display='none';
 });

 function deleteButtons(scope){
   return Array.prototype.filter.call((scope||document).querySelectorAll('button,a'),function(el){
     return el.id!=='studio-delete-all'&&/(حذف|إزالة|✕|×|🗑)/.test(txt(el)+ ' '+(el.getAttribute('aria-label')||'')+' '+(el.title||''));
   });
 }
 function findList(){
   var btns=deleteButtons(document);
   if(!btns.length){
     // قائمة فارغة: ابحث عن حاوية فيها أرقام هاتف
     var all=document.querySelectorAll('ul,ol,div,section');
     var best=null,bestScore=0;
     all.forEach(function(el){
       var phones=(txt(el).match(/0?9\d{8}/g)||[]).length;
       if(phones>bestScore&&el.children.length>1){bestScore=phones;best=el;}
     });
     return best;
   }
   // أصغر حاوية تجمع أغلب أزرار الحذف
   var el=btns[0],candidate=null;
   while(el&&el!==document.body){
     var inside=deleteButtons(el).length;
     if(inside>=Math.max(1,Math.ceil(btns.length*0.8))){candidate=el;break;}
     el=el.parentElement;
   }
   if(!candidate)return null;
   // إن كانت الحاوية صفاً واحداً اصعد لمستوى القائمة
   if(deleteButtons(candidate).length===1&&candidate.parentElement&&deleteButtons(candidate.parentElement).length>1)candidate=candidate.parentElement;
   return candidate;
 }
 var list=findList();
 var bar=document.createElement('div');
 bar.style.cssText='display:flex;justify-content:flex-start;margin:0 0 14px';
 var delAll=document.createElement('button');
 delAll.id='studio-delete-all';delAll.type='button';
 delAll.innerHTML='🗑 حذف الكل';
 bar.appendChild(delAll);
 if(list&&list.parentElement){
   list.parentElement.insertBefore(bar,list);
   list.classList.add('studio-scrollbox');
 }else{
   var panels=document.querySelectorAll('.panel');
   var host=panels[panels.length-1]||document.body;
   host.appendChild(bar);
 }
 function refresh(){
   var n=deleteButtons(document).length;
   delAll.disabled=n===0;
   var label='🗑 حذف الكل'+(n?' ('+n+')':'');
   if(delAll.innerHTML!==label)delAll.innerHTML=label;
   var l=findList();
   if(l){l.classList.add('studio-scrollbox');if(bar.parentElement!==l.parentElement&&l.parentElement)l.parentElement.insertBefore(bar,l);}
 }
 delAll.addEventListener('click',function(){
   var n=deleteButtons(document).length;
   if(!n)return;
   if(!window.confirm('حذف كل الأرقام ('+n+') دفعة واحدة؟'))return;
   var origConfirm=window.confirm;
   window.confirm=function(){return true;};
   var guard=0;
   (function step(){
     var btns=deleteButtons(document);
     if(!btns.length||guard++>10000){window.confirm=origConfirm;refresh();return;}
     btns[0].click();
     setTimeout(step,30);
   })();
 });

 // إصلاح زر الاستيراد على سطح المكتب: زر صريح يفتح منتقي الملفات،
 // وإلغاء قيد accept الذي كان يخفي ملفات سطح المكتب غير المطابقة للامتدادات،
 // مع سحب وإفلات على لوحة الاستيراد.
 (function(){
   var input=document.getElementById('importFile');
   if(!input||document.getElementById('studio-import-btn'))return;
   input.removeAttribute('accept');
   input.disabled=false;
   input.style.display='block';
   input.style.visibility='visible';
   input.style.pointerEvents='auto';
   input.style.position='relative';
   input.style.zIndex='2';
   input.style.cursor='pointer';
   var btn=document.createElement('button');
   btn.id='studio-import-btn';btn.type='button';
   btn.textContent='📥 استيراد جهات الاتصال';
   btn.style.cssText='display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;cursor:pointer;position:relative;z-index:2';
   btn.addEventListener('click',function(ev){
     ev.preventDefault();
     input.click();
   });
   var row=input.closest('.row')||input.parentElement;
   if(row&&row.parentElement)row.parentElement.insertBefore(btn,row);
   else if(input.parentElement)input.parentElement.insertBefore(btn,input);
   var panel=input.closest('.panel')||row;
   if(panel){
     panel.addEventListener('dragover',function(ev){ev.preventDefault();});
     panel.addEventListener('drop',function(ev){
       ev.preventDefault();
       var files=ev.dataTransfer&&ev.dataTransfer.files;
       if(!files||!files.length)return;
       try{
         var dt=new DataTransfer();
         dt.items.add(files[0]);
         input.files=dt.files;
       }catch(e){return;}
       if(!input.files||!input.files[0]||input.files[0].name!==files[0].name)return;
       input.dispatchEvent(new Event('change',{bubbles:true}));
     });
   }
 })();
 refresh();
 new MutationObserver(function(){refresh();}).observe(document.body,{childList:true,subtree:true});
});
})();
