/**
 * EliteAssist – Reusable Service Details Renderer
 * Reads ?service=<slug> via URLSearchParams and populates the shared template.
 */
(function () {
  function renderServiceDetails() {
    const services = window.ELITEASSIST_SERVICES || [];
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('service');

    const service = services.find((item) => item.slug === slug);
    const contentRoot = document.getElementById('eaServiceDetailContent');
    const notFoundSection = document.getElementById('eaServiceNotFound');

    if (!service) {
      document.title = 'Service Not Found | EliteAssist';
      if (contentRoot) contentRoot.classList.add('d-none');
      if (notFoundSection) notFoundSection.classList.remove('d-none');
      return;
    }

    if (contentRoot) contentRoot.classList.remove('d-none');
    if (notFoundSection) notFoundSection.classList.add('d-none');

    // Update page title
    document.title = `${service.title} | EliteAssist – Personal Concierge`;

    // 1. Hero
    const requestUrl = `request-assistance.html?service=${encodeURIComponent(service.slug)}`;
    document.getElementById('sdHeroImg').src = service.heroImage;
    document.getElementById('sdHeroImg').alt = service.title;
    document.getElementById('sdCrumbTitle').textContent = service.title;
    document.getElementById('sdHeroEyebrow').textContent = `SERVICE ${service.number} · LIFESTYLE CONCIERGE`;
    document.getElementById('sdHeroTitle').textContent = service.title;
    document.getElementById('sdHeroSubtitle').textContent = service.subtitle;
    document.getElementById('sdHeroDesc').textContent = service.heroDescription;
    document.getElementById('sdHeroCta').href = requestUrl;

    // 2. Overview
    document.getElementById('sdOverviewHeading').textContent = `Thoughtful ${service.title}`;
    document.getElementById('sdOverviewText').textContent = service.overview;
    document.getElementById('sdWhyItMatters').textContent = service.whyItMatters;
    document.getElementById('sdOverviewImg').src = service.overviewImage;
    document.getElementById('sdOverviewImg').alt = `${service.title} overview`;

    // 3. Offerings ("What This Service Includes")
    const offeringsGrid = document.getElementById('sdOfferingsGrid');
    offeringsGrid.innerHTML = service.offerings
      .map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <div class="col-12 col-md-6 col-lg-4">
            <article class="ea-offering-card ea-corner-frame">
              <div class="ea-corner-inner"></div>
              <div class="ea-offering-head">
                <span class="ea-offering-num">${num}</span>
                <i class="bi ${item.icon} ea-offering-icon" aria-hidden="true"></i>
              </div>
              <h3 class="ea-card-title">${item.title}</h3>
              <p class="ea-card-desc">${item.description}</p>
            </article>
          </div>
        `;
      })
      .join('');

    // 4. Benefits
    const benefitsGrid = document.getElementById('sdBenefitsGrid');
    benefitsGrid.innerHTML = service.benefits
      .map(
        (benefit) => `
        <div class="col-12 col-md-4">
          <article class="ea-benefit-card">
            <h3 class="ea-card-title">${benefit.title}</h3>
            <p class="ea-card-desc mb-0">${benefit.description}</p>
          </article>
        </div>
      `
      )
      .join('');

    // 5. Process ("How This Service Works")
    const processGrid = document.getElementById('sdProcessGrid');
    processGrid.innerHTML = service.process
      .map(
        (step) => `
        <div class="ea-sd-step">
          <div class="ea-sd-step-badge"><span>${step.step}</span></div>
          <h3 class="ea-why-title">${step.title}</h3>
          <p class="ea-card-desc">${step.description}</p>
        </div>
      `
      )
      .join('');

    // 6. Service Experience
    document.getElementById('sdExpImg').src = service.experienceImage;
    document.getElementById('sdExpImg').alt = `${service.title} experience`;
    document.getElementById('sdExpHeading').textContent = `The ${service.title} Experience`;
    document.getElementById('sdExpDesc').textContent = service.experienceDescription;

    // 7. FAQs (Accessible Bootstrap Accordion)
    const faqAccordion = document.getElementById('eaFaqAccordion');
    faqAccordion.innerHTML = service.faqs
      .map((faq, idx) => {
        const collapseId = `eaFaqCollapse${idx}`;
        const headingId = `eaFaqHeading${idx}`;
        const isFirst = idx === 0;
        return `
          <div class="accordion-item">
            <h3 class="accordion-header" id="${headingId}">
              <button
                class="accordion-button ${isFirst ? '' : 'collapsed'}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#${collapseId}"
                aria-expanded="${isFirst ? 'true' : 'false'}"
                aria-controls="${collapseId}"
              >
                ${faq.question}
              </button>
            </h3>
            <div
              id="${collapseId}"
              class="accordion-collapse collapse ${isFirst ? 'show' : ''}"
              aria-labelledby="${headingId}"
              data-bs-parent="#eaFaqAccordion"
            >
              <div class="accordion-body">${faq.answer}</div>
            </div>
          </div>
        `;
      })
      .join('');

    // 8. Related Services (3 Cards)
    const relatedGrid = document.getElementById('sdRelatedGrid');
    const relatedItems = (service.relatedServices || [])
      .map((relSlug) => services.find((s) => s.slug === relSlug))
      .filter(Boolean)
      .slice(0, 3);

    relatedGrid.innerHTML = relatedItems
      .map((rel) => {
        const relUrl = `service-details.html?service=${encodeURIComponent(rel.slug)}`;
        return `
          <div class="col-12 col-md-4">
            <article class="ea-related-card">
              <div class="ea-related-img">
                <img src="${rel.heroImage}" alt="${rel.title}" />
              </div>
              <div class="ea-related-body">
                <div>
                  <p class="ea-eyebrow mb-1">SERVICE ${rel.number}</p>
                  <h3 class="ea-card-title">${rel.title}</h3>
                  <p class="ea-card-desc mb-3">${rel.shortDescription}</p>
                </div>
                <a href="${relUrl}" class="ea-explore-link">
                  <span>Explore Service</span>
                  <i class="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    // 9. Bottom CTA
    document.getElementById('sdCtaBg').src = service.heroImage;
    document.getElementById('sdCtaBg').alt = service.title;
    document.getElementById('sdCtaTitle').textContent = service.ctaTitle;
    document.getElementById('sdCtaDesc').textContent = service.ctaDescription;
    document.getElementById('sdCtaBtn').href = requestUrl;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderServiceDetails);
  } else {
    renderServiceDetails();
  }
})();
