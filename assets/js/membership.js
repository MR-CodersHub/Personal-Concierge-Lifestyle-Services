/**
 * EliteAssist – Membership Listing Page
 * Renders the 6 INR plans safely, manages Monthly/Annual toggle,
 * and populates the accessible comparison table.
 */
(function () {
  let currentBilling = 'monthly';

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function renderPlanCard(plan) {
    const isAnnual = currentBilling === 'annual';
    const priceVal = isAnnual ? plan.annualPrice : plan.monthlyPrice;
    const periodText = isAnnual ? '/ year' : '/ month';
    const annualSavings = plan.monthlyPrice * 12 - plan.annualPrice;
    const savingsText = isAnnual
      ? `Save ${window.formatEliteAssistINR(annualSavings)}/year vs monthly`
      : 'Annual billing available (save ~16.7%)';

    const card = createEl('article', 'ea-plan-card ea-corner-frame');
    if (plan.slug === 'premium') card.classList.add('is-recommended');
    if (plan.slug === 'signature') card.classList.add('is-signature');

    const cornerInner = createEl('div', 'ea-corner-inner');
    card.appendChild(cornerInner);

    if (plan.badge) {
      card.appendChild(createEl('span', 'ea-plan-badge', plan.badge));
    }

    const topWrap = createEl('div');
    const header = createEl('div', 'ea-plan-header');
    header.appendChild(createEl('div', 'ea-plan-num', `PLAN ${plan.number}`));
    header.appendChild(createEl('h3', 'ea-plan-name', plan.name));
    header.appendChild(createEl('p', 'ea-plan-pos', plan.positioning));

    const priceRow = createEl('div', 'ea-plan-price-row');
    priceRow.appendChild(createEl('span', 'ea-plan-price', window.formatEliteAssistINR(priceVal)));
    priceRow.appendChild(createEl('span', 'ea-plan-period', periodText));
    header.appendChild(priceRow);
    header.appendChild(createEl('div', 'ea-plan-savings', savingsText));
    topWrap.appendChild(header);

    topWrap.appendChild(createEl('div', 'ea-plan-allowance', plan.monthlyRequestLimit));

    const ul = createEl('ul', 'ea-plan-benefits');
    plan.benefits.forEach((b) => {
      const li = createEl('li');
      li.appendChild(createEl('span', 'ea-plan-bullet'));
      li.appendChild(createEl('span', '', b));
      ul.appendChild(li);
    });
    topWrap.appendChild(ul);

    card.appendChild(topWrap);

    const cta = createEl('a', 'btn ea-btn-gold w-100', 'Explore Membership');
    cta.href = `membership-details.html?plan=${encodeURIComponent(plan.slug)}`;
    card.appendChild(cta);

    return card;
  }

  function renderPlans() {
    const grid = document.getElementById('eaPlansGrid');
    const plans = window.ELITEASSIST_MEMBERSHIPS || [];
    if (!grid || !plans.length) return;

    grid.textContent = '';
    plans.forEach((plan) => {
      grid.appendChild(renderPlanCard(plan));
    });
  }

  function renderComparisonTable() {
    const tbody = document.getElementById('eaComparisonBody');
    const rows = window.ELITEASSIST_MEMBERSHIP_COMPARISON || [];
    if (!tbody || !rows.length) return;

    tbody.textContent = '';
    rows.forEach((row) => {
      const tr = createEl('tr');
      tr.appendChild(createEl('td', '', row.label));
      row.values.forEach((val) => {
        tr.appendChild(createEl('td', '', val));
      });
      tbody.appendChild(tr);
    });
  }

  function initBillingToggle() {
    const buttons = document.querySelectorAll('.ea-billing-btn');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-billing');
        if (!mode || mode === currentBilling) return;
        currentBilling = mode;

        buttons.forEach((b) => {
          const active = b.getAttribute('data-billing') === currentBilling;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        renderPlans();
      });
    });
  }

  function init() {
    renderPlans();
    renderComparisonTable();
    initBillingToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
