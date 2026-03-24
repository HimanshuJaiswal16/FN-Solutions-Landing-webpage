
const select = document.getElementById("cfPlan");

// group plans by name
const groupedPlans = {};

FN_PLANS.forEach(plan => {
  if (!groupedPlans[plan.plan]) {
    groupedPlans[plan.plan] = [];
  }
  groupedPlans[plan.plan].push(plan);
});

// create optgroups
Object.keys(groupedPlans).forEach(planName => {

  const plans = groupedPlans[planName];

  const optgroup = document.createElement("optgroup");
  optgroup.label = `${planName} — ${plans[0].speed} MBps`;

  plans.forEach(p => {
    const option = document.createElement("option");

    option.value = p.id;

    let planText = `${p.plan} · ${p.months} Month${p.time > 1 ? "s" : ""} · ₹${p.price}`

    option.textContent =planText;

    option.value = planText;

    optgroup.appendChild(option);
  });

  select.appendChild(optgroup);
});
