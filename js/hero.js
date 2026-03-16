/* FN SOLUTIONS — js/hero.js — Perf bars + counter animations */
"use strict";
(function(){
  const bars={dlFill:"94.7%",ulFill:"92.3%",pgFill:"12%"};
  setTimeout(()=>Object.entries(bars).forEach(([id,w])=>{const el=document.getElementById(id);if(el)el.style.width=w}),750);
})();
(function(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,tgt=parseFloat(el.dataset.target),suf=el.dataset.suf||"",dec=!!el.dataset.dec,dur=1800,t0=performance.now();
      (function tick(now){
        const p=Math.min((now-t0)/dur,1),v=tgt*(1-Math.pow(1-p,3));
        el.innerHTML=(dec?v.toFixed(1):Math.round(v))+'<span class="unit">'+suf+"</span>";
        if(p<1)requestAnimationFrame(tick);
      })(t0);
      obs.unobserve(el);
    });
  },{threshold:0.5});
  document.querySelectorAll(".metric-num[data-target]").forEach(el=>obs.observe(el));
})();
