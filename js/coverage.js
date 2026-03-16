/* FN SOLUTIONS — js/coverage.js — Pincode checker */
"use strict";
(function(){
  const COVERED=new Set(["110028","110015","110044","110025","110027","110005"]);
  const inp=document.getElementById("pinInput"),btn=document.getElementById("pinBtn"),res=document.getElementById("pinResult");
  if(!inp||!btn)return;
  function check(){
    const v=inp.value.trim();res.className="alert";
    if(!/^\d{6}$/.test(v)){res.textContent="Please enter a valid 6-digit Delhi pincode.";res.className="alert alert-error show";return}
    btn.textContent="Checking…";btn.disabled=true;
    setTimeout(()=>{
      if(COVERED.has(v)){res.textContent="Great news — fiber service is available at pincode "+v+". Estimated installation within 2 business days.";res.className="alert alert-success show"}
      else if(v.startsWith("11")){res.textContent="Pincode "+v+" is in Delhi but not yet live. Register interest via the contact form.";res.className="alert alert-info show"}
      else{res.textContent="We currently operate within Delhi NCR only. Pincode "+v+" is outside our zone.";res.className="alert alert-error show"}
      btn.textContent="Check";btn.disabled=false;
    },900);
  }
  btn.addEventListener("click",check);
  inp.addEventListener("keypress",e=>{if(e.key==="Enter")check()});
  inp.addEventListener("input",()=>{inp.value=inp.value.replace(/\D/g,"")});
  document.querySelectorAll(".qpin").forEach(c=>c.addEventListener("click",()=>{inp.value=c.dataset.pin;res.className="alert"}));
})();
