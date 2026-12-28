'use strict';
(function () {
  if (window.__aiWidgetLoaded) return;
  window.__aiWidgetLoaded = true;

  var CSS = `/* ===== AI Chat Widget ===== */
.ai-delta{--ai-grad:linear-gradient(135deg,var(--primary),var(--primary-2),var(--accent));--ai-deep:linear-gradient(135deg,var(--primary),var(--primary-2) 55%,var(--accent-2))}
.ai-fab{position:fixed;left:20px;top:76px;z-index:10030;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer;user-select:none}
.ai-fab-icon{width:60px;height:60px;border-radius:50%;background:transparent;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;overflow:visible;position:relative;padding:0}
.ai-fab-ring{position:absolute;inset:-4px;border-radius:50%;background:conic-gradient(from 0deg,var(--primary),var(--primary-2),var(--accent),var(--primary));animation:aiSpin 7s linear infinite;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));opacity:.9}
.ai-fab-icon .ai-orb{width:56px;height:56px;transition:transform .25s}
.ai-orb{position:relative;display:flex;align-items:center;justify-content:center;border-radius:50%;overflow:hidden;flex-shrink:0;background:radial-gradient(circle at 50% 45%,#1a5555 0%,#0d9488 40%,#2dd4bf 68%,#ccfbf1 100%);box-shadow:0 0 4px 0 rgba(13,148,136,.35),0 0 16px 6px rgba(13,148,136,.18),inset 0 0 0 1px rgba(255,255,255,.05)}
.ai-orb .noise,.ai-orb .grain,.ai-orb .shine,.ai-orb .shadow{position:absolute;inset:0;pointer-events:none}
.ai-orb .noise,.ai-orb .grain{opacity:.2;mix-blend-mode:overlay}
.ai-orb .shine{background:radial-gradient(ellipse at 30% 24%,rgba(255,255,255,.75) 0%,rgba(255,255,255,.1) 50%,transparent 70%)}
.ai-orb .shadow{background:radial-gradient(circle at 62% 68%,rgba(0,0,0,.18) 0%,transparent 55%)}
.ai-orb .eyes{position:relative;z-index:10;display:flex;align-items:center;justify-content:center;gap:11px;transform:translateY(-3px)}
.ai-orb .eye{width:7px;height:11px;border-radius:999px;background:linear-gradient(135deg,#fff 0%,#c0fdf5 100%);animation:av-blink 3.6s ease-in-out infinite}
.ai-orb .eye.r{animation-delay:60ms}
@keyframes av-blink{0%,88%,100%{transform:scaleY(1)}93%{transform:scaleY(.07)}97%{transform:scaleY(.07)}}
.ai-chat-header .ai-orb{width:34px;height:34px}
.ai-chat-header .ai-orb .eyes{gap:6px;transform:translateY(-2px)}
.ai-chat-header .ai-orb .eye{width:4px;height:6px}
.ai-fab:hover .ai-fab-icon .ai-orb{transform:scale(1.06)}
.ai-fab-icon:active .ai-orb{transform:scale(1.1,1.26)}
.ai-fab-dot{position:absolute;bottom:5px;left:5px;width:14px;height:14px;border-radius:50%;background:#22c55e;border:2px solid #fff;box-sizing:border-box;z-index:20;pointer-events:none;box-shadow:0 0 6px 2px rgba(34,197,94,.85),0 0 14px 5px rgba(34,197,94,.45);animation:aiDotGlow 1.6s ease-in-out infinite}
@keyframes aiDotGlow{0%,100%{box-shadow:0 0 5px 1px rgba(34,197,94,.75),0 0 11px 4px rgba(34,197,94,.35)}50%{box-shadow:0 0 8px 3px rgba(34,197,94,.95),0 0 18px 7px rgba(34,197,94,.55)}}
.ai-fab-badge{position:absolute;top:-3px;right:-3px;min-width:19px;height:19px;border-radius:10px;background:linear-gradient(135deg,var(--danger),var(--accent));color:#fff;font:800 11px/19px 'Cairo';text-align:center;padding:0 5px;opacity:0;transform:scale(0);transition:.25s}
.ai-fab-badge.show{opacity:1;transform:scale(1)}
.ai-fab-label{padding:5px 13px;border-radius:12px;background:var(--surface-solid);border:1px solid var(--border);color:#0f766e;font-size:12px;font-weight:800;white-space:nowrap;box-shadow:0 6px 22px rgba(15,23,42,.28);animation:label-peek 5s ease-in-out infinite}
html:root[data-theme="dark"] .ai-fab-label{color:#2dd4bf}
@keyframes label-peek{0%{opacity:0;transform:translateY(10px)}10%{opacity:1;transform:translateY(0)}80%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(10px)}}
.ai-fab.nudge{transform-origin:center bottom;animation:aiFabNudge .9s ease-in-out 1}
@keyframes aiSpin{to{transform:rotate(360deg)}}
@keyframes aiPulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}50%{box-shadow:0 0 0 5px rgba(34,197,94,0)}}
@keyframes aiFabNudge{0%{transform:translateY(0) rotate(0)}25%{transform:translateY(-9px)}55%{transform:translateY(2px) rotate(2deg)}75%{transform:translateY(-3px) rotate(-1deg)}100%{transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.ai-fab.nudge,.ai-fab-ring,.ai-fab-label,.ai-fab-dot,.ai-chat-header .ai-online{animation:none!important}}

.ai-chat-wrap{position:fixed;left:20px;top:152px;z-index:10020;width:374px;max-width:calc(100vw - 32px);max-height:calc(100vh - 176px);display:none;flex-direction:column;background:var(--surface-solid);border:1px solid var(--border);border-radius:22px;overflow:hidden;box-shadow:0 30px 70px rgba(15,23,42,.38),0 0 0 1px rgba(255,255,255,.04) inset;transform:translateY(22px) scale(.95);opacity:0;transition:transform .32s cubic-bezier(.22,.61,.36,1),opacity .28s}
.ai-chat-wrap.open{display:flex;transform:translateY(0) scale(1);opacity:1}
@media(max-width:620px){.ai-fab{left:12px;top:64px}.ai-fab-icon{width:52px;height:52px}.ai-fab-icon .ai-orb{width:48px;height:48px}.ai-fab-label{display:none}.ai-chat-wrap{left:8px;right:8px;top:110px;width:auto;max-width:none;border-radius:18px;max-height:calc(100vh - 120px);max-height:calc(100dvh - 120px)}.ai-chat-input{gap:6px;padding:10px 10px calc(10px + env(safe-area-inset-bottom))}.ai-chat-input input{font-size:16px;padding:10px 12px;border-radius:12px}.ai-mic-btn,.ai-send-btn{width:42px;height:42px;border-radius:12px;font-size:16px}.ai-mic-btn{flex:0 0 auto}.ai-send-btn{flex:0 0 auto}}
.ai-chat-header{display:flex;align-items:center;gap:11px;padding:14px 15px;background:linear-gradient(135deg,var(--primary),var(--primary-2) 55%,var(--accent-2));color:#fff;flex-shrink:0;position:relative;overflow:hidden}
.ai-chat-header::after{content:'';position:absolute;inset:0;background:radial-gradient(120% 90% at 85% -20%,rgba(255,255,255,.18),transparent 55%);pointer-events:none}
.ai-chat-header .ai-avatar{width:40px;height:40px;border-radius:50%;background:transparent;display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative}
.ai-chat-header .ai-avatar img{width:34px;height:34px;border-radius:50%;object-fit:cover}
.ai-chat-header .ai-online{position:absolute;bottom:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#22c55e;border:2px solid #fff;box-sizing:border-box;z-index:20;box-shadow:0 0 6px 2px rgba(34,197,94,.85),0 0 14px 5px rgba(34,197,94,.45);animation:aiDotGlow 1.8s ease-in-out infinite}
.ai-chat-header .ai-info{flex:1;min-width:0;position:relative}
.ai-chat-header .ai-name{font-size:14px;font-weight:900}
.ai-chat-header .ai-status{font-size:11px;opacity:.88}
.ai-chat-close{width:44px;height:44px;min-width:44px;min-height:44px;border-radius:10px;border:none;background:rgba(255,255,255,.16);color:#fff;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s;position:relative}
.ai-chat-close:hover{background:rgba(255,255,255,.32)}
.ai-chat-messages{flex:1;overflow-y:auto;padding:16px 14px 14px;display:flex;flex-direction:column;gap:11px;scrollbar-width:thin;background:radial-gradient(120% 60% at 50% 0%,rgba(14,107,78,.07),transparent 60%),var(--surface)}
.ai-msg{max-width:88%;display:flex;gap:8px;animation:msg-in .26s ease}
.ai-msg .ai-msg-av{width:28px;height:28px;border-radius:50%;flex-shrink:0;align-self:flex-end;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:13px;box-shadow:0 2px 8px rgba(14,107,78,.35)}
.ai-msg .ai-bub{min-width:0;padding:9px 13px;border-radius:16px;font-size:13.5px;line-height:1.7;word-wrap:break-word}
.ai-msg.user{flex-direction:row-reverse}
.ai-msg.user .ai-msg-av{background:linear-gradient(135deg,var(--gold),var(--gold-2))}
.ai-msg.user .ai-bub{align-self:flex-end;background:linear-gradient(135deg,var(--gold),var(--gold-2));color:#fff;border-bottom-left-radius:4px;box-shadow:0 4px 14px rgba(185,123,2,.28)}
.ai-msg.bot{flex-direction:row}
.ai-msg.bot .ai-bub{background:var(--surface-2);color:var(--text);border:1px solid var(--border);border-bottom-right-radius:4px}
.ai-msg.bot .ai-bub p{margin:0}
.ai-msg.bot .ai-bub p+p{margin-top:7px}
@keyframes msg-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.ai-typing{display:flex;gap:8px;align-self:flex-start;animation:msg-in .2s ease}
.ai-typing .ai-msg-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:13px;box-shadow:0 2px 8px rgba(14,107,78,.35);flex-shrink:0}
.ai-typing .dot-wrap{display:flex;gap:4px;padding:12px 14px;background:var(--surface-2);border:1px solid var(--border);border-radius:16px;border-bottom-right-radius:4px}
.ai-typing span{width:7px;height:7px;border-radius:50%;background:var(--primary);opacity:.4;animation:typing-bounce .6s ease-in-out infinite}
.ai-typing span:nth-child(2){animation-delay:.15s}
.ai-typing span:nth-child(3){animation-delay:.3s}
@keyframes typing-bounce{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-5px);opacity:1}}
.ai-chat-input{display:flex;gap:8px;padding:12px 14px;border-top:1px solid var(--border);flex-shrink:0;background:var(--surface-solid)}
.ai-chat-input input{flex:1;min-width:0;padding:11px 15px;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-family:inherit;font-size:13.5px;outline:none;transition:border-color .2s,box-shadow .2s}
.ai-chat-input input:focus{border-color:var(--primary);box-shadow:0 0 0 3px rgba(14,107,78,.14)}
.ai-chat-input input::placeholder{color:var(--text-soft);opacity:.6}
.ai-send-btn{width:42px;height:42px;border-radius:14px;border:none;background:linear-gradient(135deg,var(--primary),var(--primary-2),var(--accent));color:#fff;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s,box-shadow .2s;flex-shrink:0;box-shadow:0 4px 14px rgba(14,107,78,.3)}
.ai-send-btn:hover{transform:scale(1.06);box-shadow:0 6px 20px rgba(14,107,78,.42)}
.ai-send-btn:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}
.ai-quick{display:flex;flex-wrap:wrap;gap:6px;padding:8px 2px 0}
.ai-quick-btn{padding:6px 13px;border-radius:20px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;white-space:nowrap;text-decoration:none;display:inline-flex;align-items:center;gap:4px}
.ai-quick-btn:hover{background:linear-gradient(135deg,var(--primary),var(--primary-2));color:#fff;border-color:transparent;transform:translateY(-1px);box-shadow:0 4px 12px rgba(14,107,78,.25)}
.ai-note{margin-top:8px;padding:7px 10px;border-radius:10px;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.35);color:#10b981;font-size:12px;font-weight:700}
.ai-src{margin-top:6px;padding:7px 10px;border-radius:10px;background:var(--surface);border:1px dashed var(--border);color:var(--text-soft);font-size:11px;line-height:1.6}
.ai-msg .ai-bub a.ai-link{display:inline-block;margin:2px 0;padding:3px 12px;border-radius:999px;background:linear-gradient(135deg,#0e6b4e,#2e8b6c);color:#fff!important;font-weight:800;text-decoration:none;border:1px solid rgba(233,155,12,.65);box-shadow:0 3px 10px rgba(14,107,78,.3);word-break:break-word;cursor:pointer;pointer-events:auto}
.ai-msg .ai-bub a.ai-link:hover{background:linear-gradient(135deg,#2e8b6c,#0e6b4e);text-decoration:underline}
.ai-msg .ai-bub a.ai-link:active{transform:scale(.98)}
.ai-msg .ai-bub a.ai-link-ext::after{content:' ↗';font-weight:900}
.ai-msg .ai-bub a.ai-link-int::after{content:' ←';font-weight:900}
.ai-src a.ai-link{padding:1px 9px;font-size:11px}
.ai-chat-voice{width:30px;height:30px;border-radius:10px;border:none;background:rgba(255,255,255,.16);color:#fff;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s;position:relative;flex-shrink:0}
.ai-chat-voice:hover{background:rgba(255,255,255,.32)}
.ai-chat-voice.on{background:rgba(255,255,255,.92);color:#0f766e}
.ai-mic-btn{width:42px;height:42px;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s,box-shadow .2s,background .2s;flex-shrink:0}
.ai-mic-btn:hover{background:var(--surface-2)}
.ai-mic-btn.listening{background:linear-gradient(135deg,var(--danger),var(--accent));color:#fff;border-color:transparent;animation:aiMicPulse 1.2s ease-in-out infinite}
@keyframes aiMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.5)}50%{box-shadow:0 0 0 8px rgba(220,38,38,0)}}
.ai-orb.speaking{animation:aiOrbSpeak .5s ease-in-out infinite}
@keyframes aiOrbSpeak{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@media(prefers-reduced-motion:reduce){.ai-mic-btn.listening,.ai-orb.speaking{animation:none!important}}
/* ===== Future layer: living orb, peek hook, aurora header, motion ===== */
.ai-orb{background:radial-gradient(circle at 32% 26%,#7ee2b8 0%,#2e8b6c 34%,#0e6b4e 62%,#083d2c 100%)!important;box-shadow:0 0 0 1px rgba(233,155,12,.45),0 8px 22px rgba(14,107,78,.45),0 0 22px 4px rgba(46,139,108,.35),inset 0 -8px 16px rgba(0,0,0,.28),inset 0 6px 12px rgba(255,255,255,.22)!important;animation:aiBreath 3.8s ease-in-out infinite}
@keyframes aiBreath{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
.ai-fab-ring{background:conic-gradient(from 0deg,#0e6b4e,#2e8b6c,#e99b0c,#ffb52e,#2e8b6c,#0e6b4e)!important;animation-duration:5s!important;opacity:1!important}
.ai-smile{position:absolute;left:50%;bottom:24%;width:16px;height:9px;transform:translateX(-50%);border-bottom:3px solid rgba(255,255,255,.92);border-radius:0 0 999px 999px;z-index:11;transition:.3s}
.ai-chat-header .ai-smile{width:10px;height:6px;border-bottom-width:2px;bottom:22%}
.ai-fab:hover .ai-smile,.ai-fab.open .ai-smile{width:21px;height:12px}
.ai-spark{position:absolute;inset:-7px;border-radius:50%;animation:aiSpin 6.5s linear infinite;pointer-events:none;z-index:2}
.ai-spark::after{content:'';position:absolute;top:-2px;left:50%;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:#ffb52e;box-shadow:0 0 10px 3px rgba(233,155,12,.75)}
.ai-fab.open .ai-spark{animation-duration:2.6s}
.ai-peek{position:absolute;left:56px;bottom:8px;max-width:190px;padding:8px 13px;border-radius:16px 16px 16px 5px;background:#ffffff;color:#0e6b4e;border:1.5px solid rgba(233,155,12,.7);font-size:12.5px;font-weight:900;line-height:1.5;white-space:nowrap;box-shadow:0 12px 28px rgba(8,60,42,.28);opacity:0;transform:translateX(-8px) scale(.9);transform-origin:left bottom;pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,1.5,.3,1);z-index:3}
.ai-peek.show{opacity:1;transform:none}
html:root[data-theme="dark"] .ai-peek{background:#10231c;color:#bff3dd}
.ai-chat-wrap{border:1.5px solid rgba(233,155,12,.5)!important;border-radius:26px!important;box-shadow:0 34px 80px rgba(8,60,42,.42),0 0 0 1px rgba(255,255,255,.05) inset,0 0 34px rgba(46,139,108,.22)!important;transform-origin:left bottom;transition:transform .45s cubic-bezier(.2,1.35,.3,1),opacity .3s!important}
.ai-chat-wrap:not(.open){transform:translateY(26px) scale(.72)!important}
.ai-chat-header{background:linear-gradient(120deg,#083d2c,#0e6b4e 38%,#2e8b6c 62%,#0e6b4e 85%,#b97b02 130%)!important;background-size:220% 220%!important;animation:aiAurora 9s ease-in-out infinite}
@keyframes aiAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.ai-chat-header::before{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,transparent,#ffb52e,#2e8b6c,transparent);background-size:200% 100%;animation:aiShimmer 3.2s linear infinite;z-index:2}
@keyframes aiShimmer{to{background-position:-200% 0}}
.ai-chat-header .ai-avatar{filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}
.ai-msg{animation:aiMsgIn .45s cubic-bezier(.2,1.3,.3,1) both}
@keyframes aiMsgIn{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
.ai-msg .ai-bub{border-radius:19px!important;box-shadow:0 5px 16px rgba(8,60,42,.1)}
.ai-msg.user .ai-bub{background:linear-gradient(135deg,#0e6b4e,#2e8b6c)!important;border-bottom-left-radius:6px!important;box-shadow:0 6px 18px rgba(14,107,78,.35)}
.ai-msg .ai-msg-av{animation:aiPop .5s cubic-bezier(.2,1.6,.3,1) both}
@keyframes aiPop{from{transform:scale(.4)}to{transform:scale(1)}}
.ai-quick-btn{animation:aiQuickIn .5s cubic-bezier(.2,1.4,.3,1) both;border:1.5px solid rgba(46,139,108,.4)!important}
@keyframes aiQuickIn{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:none}}
.ai-quick-btn:hover{border-color:#e99b0c!important;box-shadow:0 8px 20px rgba(14,107,78,.3)!important}
.ai-quick-btn:active{transform:scale(.95)}
.ai-chat-input input{border-radius:16px!important;transition:border-color .25s,box-shadow .35s!important}
.ai-chat-input input:focus{border-color:#e99b0c!important;box-shadow:0 0 0 4px rgba(233,155,12,.22),0 0 18px rgba(46,139,108,.25)!important}
.ai-send-btn{background:linear-gradient(135deg,#0e6b4e,#2e8b6c 55%,#e99b0c 135%)!important;border-radius:16px!important;transition:transform .25s cubic-bezier(.2,1.5,.3,1),box-shadow .25s!important}
.ai-send-btn:hover{transform:scale(1.1) rotate(-6deg)!important;box-shadow:0 10px 24px rgba(14,107,78,.45)!important}
.ai-send-btn:active{transform:scale(.92)!important}
.ai-mic-btn{border-radius:16px!important}
.ai-typing .dot-wrap span:nth-child(2){background:#e99b0c!important}
.ai-chat-messages{scrollbar-color:#2e8b6c transparent}
.ai-msg .ai-bub a.ai-link{position:relative;overflow:hidden;animation:aiPop .45s cubic-bezier(.2,1.5,.3,1) both}
.ai-msg .ai-bub a.ai-link::before{content:'';position:absolute;top:0;bottom:0;width:45%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-18deg);animation:aiLinkShine 2.8s ease-in-out infinite}
@keyframes aiLinkShine{0%,55%{left:-60%}85%,100%{left:130%}}
@media(prefers-reduced-motion:reduce){.ai-orb,.ai-spark,.ai-chat-header,.ai-chat-header::before,.ai-msg,.ai-msg .ai-msg-av,.ai-quick-btn,.ai-msg .ai-bub a.ai-link,.ai-msg .ai-bub a.ai-link::before{animation:none!important}.ai-peek{transition:opacity .2s}}

/* ===== WhatsApp-style voice recording ===== */
.ai-chat-input{position:relative}
.ai-mic-btn{touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;position:relative;z-index:5}
.ai-mic-btn.holding{background:linear-gradient(135deg,#0e6b4e,#2e8b6c);color:#fff;border-color:transparent;box-shadow:0 10px 26px rgba(14,107,78,.5),0 0 0 6px rgba(233,155,12,.25)}
.ai-mic-btn.locked{background:linear-gradient(135deg,#b97b02,#e99b0c);color:#fff;border-color:transparent}
.ai-mic-btn.will-cancel{background:linear-gradient(135deg,#b91c1c,#dc2626)!important}
.ai-rec-lock{position:absolute;left:64px;bottom:60px;width:40px;height:40px;border-radius:50%;background:var(--surface-solid);border:1.5px solid rgba(233,155,12,.7);display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 10px 24px rgba(8,60,42,.3);opacity:0;transform:translateY(10px) scale(.8);transition:.25s;pointer-events:none;z-index:6}
.ai-rec-lock.show{opacity:1;transform:none}
.ai-rec-lock.armed{background:linear-gradient(135deg,#b97b02,#e99b0c);transform:scale(1.18)}
.ai-rec-bar{display:none;align-items:center;gap:9px;padding:9px 12px;border-top:1px solid var(--border);background:var(--surface-solid);flex-shrink:0}
.ai-rec-bar.show{display:flex;animation:aiMsgIn .3s ease both}
.ai-rec-dot{width:11px;height:11px;border-radius:50%;background:#dc2626;flex-shrink:0;animation:aiRecBlink 1.1s ease-in-out infinite}
.ai-rec-bar.preview .ai-rec-dot{background:#e99b0c;animation:none}
@keyframes aiRecBlink{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.8)}}
.ai-rec-time{font-weight:900;font-size:13px;color:var(--text);min-width:38px;text-align:center;font-variant-numeric:tabular-nums}
.ai-rec-wave{display:flex;align-items:center;gap:2.5px;height:22px;flex-shrink:0}
.ai-rec-wave span{width:3.5px;border-radius:99px;background:linear-gradient(180deg,#e99b0c,#0e6b4e);height:8px;animation:aiWave .9s ease-in-out infinite}
.ai-rec-wave span:nth-child(2){animation-delay:.12s}.ai-rec-wave span:nth-child(3){animation-delay:.24s}.ai-rec-wave span:nth-child(4){animation-delay:.36s}.ai-rec-wave span:nth-child(5){animation-delay:.48s}.ai-rec-wave span:nth-child(6){animation-delay:.6s}.ai-rec-wave span:nth-child(7){animation-delay:.72s}
@keyframes aiWave{0%,100%{height:6px}50%{height:20px}}
.ai-rec-bar.preview .ai-rec-wave span{animation:none;height:9px}
.ai-rec-hint{flex:1;min-width:0;font-size:11.5px;font-weight:800;color:var(--text-soft);line-height:1.45}
.ai-rec-hint.danger{color:#dc2626}
.ai-rec-actions{display:none;gap:7px;flex-shrink:0}
.ai-rec-actions.show{display:flex}
.ai-rec-send,.ai-rec-cancel{border:none;cursor:pointer;font-family:inherit;font-weight:900;font-size:12.5px;padding:9px 15px;border-radius:13px;transition:transform .2s}
.ai-rec-send{background:linear-gradient(135deg,#0e6b4e,#2e8b6c);color:#fff;box-shadow:0 5px 16px rgba(14,107,78,.35)}
.ai-rec-cancel{background:var(--surface);color:#dc2626;border:1.5px solid rgba(220,38,38,.45)}
.ai-rec-send:active,.ai-rec-cancel:active{transform:scale(.94)}
/* Speaker: on by default, gentle flash to notice it, no red X */
.ai-chat-voice.on{animation:aiVoiceFlash 2.4s ease-in-out infinite}
@keyframes aiVoiceFlash{0%,100%{box-shadow:0 0 0 0 rgba(255,181,46,0);transform:scale(1)}50%{box-shadow:0 0 0 5px rgba(255,181,46,.45);transform:scale(1.09)}}
.ai-chat-voice:not(.on){opacity:.75}
@media(prefers-reduced-motion:reduce){.ai-rec-dot,.ai-rec-wave span,.ai-chat-voice.on{animation:none!important}.ai-rec-bar.show{animation:none}}

/* ===== Draggable assistant orb ===== */
.ai-fab{touch-action:none;cursor:grab;-webkit-touch-callout:none}
.ai-fab.dragging{cursor:grabbing}
.ai-fab.dragging .ai-fab-icon .ai-orb{transform:scale(1.12)}
.ai-fab.dragging .ai-fab-label,.ai-fab.dragging .ai-peek{opacity:0!important}
.ai-fab.peek-left .ai-peek{left:auto;right:56px;border-radius:16px 16px 5px 16px;transform-origin:right bottom}
.ai-fab.edge-right .ai-fab-label{transform:translateX(-26%)}
@media(prefers-reduced-motion:reduce){.ai-fab.dragging .ai-fab-icon .ai-orb{transform:none}}
/* ===== Aurora orb face: rotating green/gold gradients, gold halo, eyes only (no mouth) ===== */
.ai-orb{background:radial-gradient(circle at 35% 28%,#177a58,#0b4530 60%,#041f15)!important;isolation:isolate}
.ai-orb::before{content:'';position:absolute;inset:-35%;border-radius:50%;background:radial-gradient(ellipse 55% 38% at 30% 28%,rgba(45,212,191,.85),transparent 70%),radial-gradient(ellipse 50% 36% at 72% 74%,rgba(245,179,1,.8),transparent 70%),radial-gradient(ellipse 42% 30% at 76% 26%,rgba(126,226,184,.7),transparent 70%),radial-gradient(ellipse 40% 30% at 24% 78%,rgba(14,165,164,.65),transparent 70%);filter:blur(5px);animation:aiAuroraSpin 11s linear infinite;z-index:0}
@keyframes aiAuroraSpin{to{transform:rotate(360deg)}}
.ai-orb::after{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(ellipse at 32% 22%,rgba(255,255,255,.5),transparent 55%);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.45);z-index:1;pointer-events:none}
.ai-orb .noise,.ai-orb .grain{display:none}
.ai-smile{display:none!important}
.ai-orb .eyes{z-index:10;animation:aiLook 6.5s ease-in-out infinite}
@keyframes aiLook{0%,100%{transform:translate(0,-3px)}25%{transform:translate(2.5px,-4px)}55%{transform:translate(-2.5px,-2px)}}
.ai-orb .eye{width:8px;height:13px;background:#fff;box-shadow:0 1px 3px rgba(2,24,16,.45)}
.ai-chat-header .ai-orb .eye{width:4.5px;height:7px}
.ai-fab-icon::after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid rgba(245,179,1,.75);animation:aiHalo 3.2s ease-out infinite;pointer-events:none}
@keyframes aiHalo{0%{transform:scale(.88);opacity:.75}70%,100%{transform:scale(1.28);opacity:0}}
.ai-orb.listening{box-shadow:0 0 0 2px rgba(245,179,1,.8),0 0 26px 8px rgba(245,179,1,.45)!important}
@media(prefers-reduced-motion:reduce){.ai-orb::before,.ai-orb .eyes,.ai-fab-icon::after{animation:none!important}}

/* ===== Orb perfectly circular: no square halo corners, filled green dot ===== */
.ai-fab,.ai-fab-icon{background:transparent!important;box-shadow:none!important}
.ai-fab-icon{border-radius:50%!important}
#aiFab .ai-orb:not(:has(.st-fab-wear)){overflow:hidden!important;clip-path:circle(50% at 50% 50%);border-radius:50%!important}
.ai-orb::before{inset:0!important;border-radius:50%!important}
.ai-fab-ring,.ai-fab-icon::after,.ai-spark{border-radius:50%!important}
.ai-fab-dot,.ai-chat-header .ai-online{width:16px!important;height:16px!important;background:radial-gradient(circle at 38% 34%,#86ffb0 0%,#22e065 45%,#12b84a 100%)!important;border:2px solid #ffffff!important;box-shadow:0 0 8px 3px rgba(34,224,101,.9),0 0 18px 7px rgba(34,224,101,.5)!important}
@media(prefers-reduced-motion:reduce){.ai-fab-dot,.ai-chat-header .ai-online{animation:none!important}}
`;

  var HTML = `<!-- ===== AI Chat Widget ===== -->
<div class="ai-fab" id="aiFab" onclick="toggleAiChat()">
  <button class="ai-fab-icon" aria-label="مساعدك الذكي">
    <span class="ai-fab-ring" aria-hidden="true"></span>
    <div class="ai-orb" role="img" aria-label="مساعد مركز الطحان">
      <svg class="noise" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><filter id="aiFabNoise"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#aiFabNoise)"/></svg>
      <svg class="grain" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><filter id="aiFabGrain"><feTurbulence type="fractalNoise" baseFrequency="3.2" numOctaves="1" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#aiFabGrain)"/></svg>
      <span class="shine"></span><span class="shadow"></span>
      <span class="eyes" aria-hidden="true"><span class="eye"></span><span class="eye r"></span></span>
    </div><span class="ai-spark" aria-hidden="true"></span>
    <span class="ai-fab-dot" aria-hidden="true"></span>
    <span class="ai-fab-badge" id="aiBadge" aria-hidden="true">1</span>
  </button>
  <span class="ai-fab-label">تحدث معي 👋</span>
  <span class="ai-peek" id="aiPeek" aria-hidden="true"></span>
</div>
<div class="ai-chat-wrap" id="aiChatWrap" role="dialog" aria-label="محادثة مع المساعد">
  <div class="ai-chat-header">
    <div class="ai-avatar"><div class="ai-orb" role="img" aria-label="مساعد مركز الطحان"><svg class="noise" viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg"><filter id="aiHdrNoise"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#aiHdrNoise)"/></svg><svg class="grain" viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg"><filter id="aiHdrGrain"><feTurbulence type="fractalNoise" baseFrequency="3.2" numOctaves="1" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#aiHdrGrain)"/></svg><span class="shine"></span><span class="shadow"></span><span class="eyes" aria-hidden="true"><span class="eye"></span><span class="eye r"></span></span></div><span class="ai-online" aria-hidden="true"></span></div>
    <div class="ai-info">
      <div class="ai-name">مساعد مركز الطحان</div>
      <div class="ai-status" id="aiStatus">متصل — يجيب فوراً</div>
    </div>
    <button class="ai-chat-voice" id="aiVoiceBtn" onclick="toggleAiSpeech()" aria-label="تشغيل الصوت" title="قراءة الردود صوتياً">🔊</button>
    <button class="ai-chat-close" onclick="toggleAiChat()" aria-label="إغلاق">✕</button>
  </div>
  <div class="ai-chat-messages" id="aiMessages">
    <div class="ai-msg bot"><div class="ai-msg-av">🤖</div><div class="ai-bub"><p>أهلاً! أنا هنا لمساعدتك.</p><p>اسألني عن التخصصات، المعدلات، الجامعات، المفاضلة، أو أي شيء يخص مسارك الجامعي.</p>
    <div class="ai-quick" id="aiQuick">
      <button class="ai-quick-btn" onclick="quickAsk('كيف اعرف تخصصي الجامعي')">كيف اعرف تخصصي الجامعي؟</button>
      <button class="ai-quick-btn" onclick="quickAsk('أين أجد الدورات المجانية المتاحة؟')">أين أجد الدورات المجانية المتاحة؟</button>
      <button class="ai-quick-btn" onclick="quickAsk('حاسبة المفاضلة 2026')">حاسبة المفاضلة 2026</button>
      <button class="ai-quick-btn" onclick="quickAsk('الجامعة الافتراضية')">الجامعة الافتراضية</button>
    </div>
    </div></div>
  </div>
  <div class="ai-rec-bar" id="aiRecBar">
    <span class="ai-rec-dot" aria-hidden="true"></span>
    <span class="ai-rec-time" id="aiRecTime" aria-hidden="true">0:00</span>
    <span class="ai-rec-wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span>
    <span class="ai-rec-hint" id="aiRecHint" role="status" aria-live="polite"></span>
    <span class="ai-rec-actions" id="aiRecActions">
      <button type="button" class="ai-rec-cancel" id="aiRecCancel">🗑 إلغاء</button>
      <button type="button" class="ai-rec-send" id="aiRecSend">إرسال ➤</button>
    </span>
  </div>
  <div class="ai-chat-input">
    <input type="text" id="aiInput" placeholder="اكتب سؤالك هنا..." autocomplete="off" aria-label="رسالتك">
    <span class="ai-rec-lock" id="aiRecLock" aria-hidden="true">🔓</span>
    <button type="button" class="ai-mic-btn" id="aiMicBtn" aria-label="إدخال صوتي" title="اضغط مطوّلاً وتحدّث، أو كبسة قصيرة">🎤</button>
    <button class="ai-send-btn" id="aiSendBtn" onclick="sendAiMsg()" aria-label="إرسال">➤</button>
  </div>
</div>`;

  function safeCloseMobileNav() {
    if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
  }

  function injectStyles() {
    if (document.getElementById('aiWidgetStyles')) return;
    var st = document.createElement('style');
    st.id = 'aiWidgetStyles';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function buildDom() {
    if (document.getElementById('aiFab')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = HTML;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  var API_URL = (function () { var h = location.hostname; if (h === 'localhost' || h === '127.0.0.1' || h === '::1') return 'https://altahhan.vercel.app/api/ai-chat'; return '/api/ai-chat'; })();
  var PROFILE_KEY = 'tahan_student_profile';
  var DEVICE_KEY = 'tahan_device';

  function esc(s) { var d = document.createElement('div'); d.textContent = (s == null ? '' : String(s)); return d.innerHTML; }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }
  // Resolve a link found in an assistant reply to a safe, clickable href.
  // Site pages stay on the current origin (so a preview stays a preview);
  // external links open in a new tab. Anything unsafe returns null.
  function safeHref(raw) {
    var s = String(raw == null ? '' : raw).trim().replace(/^<|>$/g, '');
    if (!s) return null;
    if (/^#[A-Za-z0-9\-_]+$/.test(s)) return { href: s, ext: false };
    if (/^(tel:\+?[0-9\s\-]+|mailto:[^\s@]+@[^\s@]+)$/i.test(s)) return { href: s.replace(/\s+/g, ''), ext: false };
    if (/^(javascript|data|vbscript|file):/i.test(s)) return null;
    // Relative site page, e.g. calculator.html, /atlas.html#guide, ./faq.html
    var rel = s.replace(/^\.\//, '').replace(/^\//, '');
    if (/^[a-z0-9][a-z0-9\-]*\.html([?#][^\s]*)?$/i.test(rel)) {
      if (/^(admin|push-broadcast)/i.test(rel)) return null;
      return { href: rel, ext: false };
    }
    var urlText = s;
    if (/^\/\//.test(urlText)) urlText = 'https:' + urlText;
    else if (/^(www\.|wa\.me\/|whatsapp\.com\/|t\.me\/|altahhan\.vercel\.app(\/|$)|altahhanpush\.web\.app(\/|$))/i.test(urlText)) urlText = 'https://' + urlText;
    if (!/^https?:\/\//i.test(urlText)) return null;
    var u;
    try { u = new URL(urlText); } catch (e) { return null; }
    var host = (u.hostname || '').toLowerCase();
    if (host === 'altahhan.vercel.app' || host === 'www.altahhan.vercel.app' || host === location.hostname.toLowerCase()) {
      var path = u.pathname.replace(/^\//, '');
      if (!path) path = 'index.html';
      if (/^(admin|push-broadcast)/i.test(path)) return null;
      return { href: path + u.search + u.hash, ext: false };
    }
    /* روابط خارجية مسموحة فقط لقنوات المركز وواتساب وتيليغرام والموقع نفسه،
       حتى لا يتحول رد المساعد إلى رابط تصيّد. */
    var allowedExt = ['wa.me','api.whatsapp.com','whatsapp.com','www.whatsapp.com','t.me','telegram.me','altahhanpush.web.app'];
    if (allowedExt.indexOf(host) === -1) return null;
    return { href: u.href, ext: true };
  }
  function linkHtml(label, raw) {
    var r = safeHref(raw);
    if (!r) return esc(label);
    return '<a class="ai-link ' + (r.ext ? 'ai-link-ext' : 'ai-link-int') + '" href="' + escAttr(r.href) + '"' +
      (r.ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + '</a>';
  }
  // Render reply text with clickable links: markdown [label](url), bare URLs,
  // known bare domains, and bare site-page names. Everything else is escaped.
  function renderRichText(text) {
    var s = String(text == null ? '' : text);
    var re = /\[([^\]]+)\]\(([^()\s]+(?:\([^()]*\))?[^()\s]*)(?:\s+"[^"]*")?\)|(https?:\/\/[^\s<>\]\)"']+)|((?:www\.|wa\.me\/|whatsapp\.com\/|t\.me\/|altahhan\.vercel\.app\/|altahhanpush\.web\.app\/)[^\s<>\]\)"']*)|(tel:\+?[0-9\-]+)|\b([a-z][a-z0-9\-]*\.html(?:[?#][^\s<>\]\)"']*)?)/gi;
    var out = '', last = 0, m;
    while ((m = re.exec(s)) !== null) {
      var full = m[0], label, raw, trail = '';
      if (m[1] != null) { label = m[1]; raw = m[2]; }
      else {
        raw = full;
        // Keep sentence punctuation outside the link.
        var tm = raw.match(/[.,;:!?؟،؛]+$/);
        if (tm) { trail = tm[0]; raw = raw.slice(0, raw.length - trail.length); }
        label = raw.replace(/^https?:\/\/(www\.)?/i, '');
      }
      out += esc(s.slice(last, m.index));
      out += linkHtml(label, raw) + esc(trail);
      last = m.index + full.length;
    }
    out += esc(s.slice(last));
    return out;
  }
  function randId() { try { if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID(); } catch (e) { } var s = ''; var cs = 'abcdef0123456789'; for (var i = 0; i < 32; i++) s += cs.charAt(Math.floor(Math.random() * cs.length)); return s; }
  function deviceId() { var d = localStorage.getItem(DEVICE_KEY); if (!d) { d = randId(); localStorage.setItem(DEVICE_KEY, d); } return d; }
  function loadProfile() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}; } catch (e) { return {}; } }
  function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) { } }

  var aiNudged = false;
  function aiTriggerNudge() {
    if (aiNudged) return; aiNudged = true;
    var w = document.getElementById('aiChatWrap');
    if (w && w.classList.contains('open')) return;
    var fab = document.getElementById('aiFab');
    if (!fab) return;
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { }
    fab.classList.remove('nudge'); void fab.offsetWidth; fab.classList.add('nudge');
    setTimeout(function () { fab.classList.remove('nudge'); }, 1200);
  }
  var aiIdleTimer = setTimeout(aiTriggerNudge, 2600);
  ['pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'].forEach(function (ev) {
    addEventListener(ev, function () { clearTimeout(aiIdleTimer); aiIdleTimer = null; }, { once: true });
  });


  var aiAudio = null;
  function aiTone(freq, delay, dur, gain) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!aiAudio) aiAudio = new AC();
      if (aiAudio.state === 'suspended') aiAudio.resume();
      var t = aiAudio.currentTime + (delay || 0);
      var o = aiAudio.createOscillator(), g = aiAudio.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.035, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.16));
      o.connect(g); g.connect(aiAudio.destination);
      o.start(t); o.stop(t + (dur || 0.16) + 0.03);
    } catch (e) { }
  }
  function aiSound(kind) {
    if (kind === 'open') { aiTone(659, 0, 0.14); aiTone(988, 0.09, 0.2); }
    else if (kind === 'close') { aiTone(988, 0, 0.12); aiTone(659, 0.08, 0.18); }
    else if (kind === 'send') { aiTone(880, 0, 0.1, 0.028); }
    else if (kind === 'reply') { aiTone(784, 0, 0.14, 0.03); aiTone(1175, 0.1, 0.22, 0.03); }
  }
  function aiSetStatus(txt) { var el = document.getElementById('aiStatus'); if (el) el.textContent = txt; }

  // Gentle rotating greeting bubble: a hook that never blocks the page.
  var PEEK = ['اسألني عن تخصصك 🎓', 'حاسبة المفاضلة جاهزة 🧮', 'وين بدك تروح اليوم؟', 'عندي روابط بتفيدك 🔗'];
  var peekIdx = 0, peekCount = 0, peekTimer = null, peekHide = null;
  function peekStop() {
    if (peekTimer) { clearTimeout(peekTimer); peekTimer = null; }
    if (peekHide) { clearTimeout(peekHide); peekHide = null; }
    var el = document.getElementById('aiPeek'); if (el) el.classList.remove('show');
  }
  function peekCycle() {
    var w = document.getElementById('aiChatWrap');
    if (peekCount >= 4 || (w && w.classList.contains('open'))) return;
    var el = document.getElementById('aiPeek'); if (!el) return;
    el.textContent = PEEK[peekIdx % PEEK.length]; peekIdx++; peekCount++;
    el.classList.add('show');
    peekHide = setTimeout(function () {
      el.classList.remove('show');
      peekTimer = setTimeout(peekCycle, 26000);
    }, 4600);
  }
  setTimeout(peekCycle, 3600);

  // Eyes follow the pointer a little: alive, but calm.
  (function () {
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { }
    var raf = null;
    addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var fab = document.getElementById('aiFab'); if (!fab) return;
        var eyes = fab.querySelector('.eyes'); if (!eyes) return;
        var r = fab.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        var m = Math.min(3.2, d / 60);
        eyes.style.transform = 'translate(' + (dx / d * m).toFixed(1) + 'px,' + (-3 + dy / d * m).toFixed(1) + 'px)';
      });
    }, { passive: true });
  })();

  window.quickAsk = function (q) { document.getElementById('aiInput').value = q; sendAiMsg(); document.getElementById('aiQuick').style.display = 'none'; };
  var hist = [], busy = false;
  window.toggleAiChat = function () {
    if (typeof fabSuppressUntil !== 'undefined' && Date.now() < fabSuppressUntil) return;
    var w = document.getElementById('aiChatWrap'); if (!w) return;
    w.classList.toggle('open');
    var fabEl = document.getElementById('aiFab');
    if (fabEl) fabEl.classList.toggle('open', w.classList.contains('open'));
    aiSound(w.classList.contains('open') ? 'open' : 'close');
    if (!w.classList.contains('open') && typeof cancelVoiceSession === 'function') cancelVoiceSession(false);
    if (w.classList.contains('open')) {
      peekStop();
      if (typeof positionChatNearFab === 'function') requestAnimationFrame(positionChatNearFab);
      document.getElementById('aiInput').focus(); safeCloseMobileNav();
      var b = document.getElementById('aiBadge'); if (b) b.classList.remove('show');
    }
  };

  var FIELD_LABEL = { stage: 'المرحلة', certType: 'الفرع', grade: 'المعدل', gov: 'المحافظة', university: 'الجامعة', major: 'التخصص', interests: 'الاهتمامات', goalCareer: 'الهدف المهني', languages: 'اللغات' };
  var QUICK = {
    MAJOR_SELECTION: [{ t: 'اقترح لي تخصصات تناسب معدلي', q: 'اقترح لي تخصصات مناسبة لمعدلي' }, { t: 'شو المطلوب بسوق العمل؟', q: 'ما هي التخصصات المطلوبة في سوق العمل' }],
    UNIVERSITY: [{ t: 'كيف سجل بالجامعة؟', q: 'كيف أقدم على الجامعة' }, { t: 'الجامعة الافتراضية', q: 'عطيني تفاصيل الجامعة الافتراضية' }],
    ADMISSION_AND_PREFERENCE: [{ t: 'الحد الأدنى لتخصص', q: 'ما هو الحد الأدنى للهندسة المعلوماتية في دمشق؟' }, { t: 'الموازي', q: 'ما الفرق بين القبول العام والموازي؟' }],
    SCHOLARSHIP: [{ t: 'منح للدراسات العليا', q: 'وين في منح للدراسات العليا' }, { t: 'منح خارج سوريا', q: 'منح للدراسة خارج سوريا' }],
    VIRTUAL_U: [{ t: 'برامج البكالوريوس', q: 'برامج البكالوريوس بالجامعة الافتراضية' }, { t: 'أجور الجامعة الافتراضية', q: 'أجور التعلم بالجامعة الافتراضية' }],
    OPEN_EDU: [{ t: 'كيف سجل بالتعليم المفتوح؟', q: 'كيف سجل بالتعليم المفتوح' }, { t: 'التخصصات المتاحة', q: 'التخصصات المتاحة بالتعليم المفتوح' }],
    FREE_COURSES: [{ t: 'دورات بشهادات معتمدة', q: 'دورات مجانية بشهادات معتمدة' }, { t: 'دورات برمجة مجانية', q: 'وين في دورات برمجة مجانية' }],
    ENGLISH: [{ t: 'التحضير لـ IELTS', q: 'كيف أتحضر لاختبار IELTS' }, { t: 'شهادة EF SET', q: 'ما هي شهادة EF SET' }],
    NEWS: [{ t: 'أرقام مفاضلة 2026', q: 'كم عدد بيانات مفاضلة 2026 المنشورة بالموقع؟' }, { t: 'مستجدات الجامعات', q: 'آخر مستجدات الجامعات السورية' }],
    STUDY_HELP: [{ t: 'تنظيم وقت المذاكرة', q: 'كيف أنظم وقت المذاكرة' }, { t: 'التحضير للبكالوريا', q: 'أفضل طريقة للتحضير للبكالوريا' }],
    GUIDE_QUIZ: [{ t: 'وين ألاقي اختبار البوصلة؟', q: 'وين ألاقي اختبار البوصلة' }, { t: 'كيف أوجه ميولي؟', q: 'كيف أوجه اختيار التخصص حسب ميولي' }],
    CALCULATOR: [{ t: 'الحد الأدنى لتخصص', q: 'ما هو الحد الأدنى للهندسة المعلوماتية في دمشق؟' }, { t: 'شو يناسب معدلي؟', q: 'عندي معدلي 85 علمي، شو التخصصات اللي تناسبني؟' }],
    FREE_REGISTRATION: [{ t: 'سجّل تاسع حرة', q: 'بدي سجل تاسع حرة' }, { t: 'سجّل بكالوريا حرة', q: 'بدي سجل بكالوريا حرة' }],
    CONTACT: [{ t: 'رقم واتساب المركز', q: 'رقم واتساب مركز الطحان' }, { t: 'أوقات الدوام', q: 'أوقات دوام مركز الطحان' }],
    PROFILE: [{ t: 'أضف معدلك', q: 'معدلي 1900' }, { t: 'أضف اهتماماتك', q: 'بفكر أدرس هندسة' }],
    THANKS: [{ t: 'عندي سؤال ثاني', q: 'عندي سؤال ثاني' }, { t: 'ساعدني بالتخصص', q: 'ساعدني باختيار التخصص' }],
    GREETING: [{ t: 'كيف أختار تخصصي؟', q: 'كيف اعرف تخصصي الجامعي' }, { t: 'حاسبة المفاضلة', q: 'ما هو الحد الأدنى للهندسة المعلوماتية في دمشق؟' }],
    TECHNICAL_INSTITUTES: [{ t: 'المعاهد التقانية الجديدة', q: 'شو أخبار المعاهد التقانية الجديدة 2026؟' }, { t: 'رسوم المعاهد التقانية', q: 'شو رسوم المعاهد التقانية؟' }],
    FAQ: [{ t: 'الوثائق المطلوبة للتقديم', q: 'شو الوثائق المطلوبة للتقديم الجامعي؟' }, { t: 'شنو الأسئلة الشائعة؟', q: 'شنو الأسئلة الشائعة؟' }]
  };
  function quickFor(intent) { return QUICK[intent] || [{ t: 'الدورات المجانية', q: 'أين أجد الدورات المجانية المتاحة؟' }, { t: 'الأسئلة الشائعة', q: 'شنو الأسئلة الشائعة؟' }]; }
  function renderQuick(intent) {
    var box = document.getElementById('aiQuick'); if (!box) return;
    box.innerHTML = '';
    quickFor(intent).slice(0, 2).forEach(function (item, qi) {
      var b = document.createElement('button'); b.className = 'ai-quick-btn'; b.textContent = item.t; b.style.animationDelay = (0.1 + qi * 0.12) + 's';
      b.onclick = function () { quickAsk(item.q); };
      box.appendChild(b);
    });
    box.style.display = '';
  }

  function doSend(txt) {
    if (busy) return;
    appendMsg('user', txt); aiSound('send'); aiSetStatus('عم فكّر…');
    busy = true; document.getElementById('aiSendBtn').disabled = true;
    var typ = showTyping();
    fetchAPI(txt).then(function (d) {
      removeTyping(typ); busy = false; document.getElementById('aiSendBtn').disabled = false;
      var note = !!(d.profileProposal && d.profileProposal.length);
      if (d.profile) { saveProfile(d.profile); }
      appendMsg('bot', d.reply, { sources: d.sources || [], note: note, fields: d.profileProposal || [], answer: true }); aiSound('reply'); aiSetStatus('متصل — يجيب فوراً');
      speak(d.reply);
      hist = hist.concat([{ role: 'user', text: txt }, { role: 'assistant', text: d.reply }]).slice(-20);
      if (d.intent) renderQuick(d.intent);
      document.getElementById('aiInput').focus();
    }).catch(function (e) { removeTyping(typ); busy = false; document.getElementById('aiSendBtn').disabled = false; appendMsg('bot', 'تعذّر الرد الآن، حاول بعد قليل.', { answer: true }); aiSetStatus('متصل — يجيب فوراً'); console.error(e); document.getElementById('aiInput').focus(); });
  }
  window.sendAiMsg = function () {
    var inp = document.getElementById('aiInput'), txt = inp.value.trim();
    if (!txt || busy) return; inp.value = ''; if (typeof cancelVoiceSession === 'function' && V.state === 'preview') { V.session++; endVoiceUi(false); } doSend(txt);
  };

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var speechOn = false;
  speechOn = true; try { speechOn = localStorage.getItem('tahan_ai_voice') !== '0'; } catch (e) { }
  var voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }
  function pickArVoice() {
    if (!voices.length) loadVoices();
    var ar = (voices || []).filter(function (v) { return /^ar/i.test(v.lang || ''); });
    for (var i = 0; i < ar.length; i++) { if (/ar[-_]SA/i.test(ar[i].lang || '')) return ar[i]; }
    return ar[0] || null;
  }
  function setOrbState(cls, on) { var orbs = document.querySelectorAll('.ai-orb'); for (var i = 0; i < orbs.length; i++) { orbs[i].classList[on ? 'add' : 'remove'](cls); } }
  function speak(text) {
    if (!speechOn || !window.speechSynthesis || !text) return;
    try {
      speechSynthesis.cancel();
      var clean = String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#*_`>]/g, '').replace(/\s+/g, ' ').trim();
      if (!clean) return;
      var u = new SpeechSynthesisUtterance(clean.slice(0, 1200));
      var v = pickArVoice(); if (v) { u.voice = v; }
      u.lang = (v && v.lang) || 'ar';
      u.rate = 1; u.pitch = 1;
      u.onstart = function () { setOrbState('speaking', true); };
      u.onend = function () { setOrbState('speaking', false); };
      u.onerror = function () { setOrbState('speaking', false); };
      speechSynthesis.speak(u);
    } catch (e) { }
  }
  function syncVoiceBtn() {
    var b = document.getElementById('aiVoiceBtn'); if (!b) return;
    b.classList.toggle('on', speechOn);
    b.textContent = speechOn ? '🔊' : '🔈';
    b.title = speechOn ? 'الصوت شغال — اضغط للإيقاف' : 'الصوت متوقف — اضغط للتشغيل';
    b.setAttribute('aria-label', speechOn ? 'إيقاف الصوت' : 'تشغيل الصوت');
  }
  window.toggleAiSpeech = function () {
    speechOn = !speechOn;
    try { localStorage.setItem('tahan_ai_voice', speechOn ? '1' : '0'); } catch (e) { }
    syncVoiceBtn();
    if (!speechOn && window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { } setOrbState('speaking', false); }
  };

  /* ===== WhatsApp-style voice: hold to talk, slide up to lock, slide right to cancel =====
     The spoken words are transcribed to text, shown as the student's own
     message, and sent to the assistant. A short tap keeps the old behaviour. */
  var recog = null, listening = false;
  var HOLD_MS = 350, LOCK_DY = -64, CANCEL_DX = 72, MAX_REC_MS = 5 * 60 * 1000;
  var V = { state: 'idle', mode: null, session: 0, startAt: 0, timer: null, base: '', final: '', interim: '',
            stopping: null, fatal: false, started: false, pressAt: 0, sx: 0, sy: 0, drag: null, suppressClick: false, lang: 'ar-SY', lastError: '', gotResult: false, quickEnds: 0 };
  function micEl() { return document.getElementById('aiMicBtn'); }
  function syncMicBtn() { var b = micEl(); if (b) b.classList.toggle('listening', listening); }
  function vibrate(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } }
  function fmtTime(ms) { var t = Math.floor(ms / 1000); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }
  function voiceText() { return (V.base + ' ' + V.final + ' ' + V.interim).replace(/\s+/g, ' ').trim(); }
  function setHint(txt, danger) {
    var h = document.getElementById('aiRecHint'); if (!h) return;
    h.textContent = txt; h.classList.toggle('danger', !!danger);
  }
  function showRecBar(show, preview) {
    var bar = document.getElementById('aiRecBar'); if (!bar) return;
    bar.classList.toggle('show', !!show);
    bar.classList.toggle('preview', !!preview);
  }
  function showRecActions(show) {
    var a = document.getElementById('aiRecActions'); if (a) a.classList.toggle('show', !!show);
  }
  function showLock(show, armed) {
    var l = document.getElementById('aiRecLock'); if (!l) return;
    l.classList.toggle('show', !!show);
    l.classList.toggle('armed', !!armed);
    l.textContent = armed ? '🔒' : '🔓';
  }
  function resetMicTransform() {
    var b = micEl(); if (!b) return;
    b.style.transition = 'transform .3s cubic-bezier(.2,1.5,.3,1)';
    b.style.transform = '';
    b.classList.remove('holding', 'will-cancel');
  }
  function tickTimer() {
    var el = document.getElementById('aiRecTime');
    var ms = Date.now() - V.startAt;
    if (el) el.textContent = fmtTime(ms);
    if (ms >= MAX_REC_MS && V.state === 'recording') finishToPreview();
  }
  function startTimer() { stopTimer(); V.startAt = Date.now(); tickTimer(); V.timer = setInterval(tickTimer, 250); }
  function stopTimer() { if (V.timer) { clearInterval(V.timer); V.timer = null; } }
  function updateInputFromVoice() {
    var inp = document.getElementById('aiInput');
    if (inp) inp.value = voiceText();
  }
  function endVoiceUi(clearInput) {
    V.state = 'idle'; V.mode = null; V.stopping = null; V.drag = null; V.started = false;
    listening = false; syncMicBtn(); setOrbState('listening', false);
    stopTimer(); showRecBar(false); showRecActions(false); showLock(false);
    resetMicTransform();
    var b = micEl(); if (b) b.classList.remove('locked');
    if (clearInput) { var inp = document.getElementById('aiInput'); if (inp) inp.value = ''; }
    V.base = ''; V.final = ''; V.interim = '';
  }
  function cancelVoiceSession(announce) {
    if (V.state === 'idle') return;
    V.session++; V.stopping = 'cancel';
    if (recog) { try { recog.abort(); } catch (e) { } recog = null; }
    endVoiceUi(true);
    aiTone(392, 0, 0.14, 0.025); vibrate(25);
    if (announce) { aiSetStatus('تم إلغاء التسجيل'); setTimeout(function () { aiSetStatus('متصل — يجيب فوراً'); }, 1600); }
  }
  function sendVoiceText() {
    var txt = voiceText() || (document.getElementById('aiInput') || {}).value || '';
    txt = String(txt).trim();
    endVoiceUi(true);
    if (!txt) {
      var why = V.lastError === 'network'
        ? 'ما سمعت شي واضح — خدمة تحويل الصوت تحتاج إنترنت شغال. تأكد من الاتصال، واضغط المايك واحكي بعد ما يطلع «عم بسمعك»، أو اكتب سؤالك.'
        : 'ما سمعت شي واضح. اضغط المايك ضغطة طويلة، واستنى يطلع «عم بسمعك»، واحكي قريب من الهاتف، وبعدين اتركه واضغط إرسال. أو اكتب سؤالك.';
      appendMsg('bot', why); return;
    }
    if (!busy) doSend(txt); /* appears as the student's message, assistant analyses and replies */
  }
  function finishToPreview() {
    if (V.state !== 'recording') return;
    V.state = 'preview'; V.stopping = 'preview';
    listening = false; syncMicBtn(); setOrbState('listening', false);
    stopTimer(); showLock(false); resetMicTransform();
    var b = micEl(); if (b) b.classList.remove('locked');
    showRecBar(true, true); showRecActions(true);
    setHint(voiceText() ? 'جاهز — إرسال أو إلغاء' : (V.started ? 'عم بسمع آخر كلماتك…' : 'ما لحقنا نسمع — إلغاء وجرّب مرة تانية'));
    if (recog) { try { recog.stop(); } catch (e) { } }
    vibrate(15);
  }
  function requestMicPerm() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) return Promise.resolve(true);
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { }
      return true;
    }).catch(function () { return false; });
  }
  function beginRecog(session) {
    if (session !== V.session || V.state !== 'recording') return;
    recog = new SR();
    /* continuous=true is broken on Android Chrome (ends with no results);
       single-shot + restart on end (below) captures long speech reliably. */
    recog.lang = V.lang; recog.interimResults = true; recog.continuous = false; recog.maxAlternatives = 1;
    recog.onstart = function () {
      if (session !== V.session) return;
      V.started = true;
      if (V.state === 'recording' && !voiceText()) setHint(V.mode === 'hold' ? 'عم بسمعك الآن — احكي… اسحب لفوق للتثبيت 🔒 أو لليمين للإلغاء 🗑' : 'عم بسمعك الآن — احكي… اضغط المايك للإرسال');
    };
    recog.onresult = function (e) {
      if (session !== V.session) return;
      var fin = '', inter = '';
      for (var i = 0; i < e.results.length; i++) {
        if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' ';
        else inter += e.results[i][0].transcript;
      }
      V.final = fin; V.interim = inter;
      if (fin || inter) { V.gotResult = true; V.quickEnds = 0; }
      updateInputFromVoice();
      if (V.state === 'preview') setHint(voiceText() ? 'جاهز — إرسال أو إلغاء' : 'ما سمعت شي — إلغاء وجرّب مرة تانية');
    };
    recog.onerror = function (e) {
      if (session !== V.session) return;
      var err = e && e.error;
      V.lastError = err || '';
      if (err === 'language-not-supported' && V.lang !== 'ar-SA') { V.lang = 'ar-SA'; return; /* onend restarts */ }
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        V.fatal = true; cancelVoiceSession(false);
        appendMsg('bot', 'تم رفض إذن الميكروفون. اضغط على أيقونة القفل 🔒 بجانب عنوان الموقع واسمح بالميكروفون، ثم أعد المحاولة.');
      } else if (err === 'audio-capture') {
        V.fatal = true; cancelVoiceSession(false);
        appendMsg('bot', 'تعذّر الوصول للميكروفون. تأكد إنه شغال وجرّب مرة تانية.');
      } else if (err === 'network' && !voiceText() && V.state === 'recording') {
        /* keep trying via onend restart; speech service hiccups are common */
      }
      /* no-speech / aborted: onend decides (restart while recording) */
    };
    recog.onend = function () {
      if (session !== V.session) return;
      recog = null;
      if (V.stopping === 'send') { sendVoiceText(); return; }
      if (V.stopping === 'cancel') return;
      if (V.state === 'preview') {
        if (!voiceText()) setHint('ما سمعت شي — إلغاء وجرّب مرة تانية');
        return;
      }
      if (V.state === 'recording' && !V.fatal) {
        /* Long voice: the browser ends recognition in chunks — restart and keep the text. */
        V.base = (V.base + ' ' + (V.final || V.interim)).replace(/\s+/g, ' ').trim();
        V.final = ''; V.interim = '';
        V.quickEnds = V.gotResult ? 0 : V.quickEnds + 1;
        setTimeout(function () {
          if (session === V.session && V.state === 'recording' && !V.stopping) {
            try { beginRecog(session); } catch (e) { setTimeout(function () { try { beginRecog(session); } catch (e2) { } }, 600); }
          }
        }, V.quickEnds > 3 ? 450 : 140);
      }
    };
    recog.start();
  }
  function startVoiceSession(mode) {
    if (!SR) { appendMsg('bot', 'الإدخال الصوتي غير مدعوم في متصفحك. استخدم Chrome أو Edge، أو اكتب سؤالك.'); return false; }
    if (busy) return false;
    V.session++; var session = V.session;
    V.state = 'recording'; V.mode = mode; V.stopping = null; V.fatal = false; V.started = false;
    V.base = ''; V.final = ''; V.interim = ''; V.drag = null;
    listening = true; syncMicBtn(); setOrbState('listening', true);
    var inp = document.getElementById('aiInput'); if (inp) inp.value = '';
    showRecBar(true, false); startTimer();
    setHint(mode === 'hold' ? 'عم بسمعك… اسحب لفوق للتثبيت 🔒 أو لليمين للإلغاء 🗑' : 'عم بسمعك… اضغط المايك للإرسال');
    showRecActions(mode !== 'hold');
    aiTone(740, 0, 0.1, 0.022); vibrate(12);
    if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { } }
    V.lastError = ''; V.gotResult = false; V.quickEnds = 0;
    try { beginRecog(session); }
    catch (e) { cancelVoiceSession(false); appendMsg('bot', 'تعذّر تشغيل الميكروفون. حاول مرة أخرى.'); return false; }
    return true;
  }
  function lockVoice() {
    if (V.state !== 'recording' || V.mode === 'locked') return;
    V.mode = 'locked'; V.drag = null;
    var b = micEl(); if (b) b.classList.add('locked');
    resetMicTransform(); showLock(false); showRecActions(true);
    setHint('مثبّت 🔒 كمّل حكيك على راحتك، وبعدين إرسال أو إلغاء');
    aiTone(988, 0, 0.12, 0.03); aiTone(1319, 0.09, 0.16, 0.03); vibrate([15, 40, 15]);
  }
  function stopAndSend() {
    if (V.state === 'preview') {
      if (recog) { /* let the last words land before sending */
        V.stopping = 'send'; setHint('عم حوّل صوتك لكتابة…');
        var sess2 = V.session;
        try { recog.stop(); } catch (e) { sendVoiceText(); return; }
        setTimeout(function () { if (sess2 === V.session && V.stopping === 'send') sendVoiceText(); }, 1200);
        return;
      }
      sendVoiceText(); return;
    }
    if (V.state !== 'recording') return;
    V.stopping = 'send'; listening = false; syncMicBtn(); setOrbState('listening', false);
    stopTimer(); showLock(false); resetMicTransform();
    setHint('عم حوّل صوتك لكتابة…');
    if (recog) {
      var sess = V.session;
      try { recog.stop(); } catch (e) { sendVoiceText(); return; }
      setTimeout(function () { if (sess === V.session && V.stopping === 'send' && V.state === 'recording') sendVoiceText(); }, 1400);
    }
    else sendVoiceText();
  }
  window.toggleAiMic = function () {
    if (V.state === 'recording') { stopAndSend(); return; }
    if (V.state === 'preview') { cancelVoiceSession(true); return; }
    startVoiceSession('tap');
  };
  function initMicGestures() {
    var b = micEl(); if (!b || b.__aiGestures) return; b.__aiGestures = true;
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      V.suppressClick = true;
      try { b.setPointerCapture(e.pointerId); } catch (err) { }
      if (V.state === 'recording' && V.mode === 'tap') { stopAndSend(); return; }
      if (V.state !== 'idle') return;
      V.pressAt = Date.now(); V.sx = e.clientX; V.sy = e.clientY; V.drag = null;
      if (!startVoiceSession('hold')) return;
      b.classList.add('holding');
      b.style.transition = 'none';
      b.style.transform = 'scale(1.3)';
      showLock(true, false);
    });
    b.addEventListener('pointermove', function (e) {
      if (V.state !== 'recording' || V.mode !== 'hold') return;
      var dx = e.clientX - V.sx, dy = e.clientY - V.sy;
      var lockArm = dy < LOCK_DY, cancelArm = dx > CANCEL_DX;
      if (lockArm && (!cancelArm || -dy > dx)) { lockVoice(); return; }
      if (cancelArm && dx >= -dy) {
        V.drag = 'cancel';
        b.classList.add('will-cancel');
        setHint('اترك للإلغاء 🗑', true);
      } else {
        V.drag = null;
        b.classList.remove('will-cancel');
        setHint('عم بسمعك… اسحب لفوق للتثبيت 🔒 أو لليمين للإلغاء 🗑');
      }
      showLock(true, lockArm);
      var tx = Math.max(-10, Math.min(46, dx * 0.45));
      var ty = Math.max(-46, Math.min(10, dy * 0.45));
      b.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(1.35)';
    });
    function release(e, cancelled) {
      if (V.state !== 'recording' || (V.mode !== 'hold' && V.mode !== 'locked')) return;
      if (V.mode === 'locked') { resetMicTransform(); return; }
      var held = Date.now() - V.pressAt;
      if (!cancelled && V.drag === 'cancel') { cancelVoiceSession(true); return; }
      if (!cancelled && held < HOLD_MS) {
        /* Short tap: old behaviour — keep listening, tap again (or إرسال) to send. */
        V.mode = 'tap';
        resetMicTransform(); showLock(false); showRecActions(true);
        setHint('عم بسمعك… اضغط المايك للإرسال');
        return;
      }
      if (cancelled) { cancelVoiceSession(true); return; }
      finishToPreview(); /* released after a long hold: إرسال أو إلغاء */
    }
    b.addEventListener('pointerup', function (e) { release(e, false); });
    b.addEventListener('pointercancel', function (e) { release(e, true); });
    b.addEventListener('click', function (e) {
      if (V.suppressClick) { V.suppressClick = false; return; }
      if (e.detail === 0) window.toggleAiMic(); /* keyboard */
    });
    var send = document.getElementById('aiRecSend'), cancel = document.getElementById('aiRecCancel');
    if (send) send.addEventListener('click', function () { stopAndSend(); });
    if (cancel) cancel.addEventListener('click', function () { cancelVoiceSession(true); });
  }

  function fetchAPI(msg) {
    return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: msg, history: hist.slice(-10), profile: loadProfile(), device: deviceId() }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d.error) throw new Error(d.error); return d; });
  }
  /* ===== Reply scrolling: a new answer is shown from its FIRST line =====
     The chat used to jump to the very end of every reply, so a long answer
     arrived already scrolled past its beginning while it was being read
     aloud. Now the reply's top is brought into view; a short reply that
     fits on screen still settles at the bottom with its first line visible.
     If the student is scrolling/reading by hand, later parts never yank
     the view away from where they are reading. */
  var aiUserReading = false;   /* student scrolled the chat by hand */
  var aiScrollGuardBound = false;
  function aiReducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function aiNearBottom(box) {
    return box.scrollHeight - box.scrollTop - box.clientHeight < 90;
  }
  function aiBindScrollGuard(box) {
    if (aiScrollGuardBound || !box) return; aiScrollGuardBound = true;
    ['wheel', 'touchmove'].forEach(function (ev) {
      box.addEventListener(ev, function () {
        aiUserReading = true;
        /* scrolling back down to the end means they are following again */
        setTimeout(function () { if (aiNearBottom(box)) aiUserReading = false; }, 120);
      }, { passive: true });
    });
  }
  function aiScrollTo(box, top) {
    top = Math.max(0, top);
    try { box.scrollTo({ top: top, behavior: aiReducedMotion() ? 'auto' : 'smooth' }); }
    catch (e) { box.scrollTop = top; }
  }
  /* Show a freshly appended message from its first line. */
  function aiRevealFromStart(box, div) {
    var run = function () {
      var divTop = 0, node = div;
      while (node && node !== box) { divTop += node.offsetTop || 0; node = node.offsetParent; }
      if (node !== box) divTop = div.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      if (div.offsetHeight <= box.clientHeight - 20) {
        aiScrollTo(box, box.scrollHeight); /* whole reply fits: first line stays visible */
      } else {
        aiScrollTo(box, divTop - 10);      /* long reply: land on its first line */
      }
    };
    if (window.requestAnimationFrame) requestAnimationFrame(run); else run();
  }
  function appendMsg(role, text, extra) {
    var box = document.getElementById('aiMessages'), div = document.createElement('div');
    aiBindScrollGuard(box);
    var wasReading = aiUserReading && !aiNearBottom(box);
    div.className = 'ai-msg ' + role;
    var av = document.createElement('div'); av.className = 'ai-msg-av'; av.textContent = role === 'bot' ? '🤖' : '🙂'; div.appendChild(av);
    var bub = document.createElement('div'); bub.className = 'ai-bub';
    bub.innerHTML = renderRichText(text).replace(/\n/g, '<br>');
    div.appendChild(bub);
    if (extra && extra.note && role === 'bot') {
      var n = document.createElement('div'); n.className = 'ai-note';
      n.textContent = 'تم حفظ معلوماتك في ملفك: ' + ((extra.fields || []).map(function (f) { return FIELD_LABEL[f] || f; }).join('، '));
      bub.appendChild(n);
    }
    if (extra && extra.sources && extra.sources.length && role === 'bot') { renderSources(bub, extra.sources); }
    box.appendChild(div);
    if (role === 'user') {
      aiUserReading = false; /* they just asked: follow the conversation again */
      aiScrollTo(box, box.scrollHeight);
    } else if (extra && extra.answer) {
      aiUserReading = false;
      aiRevealFromStart(box, div); /* the answer starts at its first line */
    } else if (!wasReading) {
      aiRevealFromStart(box, div);
    }
    /* else: the student is reading further up — leave their place alone */
    return div;
  }
  function renderSources(msgDiv, sources) {
    var d = document.createElement('div'); d.className = 'ai-src';
    var items = sources.filter(function (s) { return s && s.label; });
    if (!items.length) return;
    d.innerHTML = 'المصادر: ' + items.map(function (s) {
      return s.url ? linkHtml(s.label, s.url) : esc(s.label);
    }).join(' · ');
    msgDiv.appendChild(d);
  }
  function showTyping() { var box = document.getElementById('aiMessages'), div = document.createElement('div'); aiBindScrollGuard(box); div.className = 'ai-typing'; div.innerHTML = '<div class="ai-msg-av">🤖</div><div class="dot-wrap"><span></span><span></span><span></span></div>'; box.appendChild(div); if (!aiUserReading || aiNearBottom(box)) aiScrollTo(box, box.scrollHeight); return div; }
  function removeTyping(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }


  /* ===== Draggable orb: drag anywhere, tap opens, position is remembered ===== */
  var fabSuppressUntil = 0;
  var FAB_POS_KEY = 'tahan_ai_fab_pos';
  function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function fabFractions(fab) {
    var r = fab.getBoundingClientRect();
    var mx = Math.max(1, window.innerWidth - r.width - 16);
    var my = Math.max(1, window.innerHeight - r.height - 16);
    return { fx: clampNum((r.left - 8) / mx, 0, 1), fy: clampNum((r.top - 8) / my, 0, 1) };
  }
  function applyFabFractions(fab, fx, fy) {
    var w = fab.offsetWidth || 60, h = fab.offsetHeight || 60;
    var left = 8 + clampNum(fx, 0, 1) * Math.max(0, window.innerWidth - w - 16);
    var top = 8 + clampNum(fy, 0, 1) * Math.max(0, window.innerHeight - h - 16);
    fab.style.setProperty('left', left + 'px', 'important');
    fab.style.setProperty('top', top + 'px', 'important');
    fab.style.setProperty('right', 'auto', 'important');
    fab.style.setProperty('bottom', 'auto', 'important');
    fab.classList.toggle('peek-left', left + w / 2 > window.innerWidth * 0.62);
    fab.classList.toggle('edge-right', left + w / 2 > window.innerWidth * 0.8);
  }
  function saveFabPos(fab) {
    try { localStorage.setItem(FAB_POS_KEY, JSON.stringify(fabFractions(fab))); } catch (e) { }
  }
  function positionChatNearFab() {
    var fab = document.getElementById('aiFab'), w = document.getElementById('aiChatWrap');
    if (!fab || !w || !w.classList.contains('open')) return;
    var r = fab.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    w.style.setProperty('max-height', (vh - 16) + 'px', 'important');
    var cw = Math.min(374, vw - 16);
    if (vw <= 620) { w.style.setProperty('left','8px','important'); w.style.setProperty('right','8px','important'); w.style.setProperty('width','auto','important'); cw = vw - 16; }
    else {
      w.style.setProperty('width', cw + 'px', 'important'); w.style.setProperty('right', 'auto', 'important');
      var left = (r.left + r.width / 2 > vw / 2) ? (r.right - cw) : r.left;
      w.style.setProperty('left', clampNum(left, 8, Math.max(8, vw - cw - 8)) + 'px', 'important');
    }
    var ch = w.offsetHeight || 420;
    var top = r.bottom + 10, above = false;
    if (top + ch > vh - 8) { top = r.top - ch - 10; above = true; }
    top = clampNum(top, 8, Math.max(8, vh - ch - 8));
    w.style.setProperty('top', top + 'px', 'important'); w.style.setProperty('bottom', 'auto', 'important');
    var wrapLeft = parseFloat(w.style.left) || 8;
    var ox = clampNum(r.left + r.width / 2 - wrapLeft, 24, Math.max(24, cw - 24));
    w.style.transformOrigin = ox + 'px ' + (above ? '100%' : '0%');
  }
  function initFabDrag() {
    var fab = document.getElementById('aiFab'); if (!fab || fab.__aiDrag) return; fab.__aiDrag = true;
    try {
      var saved = JSON.parse(localStorage.getItem(FAB_POS_KEY) || 'null');
      if (saved && isFinite(saved.fx) && isFinite(saved.fy)) applyFabFractions(fab, saved.fx, saved.fy);
    } catch (e) { }
    var D = { active: false, moved: false, sx: 0, sy: 0, ox: 0, oy: 0 };
    fab.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    fab.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      var r = fab.getBoundingClientRect();
      D.active = true; D.moved = false; D.sx = e.clientX; D.sy = e.clientY; D.ox = r.left; D.oy = r.top;
      try { fab.setPointerCapture(e.pointerId); } catch (err) { }
    });
    fab.addEventListener('pointermove', function (e) {
      if (!D.active) return;
      var dx = e.clientX - D.sx, dy = e.clientY - D.sy;
      if (!D.moved && Math.sqrt(dx * dx + dy * dy) < 6) return; /* still a tap */
      if (!D.moved) { D.moved = true; fab.classList.add('dragging'); peekStop(); vibrate(10); }
      e.preventDefault();
      var w = fab.offsetWidth || 60, h = fab.offsetHeight || 60;
      var left = clampNum(D.ox + dx, 8, Math.max(8, window.innerWidth - w - 8));
      var top = clampNum(D.oy + dy, 8, Math.max(8, window.innerHeight - h - 8));
      fab.style.setProperty('left', left + 'px', 'important');
      fab.style.setProperty('top', top + 'px', 'important');
      fab.style.setProperty('right', 'auto', 'important');
      fab.style.setProperty('bottom', 'auto', 'important');
      fab.classList.toggle('peek-left', left + w / 2 > window.innerWidth * 0.62);
      fab.classList.toggle('edge-right', left + w / 2 > window.innerWidth * 0.8);
      positionChatNearFab();
    });
    function endDrag() {
      if (!D.active) return;
      D.active = false;
      fab.classList.remove('dragging');
      if (D.moved) {
        fabSuppressUntil = Date.now() + 400; /* the drag must not open the chat */
        saveFabPos(fab);
        positionChatNearFab();
      }
      D.moved = false;
    }
    fab.addEventListener('pointerup', endDrag);
    fab.addEventListener('pointercancel', endDrag);
    fab.addEventListener('click', function (e) {
      if (Date.now() < fabSuppressUntil) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    var resizeRaf = null;
    window.addEventListener('resize', function () {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(function () {
        resizeRaf = null;
        var f = fabFractions(fab);
        applyFabFractions(fab, f.fx, f.fy);
        positionChatNearFab();
      });
    });
  }

  function init() {
    injectStyles();
    buildDom();
    syncVoiceBtn();
    syncMicBtn();
    initMicGestures();
    initFabDrag();
    document.getElementById('aiInput').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAiMsg(); } });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();