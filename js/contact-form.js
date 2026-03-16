/* FN SOLUTIONS — js/contact-form.js — Contact form validation */
"use strict";
(function () {
  // deployment excel url
  let scriptUrl = 'https://script.google.com/macros/s/AKfycbwTV2t-9ARMaUsZmBfs_nwvjFXNbyOEj_NSbUknALKDE9-UYQ6DrsGX3R3w-NMPjK9bBA/exec';

  const btn = document.getElementById("formSubmit"),
    msg = document.getElementById("formMsg");
  const enquiryForm = document.getElementById('enquiry-form');
  if (!btn) return;
  function show(t, type) {
    msg.textContent = t;
    msg.className = "alert alert-" + type + " show";


    setTimeout(() => {
      msg.classList.remove("show");
    }, 4000);

  }

  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let d = new FormData(enquiryForm);

    const name = document.getElementById("cfName")?.value.trim(),
      phone = document.getElementById("cfPhone")?.value.trim(),
      plan = document.getElementById("cfPlan")?.value,
      addr = document.getElementById("cfAddress")?.value.trim();
    msg.className = "alert";
    if (!name) { show("Please enter your full name.", "error"); return }
    if (!/^[6-9]\d{9}$/.test(phone)) { show("Enter a valid 10-digit mobile number.", "error"); return }
    if (!plan) { show("Please select a plan.", "error"); return }
    if (!addr) { show("Please enter your address with pincode.", "error"); return }

    btn.disabled = true;
    btn.textContent = "Submitting…";

    fetch(scriptUrl, {
      method: 'POST',
      body: d
    }).then((res) => res.text())
      .then((finalRes) => {
        show("Thank you, " + name + "! Our team will call you at " + phone + " within 2 hours.", "success");
        // document.querySelectorAll("#contactForm input, #contactForm select").forEach(f => { f.value = "" });
        enquiryForm.reset();
        btn.disabled = false;
        btn.textContent = "Request Callback"
      });
  })

  document.getElementById("cfPhone")?.addEventListener("input", function () { this.value = this.value.replace(/\D/g, "").slice(0, 10) });
})();
