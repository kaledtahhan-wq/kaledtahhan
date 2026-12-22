/* إقلاع خفيف: تسجيل Service Worker من كل صفحة + تأجيل المساعد حتى الخمول أو أول تفاعل */
(function(){"use strict";
if("serviceWorker" in navigator){addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})})}
var sp=document.createElement("link");sp.rel="stylesheet";sp.href="spirit.css";document.head.appendChild(sp);
var sj=document.createElement("script");sj.src="spirit.js";sj.defer=true;document.body.appendChild(sj);
var loaded=false;
function loadAi(){if(loaded||document.querySelector('script[src$="ai-widget.js"]'))return;loaded=true;
 var s=document.createElement("script");s.src="ai-widget.js";s.defer=true;document.body.appendChild(s)}
["pointerdown","keydown","touchstart"].forEach(function(t){addEventListener(t,loadAi,{once:true,passive:true})});
if("requestIdleCallback" in window)requestIdleCallback(loadAi,{timeout:3500});else setTimeout(loadAi,2500);
})();
