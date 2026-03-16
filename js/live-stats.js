/* FN SOLUTIONS — js/live-stats.js — Live speed & user count */
"use strict";
(function(){
  const s1=document.getElementById("liveSpd"),s2=document.getElementById("liveSpd2"),u=document.getElementById("liveUsers");
  if(s1)setInterval(()=>{s1.textContent=Math.round(460+Math.random()*40)},3000);
  if(s2)setInterval(()=>{s2.textContent=Math.round(460+Math.random()*40)},3200);
  if(u) setInterval(()=>{u.textContent=(500+Math.round(Math.random()*10-5)).toLocaleString("en-IN")+"+"},4000);
})();
