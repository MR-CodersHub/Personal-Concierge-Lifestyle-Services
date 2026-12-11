/**
 * EliteAssist – Lifestyle Services Listing Page
 * Dynamically renders the 6 service categories from ELITEASSIST_SERVICES
 * and wires accessible card-level navigation to service-details.html.
 */
(function () {
  function renderServiceCategories() {
    const container = document.getElementById('eaServicesContainer');
    const services = window.ELITEASSIST_SERVICES;
    if (!container || !Array.isArray(services)) return;

    container.innerHTML = services
      .map((service, index) => {
        const reversedClass = index % 2 === 1 ? 'is-reversed' : '';
        const targetUrl = `service-details.html?service=${encodeURIComponent(service.slug)}`;
        const previewOfferings = service.offerings
          .slice(0, 4)
          .map(
            (item) => `
            <li>
              <span class="ea-mini-diamond" aria-hidden="true"></span>
              <span>${item.title}</span>
            </li>`
          )
          .join('');

        return `
          <article
            class="ea-service-editorial-card ea-reveal ${reversedClass}"
            data-href="${targetUrl}"
            tabindex="0"
            role="link"
            aria-label="Explore ${service.title}"
          >
            <div class="ea-service-media">
              <span class="ea-service-number-badge">${service.number}</span>
              <img src="${service.heroImage}" alt="${service.title}" />
            </div>

            <div class="ea-service-body ea-corner-frame">
              <div class="ea-corner-inner"></div>
              <p class="ea-eyebrow mb-1">SERVICE ${service.number}</p>
              <h3 class="ea-service-title">${service.title}</h3>
              <p class="ea-lead mb-2">${service.shortDescription}</p>
              <ul class="ea-offerings-mini">
                ${previewOfferings}
              </ul>
              <a href="${targetUrl}" class="ea-explore-link">
                <span>Explore Service</span>
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    // Make entire card clickable & keyboard accessible
    container.querySelectorAll('.ea-service-editorial-card').forEach((card) => {
      const url = card.getAttribute('data-href');
      if (!url) return;

      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        window.location.href = url;
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = url;
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderServiceCategories);
  } else {
    renderServiceCategories();
  }
})();
