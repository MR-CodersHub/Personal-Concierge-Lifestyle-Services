/**
 * EliteAssist – Reusable Navbar Component
 * Renders the static, mathematically centered 3-part editorial navbar
 * and responsive mobile navigation drawer across all seven pages.
 */
(function () {
  function getBrandCrestSVG() {
    return `
      <svg class="ea-crest-svg" viewBox="0 0 64 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 2L42 14L32 26L22 14L32 2Z" stroke="currentColor" stroke-width="1.2"/>
        <path d="M32 6.5L38.5 14L32 21.5L25.5 14L32 6.5Z" stroke="currentColor" stroke-width="1"/>
        <path d="M14 14H22M42 14H50" stroke="currentColor" stroke-width="1"/>
        <circle cx="32" cy="14" r="1.6" fill="currentColor"/>
      </svg>
    `;
  }

  function renderNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) return;

    const currentPage = document.body.getAttribute('data-page') || 'home';

    const leftLinks = [
      { id: 'home', label: 'Home', href: 'index.html' },
      { id: 'about', label: 'About', href: 'about.html' },
      { id: 'services', label: 'Services', href: 'services.html' }
    ];

    const rightLinks = [
      { id: 'membership', label: 'Membership', href: 'membership.html' },
      { id: 'experiences', label: 'Experiences', href: 'experiences.html' },
      { id: 'contact', label: 'Contact', href: 'contact.html' }
    ];

    const renderLinks = (items) =>
      items
        .map(
          (item) => `
          <li class="nav-item">
            <a class="nav-link ea-nav-link ${currentPage === item.id ? 'active' : ''}" href="${item.href}">
              ${item.label}
            </a>
          </li>`
        )
        .join('');

    container.innerHTML = `
      <header class="ea-header" id="eaHeader">
        <nav class="navbar ea-navbar" aria-label="Main navigation">
          <div class="ea-nav-container">
            <!-- Left Navigation Group -->
            <div class="ea-nav-left-group">
              <button
                class="ea-icon-btn d-lg-none"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#eaMobileNav"
                aria-controls="eaMobileNav"
                aria-label="Open navigation menu"
              >
                <i class="bi bi-list"></i>
              </button>

              <ul class="navbar-nav ea-nav-list d-none d-lg-flex flex-row">
                ${renderLinks(leftLinks)}
              </ul>
            </div>

            <!-- Mathematically Centered Brand Logo -->
            <a class="navbar-brand ea-brand" href="index.html" aria-label="EliteAssist Home">
              ${getBrandCrestSVG()}
              <span class="ea-brand-name">ELITEASSIST</span>
              <span class="ea-brand-sub">PERSONAL CONCIERGE</span>
            </a>

            <!-- Right Navigation Group: Links near Logo + Corner Controls (Theme first, then Profile) -->
            <div class="ea-nav-right-group">
              <ul class="navbar-nav ea-nav-list d-none d-lg-flex flex-row">
                ${renderLinks(rightLinks)}
              </ul>

              <div class="ea-nav-corner-controls d-flex align-items-center gap-2 ms-auto">
                <button
                  type="button"
                  class="ea-icon-btn ea-theme-btn d-none d-lg-inline-flex"
                  id="eaThemeToggle"
                  title="Toggle Dark / Light Mode"
                  aria-label="Toggle Dark or Light Mode"
                >
                  <i class="bi bi-moon" id="eaThemeIcon"></i>
                </button>

                <!-- Mobile Right Theme Toggle -->
                <button
                  type="button"
                  class="ea-icon-btn ea-theme-btn d-inline-flex d-lg-none"
                  id="eaThemeToggleMobile"
                  title="Toggle Dark / Light Mode"
                  aria-label="Toggle Dark or Light Mode"
                >
                  <i class="bi bi-moon" id="eaThemeIconMobile"></i>
                </button>

                <button
                  type="button"
                  class="ea-icon-btn ea-theme-btn"
                  id="eaAccountBtn"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#eaAccountPanel"
                  aria-controls="eaAccountPanel"
                  title="Client &amp; Enquiry Desk"
                  aria-label="Open Client and Enquiry Desk"
                >
                  <i class="bi bi-person"></i>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <!-- Mobile Navigation Offcanvas -->
      <div class="offcanvas offcanvas-start ea-offcanvas" tabindex="-1" id="eaMobileNav" aria-labelledby="eaMobileNavLabel">
        <div class="offcanvas-header ea-offcanvas-header">
          <div class="ea-brand ea-brand-sm" id="eaMobileNavLabel">
            ${getBrandCrestSVG()}
            <span class="ea-brand-name">ELITEASSIST</span>
            <span class="ea-brand-sub">PERSONAL CONCIERGE</span>
          </div>
          <button type="button" class="ea-icon-btn" data-bs-dismiss="offcanvas" aria-label="Close menu">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="offcanvas-body d-flex flex-column justify-content-between">
          <ul class="navbar-nav ea-mobile-nav-list">
            ${renderLinks([...leftLinks, ...rightLinks])}
            <li class="nav-item">
              <a class="nav-link ea-nav-link ${currentPage === 'request-assistance' ? 'active' : ''}" href="request-assistance.html">
                Request Assistance
              </a>
            </li>
          </ul>
          <div class="ea-mobile-nav-footer pt-4 border-top">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="small ea-muted-text text-uppercase" style="letter-spacing: 0.1em;">Appearance</span>
              <button
                type="button"
                class="ea-icon-btn"
                id="eaThemeToggleDrawer"
                title="Toggle Dark / Light Mode"
                aria-label="Toggle Dark or Light Mode"
              >
                <i class="bi bi-moon" id="eaThemeIconDrawer"></i>
              </button>
            </div>
            <a href="request-assistance.html" class="btn ea-btn-gold ea-nav-cta w-100">Request Assistance</a>
          </div>
        </div>
      </div>

      <!-- Client & Enquiry Information Panel (No Dashboard) -->
      <div class="offcanvas offcanvas-end ea-offcanvas ea-account-panel" tabindex="-1" id="eaAccountPanel" aria-labelledby="eaAccountPanelLabel">
        <div class="offcanvas-header ea-offcanvas-header">
          <div>
            <p class="ea-eyebrow mb-0">PRIVATE DESK</p>
            <h5 class="ea-panel-title mb-0" id="eaAccountPanelLabel">Client &amp; Enquiry Desk</h5>
          </div>
          <button type="button" class="ea-icon-btn" data-bs-dismiss="offcanvas" aria-label="Close panel">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="offcanvas-body">
          <div class="ea-account-card mb-4">
            <div class="d-flex align-items-center gap-3 mb-3">
              <div class="ea-avatar-circle">
                <i class="bi bi-person"></i>
              </div>
              <div>
                <h6 class="mb-0 ea-serif-heading">Guest &amp; Member Access</h6>
                <small class="ea-muted-text">Dedicated Lifestyle Management</small>
              </div>
            </div>
            <p class="small mb-2 ea-muted-text">
              Enjoy seamless access to private dining reservations, bespoke travel itineraries, and personal lifestyle arrangements.
            </p>
            <div class="ea-account-meta pt-2 mt-2">
              <div class="d-flex justify-content-between small py-1">
                <span class="ea-muted-text">Concierge Desk</span>
                <span>Mon – Sun, 24 Hours</span>
              </div>
              <div class="d-flex justify-content-between small py-1">
                <span class="ea-muted-text">Direct Line</span>
                <span>+44 20 7946 0821</span>
              </div>
              <div class="d-flex justify-content-between small py-1">
                <span class="ea-muted-text">Private Email</span>
                <span>concierge@eliteassist.com</span>
              </div>
            </div>
          </div>

          <div class="ea-enquiry-box">
            <h6 class="ea-serif-heading mb-2">Quick Concierge Enquiry</h6>
            <p class="small ea-muted-text mb-3">Leave your details and a dedicated lifestyle manager will respond promptly.</p>
            <form id="eaQuickEnquiryForm" novalidate>
              <div class="mb-2">
                <label for="eaEnqName" class="form-label small">Full Name</label>
                <input type="text" class="form-control form-control-sm ea-input" id="eaEnqName" placeholder="Your name" required />
              </div>
              <div class="mb-2">
                <label for="eaEnqEmail" class="form-label small">Email Address</label>
                <input type="email" class="form-control form-control-sm ea-input" id="eaEnqEmail" placeholder="name@example.com" required />
              </div>
              <div class="mb-3">
                <label for="eaEnqNote" class="form-label small">How may we assist?</label>
                <textarea class="form-control form-control-sm ea-input" id="eaEnqNote" rows="3" placeholder="Travel, dining, private events..." required></textarea>
              </div>
              <button type="submit" class="btn ea-btn-gold w-100">Send Enquiry</button>
              <div id="eaEnqFeedback" class="small mt-2 d-none" role="status"></div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();
