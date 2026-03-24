// PLANS RENDERER + FILTER + TABS

(function initPlans() {
  const grid         = document.getElementById("plansGrid");
  const tabContainer = document.getElementById("planTabs");
  const durContainer = document.getElementById("durationPills");
  if (!grid) return;

  let activeTier     = "All";
  let activeDuration = "1";

  /* Build tier tabs */
  const tabs = ["All", ...ALL_TIERS];
  tabs.forEach(tier => {
    const btn = document.createElement("button");
    btn.className = "plan-tab" + (tier === "All" ? " active" : "");
    btn.textContent = tier;
    btn.addEventListener("click", () => {
      activeTier = tier;
      tabContainer.querySelectorAll(".plan-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlans();
    });
    tabContainer.appendChild(btn);
  });

  /* Build duration pills */
  ALL_DURATIONS.forEach(dur => {
    const btn = document.createElement("button");
    btn.className = "duration-pill" + (dur === "1" ? " active" : "");
    btn.dataset.duration = dur;
    // Human-friendly label
    const labels = { "1":"1 Month", "3":"3 Months", "3+1":"3+1 Months", "6":"6 Months", "6+3":"6+3 Months", "12":"12 Months", "12+3":"12+3 Months" };
    btn.textContent = labels[dur] || dur;
    btn.addEventListener("click", () => {
      activeDuration = dur;
      durContainer.querySelectorAll(".duration-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlans();
    });
    durContainer.appendChild(btn);
  });

  function perMonthPrice(price, time) {
    return Math.round(price / time);
  }

  function renderPlans() {
    let filtered = FN_PLANS.filter(p => p.months === activeDuration);
    if (activeTier !== "All") filtered = filtered.filter(p => p.plan === activeTier);

    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px 0;">No plans found for this selection.</p>`;
      return;
    }

    filtered.forEach((plan, i) => {
      const meta = PLAN_META[plan.plan] || { features: [], recommended: false };
      const perMonth = perMonthPrice(plan.price, plan.time);
      const isPopular = meta.recommended && activeTier === "All";

      const card = document.createElement("div");
      card.className = "plan-card reveal" + (isPopular ? " highlighted" : "");
      card.dataset.tier = plan.plan;
      card.style.transitionDelay = `${i * 60}ms`;

      const durationLabel = plan.months.includes("+")
        ? `${plan.months.split("+")[0]} months paid + ${plan.months.split("+")[1]} months free`
        : `${plan.months} month${plan.time > 1 ? "s" : ""}`;

      card.innerHTML = `
        ${isPopular ? `<div class="plan-popular-tag">Most Popular</div>` : ""}
        <div class="plan-tier-badge">${plan.plan}</div>
        <div class="plan-speed">${plan.speed}<span class="plan-speed-unit"> MBps</span></div>
        <div class="plan-speed-label">Symmetric fiber speed</div>
        <div class="plan-divider"></div>
        <div class="plan-duration">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${durationLabel}
        </div>
        <div class="plan-price-row">
          <span class="plan-price-cur">₹</span>
          <span class="plan-price-num">${plan.price.toLocaleString("en-IN")}</span>
        </div>
        <div class="plan-price-total">₹${perMonth.toLocaleString("en-IN")}/month effective · All-inclusive</div>
        <ul class="plan-features">
          ${meta.features.map(f => `<li class="plan-feat"><span class="pf-icon">✓</span>${f}</li>`).join("")}
        </ul>
        <a href="#contact" class="btn ${isPopular ? "btn-primary" : "btn-outline"} btn-full">Get This Plan</a>
      `;

      grid.appendChild(card);
    });

    /* Tag grid with card count for CSS nth-child centering helpers */
    grid.dataset.count = filtered.length;

    /* For 3-col grid: if last row has 2 cards, center them */
    const cards = grid.querySelectorAll('.plan-card');
    const cols = 3;
    const remainder = cards.length % cols;
    cards.forEach(c => c.classList.remove('last-row-solo', 'last-row-pair'));
    if (remainder === 1 && cards.length > 0) cards[cards.length - 1].classList.add('last-row-solo');
    if (remainder === 2 && cards.length > 1) {
      cards[cards.length - 1].classList.add('last-row-pair');
      cards[cards.length - 2].classList.add('last-row-pair');
    }

    /* Re-observe new cards for scroll reveal */
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); } });
    }, { threshold: 0.05 });
    grid.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));
  }

  renderPlans();
})();