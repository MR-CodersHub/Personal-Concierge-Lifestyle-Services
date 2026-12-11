/**
 * EliteAssist – Reusable Footer Component
 * Renders the 3-column dark charcoal footer matching the reference layout.
 */
(function () {
  function renderFooter() {
    const container = document.getElementById('footer-container');
    if (!container) return;

    container.innerHTML = `
      <footer class="ea-footer">
        <div class="container ea-footer-main">
          <div class="row gy-5 align-items-start">
            <!-- Column 1: Quick Links -->
            <div class="col-12 col-md-4 ea-footer-col-left">
              <h6 class="ea-footer-heading">Quick Links</h6>
              <ul class="ea-footer-links list-unstyled mb-0">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="services.html">Lifestyle Services</a></li>
                <li><a href="membership.html">Membership</a></li>
                <li><a href="experiences.html">Experiences</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <!-- Column 2: Centered Brand Identity -->
            <div class="col-12 col-md-4 text-center ea-footer-col-center">
              <a href="index.html" class="ea-footer-brand d-inline-flex flex-column align-items-center text-decoration-none mb-3">
                <svg class="ea-crest-svg ea-crest-footer" viewBox="0 0 64 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M32 2L42 14L32 26L22 14L32 2Z" stroke="currentColor" stroke-width="1.2"/>
                  <path d="M32 6.5L38.5 14L32 21.5L25.5 14L32 6.5Z" stroke="currentColor" stroke-width="1"/>
                  <path d="M14 14H22M42 14H50" stroke="currentColor" stroke-width="1"/>
                  <circle cx="32" cy="14" r="1.6" fill="currentColor"/>
                </svg>
                <span class="ea-footer-brand-name">ELITEASSIST</span>
                <span class="ea-footer-brand-sub">PERSONAL CONCIERGE</span>
              </a>
              <p class="ea-footer-intro mx-auto mb-3">
                Dedicated personal concierge and lifestyle management, thoughtfully tailored around your every preference.
              </p>
              <div class="ea-footer-socials d-flex justify-content-center gap-3 mb-4">
                <a href="#social-instagram" aria-label="Instagram" title="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="#social-linkedin" aria-label="LinkedIn" title="LinkedIn"><i class="bi bi-linkedin"></i></a>
                <a href="#social-facebook" aria-label="Facebook" title="Facebook"><i class="bi bi-facebook"></i></a>
              </div>
              <a href="request-assistance.html" class="btn ea-btn-gold ea-footer-cta">Request Assistance</a>
            </div>

            <!-- Column 3: Contact Us -->
            <div class="col-12 col-md-4 ea-footer-col-right">
              <h6 class="ea-footer-heading">Contact Us</h6>
              <ul class="ea-footer-contact list-unstyled mb-0">
                <li>
                  <span class="ea-contact-label">Email:</span>
                  <a href="mailto:concierge@eliteassist.com">concierge@eliteassist.com</a>
                </li>
                <li>
                  <span class="ea-contact-label">Phone:</span>
                  <a href="tel:+442079460821">+44 20 7946 0821</a>
                </li>
                <li>
                  <span class="ea-contact-label">Location:</span>
                  <span>Mayfair, London &amp; Global</span>
                </li>
                <li>
                  <span class="ea-contact-label">Hours:</span>
                  <span>Monday – Sunday, 24/7 Private Desk</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="ea-footer-bottom">
          <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
            <p class="mb-0">&copy; 2026 EliteAssist. All Rights Reserved.</p>
            <div class="ea-footer-legal d-flex gap-3">
              <a href="contact.html">Privacy Policy</a>
              <span aria-hidden="true">|</span>
              <a href="contact.html">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderFooter);
  } else {
    renderFooter();
  }
})();
