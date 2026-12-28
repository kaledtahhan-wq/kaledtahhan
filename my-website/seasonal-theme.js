(function(){"use strict";var z={normal:"عادي",christmas:"أعياد ميلاد",newyear:"رأس السنة",ramadan:"رمضان",mothers:"عيد الأم",valentine:"عيد الحب",spring:"الربيع",summer:"الصيف",autumn:"الخريف",winter:"الشتاء"},h="normal",w=null,g="",F=document.createElement("style");F.textContent=[".st-deco{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}",".st-deco i{position:absolute;display:block;border-radius:50%}","@keyframes stFall{to{transform:translateY(110vh) rotate(340deg)}}","@keyframes stTwinkle{0%,100%{opacity:.25}50%{opacity:1}}","@keyframes stSwing{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-6deg)}}","@keyframes stBurst{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:rotate(var(--a)) translateX(56px) scale(.3);opacity:0}}","@keyframes stGlow{0%,100%{filter:drop-shadow(0 0 6px rgba(233,155,12,.55))}50%{filter:drop-shadow(0 0 16px rgba(233,155,12,.95))}}",".st-strip{position:fixed;top:0;left:0;right:0;height:26px;z-index:61;pointer-events:none;display:flex;justify-content:space-around}",".st-strip i{width:9px;height:9px;border-radius:50%;margin-top:6px;animation:stTwinkle 1.6s infinite}",".st-corner{position:fixed;top:118px;z-index:61;pointer-events:none;font-size:44px;animation:stSwing 4s ease-in-out infinite;transform-origin:top center}",".st-badge{position:fixed;left:50%;top:calc(88px + env(safe-area-inset-top));z-index:65;display:block;width:fit-content;max-width:calc(100% - 24px);margin:0;text-align:center;pointer-events:none;background:linear-gradient(135deg,#0e6b4e,#2e8b6c);color:#fff;font-family:inherit;font-weight:700;font-size:13px;line-height:1.5;padding:4px 14px;border-radius:999px;border:1px solid rgba(233,155,12,.8);box-shadow:0 8px 24px rgba(14,107,78,.35);white-space:nowrap;transform:translateX(-50%);animation:stBadgeLife 10.6s ease forwards}","@media(max-width:700px){.st-badge{top:calc(22px + env(safe-area-inset-top));font-size:11.5px;padding:3px 11px}}","@keyframes stBadgeLife{0%{opacity:0;transform:translate(-50%,-8px)}6%{opacity:1;transform:translate(-50%,0)}92%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}","html[data-season=christmas] body{background-image:radial-gradient(900px 420px at 85% -60px,rgba(178,34,52,.16),transparent 60%),radial-gradient(900px 420px at 10% -60px,rgba(14,107,78,.20),transparent 60%)}","html[data-season=ramadan] body{background-image:radial-gradient(900px 460px at 85% -80px,rgba(23,37,84,.28),transparent 62%),radial-gradient(700px 380px at 8% -40px,rgba(233,155,12,.18),transparent 60%)}","html[data-season=occasions] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(233,155,12,.20),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(46,139,108,.20),transparent 60%)}",".st-lock{position:fixed;bottom:3px;left:3px;z-index:62;width:34px;height:34px;border-radius:10px;border:0;background:transparent;color:#5f7269;opacity:.45;display:grid;place-items:center;cursor:pointer;padding:0;transition:opacity .25s}",".st-lock svg{width:17px;height:17px}","@keyframes stLockPulse{0%,100%{opacity:.55}50%{opacity:1}}",".st-lock:hover,.st-lock:active,.st-lock:focus-visible{opacity:1;animation:stLockPulse 1.1s ease-in-out infinite}",".st-modal{position:fixed;inset:0;z-index:200;background:rgba(6,30,22,.55);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px}",".st-card{background:#fff;border-radius:22px;padding:0;width:min(430px,100%);max-height:92dvh;overflow:hidden;display:flex;flex-direction:column;font-family:inherit;direction:rtl;box-shadow:0 24px 60px rgba(0,0,0,.3)}",".st-x{align-self:flex-end;margin:12px 12px 0;width:34px;height:34px;border:0;border-radius:50%;background:#eef3f0;color:#345;font-family:inherit;font-size:15px;font-weight:800;line-height:1;cursor:pointer;flex:none}",".st-x:hover,.st-x:active{background:#fdecec;color:#b22234}",".st-body{overflow:auto;padding:4px 22px 22px}",".st-card h3{margin:0 0 4px;color:#0e6b4e;font-size:20px}.st-card p{margin:0 0 14px;color:#5b6b63;font-size:13px}",".st-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}",".st-opt{border:2px solid #e3ece7;border-radius:16px;padding:14px 10px;background:#f7faf8;cursor:pointer;text-align:center;font-family:inherit}",".st-opt b{display:block;font-size:16px;color:#123}.st-opt span{font-size:26px;display:block;margin-bottom:6px}", ".st-admin-grid .st-opt{display:flex;align-items:center;justify-content:center;min-height:72px;padding:18px 10px}.st-admin-grid .st-opt b{font-size:18px;line-height:1.4;text-align:center}",".st-opt.sel{border-color:#e99b0c;background:#fff8ec;box-shadow:0 8px 20px rgba(233,155,12,.25)}",".st-opt.cur{outline:2px dashed #2e8b6c;outline-offset:2px}",".st-row{display:flex;gap:10px;margin-top:16px}",".st-btn{flex:1;border:0;border-radius:14px;padding:13px;font-family:inherit;font-weight:700;font-size:15px;cursor:pointer}",".st-apply{background:linear-gradient(135deg,#0e6b4e,#2e8b6c);color:#fff}.st-cancel{background:#eef3f0;color:#345}",".st-field{width:100%;box-sizing:border-box;border:2px solid #e3ece7;border-radius:14px;padding:12px;font-family:inherit;font-size:15px;margin-bottom:10px;background:#f7faf8}",".st-icons{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}",".st-icons button{border:2px solid #e3ece7;background:#f7faf8;border-radius:12px;font-size:22px;padding:6px 10px;cursor:pointer}",".st-svc{display:flex;align-items:center;gap:10px;border:2px solid #e3ece7;border-radius:14px;padding:10px 12px;margin-bottom:8px;background:#f7faf8}",".st-svc .ic{font-size:26px}.st-svc b{flex:1;color:#123;font-size:15px}",".st-del{border:0;background:#fdecec;color:#b22234;border-radius:10px;padding:8px 14px;font-family:inherit;font-weight:700;cursor:pointer}",".st-ok{color:#0e6b4e!important}",".st-pass{width:100%;box-sizing:border-box;border:2px solid #e3ece7;border-radius:14px;padding:13px;font-family:inherit;font-size:16px;text-align:center}",".st-msg{min-height:20px;margin-top:10px;font-size:13px;color:#b22234;text-align:center}",".st-bar{position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:210;display:flex;gap:10px;direction:rtl;font-family:inherit}",".st-bar button{border:1px solid rgba(255,255,255,.75);background:rgba(255,255,255,.28);backdrop-filter:blur(8px);color:#0b3d2c;font-family:inherit;font-weight:800;font-size:15px;padding:12px 22px;border-radius:999px;cursor:pointer;box-shadow:0 10px 28px rgba(6,30,22,.25)}",".st-bar .st-do{background:rgba(14,107,78,.55);color:#fff}",".st-svg{position:fixed;top:30px;z-index:61;pointer-events:none;filter:drop-shadow(0 6px 18px rgba(233,155,12,.45))}",".st-pattern{position:fixed;top:0;left:0;right:0;height:14px;z-index:61;pointer-events:none;opacity:.55;background:repeating-linear-gradient(45deg,#e99b0c 0 2px,transparent 2px 14px),repeating-linear-gradient(-45deg,#2e8b6c 0 2px,transparent 2px 14px)}",".st-star{position:absolute;color:#ffe9b0;text-shadow:0 0 8px rgba(244,197,66,.9);animation:stTwinkle 3s ease-in-out infinite}",".st-mute{position:fixed;bottom:150px;left:14px;z-index:211;border:1px solid rgba(255,255,255,.8);background:rgba(255,255,255,.35);backdrop-filter:blur(8px);border-radius:999px;padding:8px 14px;font-family:inherit;font-weight:700;cursor:pointer;color:#0b3d2c}","#aiFab{overflow:visible!important}#aiFab .ai-orb{overflow:visible!important}.st-fab-wear{position:absolute;top:-40%;left:-24%;width:148%;height:152%;z-index:30;pointer-events:none;display:block}.st-fab-wear svg{width:100%;height:100%;display:block;overflow:visible}#aiFab .ai-orb:has(.st-fab-wear)>*:not(.st-fab-wear){opacity:0}html[data-season=ramadan] #aiFab .ai-orb{background:transparent!important;box-shadow:none!important}html[data-season=ramadan] .st-fab-wear{left:-8%}html[data-season=ramadan] .ai-fab-ring{display:none}","html[data-season=mothers] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(244,143,177,.25),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(233,155,12,.16),transparent 60%)}","html[data-season=valentine] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(214,40,57,.18),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(244,143,177,.22),transparent 60%)}","html[data-season=newyear] body{background-image:radial-gradient(900px 460px at 50% -80px,rgba(23,37,84,.30),transparent 62%),radial-gradient(700px 380px at 10% -40px,rgba(233,155,12,.20),transparent 60%)}","html[data-season=spring] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(244,143,177,.20),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(46,139,108,.22),transparent 60%)}","html[data-season=summer] body{background-image:radial-gradient(800px 420px at 85% -60px,rgba(244,197,66,.30),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(77,171,247,.18),transparent 60%)}","html[data-season=autumn] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(217,119,6,.22),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(160,82,45,.18),transparent 60%)}","html[data-season=winter] body{background-image:radial-gradient(800px 400px at 85% -60px,rgba(165,216,255,.28),transparent 60%),radial-gradient(800px 400px at 10% -60px,rgba(255,255,255,.35),transparent 60%)}","@media(prefers-reduced-motion:reduce){.st-deco i,.st-strip i,.st-corner{animation:none!important}}"].join(`
`),document.head.appendChild(F);function Q(t){var n=document.querySelectorAll(".st-badge").length;if(n)t.style.marginTop=n*40+"px",t.style.whiteSpace="normal";else if(window.innerWidth<=700){var a=document.querySelector(".top-in,.header-inner");if(a){var e=[];Array.prototype.forEach.call(a.children,function(s){var l=s.getBoundingClientRect();l.width>0&&l.height>0&&e.push([l.left,l.right])}),e.sort(function(s,l){return s[0]-l[0]});var r=null,o=0;e.forEach(function(s){s[0]-o>40&&(!r||s[0]-o>r[1]-r[0])&&(r=[o,s[0]]),o=Math.max(o,s[1])}),window.innerWidth-o>40&&(!r||window.innerWidth-o>r[1]-r[0])&&(r=[o,window.innerWidth]),r&&(t.style.left=(r[0]+r[1])/2+"px")}}var d=document.getElementById("splash")?4400:0;setTimeout(function(){t.isConnected||document.body.appendChild(t),setTimeout(function(){t.remove()},10700)},d)}function C(t){if(document.querySelectorAll(".st-deco,.st-strip,.st-corner,.st-badge,.st-svg,.st-pattern,.st-fab-wear").forEach(function(O){O.remove()}),D(),U(t),document.documentElement.setAttribute("data-season",t),t==="normal")return;var n=document.createElement("div");n.className="st-deco",n.setAttribute("aria-hidden","true");var a,e;if(t==="christmas"){var r=document.createElement("div");r.className="st-strip";var o=["#e63946","#f4c542","#2e8b6c","#4dabf7","#fff"];for(a=0;a<28;a++)e=document.createElement("i"),e.style.background=o[a%5],e.style.boxShadow="0 0 10px "+o[a%5],e.style.animationDelay=a*.13+"s",r.appendChild(e);for(document.body.appendChild(r),a=0;a<34;a++){e=document.createElement("i");var d=3+Math.random()*6;e.style.cssText="top:-4vh;left:"+Math.random()*100+"vw;width:"+d+"px;height:"+d+"px;background:#fff;opacity:"+(.5+Math.random()*.5)+";animation:stFall "+(7+Math.random()*8)+"s linear "+-Math.random()*10+"s infinite",n.appendChild(e)}var s=document.createElement("div");s.className="st-corner",s.style.right="10px",s.textContent="🎄",document.body.appendChild(s),k("🎄 أعياد مجيدة")}if(t==="ramadan"){var l=document.createElement("div");l.className="st-pattern",document.body.appendChild(l);var p=document.createElement("div");p.className="st-svg",p.style.right="14px",p.style.top="96px",p.innerHTML='<svg width="42" height="42" viewBox="0 0 100 100"><defs><linearGradient id="stGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".55" stop-color="#e99b0c"/><stop offset="1" stop-color="#b97a06"/></linearGradient></defs><path d="M68 8a42 42 0 1 0 24 66A34 34 0 0 1 68 8z" fill="url(#stGold)"/><path d="M78 18l2.6 6.4L87 27l-6.4 2.6L78 36l-2.6-6.4L69 27l6.4-2.6z" fill="#fff3cf"/></svg>',document.body.appendChild(p);var i=document.createElement("div");for(i.className="st-svg",i.style.left="14px",i.style.top="96px",i.style.animation="stSwing 5s ease-in-out infinite",i.style.transformOrigin="top center",i.innerHTML='<svg width="42" height="67" viewBox="0 0 60 96"><line x1="30" y1="0" x2="30" y2="12" stroke="#b97a06" stroke-width="2"/><circle cx="30" cy="16" r="4" fill="none" stroke="#e99b0c" stroke-width="2.5"/><path d="M18 24h24l4 10H14z" fill="#0e6b4e"/><path d="M14 34h32l-4 34H18z" fill="rgba(255,214,120,.9)" stroke="#b97a06" stroke-width="2"/><path d="M22 38v26M30 38v26M38 38v26" stroke="#b97a06" stroke-width="1.6"/><ellipse cx="30" cy="51" rx="6" ry="10" fill="#fff3cf"/><path d="M18 68h24l-5 10H23z" fill="#0e6b4e"/><circle cx="30" cy="84" r="3.5" fill="#e99b0c"/></svg>',document.body.appendChild(i),a=0;a<14;a++)e=document.createElement("span"),e.className="st-star",e.textContent="✦",e.style.cssText="top:"+(4+Math.random()*30)+"vh;left:"+Math.random()*96+"vw;font-size:"+(9+Math.random()*9)+"px;animation-delay:"+-Math.random()*3+"s",n.appendChild(e);k("🌙 رمضان مبارك")}if(t==="newyear"){for(var c=["#e99b0c","#2e8b6c","#e63946","#4dabf7","#9775fa","#f4c542"],f=0;f<7;f++){var b=8+f*14,S=10+f%3*9;for(a=0;a<16;a++){e=document.createElement("i");var N=a/16*360;e.style.cssText="top:"+S+"vh;left:"+b+"vw;width:5px;height:5px;background:"+c[f%6]+";box-shadow:0 0 8px "+c[f%6]+";animation:stBurst 2.6s ease-out "+f*.35+"s infinite;--a:"+N+"deg",n.appendChild(e)}}var y=new Date().getFullYear()+1;k("🎆 سنة جديدة سعيدة "+y)}if(t==="mothers"){for(a=0;a<13;a++)e=document.createElement("span"),e.textContent=a%3?"🌸":"💐",e.style.cssText="position:absolute;top:-4vh;left:"+Math.random()*96+"vw;font-size:"+(15+Math.random()*13)+"px;opacity:.85;animation:stFall "+(9+Math.random()*7)+"s linear "+-Math.random()*10+"s infinite",n.appendChild(e);k("💐 عيد أم سعيد لكل الأمهات");var m=document.createElement("div");m.className="st-badge",m.style.fontSize="12.5px",m.textContent="الموقع صدقة جارية على روح والدتي رحمها الله",Q(m)}if(t==="valentine"){for(a=0;a<13;a++)e=document.createElement("span"),e.textContent=a%4?"❤️":"💗",e.style.cssText="position:absolute;top:-4vh;left:"+Math.random()*96+"vw;font-size:"+(13+Math.random()*14)+"px;opacity:.8;animation:stFall "+(9+Math.random()*7)+"s linear "+-Math.random()*10+"s infinite",n.appendChild(e);k("❤️ عيد حب سعيد")}var q={spring:["🌸","🌷","ربيع مزهر",14],summer:["☀️","☀️","صيف منعش",6],autumn:["🍂","🍁","خريف دافئ",12],winter:["❄️","❄️","شتاء دافئ",18]};if(q[t]){var E=q[t];for(a=0;a<E[3];a++)e=document.createElement("span"),e.textContent=a%4?E[0]:E[1],e.style.cssText="position:absolute;top:-4vh;left:"+Math.random()*96+"vw;font-size:"+(12+Math.random()*10)+"px;opacity:.7;animation:stFall "+(11+Math.random()*8)+"s linear "+-Math.random()*12+"s infinite",n.appendChild(e);k(E[0]+" "+E[2])}document.body.appendChild(n),W(t);function k(O){var B=document.createElement("div");B.className="st-badge",B.textContent=O,Q(B)}}function x(t,n){var a='<defs><radialGradient id="stOrbG" cx="38%" cy="30%" r="85%"><stop offset="0" stop-color="#2e9e77"/><stop offset=".55" stop-color="#147a5a"/><stop offset="1" stop-color="#0a5c42"/></radialGradient></defs>',e='<circle cx="60" cy="68" r="46" fill="url(#stOrbG)" stroke="#e99b0c" stroke-width="3"/><ellipse cx="42" cy="46" rx="15" ry="9" fill="#fff" opacity=".16" transform="rotate(-22 42 46)"/>',r='<rect x="43" y="62" width="7" height="13" rx="3.5" fill="#fff"/><rect x="70" y="62" width="7" height="13" rx="3.5" fill="#fff"/><ellipse cx="38" cy="82" rx="5" ry="2.4" fill="#fff" opacity=".9"/><ellipse cx="82" cy="82" rx="5" ry="2.4" fill="#fff" opacity=".9"/><path d="M46 86Q60 98 74 86" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';return'<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'+a+e+(n===!1?"":r)+t+"</svg>"}var A={winter:x('<path d="M15 54C17 28 37 15 60 15C83 15 103 28 105 54Z" fill="#2563eb"/><path d="M32 24v26M46 18v32M60 16v34M74 18v32M88 24v26" stroke="#93c5fd" stroke-width="3" opacity=".65"/><rect x="13" y="48" width="94" height="14" rx="6" fill="#1e40af"/><path d="M24 52v6M36 52v6M48 52v6M60 52v6M72 52v6M84 52v6M96 52v6" stroke="#dbeafe" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="11" r="10" fill="#dbeafe" stroke="#bfdbfe" stroke-width="2"/>'),christmas:x('<path d="M16 52C20 24 44 11 68 15C86 18 98 29 106 43L92 45C97 48 100 51 102 55L18 55Z" fill="#dc2626"/><rect x="14" y="48" width="92" height="13" rx="6.5" fill="#fff"/>'),summer:x('<path d="M17 52C20 27 38 15 60 15C82 15 100 27 103 52Z" fill="#dc2626"/><ellipse cx="60" cy="52" rx="57" ry="8" fill="#ef4444"/><circle cx="60" cy="14" r="5" fill="#991b1b"/>'),newyear:x('<g transform="rotate(14 80 26)"><path d="M80 2L98 46H62Z" fill="#7c3aed"/><path d="M72 22h16l3 8H69Z" fill="#f59e0b"/><path d="M67 34h26l3 8H64Z" fill="#db2777"/><path d="M64 42h32l2 5H62Z" fill="#0d9488"/><circle cx="80" cy="3" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/></g><path d="M6 62L15 66M114 62L105 66" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><rect x="13" y="56" width="44" height="32" rx="11" fill="#0f172a" stroke="#e99b0c" stroke-width="4"/><rect x="63" y="56" width="44" height="32" rx="11" fill="#0f172a" stroke="#e99b0c" stroke-width="4"/><path d="M57 64Q60 60 63 64" fill="none" stroke="#e99b0c" stroke-width="4"/><path d="M20 84L34 60M70 84L84 60" stroke="#fff" stroke-width="5" opacity=".14"/><text x="35" y="80" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" font-weight="900" fill="#fbbf24">20</text><text x="85" y="80" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" font-weight="900" fill="#fbbf24">27</text><ellipse cx="34" cy="96" rx="5" ry="2.4" fill="#fff" opacity=".9"/><ellipse cx="86" cy="96" rx="5" ry="2.4" fill="#fff" opacity=".9"/><path d="M47 98Q60 108 73 98" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',!1),ramadan:'<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="stOrbG" cx="35%" cy="30%" r="90%"><stop offset="0" stop-color="#2e9e77"/><stop offset=".55" stop-color="#147a5a"/><stop offset="1" stop-color="#0a5c42"/></radialGradient></defs><path d="M82 14A54 54 0 1 0 82 106A46 46 0 1 1 82 14Z" fill="url(#stOrbG)" stroke="#e99b0c" stroke-width="3" stroke-linejoin="round"/><ellipse cx="32" cy="36" rx="13" ry="8" fill="#fff" opacity=".16" transform="rotate(-28 32 36)"/><path d="M24 62Q32 54 40 62" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="26" cy="76" rx="7" ry="4" fill="#f9a8d4"/><path d="M34 74h32c0 11-6.5 19-16 19S34 85 34 74Z" fill="#3b1212"/><path d="M40 89c3-4.6 7-6.4 10-6.4s7 1.8 10 6.4c-2.8 2.4-6.4 3.6-10 3.6s-7.2-1.2-10-3.6Z" fill="#f472b6"/><path d="M96 38l4 10.2L110.8 49l-8.4 6.6 2.6 10.4-9-6-9 6 2.6-10.4L81.2 49 92 48.2Z" fill="#f4c542" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round"/><circle cx="93" cy="50" r="2" fill="#fff" opacity=".85"/></svg>',valentine:x('<path d="M46.5 76C38 68 36 60 40 56c3-3 6.5-1 6.5 2 0-3 3.5-5 6.5-2 4 4 2 12-6.5 20Z" fill="#e11d48"/><path d="M73.5 76C65 68 63 60 67 56c3-3 6.5-1 6.5 2 0-3 3.5-5 6.5-2 4 4 2 12-6.5 20Z" fill="#e11d48"/>',!1).replace("</svg>",'<ellipse cx="38" cy="82" rx="5" ry="2.4" fill="#fff" opacity=".9"/><ellipse cx="82" cy="82" rx="5" ry="2.4" fill="#fff" opacity=".9"/><path d="M46 86Q60 98 74 86" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'),mothers:x(""),spring:x('<g transform="translate(99 30)"><circle cx="0" cy="-10" r="8" fill="#f9a8d4"/><circle cx="9.5" cy="-3" r="8" fill="#f9a8d4"/><circle cx="6" cy="8" r="8" fill="#f9a8d4"/><circle cx="-6" cy="8" r="8" fill="#f9a8d4"/><circle cx="-9.5" cy="-3" r="8" fill="#f9a8d4"/><circle r="6" fill="#f59e0b"/></g>'),autumn:x('<g transform="translate(98 34) rotate(32)"><path d="M0-22C14-12 16 6 4 20C-10 12-14-6 0-22Z" fill="#d97706"/><path d="M0-20V18M0-8L9-14M0 2L10-4M0-8L-8-13M0 2L-9-3" stroke="#92400e" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>')};A.summerGlasses=x('<path d="M4 58L14 62M116 58L106 62" stroke="#111827" stroke-width="5" stroke-linecap="round"/><path d="M13 54h42l-3 24c-.8 7-6 12-14 12h-7c-8 0-14-5-15-13Z" fill="#111827"/><path d="M65 54h42l-3 24c-.8 7-6 12-14 12h-7c-8 0-14-5-15-13Z" fill="#111827"/><path d="M17 58h34l-2 18c-.6 5-4 9-11 9h-6c-6 0-11-4-12-10Z" fill="#1f2937"/><path d="M69 58h34l-2 18c-.6 5-4 9-11 9h-6c-6 0-11-4-12-10Z" fill="#1f2937"/><path d="M55 60Q60 55 65 60" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><path d="M22 82L36 60M74 82L88 60" stroke="#fff" stroke-width="5" opacity=".28" stroke-linecap="round"/><ellipse cx="36" cy="96" rx="5" ry="2.4" fill="#fff" opacity=".9"/><ellipse cx="84" cy="96" rx="5" ry="2.4" fill="#fff" opacity=".9"/><path d="M47 98Q60 108 73 98" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',!1);function W(t){var n=new URLSearchParams(location.search).get("orb");if(t==="summer"&&n==="glasses"&&(t="summerGlasses"),!!A[t]){var a=0;(function e(){var r=document.getElementById("aiFab"),o=r&&r.querySelector(".ai-orb");if(!o){a++<40&&setTimeout(e,300);return}var d=o.querySelector(".st-fab-wear");d&&d.remove();var s=document.createElement("span");s.className="st-fab-wear",s.innerHTML=A[t],o.appendChild(s)})()}}var Z=null,j=null,J=!1;function D(){if(J=!1,typeof T<"u"&&T&&(document.removeEventListener("pointerdown",T),T=null),j&&(clearInterval(j),j=null),Z){try{Z.close()}catch{}Z=null}}var T=null,M=null,u=null,I={christmas:[1318,1568],newyear:[1046,1568,2093],ramadan:[659,784],mothers:[784,988],valentine:[880,1108],spring:[988,1318],summer:[1175,1568],autumn:[587,740],winter:[1568,2093],normal:[880]};function U(t){V();var n=I[t]||I.normal,a=0;M=function(e){if(e.target.closest("button,a")){try{u=u||new(window.AudioContext||window.webkitAudioContext),u.state==="suspended"&&u.resume()}catch{return}var r=u.createOscillator(),o=u.createGain();r.type=t==="ramadan"?"sine":"triangle",r.frequency.value=n[a++%n.length],o.gain.setValueAtTime(.035,u.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,u.currentTime+.18),r.connect(o),o.connect(u.destination),r.start(),r.stop(u.currentTime+.2)}},document.addEventListener("click",M,!0)}function V(){M&&(document.removeEventListener("click",M,!0),M=null)}function L(t,cb){var n=document.createElement("div");n.className="st-modal",n.innerHTML='<div class="st-card"><button type="button" class="st-x" aria-label="إغلاق" title="إغلاق">✕</button><div class="st-body">'+t+"</div></div>",document.body.appendChild(n),n.querySelector(".st-x").onclick=function(){cb?cb(n):n.remove()};return n}function X(){var t=L('<h3>إدارة</h3><p>كلمة سر الإدارة</p><input class="st-pass" type="password" autocomplete="current-password" placeholder="••••••••"><div class="st-msg"></div><div class="st-row"><button class="st-btn st-apply">دخول</button><button class="st-btn st-cancel">إلغاء</button></div>'),n=t.querySelector(".st-pass"),a=t.querySelector(".st-msg");n.focus(),t.querySelector(".st-cancel").onclick=function(){t.remove()};function e(){if(g=n.value.trim(),!g){a.textContent="اكتب كلمة السر";return}fetch("/api/theme",{method:"POST",headers:{"Content-Type":"application/json","x-admin-token":g},body:JSON.stringify({theme:h})}).then(function(r){r.ok?(t.remove(),R()):a.textContent="كلمة السر غير صحيحة"}).catch(function(){a.textContent="تعذر الاتصال بالخادم"})}t.querySelector(".st-apply").onclick=e,n.addEventListener("keydown",function(r){r.key==="Enter"&&e()})}function P(){w=h;var t={normal:"🌿",christmas:"🎄",newyear:"🎆",ramadan:"🌙",mothers:"💐",valentine:"❤️",spring:"🌸",summer:"☀️",autumn:"🍂",winter:"❄️"},n='<h3>إدارة</h3><div class="st-grid">';Object.keys(z).forEach(function(e){n+='<button class="st-opt'+(e===h?" sel cur":"")+'" data-t="'+e+'"><span>'+t[e]+"</span><b>معاينة "+z[e]+"</b>"+(e===h?"<small>الحالي</small>":"")+"</button>"}),n+='</div><div class="st-row"><button class="st-btn st-cancel">إلغاء</button></div>';var a=L(n,function(m){C(h),m.remove(),R()});a.querySelectorAll(".st-opt").forEach(function(e){e.onclick=function(){w=e.getAttribute("data-t"),a.remove(),C(w),Y()}}),a.querySelector(".st-cancel").onclick=function(){C(h),a.remove()}}function Y(){document.querySelectorAll(".st-bar").forEach(function(n){n.remove()});var t=document.createElement("div");t.className="st-bar",t.innerHTML='<button class="st-do">تطبيق</button><button class="st-back">العودة إلى القائمة</button>',document.body.appendChild(t),t.querySelector(".st-back").onclick=function(){t.remove(),C(h),P()},t.querySelector(".st-do").onclick=function(){fetch("/api/theme",{method:"POST",headers:{"Content-Type":"application/json","x-admin-token":g},body:JSON.stringify({theme:w})}).then(function(n){n.ok?(h=w,t.remove()):t.querySelector(".st-do").textContent="رفض الخادم"}).catch(function(){t.querySelector(".st-do").textContent="تعذر الاتصال"})}}function R(){var t=L('<h3>إدارة</h3><div class="st-grid st-admin-grid"><button class="st-opt" data-go="themes"><b>الثيمات</b></button><button class="st-opt" data-go="services"><b>الخدمات</b></button><button class="st-opt" data-go="clicks"><b>النقرات</b></button></div><div class="st-row"><button class="st-btn st-cancel">إلغاء</button></div>');t.querySelector('[data-go="themes"]').onclick=function(){t.remove(),P()},t.querySelector('[data-go="services"]').onclick=function(){t.remove(),$()},t.querySelector('[data-go="clicks"]').onclick=function(){t.remove(),CS()},t.querySelector(".st-cancel").onclick=function(){t.remove()}}function _(t){var n=document.createElement("a");n.className="card rv",n.target="_blank",n.rel="noopener",n.setAttribute("data-dyn-service",t.id),n.href="https://wa.me/"+t.whatsapp+"?text="+encodeURIComponent("مرحباً، بدي استفسر عن "+t.title);var a=document.createElement("div");a.className="cover",a.style.cssText="background:linear-gradient(135deg,#0e6b4e,#2e8b6c);display:flex;align-items:center;justify-content:center";var e=document.createElement("span");e.style.cssText="font-size:64px;line-height:1",e.textContent=t.icon||"🤝",a.appendChild(e);var r=document.createElement("div");r.className="body";var o=document.createElement("h3");o.textContent=t.title;var d=document.createElement("p");d.textContent=t.details||"";var s=document.createElement("div");s.className="meta";var l=document.createElement("span");l.className="rate",l.textContent="⭐ للاستعلام";var p=document.createElement("span");return p.className="cta",p.textContent="واتساب",s.appendChild(l),s.appendChild(p),r.appendChild(o),r.appendChild(d),r.appendChild(s),n.appendChild(a),n.appendChild(r),n}function G(t){var n=document.querySelector("#services .grid");n&&(n.querySelectorAll("[data-dyn-service]").forEach(function(a){a.remove()}),(t||[]).forEach(function(a){n.appendChild(_(a))}))}function K(){document.querySelector("#services .grid")&&fetch("/api/services").then(function(t){return t.json()}).then(function(t){G(t&&t.services)}).catch(function(){})}function $(){var t=["🤝","📚","🎓","🛠️","📷","🚗","🏠","💻","📱","✈️","🩺","⚖️","🧾","🎨","🔧","📦"],n='<h3>إدارة</h3><p>الخدمات</p><div class="st-list"></div><div class="st-icons">'+t.map(function(i){return'<button type="button" data-ic="'+i+'">'+i+"</button>"}).join("")+'</div><input class="st-field" data-f="icon" placeholder="الأيقونة" maxlength="8"><input class="st-field" data-f="title" placeholder="اسم الخدمة" maxlength="80"><input class="st-field" data-f="details" placeholder="تفاصيلها" maxlength="160"><input class="st-field" data-f="whatsapp" placeholder="رقم واتساب" inputmode="tel" dir="ltr" style="text-align:left"><div class="st-msg"></div><div class="st-row"><button class="st-btn st-apply">إضافة الخدمة</button><button class="st-btn st-cancel">العودة</button></div>',a=L(n,function(m){m.remove(),R()}),e=a.querySelector(".st-msg"),r=a.querySelector(".st-list"),o=a.querySelector('[data-f="icon"]'),d=a.querySelector('[data-f="title"]'),s=a.querySelector('[data-f="details"]'),l=a.querySelector('[data-f="whatsapp"]');a.querySelectorAll("[data-ic]").forEach(function(i){i.onclick=function(){o.value=i.getAttribute("data-ic")}});function p(i){if(r.innerHTML="",!i||!i.length){var c=document.createElement("p");c.textContent="ما في خدمات مضافة بعد",r.appendChild(c);return}i.forEach(function(f){var b=document.createElement("div");b.className="st-svc";var S=document.createElement("span");S.className="ic",S.textContent=f.icon||"🤝";var N=document.createElement("b");N.textContent=f.title;var y=document.createElement("button");y.className="st-del",y.textContent="حذف",y.onclick=function(){fetch("/api/services",{method:"POST",headers:{"Content-Type":"application/json","x-admin-token":g},body:JSON.stringify({action:"delete",id:f.id})}).then(function(m){return m.json().then(function(q){return{ok:m.ok,d:q}})}).then(function(m){m.ok?(p(m.d.services),G(m.d.services),e.className="st-msg st-ok",e.textContent="انحذفت من الموقع مباشرة"):(e.className="st-msg",e.textContent="رفض الخادم")}).catch(function(){e.className="st-msg",e.textContent="تعذر الاتصال بالخادم"})},b.appendChild(S),b.appendChild(N),b.appendChild(y),r.appendChild(b)})}fetch("/api/services").then(function(i){return i.json()}).then(function(i){p(i&&i.services)}).catch(function(){}),a.querySelector(".st-apply").onclick=function(){var i={icon:o.value.trim(),title:d.value.trim(),details:s.value.trim(),whatsapp:l.value.trim()};if(!i.title){e.className="st-msg",e.textContent="اكتب اسم الخدمة";return}if(!i.whatsapp){e.className="st-msg",e.textContent="اكتب رقم الواتساب";return}fetch("/api/services",{method:"POST",headers:{"Content-Type":"application/json","x-admin-token":g},body:JSON.stringify({action:"add",service:i})}).then(function(c){return c.json().then(function(f){return{ok:c.ok,d:f}})}).then(function(c){c.ok?(p(c.d.services),G(c.d.services),o.value="",d.value="",s.value="",l.value="",e.className="st-msg st-ok",e.textContent="نزلت بالموقع مباشرة"):(e.className="st-msg",e.textContent=c.d&&c.d.error==="whatsapp invalid"?"رقم الواتساب غير صحيح":"رفض الخادم")}).catch(function(){e.className="st-msg",e.textContent="تعذر الاتصال بالخادم"})},a.querySelector(".st-cancel").onclick=function(){a.remove(),R()}}
/* ===== إحصائيات النقرات: عدّ مجمّع مجهول، بلا أي معرّف شخصي ===== */
var _ckQ={},_ckT=null;
function _ckClean(t){return String(t||"").replace(/\s+/g," ").trim()}
function _ckName(el){
  var n=el.getAttribute("data-click")||"";
  if(n)return _ckClean(n).slice(0,80);
  /* الاسم القصير الثابت: عنوان البطاقة أولاً بدل نصها الكامل */
  var h=el.querySelector?el.querySelector("h1,h2,h3,h4,.lbl,.t,b,strong"):null;
  if(h)n=_ckClean(h.textContent);
  if(!n)n=el.getAttribute("aria-label")||el.getAttribute("title")||"";
  if(!n){
    /* فصل النصوص المتجاورة بفراغ حتى لا تلتصق الكلمات */
    var parts=[];
    (function walk(node){
      for(var i=0;i<node.childNodes.length;i++){
        var c=node.childNodes[i];
        if(c.nodeType===3){var t=_ckClean(c.textContent);if(t)parts.push(t)}
        else if(c.nodeType===1&&c.tagName!=="SCRIPT"&&c.tagName!=="STYLE")walk(c);
      }
    })(el);
    n=parts.join(" ");
  }
  n=_ckClean(n);
  if(n.length>45)n=n.slice(0,45).trim();
  if(!n&&el.getAttribute("href")){try{n=new URL(el.getAttribute("href"),location.href).pathname}catch(e){}}
  return n.slice(0,80);
}
function _ckFlush(){
  var items=_ckQ;_ckQ={};if(_ckT){clearTimeout(_ckT);_ckT=null}
  if(!Object.keys(items).length)return;
  var body=JSON.stringify({items:items});
  try{
    if(navigator.sendBeacon&&navigator.sendBeacon("/api/services?clicks=1",new Blob([body],{type:"application/json"})))return;
  }catch(e){}
  try{fetch("/api/services?clicks=1",{method:"POST",headers:{"Content-Type":"application/json"},body:body,keepalive:true}).catch(function(){})}catch(e){}
}
document.addEventListener("click",function(e){
  try{
    var el=e.target&&e.target.closest?e.target.closest("a,button,[role=button]"):null;
    if(!el)return;
    if(el.closest(".st-modal,.st-lock,.st-bar"))return;
    var n=_ckName(el);if(!n)return;
    /* إغلاق/إلغاء لا تُعدّ نهائياً بطلب خالد */
    var raw=_ckClean(el.getAttribute("aria-label")||el.getAttribute("title")||el.textContent||"");
    if(/(^|[\s\-_])(close|cancel|dismiss)([\s\-_]|$)/i.test(el.className||""))return;
    if(/^(إغلاق|إلغاء|✕|×|x|close|cancel)(\s|$)/i.test(n)||/^(إغلاق|إلغاء|✕|×|x|close|cancel)(\s|$)/i.test(raw))return;
    _ckQ[n]=(_ckQ[n]||0)+1;
    if(!_ckT)_ckT=setTimeout(_ckFlush,4000);
  }catch(err){}
},true);
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")_ckFlush()});
window.addEventListener("pagehide",_ckFlush);
function _ckDay(offset){
  var d=new Date(Date.now()-(offset||0)*864e5);
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Damascus",year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
}
function _ckEsc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var _ckCountries={SY:"سوريا",US:"أميركا",LB:"لبنان",JO:"الأردن",EG:"مصر",SA:"السعودية",AE:"الإمارات",QA:"قطر",KW:"الكويت",IQ:"العراق",TR:"تركيا",DE:"ألمانيا",SE:"السويد",NL:"هولندا",FR:"فرنسا",GB:"بريطانيا",CA:"كندا",AU:"أستراليا",PS:"فلسطين",YE:"اليمن",LY:"ليبيا",DZ:"الجزائر",MA:"المغرب",TN:"تونس",SD:"السودان",OM:"عُمان",BH:"البحرين",CY:"قبرص",IT:"إيطاليا",ES:"إسبانيا",AT:"النمسا",BE:"بلجيكا",CH:"سويسرا",NO:"النرويج",DK:"الدنمارك",FI:"فنلندا",PL:"بولندا",GR:"اليونان",RU:"روسيا",UA:"أوكرانيا",BR:"البرازيل",AR:"الأرجنتين",CL:"تشيلي",VE:"فنزويلا",MX:"المكسيك",IN:"الهند",PK:"باكستان",CN:"الصين",JP:"اليابان",KR:"كوريا الجنوبية",MY:"ماليزيا",ID:"إندونيسيا",ZA:"جنوب أفريقيا",NG:"نيجيريا",KE:"كينيا",ET:"إثيوبيا",SO:"الصومال",MR:"موريتانيا",DJ:"جيبوتي",KM:"جزر القمر",ER:"إريتريا",AF:"أفغانستان",IR:"إيران",AM:"أرمينيا",GE:"جورجيا",AZ:"أذربيجان",KZ:"كازاخستان",UZ:"أوزبكستان",TM:"تركمانستان",KG:"قيرغيزستان",TJ:"طاجيكستان",AL:"ألبانيا",RO:"رومانيا",BG:"بلغاريا",HU:"هنغاريا",CZ:"التشيك",SK:"سلوفاكيا",HR:"كرواتيا",RS:"صربيا",BA:"البوسنة",ME:"الجبل الأسود",MK:"مقدونيا الشمالية",IE:"أيرلندا",PT:"البرتغال",LU:"لوكسمبورغ",MT:"مالطا",IS:"آيسلندا",EE:"إستونيا",LV:"لاتفيا",LT:"ليتوانيا",BY:"بيلاروس",MD:"مولدوفا",NZ:"نيوزيلندا",PH:"الفلبين",TH:"تايلاند",VN:"فيتنام",SG:"سنغافورة",LK:"سريلانكا",BD:"بنغلادش",NP:"نيبال",MM:"ميانمار",KH:"كمبوديا",LA:"لاوس",MN:"منغوليا",TW:"تايوان",HK:"هونغ كونغ"};
function _ckCountry(code){return code?(_ckCountries[code]||code):"غير معروف"}
function _ckGeoLabel(g){
  var parts=[];
  if(g.city)parts.push(g.city);
  if(g.region&&g.region!==g.city)parts.push(g.region);
  parts.push(_ckCountry(g.country));
  return parts.join(" · ");
}
function _ckHourLabel(h){return (h<10?"0":"")+h+":00"}
function _ckNum(n){return (n||0).toLocaleString("ar-EG")}
function CS(){
  if(!document.getElementById("st-clicks-css")){
    var st=document.createElement("style");st.id="st-clicks-css";
    st.textContent=".st-filters{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.st-f{border:1.5px solid #dcebe2;background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-weight:800;font-size:13.5px;color:#41604f;cursor:pointer}.st-f.on{background:#0e6b4e;border-color:#0e6b4e;color:#fff}.st-views{margin-top:0}.st-views .st-f.on{background:linear-gradient(135deg,#0e6b4e,#2e8b6c);border-color:#e99b0c;box-shadow:0 0 0 1.5px #e99b0c inset}.st-range{display:none;gap:8px;align-items:center;margin-bottom:12px;font-weight:800;font-size:13.5px;color:#41604f;flex-wrap:wrap}.st-range.show{display:flex}.st-range input{font:inherit;font-weight:700;border:1.5px solid #dcebe2;border-radius:10px;padding:6px 8px}.st-total{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(145deg,#0e6b4e,#2e8b6c);color:#fff;border-radius:16px;padding:12px 16px;margin-bottom:8px}.st-total b{font-size:24px}.st-total small{font-weight:800;opacity:.9}.st-crow{padding:9px 2px;border-bottom:1px solid #eef4f0;text-align:right}.st-crow:last-child{border-bottom:0}.st-chead{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;background:none;border:0;font:inherit;padding:0;cursor:pointer;text-align:right}.st-cname{font-weight:900;font-size:15px;overflow-wrap:anywhere;color:#173b2c}.st-ccount{font-weight:900;color:#0e6b4e;white-space:nowrap;background:#eef7f1;border:1.5px solid #dcebe2;border-radius:999px;padding:3px 10px}.st-cbar{height:8px;background:#eef4f0;border-radius:99px;margin-top:7px;overflow:hidden}.st-cbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#2e8b6c,#e99b0c);transition:width .5s}.st-cmsg{color:#5b6b63;font-weight:700;text-align:center;padding:14px 0}.st-detail{display:none;background:#f6faf7;border:1.5px solid #e2efe6;border-radius:14px;padding:10px 12px;margin-top:9px}.st-detail.show{display:block}.st-detail h4{margin:6px 0 6px;font-size:13.5px;color:#0e6b4e}.st-drow{display:flex;justify-content:space-between;gap:10px;font-weight:800;font-size:13.5px;color:#34503f;padding:3px 0}.st-drow b{color:#0e6b4e;white-space:nowrap}.st-note{font-size:12px;font-weight:700;color:#7a8a80;margin-top:8px;line-height:1.7}.st-hours{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0}.st-hour{border:1.5px solid #dcebe2;background:#fff;border-radius:10px;padding:6px 2px;font:inherit;cursor:pointer;text-align:center}.st-hour small{display:block;font-size:11px;font-weight:800;color:#7a8a80;direction:ltr}.st-hour b{display:block;font-size:14px;color:#173b2c}.st-hour i{display:block;height:5px;border-radius:99px;background:#eef4f0;margin-top:4px;overflow:hidden}.st-hour i em{display:block;height:100%;background:linear-gradient(90deg,#2e8b6c,#e99b0c)}.st-hour.peak{border-color:#e99b0c;background:#fff7e8;box-shadow:0 0 0 1px #e99b0c inset}.st-hour.on{background:#0e6b4e}.st-hour.on small,.st-hour.on b{color:#fff}.st-peak{font-weight:900;color:#b97a06;font-size:14px;margin:4px 0}";
    document.head.appendChild(st);
  }
  var today=_ckDay(0);
  var t=L('<h3>إدارة</h3><p>إحصائيات النقرات داخل الموقع</p>'
    +'<div class="st-filters">'
    +'<button class="st-f on" data-k="today" type="button">اليوم</button>'
    +'<button class="st-f" data-k="d3" type="button">آخر 3 أيام</button>'
    +'<button class="st-f" data-k="week" type="button">آخر أسبوع</button>'
    +'<button class="st-f" data-k="month" type="button">آخر شهر</button>'
    +'<button class="st-f" data-k="custom" type="button">من تاريخ إلى تاريخ</button></div>'
    +'<div class="st-filters st-views">'
    +'<button class="st-f on" data-v="items" type="button">العناصر</button>'
    +'<button class="st-f" data-v="hours" type="button">🕐 الساعات الأكثر نقراً</button>'
    +'<button class="st-f" data-v="geo" type="button">🌍 النقرات حسب الدول والمحافظات</button></div>'
    +'<div class="st-range"><label>من <input type="date" class="st-from" value="'+today+'"></label>'
    +'<label>إلى <input type="date" class="st-to" value="'+today+'"></label>'
    +'<button class="st-f st-go" type="button">عرض</button></div>'
    +'<div class="st-total"><small>مجموع النقرات</small><b class="st-tot">…</b></div>'
    +'<div class="st-rows"><p class="st-cmsg">جارٍ التحميل…</p></div>'
    +'<div class="st-row"><button class="st-btn st-cancel">العودة</button></div>',function(m){m.remove(),R()});
  var rowsEl=t.querySelector(".st-rows"),totEl=t.querySelector(".st-tot");
  var data=null,view="items",selHour=null;
  function geoRowsHtml(geo,unknown){
    var html="";
    (geo||[]).forEach(function(g){
      html+='<div class="st-drow"><span>'+_ckEsc(_ckGeoLabel(g))+'</span><b>'+_ckNum(g.count)+' نقرة</b></div>';
    });
    if(unknown>0)html+='<div class="st-drow"><span>غير معروف (قبل تفعيل التوزيع)</span><b>'+_ckNum(unknown)+' نقرة</b></div>';
    if(!html)html='<p class="st-cmsg">لا توزيع جغرافي مسجل بعد</p>';
    return html;
  }
  function hoursHtml(hours){
    var max=Math.max.apply(null,hours.concat([1]));
    var peak=hours.indexOf(Math.max.apply(null,hours));
    var html="";
    if(hours[peak]>0)html+='<p class="st-peak">⭐ ساعة الذروة: <span dir="ltr">'+_ckHourLabel(peak)+'</span> — '+_ckNum(hours[peak])+' نقرة</p>';
    html+='<div class="st-hours">';
    for(var h=0;h<24;h++){
      html+='<button type="button" class="st-hour'+(h===peak&&hours[h]>0?" peak":"")+(selHour===h?" on":"")+'" data-h="'+h+'">'
        +'<small>'+_ckHourLabel(h)+'</small><b>'+_ckNum(hours[h])+'</b>'
        +'<i><em style="width:'+Math.round(hours[h]/max*100)+'%"></em></i></button>';
    }
    return html+"</div>";
  }
  function renderItems(){
    var rows=data.rows||[];
    if(!rows.length){rowsEl.innerHTML='<p class="st-cmsg">لا نقرات مسجلة بهذه الفترة بعد — العدّ يبدأ من يوم النشر</p>';return}
    var max=rows[0].count||1;
    rowsEl.innerHTML='<p class="st-note">اكبس على أي عنصر أو على عدد نقراته لتشوف تفصيله: بأي ساعة وبأي مدينة وبلد.</p>'
      +rows.map(function(r,i){
        var unknownGeo=Math.max(0,r.count-(r.knownGeo||0));
        return '<div class="st-crow"><button type="button" class="st-chead" data-i="'+i+'">'
          +'<span class="st-cname">'+_ckEsc(r.name)+'</span>'
          +'<span class="st-ccount">'+_ckNum(r.count)+' نقرة ▾</span></button>'
          +'<div class="st-cbar"><i style="width:'+Math.max(2,Math.round(r.count/max*100))+'%"></i></div>'
          +'<div class="st-detail" data-d="'+i+'">'
          +'<h4>🌍 الدول والمدن (تقريبي)</h4>'+geoRowsHtml(r.geo,unknownGeo)
          +'<h4>🕐 الساعات بتوقيت دمشق</h4>'+hoursHtml(r.hours||new Array(24).fill(0))
          +'</div></div>';
      }).join("");
    rowsEl.querySelectorAll(".st-chead").forEach(function(b){
      b.onclick=function(){
        var d=rowsEl.querySelector('[data-d="'+b.getAttribute("data-i")+'"]');
        if(d)d.classList.toggle("show");
      };
    });
  }
  function renderHours(){
    var hours=data.hours||new Array(24).fill(0);
    var known=hours.reduce(function(a,b){return a+b},0);
    var html='<p class="st-note">توزيع نقرات الفترة على ساعات اليوم بتوقيت دمشق. اكبس على أي ساعة لتشوف أكثر شي اختاروه فيها.</p>'
      +hoursHtml(hours);
    if(known<(data.total||0))html+='<p class="st-note">وفي '+_ckNum((data.total||0)-known)+' نقرة بلا ساعة مسجلة (قبل تفعيل التوزيع).</p>';
    if(selHour!==null){
      var top=(data.rows||[]).map(function(r){return{name:r.name,count:(r.hours||[])[selHour]||0}})
        .filter(function(r){return r.count>0}).sort(function(a,b){return b.count-a.count}).slice(0,10);
      html+='<h4 style="color:#0e6b4e;margin:10px 0 4px">الأكثر نقراً الساعة <span dir="ltr">'+_ckHourLabel(selHour)+'</span></h4>';
      html+=top.length?top.map(function(r){
        return '<div class="st-drow"><span>'+_ckEsc(r.name)+'</span><b>'+_ckNum(r.count)+' نقرة</b></div>';
      }).join(""):'<p class="st-cmsg">لا نقرات مسجلة بهذه الساعة</p>';
    }
    rowsEl.innerHTML=html;
    rowsEl.querySelectorAll(".st-hour").forEach(function(b){
      b.onclick=function(){
        var h=parseInt(b.getAttribute("data-h"),10);
        selHour=(selHour===h?null:h);
        renderHours();
      };
    });
  }
  function renderGeo(){
    var geo=data.geo||[];
    var known=geo.reduce(function(a,g){return a+g.count},0);
    var byCountry={};
    geo.forEach(function(g){
      var c=g.country||"";
      if(!byCountry[c])byCountry[c]={country:c,count:0,places:[]};
      byCountry[c].count+=g.count;
      if(g.city||g.region)byCountry[c].places.push(g);
    });
    var countries=Object.keys(byCountry).map(function(k){return byCountry[k]}).sort(function(a,b){return b.count-a.count});
    var html='<p class="st-note">توزيع تقريبي من عنوان الاتصال، بلا أي معلومة شخصية. المدينة والمحافظة قد تخطئ أحياناً حسب شركة الاتصال.</p>';
    if(!countries.length&&known>=(data.total||0))html+='<p class="st-cmsg">لا توزيع جغرافي مسجل بعد</p>';
    countries.forEach(function(c){
      html+='<div class="st-crow"><div class="st-chead" style="cursor:default"><span class="st-cname">'+_ckEsc(_ckCountry(c.country))+'</span>'
        +'<span class="st-ccount">'+_ckNum(c.count)+' نقرة</span></div>';
      c.places.sort(function(a,b){return b.count-a.count}).forEach(function(g){
        var place=[g.city,g.region].filter(function(x,i,arr){return x&&arr.indexOf(x)===i}).join(" · ");
        html+='<div class="st-drow" style="padding-inline-start:14px"><span>'+_ckEsc(place)+'</span><b>'+_ckNum(g.count)+' نقرة</b></div>';
      });
      html+="</div>";
    });
    if(known<(data.total||0))html+='<div class="st-drow"><span>غير معروف (قبل تفعيل التوزيع)</span><b>'+_ckNum((data.total||0)-known)+' نقرة</b></div>';
    rowsEl.innerHTML=html;
  }
  function render(){
    if(!data)return;
    if(view==="hours")renderHours();
    else if(view==="geo")renderGeo();
    else renderItems();
  }
  function load(from,to){
    rowsEl.innerHTML='<p class="st-cmsg">جارٍ التحميل…</p>';totEl.textContent="…";
    fetch("/api/services?clicks=1&from="+encodeURIComponent(from)+"&to="+encodeURIComponent(to),{headers:{"x-admin-token":g}})
      .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
      .then(function(m){
        if(!m.ok){rowsEl.innerHTML='<p class="st-cmsg">تعذر تحميل الإحصائيات</p>';totEl.textContent="—";return}
        data=m.d;selHour=null;
        totEl.textContent=_ckNum(data.total||0);
        render();
      })
      .catch(function(){rowsEl.innerHTML='<p class="st-cmsg">تعذر الاتصال بالخادم</p>';totEl.textContent="—"});
  }
  var spans={today:0,d3:2,week:6,month:29};
  t.querySelectorAll(".st-f[data-k]").forEach(function(b){
    b.onclick=function(){
      t.querySelectorAll(".st-f[data-k]").forEach(function(x){x.classList.toggle("on",x===b)});
      var k=b.getAttribute("data-k");
      t.querySelector(".st-range").classList.toggle("show",k==="custom");
      if(k!=="custom")load(_ckDay(spans[k]),_ckDay(0));
    };
  });
  t.querySelectorAll(".st-f[data-v]").forEach(function(b){
    b.onclick=function(){
      t.querySelectorAll(".st-f[data-v]").forEach(function(x){x.classList.toggle("on",x===b)});
      view=b.getAttribute("data-v");
      render();
    };
  });
  function loadCustom(){
    var f=t.querySelector(".st-from").value,to=t.querySelector(".st-to").value;
    if(!f||!to)return;
    if(f>to){var tmp=f;f=to;to=tmp;t.querySelector(".st-from").value=f;t.querySelector(".st-to").value=to}
    load(f,to);
  }
  t.querySelector(".st-go").onclick=loadCustom;
  t.querySelector(".st-from").onchange=loadCustom;
  t.querySelector(".st-to").onchange=loadCustom;
  t.querySelector(".st-cancel").onclick=function(){t.remove(),R()};
  load(today,today);
}
var v=document.createElement("button");v.className="st-lock",v.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',v.title="الإدارة",v.setAttribute("aria-label","الإدارة"),v.onclick=X,document.body.appendChild(v),K();var H=new URLSearchParams(location.search).get("season");H&&z[H]?C(H):fetch("/api/theme").then(function(t){return t.json()}).then(function(t){t&&z[t.theme]&&(h=t.theme,C(h))}).catch(function(){})})();
