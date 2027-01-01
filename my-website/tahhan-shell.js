/* مشروع الطحان — شريط زجاجي + قائمة زائد + تثبيت + تواصل + صدقة مرة بالجلسة */
(function(){
"use strict";
var page=(location.pathname.split("/").pop()||"index.html");
var lite=document.body&&document.body.hasAttribute("data-ts-lite");
/* شاشة الصدقة: مرة واحدة بالجلسة عند دخول الموقع، لا مزعجة بكل صفحة */
var sp=document.getElementById("splash");
if(sp){
  var seen=false;try{seen=sessionStorage.getItem("tahhan_splash_seen")==="1"}catch(e){}
  var img=sp.querySelector(".splash-logo");if(img)img.src="assets/logo-icon.png";
  if(seen){sp.remove()}
  else{
    try{sessionStorage.setItem("tahhan_splash_seen","1")}catch(e){}
    var done=false,close=function(){if(done)return;done=true;sp.classList.add("ts-hide");setTimeout(function(){sp.remove()},850)};
    sp.addEventListener("click",close);addEventListener("keydown",function(e){if(e.key==="Escape"||e.key==="Enter"||e.key===" ")close()});
    setTimeout(close,matchMedia("(prefers-reduced-motion: reduce)").matches?2200:3000);
  }
}
if(lite)return;
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild}
var home="index.html";
var scrim=el('<div class="ts-scrim"></div>');
var pop=el('<div class="ts-pop" aria-hidden="true"><h3>وين بدك تروح؟ 🧭</h3><div class="ts-pop-grid">'
+'<a href="virtual-u.html"><span class="ic pop-tile"><span class="pop-letters">SVU</span></span><span>الافتراضية</span></a>'
+'<a href="open-education.html"><span class="ic pop-tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 4.8 7 4.2 4 4.8v13.7c3-.6 6 0 8 1.7 2-1.7 5-2.3 8-1.7V4.8c-3-.6-6 0-8 1.7z"/><path d="M12 6.5v13.7"/></svg></span><span>التعليم المفتوح</span></a>'
+'<a href="atlas.html"><span class="ic pop-tile"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/><circle cx="12" cy="12" r=".6" fill="currentColor"/></svg></span><span>موسوعة الاختصاصات</span></a>'
+'<a href="calculator.html"><span class="ic pop-tile"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 14v3.5"/></svg></span><span>حاسبة المفاضلة</span></a>'
+'<a href="free-courses.html"><span class="ic pop-tile pop-progs" aria-hidden="true"><span class="prog icdl"><b>ICDL</b></span><span class="prog w"><b>W</b></span><span class="prog x"><b>X</b></span><span class="prog pr"><b>Pr</b></span></span><span>دورات مجانية</span></a>'
+'<a href="models-2027.html"><span class="ic pop-tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/></svg></span><span>نماذج 2027</span></a>'
+'<a href="'+home+'#channels"><span class="ic pop-tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11a8 8 0 0 1 15 0M7 14a5.2 5.2 0 0 1 10 0"/><circle cx="12" cy="17.6" r="1.5" fill="currentColor" stroke="none"/></svg></span><span>قنواتي</span></a>'
+'<button type="button" class="wide" id="tsInstall"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg></span><span>ثبّت التطبيق</span></button>'
+'</div></div>');
var bar=el('<nav class="ts-glassbar" aria-label="التنقل الرئيسي">'
+'<a href="'+home+'"'+(page===home?' class="on"':'')+'><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg></span>الرئيسية</a>'
+'<a href="https://altahhan-games.vercel.app/" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0zM7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/></svg></span>مسابقات</a>'
+'<button class="ts-fab" type="button" aria-label="افتح قائمة الأقسام" aria-expanded="false">＋</button>'
+'<a href="https://altahhan-ramadan.vercel.app/" target="_blank" rel="noopener"><span class="ic ramadan-crescent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg></span>رمضان</a>'
+'<a href="'+home+'#services"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12.5 5.6 10a1.8 1.8 0 0 0-2.5 2.5L8 17.4a5 5 0 0 0 7 0l5.9-5.9a1.8 1.8 0 0 0-2.5-2.5L16 11.4"/><path d="m8.5 8.5 3-3a2.1 2.1 0 0 1 3 0l2 2"/></svg></span>خدماتي</a></nav>');
var sheet=el('<div class="ts-sheet" role="dialog" aria-hidden="true"><h3>ثبّت مركز الطحان على هاتفك 📲</h3><p id="tsInstallText">اضغط زر المشاركة في متصفحك، ثم اختر «إضافة إلى الشاشة الرئيسية»، وافتح مركز الطحان من الأيقونة الجديدة كتطبيق.</p><button type="button">تمام، فهمت</button></div>');
document.body.append(scrim,pop,bar,sheet);
var fab=bar.querySelector(".ts-fab");
pop.inert=true;sheet.inert=true;
function setPop(open){pop.inert=!open;pop.classList.toggle("open",open);scrim.classList.toggle("open",open);fab.classList.toggle("open",open);fab.setAttribute("aria-expanded",open);pop.setAttribute("aria-hidden",!open)}
fab.onclick=function(){setPop(!pop.classList.contains("open"))};
scrim.onclick=function(){setPop(false)};
pop.addEventListener("click",function(e){if(e.target.closest("a"))setPop(false)});
addEventListener("keydown",function(e){if(e.key==="Escape")setPop(false)});
/* تثبيت التطبيق: داخل قائمة الزائد فقط */
var deferred=null;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e});
sheet.querySelector("button").onclick=function(){sheet.classList.remove("open");sheet.inert=true;sheet.setAttribute("aria-hidden","true")};
pop.querySelector("#tsInstall").onclick=async function(){
  setPop(false);
  if(deferred){deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;return}
  sheet.classList.add("open");sheet.inert=false;sheet.setAttribute("aria-hidden","false");
};
/* أرقام التواصل بلا فراغات، قابلة للضغط، في التذييل */
var foot=document.querySelector("footer");
if(foot&&!foot.querySelector(".ts-contact")){
  var contact=el('<div class="ts-contact">'
  +'<a class="wa" href="https://wa.me/963999278956" target="_blank" rel="noopener" aria-label="للاستعلام والحجز واتساب 0999278956"><span>💬 واتساب</span><b dir="ltr">0999278956</b></a>'
  +'<a class="call" href="tel:+963947627404" aria-label="اتصال 0947627404"><span>📞 اتصال</span><b dir="ltr">0947627404</b></a></div>');
  var social=el('<div class="ts-social" aria-label="تابعنا"></div>');
  var soc=foot.querySelector(".footer-social");
  if(soc){Array.prototype.slice.call(soc.querySelectorAll("a")).forEach(function(a){if(/t\.me|instagram|facebook/.test(a.href)){a.classList.add("ts-soc");social.appendChild(a)}});var col=soc.closest(".footer-col");if(col)col.remove()}
  var bottom=foot.querySelector(".footer-bottom");
  if(bottom){bottom.parentNode.insertBefore(contact,bottom);if(social.children.length)bottom.parentNode.insertBefore(social,bottom)}
  else{foot.appendChild(contact);if(social.children.length)foot.appendChild(social)}
  foot.querySelectorAll(".footer-made").forEach(function(m){if(m.textContent.indexOf("صُنع بحب")>-1)m.classList.add("ts-made")});
}
/* رابط مباشر لقسم داخل صفحة: يفتح ورقته على الموبايل أو ينزل له */
if(location.hash.length>1){
  var hid=decodeURIComponent(location.hash.slice(1));
  var sec=document.getElementById(hid);
  if(sec){
    setTimeout(function(){
      var node=document.querySelector('[data-mapp-open="'+hid+'"]');
      if(node&&matchMedia("(max-width:860px)").matches)node.click();
      else sec.scrollIntoView({behavior:"smooth",block:"start"});
    },450);
  }
}
})();
