/* FN SOLUTIONS — js/scroll-top.js — Scroll-to-top FAB */
"use strict";
(function(){
  const btn=document.getElementById("fabTop");if(!btn)return;
  window.addEventListener("scroll",()=>btn.classList.toggle("visible",window.scrollY>400),{passive:true});
  btn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
})();
