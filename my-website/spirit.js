/* روح الموقع: دفء شامي، صوت موحد، بطاقة نتيجة، رفيق صبور — بلا حساب وبلا تتبع */
(function(){"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var WARM={ok:["برافو عليك، هيك تمام","أحسنت، كمّل على هالإيقاع","صح، وثقتك عم تكبر"],no:["قرّبت، ركّز بهالنقطة","ما في مشكلة، الغلط بيعلّم","جرّب مرة تانية، أنت قدها"],done:["أنجزت، وهاي خطوتك الجاية","خلصت، فخورين فيك"],empty:["ما لقينا شي بهالاسم، جرّب كلمة تانية ونحنا معك","مو موجودة هلأ، بس طلبك بيوصّلنا واتساب"]};
var idx={ok:0,no:0,done:0,empty:0};
function pick(k){var a=WARM[k];return a[idx[k]++%a.length]}
/* صوت موحد: نغمتا صواب وخطأ، كتم واضح محفوظ على الجهاز فقط */
var soundOn=true;try{soundOn=localStorage.getItem("tahhan_sound")!=="off"}catch(e){}
var actx=null;
function tone(f,t,d){try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();var o=actx.createOscillator(),g=actx.createGain();o.type="sine";o.frequency.value=f;var s=actx.currentTime+t;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.07,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(actx.destination);o.start(s);o.stop(s+d+.05)}catch(e){}}
function sfx(kind){if(!soundOn||reduced)return;if(kind==="ok"){tone(660,0,.16);tone(880,.12,.2)}else if(kind==="no"){tone(330,0,.2);tone(262,.14,.24)}else{tone(660,0,.16);tone(880,.13,.18);tone(1100,.26,.26)}}
var mute=document.createElement("button");mute.id="spiritMute";mute.type="button";
function syncMute(){mute.textContent=soundOn?"🔊":"🔇";mute.setAttribute("aria-label",soundOn?"اكتم صوت الواجهة":"شغّل صوت الواجهة");mute.title=mute.getAttribute("aria-label")}
syncMute();mute.onclick=function(){soundOn=!soundOn;try{localStorage.setItem("tahhan_sound",soundOn?"on":"off")}catch(e){}syncMute();if(soundOn)sfx("ok")};
document.body.appendChild(mute);
function warmEl(kind,withLogo){var d=document.createElement("div");d.className="spirit-warm"+(kind==="no"?" wrong":"");d.setAttribute("role","status");
 if(withLogo){var i=document.createElement("img");i.src="assets/logo-icon.png";i.alt="";d.appendChild(i)}
 var s=document.createElement("span");s.textContent=pick(kind);d.appendChild(s);return d}
/* بطاقة نتيجة قابلة للمشاركة تحمل معنى الصدقة */
function shareCard(host,title,line,url){
 if(!host||host.querySelector(".spirit-card"))return;
 var c=document.createElement("div");c.className="spirit-card";
 c.innerHTML='<img src="assets/logo-icon.png" alt=""><h3></h3><p class="sw-line2"></p><p class="sw-ded">صدقة جارية على روح فاتن البخاري «أم خالد» — ادعولها بالرحمة</p><button type="button">ابعتها لرفيقك</button>';
 c.querySelector("h3").textContent=title;c.querySelector(".sw-line2").textContent=line;
 c.querySelector("button").onclick=async function(){
  var text=title+" — "+line+"\nجرّبها أنت كمان من مركز الطحان";
  if(navigator.share){try{await navigator.share({title:title,text:text,url:url})}catch(e){}}
  else{try{await navigator.clipboard.writeText(text+"\n"+url);this.textContent="اننسخت، الصقها وابعتها لرفيقك"}catch(e){location.href="https://wa.me/?text="+encodeURIComponent(text+"\n"+url)}}};
 host.appendChild(c);sfx("done");
}
var seen=new WeakSet();
function scan(){
 /* صواب وخطأ باختبار الإنجليزية */
 document.querySelectorAll(".ef-expl.correct,.ef-expl.wrong").forEach(function(el){
  if(el.style.display==="none"||seen.has(el))return;seen.add(el);
  var ok=el.classList.contains("correct");el.appendChild(warmEl(ok?"ok":"no",false));sfx(ok?"ok":"no");
 });
 /* بحث فارغ: الرئيسية والدورات */
 [["empty"],["fc3empty"]].forEach(function(ids){var el=document.getElementById(ids[0]);
  if(el&&el.offsetParent!==null&&!el.querySelector(".spirit-warm"))el.appendChild(warmEl("empty",true));});
 /* نتيجة اختبار التخصص */
 var sr=document.getElementById("shareRes");
 if(sr&&sr.offsetParent!==null){var t=document.querySelector(".quiz-result-title,.result-title,h2");
  shareCard(sr.parentElement,"نتيجتك جاهزة يا بطل",pick("done"),location.origin+"/quiz.html");}
 /* نتيجة الإنجليزية */
 var band=document.getElementById("efBand");
 if(band&&band.textContent.trim()&&band.offsetParent!==null){
  shareCard(band.closest("section,div"),"مستواك بالإنجليزية: "+band.textContent.trim(),pick("done"),location.origin+"/english.html#en-test");}
 /* تسمية المساعد: نور، رفيقك الصبور */
 document.querySelectorAll("body *").forEach(function(el){
  if(el.children.length||seen.has(el))return;var tx=el.textContent;
  if(tx&&tx.length<80&&(tx.indexOf("مساعدك الذكي")>-1||tx.indexOf("مساعد مركز الطحان")>-1)){seen.add(el);el.textContent=tx.replace(/مساعدك الذكي|مساعد مركز الطحان/g,"نور، رفيقك الصبور")}});
}
new MutationObserver(function(){scan()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style"]});
scan();
})();
