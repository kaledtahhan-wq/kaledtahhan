/* إقلاع خفيف: تسجيل Service Worker من كل صفحة + تأجيل المساعد حتى الخمول أو أول تفاعل */
(function(){"use strict";
if("serviceWorker" in navigator){addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})})}
var loaded=false;
function loadAi(){if(loaded||document.querySelector('script[src$="ai-widget.js"]'))return;loaded=true;
 var s=document.createElement("script");s.src="ai-widget.js";s.defer=true;document.body.appendChild(s)}
["pointerdown","keydown","touchstart"].forEach(function(t){addEventListener(t,loadAi,{once:true,passive:true})});
if("requestIdleCallback" in window)requestIdleCallback(loadAi,{timeout:3500});else setTimeout(loadAi,2500);
})();

(function(){var s=document.createElement("script");s.src="seasonal-theme.js";s.defer=true;document.body.appendChild(s)})();

/* شاشة الافتتاح: الضغط يغلقها فوراً، وإغلاق تلقائي احتياطي إن تعطّلت حركة CSS */
(function(){"use strict";
var sp=document.getElementById("splash");if(!sp)return;
var done=false;
function close(){if(done)return;done=true;sp.classList.add("hide");sp.classList.add("ts-hide");
 setTimeout(function(){sp.remove()},900)}
sp.addEventListener("click",close);
sp.addEventListener("touchend",close,{passive:true});
addEventListener("keydown",function(e){if(e.key==="Escape"||e.key==="Enter"||e.key===" ")close()});
setTimeout(close,4200);
})();
