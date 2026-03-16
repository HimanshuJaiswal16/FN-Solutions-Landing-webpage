/* FN SOLUTIONS — js/navbar.js — Navbar scroll + mobile drawer */
"use strict";
(function(){
  const nav=document.getElementById("navbar"),burg=document.getElementById("hamburger"),
        menu=document.getElementById("navLinks"),closeBtn=document.getElementById("drawerClose"),
        overlay=document.getElementById("navOverlay");
  if(!nav)return;
  window.addEventListener("scroll",()=>nav.classList.toggle("scrolled",window.scrollY>50),{passive:true});
  function open(){menu.classList.add("open");overlay.classList.add("show");document.body.style.overflow="hidden"}
  function close(){menu.classList.remove("open");overlay.classList.remove("show");document.body.style.overflow=""}
  burg?.addEventListener("click",()=>menu.classList.contains("open")?close():open());
  closeBtn?.addEventListener("click",close);
  overlay?.addEventListener("click",close);
  menu?.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
})();
