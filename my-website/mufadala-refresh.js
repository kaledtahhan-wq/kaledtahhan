/* تحديث المفاضلات: نقاط تقدم البوصلة + ملخص حاسبة ثابت */
(function(){
  'use strict';
  /* البوصلة: نقاط تقدم واضحة */
  var num=document.getElementById('quizNum');
  if(num){
    var dots=document.createElement('div');dots.className='quiz-dots';dots.setAttribute('aria-hidden','true');
    for(var i=0;i<10;i++)dots.appendChild(document.createElement('i'));
    var meta=num.closest('.quiz-meta');
    if(meta&&meta.parentNode)meta.parentNode.insertBefore(dots,meta);
    var paint=function(){
      var m=(num.textContent||'').match(/(\d+)\s*\/\s*(\d+)/);if(!m)return;
      var cur=+m[1];
      [].forEach.call(dots.children,function(d,idx){
        d.className=idx<cur-1?'done':(idx===cur-1?'now':'');
      });
    };
    new MutationObserver(paint).observe(num,{childList:true,characterData:true,subtree:true});
    paint();
  }
  /* الحاسبة: خطوات + ملخص ثابت */
  var form=document.getElementById('calcForm'),list=document.getElementById('calcList');
  if(form&&list){
    var steps=document.createElement('div');steps.className='calc-steps';
    steps.innerHTML='<span><b>1</b> معلوماتك</span><span><b>2</b> نوع القبول</span><span><b>3</b> تخصصاتك</span>';
    var grid=document.getElementById('panel2026');
    if(grid&&grid.parentNode)grid.parentNode.insertBefore(steps,grid);
    var bar=document.createElement('button');bar.type='button';bar.className='calc-summary';
    bar.innerHTML='<span class="cs-txt"></span><span class="cs-count"></span>';
    var results=document.getElementById('calcResults');
    if(results&&results.parentNode)results.parentNode.insertBefore(bar,results.nextSibling);
    bar.addEventListener('click',function(){
      var t=document.getElementById('calcResults');
      if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
    });
    var update=function(){
      var head=list.querySelector('.avail-head h3');
      var chip=list.querySelector('.avail-head .chip');
      var visible=list.style.display!=='none'&&head;
      bar.classList.toggle('on',!!visible);
      if(visible){
        bar.querySelector('.cs-txt').textContent=chip?chip.textContent:'';
        var m=(head.textContent||'').match(/\((\d+)\)/);
        bar.querySelector('.cs-count').textContent=m?m[1]+' تخصص':'النتيجة ↑';
      }
    };
    new MutationObserver(update).observe(list,{childList:true,attributes:true,attributeFilter:['style']});
    update();
  }
})();
