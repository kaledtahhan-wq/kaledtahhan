(function(){try{
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var els=document.querySelectorAll('#services .rd-passport,#services .rd-svc,#tools .rd-tool,#faq-home details,#contact .rd-contact-card,.rd-head');
 if(!('IntersectionObserver' in window))return;
 els.forEach(function(e,i){e.classList.add('rd-reveal');e.style.transitionDelay=((i%4)*70)+'ms'});
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('rd-in');io.unobserve(x.target)}})},{threshold:.12});
 els.forEach(function(e){io.observe(e)});
}catch(e){}})();
