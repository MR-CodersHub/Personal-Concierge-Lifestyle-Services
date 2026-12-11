/**
 * EliteAssist – Navbar Behaviour
 * Binds theme toggles (desktop, mobile bar, mobile drawer) and quick enquiry form.
 */
(function () {
  function initNavbar() {
    if (window.EliteAssistTheme) {
      window.EliteAssistTheme.syncControls();
    }

    ['eaThemeToggle', 'eaThemeToggleMobile', 'eaThemeToggleDrawer'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn && window.EliteAssistTheme) {
        btn.addEventListener('click', window.EliteAssistTheme.toggleTheme);
      }
    });

    const enquiryForm = document.getElementById('eaQuickEnquiryForm');
    const feedback = document.getElementById('eaEnqFeedback');
    if (enquiryForm && feedback) {
      enquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('eaEnqName').value.trim();
        const email = document.getElementById('eaEnqEmail').value.trim();
        const note = document.getElementById('eaEnqNote').value.trim();

        feedback.classList.remove('d-none', 'text-danger', 'text-success');

        if (!name || !email || !note || !email.includes('@')) {
          feedback.textContent = 'Please complete all fields with a valid email address.';
          feedback.classList.add('text-danger');
          return;
        }

        feedback.textContent = 'Thank you. Your enquiry has been received by our private concierge desk.';
        feedback.classList.add('text-success');
        enquiryForm.reset();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbar);
  } else {
    initNavbar();
  }
})();
