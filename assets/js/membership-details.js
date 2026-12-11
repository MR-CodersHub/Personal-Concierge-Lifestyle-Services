/**
 * EliteAssist – Reusable Membership Details Renderer
 * Reads ?plan=<slug> via URLSearchParams and safely populates the shared template.
 */
(function () {
  let activePlan = null;
  let billingMode = 'monthly';

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function updateBillingDisplay() {
    if (!activePlan) return;
    const isAnnual = billingMode === 'annual';
    const price = isAnnual ? activePlan.annualPrice : activePlan.monthlyPrice;
    const period = isAnnual ? '/ year (proposed)' : '/ month (proposed)';
    const annualSavings = activePlan.monthlyPrice * 12 - activePlan.annualPrice;

    const priceEl = document.getElementById('mdBillingPrice');
    const periodEl = document.getElementById('mdBillingPeriod');
    const savingsEl = document.getElementById('mdBillingSavings');

    if (priceEl) priceEl.textContent = window.formatEliteAssistINR(price);
    if (periodEl) periodEl.textContent = period;
    if (savingsEl) {
      savingsEl.textContent = isAnnual
        ? `Annual billing saves ${window.formatEliteAssistINR(annualSavings)} per year (~16.7%) compared with 12 monthly payments.`
        : `Monthly billing: ${window.formatEliteAssistINR(activePlan.monthlyPrice)}/month · Annual option: ${window.formatEliteAssistINR(activePlan.annualPrice)}/year (save ${window.formatEliteAssistINR(annualSavings)}).`;
    }
  }

  function renderPlanDetails() {
    const plans = window.ELITEASSIST_MEMBERSHIPS || [];
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('plan');

    activePlan = plans.find((p) => p.slug === slug) || null;

    const contentRoot = document.getElementById('eaMembershipDetailContent');
    const notFoundSection = document.getElementById('eaPlanNotFound');

    if (!activePlan) {
      document.title = 'Membership Plan Not Found | EliteAssist';
      if (contentRoot) contentRoot.classList.add('d-none');
      if (notFoundSection) notFoundSection.classList.remove('d-none');
      return;
    }

    if (contentRoot) contentRoot.classList.remove('d-none');
    if (notFoundSection) notFoundSection.classList.add('d-none');

    const enquiryUrl = `request-assistance.html?plan=${encodeURIComponent(activePlan.slug)}`;
    document.title = `${activePlan.name} Membership | EliteAssist`;

    // 1. Hero
    const heroImg = document.getElementById('mdHeroImg');
    heroImg.src = activePlan.heroImage;
    heroImg.alt = `${activePlan.name} Membership`;
    document.getElementById('mdCrumbPlan').textContent = activePlan.name;
    document.getElementById('mdHeroEyebrow').textContent = activePlan.badge
      ? `PLAN ${activePlan.number} · ${activePlan.badge}`
      : `PLAN ${activePlan.number} · ELITEASSIST MEMBERSHIP`;
    document.getElementById('mdHeroTitle').textContent = `${activePlan.name} Membership`;
    document.getElementById('mdHeroSubtitle').textContent = activePlan.subtitle;
    document.getElementById('mdHeroDesc').textContent = activePlan.positioning;
    document.getElementById('mdHeroPrice').textContent = window.formatEliteAssistINR(activePlan.monthlyPrice);
    document.getElementById('mdHeroCta').href = enquiryUrl;

    // 2. Overview
    document.getElementById('mdOverviewHeading').textContent = `The ${activePlan.name} Experience`;
    document.getElementById('mdOverviewText').textContent = activePlan.overview;
    document.getElementById('mdMetaAllowance').textContent = activePlan.monthlyRequestLimit;
    document.getElementById('mdMetaCoordinator').textContent = activePlan.dedicatedCoordinator;
    document.getElementById('mdMetaPriority').textContent = activePlan.priorityLevel;
    document.getElementById('mdMetaBilling').textContent = `${window.formatEliteAssistINR(activePlan.monthlyPrice)}/mo or ${window.formatEliteAssistINR(activePlan.annualPrice)}/yr (proposed)`;
    const ovImg = document.getElementById('mdOverviewImg');
    ovImg.src = activePlan.heroImage;
    ovImg.alt = `${activePlan.name} lifestyle overview`;

    // 3. Benefit Categories (safe DOM creation)
    const benefitsGrid = document.getElementById('mdBenefitsGrid');
    benefitsGrid.textContent = '';
    (activePlan.benefitCategories || []).forEach((group) => {
      const col = createEl('div', 'col-12 col-md-6');
      const card = createEl('article', 'ea-md-cat-card ea-corner-frame');
      card.appendChild(createEl('div', 'ea-corner-inner'));
      card.appendChild(createEl('h3', 'ea-card-title mb-3', group.category));

      const ul = createEl('ul', 'ea-plan-benefits mb-0');
      group.items.forEach((itemText) => {
        const li = createEl('li');
        li.appendChild(createEl('span', 'ea-plan-bullet'));
        li.appendChild(createEl('span', '', itemText));
        ul.appendChild(li);
      });
      card.appendChild(ul);
      col.appendChild(card);
      benefitsGrid.appendChild(col);
    });

    // 4. Allowance Details
    const allowanceGrid = document.getElementById('mdAllowanceGrid');
    allowanceGrid.textContent = '';
    const allowanceItems = [
      { title: 'Monthly Allowance', text: activePlan.allowanceDetails.monthlyAllowance },
      { title: 'How Requests Are Counted', text: activePlan.allowanceDetails.countingRule },
      { title: 'Coordination & Priority', text: `${activePlan.allowanceDetails.coordinatorModel} (${activePlan.allowanceDetails.priority})` },
      { title: 'Additional Requests & Rollover', text: activePlan.allowanceDetails.additionalPolicy }
    ];
    allowanceItems.forEach((entry) => {
      const col = createEl('div', 'col-12 col-md-6');
      const card = createEl('article', 'ea-md-allowance-card');
      card.appendChild(createEl('h3', 'ea-card-title', entry.title));
      card.appendChild(createEl('p', 'ea-card-desc mb-0', entry.text));
      col.appendChild(card);
      allowanceGrid.appendChild(col);
    });

    // 5. Ideal For
    document.getElementById('mdIdealTitle').textContent = `Who ${activePlan.name} Is Designed For`;
    document.getElementById('mdIdealText').textContent = activePlan.idealFor;

    // 6. Billing Section
    document.getElementById('mdBillingAllowance').textContent = activePlan.monthlyRequestLimit;
    document.getElementById('mdBillingNote').textContent = activePlan.billingDetails.note;
    updateBillingDisplay();

    // 7. FAQs (Safe DOM Accordion)
    const faqContainer = document.getElementById('eaMembershipFaqAccordion');
    faqContainer.textContent = '';
    (activePlan.faqs || []).forEach((faq, idx) => {
      const collapseId = `mdFaqCollapse${idx}`;
      const headingId = `mdFaqHeading${idx}`;
      const isFirst = idx === 0;

      const item = createEl('div', 'accordion-item');
      const h3 = createEl('h3', 'accordion-header');
      h3.id = headingId;

      const btn = createEl('button', `accordion-button ${isFirst ? '' : 'collapsed'}`, faq.question);
      btn.type = 'button';
      btn.setAttribute('data-bs-toggle', 'collapse');
      btn.setAttribute('data-bs-target', `#${collapseId}`);
      btn.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
      btn.setAttribute('aria-controls', collapseId);
      h3.appendChild(btn);
      item.appendChild(h3);

      const collapse = createEl('div', `accordion-collapse collapse ${isFirst ? 'show' : ''}`);
      collapse.id = collapseId;
      collapse.setAttribute('aria-labelledby', headingId);
      collapse.setAttribute('data-bs-parent', '#eaMembershipFaqAccordion');

      const body = createEl('div', 'accordion-body', faq.answer);
      collapse.appendChild(body);
      item.appendChild(collapse);
      faqContainer.appendChild(item);
    });

    // 8. Related Plans
    const relatedGrid = document.getElementById('mdRelatedGrid');
    relatedGrid.textContent = '';
    (activePlan.relatedPlans || [])
      .map((relSlug) => plans.find((p) => p.slug === relSlug))
      .filter(Boolean)
      .slice(0, 3)
      .forEach((rel) => {
        const col = createEl('div', 'col-12 col-md-4');
        const card = createEl('article', 'ea-md-related-card');

        const top = createEl('div');
        top.appendChild(createEl('p', 'ea-eyebrow mb-1', `PLAN ${rel.number}`));
        top.appendChild(createEl('h3', 'ea-card-title', rel.name));
        top.appendChild(
          createEl(
            'p',
            'ea-card-desc mb-2',
            `${window.formatEliteAssistINR(rel.monthlyPrice)}/month · ${window.formatEliteAssistINR(rel.annualPrice)}/year (proposed)`
          )
        );
        top.appendChild(createEl('p', 'ea-card-desc mb-3', rel.positioning));
        card.appendChild(top);

        const link = createEl('a', 'ea-explore-link');
        link.href = `membership-details.html?plan=${encodeURIComponent(rel.slug)}`;
        link.appendChild(createEl('span', '', 'Explore Plan'));
        const icon = createEl('i', 'bi bi-arrow-right');
        icon.setAttribute('aria-hidden', 'true');
        link.appendChild(icon);
        card.appendChild(link);

        col.appendChild(card);
        relatedGrid.appendChild(col);
      });

    // 9. Bottom CTA
    const ctaBg = document.getElementById('mdCtaBg');
    ctaBg.src = activePlan.heroImage;
    ctaBg.alt = `${activePlan.name} Membership`;
    document.getElementById('mdCtaTitle').textContent = activePlan.ctaTitle;
    document.getElementById('mdCtaDesc').textContent = activePlan.ctaDescription;
    document.getElementById('mdCtaBtn').href = enquiryUrl;
  }

  function initBillingSelector() {
    const buttons = document.querySelectorAll('.ea-md-billing-btn');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-billing');
        if (!mode || mode === billingMode) return;
        billingMode = mode;

        buttons.forEach((b) => {
          const active = b.getAttribute('data-billing') === billingMode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        updateBillingDisplay();
      });
    });
  }

  function init() {
    renderPlanDetails();
    initBillingSelector();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
