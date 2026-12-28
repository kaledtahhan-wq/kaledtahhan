/* زر استماع لكل اختبارات الإنكليزية: ينطق السؤال/الكلمة بالإنجليزية
   ضغطة أولى 1x وثانية 0.5x وثالثة 1.5x وبعدها ترجع 1x، والسرعة ظاهرة على الزر */
(function(){
"use strict";
if(!("speechSynthesis" in window))return;
var SEL="#efQuestion,.enm-q,.q-q";
var css=document.createElement("style");
css.textContent=".en-listen{display:inline-flex;align-items:center;gap:5px;margin:6px 0 2px;padding:4px 12px;border:1px solid rgba(14,107,78,.25);border-radius:999px;background:rgba(14,107,78,.08);color:#0e6b4e;font:inherit;font-size:12.5px;font-weight:700;line-height:1.6;cursor:pointer;transition:transform .15s,background .15s}.en-listen:active{transform:scale(.96)}.en-listen.playing{background:rgba(233,155,12,.18);border-color:rgba(233,155,12,.45);color:#8a5c00}.en-listen .en-speed{font-size:11px;font-weight:800;direction:ltr;background:rgba(233,155,12,.22);color:#8a5c00;border-radius:999px;padding:0 7px;line-height:1.7}";
document.head.appendChild(css);
function clean(t){
  return (t||"").replace(/_{2,}/g," blank ").replace(/[\u0600-\u06FF]+/g," ").replace(/\s+/g," ").trim();
}
function label(btn,rate){
  btn.innerHTML="🔊 استماع <span class=\"en-speed\">"+rate+"x</span>";
  btn.setAttribute("aria-label","استمع لنطق السؤال بسرعة "+rate);
}
function speak(text,btn,rate){
  var u=new SpeechSynthesisUtterance(text);
  u.lang="en-US";u.rate=rate;
  var vs=window.speechSynthesis.getVoices()||[];
  var v=vs.find(function(x){return /^en[-_]US/i.test(x.lang);})||vs.find(function(x){return /^en[-_]/i.test(x.lang);});
  if(v)u.voice=v;
  btn.classList.add("playing");
  u.onend=u.onerror=function(){btn.classList.remove("playing");};
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
function attach(q){
  if(!q)return;
  var next=q.nextElementSibling;
  var hasSound=next&&next.classList.contains("ef-sound");
  var mine=q.parentNode?q.parentNode.querySelector(":scope > .en-listen"):null;
  var text=clean(q.textContent);
  if(hasSound||!/[A-Za-z]{2,}/.test(text)){if(mine)mine.remove();return;}
  if(mine)return;
  var b=document.createElement("button");
  b.type="button";b.className="en-listen";
  b.dataset.presses="0";
  label(b,1);
  b.addEventListener("click",function(){
    var n=(parseInt(b.dataset.presses,10)||0)+1;
    b.dataset.presses=String(n);
    var rate=[1,0.5,1.5][(n-1)%3];
    label(b,rate);
    speak(clean(q.textContent),b,rate);
  });
  q.insertAdjacentElement("afterend",b);
}
function scan(){document.querySelectorAll(SEL).forEach(attach);}
var obs=new MutationObserver(function(){scan();});
obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else scan();
})();
