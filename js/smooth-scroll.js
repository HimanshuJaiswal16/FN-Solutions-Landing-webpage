/* FN SOLUTIONS — js/smooth-scroll.js — Anchor scroll with nav offset */
"use strict";
(function(){
  document.querySelectorAll("a[href^='#']").forEach(a=>{
    a.addEventListener("click",e=>{
      const id=a.getAttribute("href");if(id==="#")return;
      const t=document.querySelector(id);if(!t)return;
      e.preventDefault();
      window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:"smooth"});
    });
  });
})();
