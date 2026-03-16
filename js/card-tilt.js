/* FN SOLUTIONS — js/card-tilt.js — 3D hover tilt (desktop only) */
"use strict";
(function(){
  if(window.matchMedia("(max-width:900px)").matches)return;
  document.querySelectorAll(".plan-card,.feat-card,.team-card,.step-card").forEach(c=>{
    c.addEventListener("mousemove",e=>{
      const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform="translateY(-6px) rotateX("+(-y*5)+"deg) rotateY("+(x*5)+"deg)";
    });
    c.addEventListener("mouseleave",()=>{c.style.transform=""});
  });
})();
