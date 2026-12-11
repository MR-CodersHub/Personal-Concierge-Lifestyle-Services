/**
 * EliteAssist – Contact Page Configuration, Validation & Modular Submission
 * Populated with consistent sample demonstration details for Race Course, Coimbatore.
 */
(function () {
  const contactConfig = {
    address: {
      lines: [
        'EliteAssist Concierge Studio',
        'Race Course Area',
        'Coimbatore, Tamil Nadu, India'
      ],
      display: 'EliteAssist Concierge Studio, Race Course Area, Coimbatore, Tamil Nadu, India',
      label: 'Sample Office Location',
      mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=76.9610%2C10.9960%2C76.9775%2C11.0080&layer=mapnik',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Race+Course,+Coimbatore,+Tamil+Nadu,+India'
    },
    phone: {
      display: '+91 00000 00000',
      label: 'Sample Contact'
    },
    email: {
      display: 'hello@eliteassist.example',
      label: 'Sample Email'
    },
    social: [
      { platform: 'Instagram', handle: '@eliteassist', icon: 'bi-instagram' },
      { platform: 'Facebook', handle: 'EliteAssist Lifestyle', icon: 'bi-facebook' },
      { platform: 'LinkedIn', handle: 'EliteAssist', icon: 'bi-linkedin' },
      { platform: 'Pinterest', handle: 'EliteAssist Living', icon: 'bi-pinterest' }
    ],
    officeHours: {
      mondayToFriday: '9:30 AM – 6:30 PM',
      saturday: '10:00 AM – 4:00 PM',
      sunday: 'Closed'
    }
  };

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function populateContactDetails() {
    // 1. Address (Multi-line editorial layout)
    const addrEl = document.getElementById('eaContactAddress');
    if (addrEl) {
      addrEl.textContent = '';
      contactConfig.address.lines.forEach((line, idx) => {
        addrEl.appendChild(document.createTextNode(line));
        if (idx < contactConfig.address.lines.length - 1) {
          addrEl.appendChild(document.createElement('br'));
        }
      });
    }

    const mapAddrEl = document.getElementById('eaMapAddress');
    if (mapAddrEl) {
      mapAddrEl.textContent = contactConfig.address.display;
    }

    // 2. Phone (Sample contact information, non-clickable tel)
    const phoneWrap = document.getElementById('eaContactPhoneWrap');
    if (phoneWrap) {
      phoneWrap.textContent = '';
      phoneWrap.appendChild(createEl('span', 'ea-sample-value', contactConfig.phone.display));
      phoneWrap.appendChild(document.createElement('br'));
      phoneWrap.appendChild(createEl('span', 'ea-sample-tag', contactConfig.phone.label));
    }

    // 3. Email (Sample demonstration email, non-clickable mailto)
    const emailWrap = document.getElementById('eaContactEmailWrap');
    if (emailWrap) {
      emailWrap.textContent = '';
      emailWrap.appendChild(createEl('span', 'ea-sample-value', contactConfig.email.display));
      emailWrap.appendChild(document.createElement('br'));
      emailWrap.appendChild(createEl('span', 'ea-sample-tag', contactConfig.email.label));
    }

    // 4. Social Profiles (Non-operational demo profile labels)
    const socialWrap = document.getElementById('eaSocialLinks');
    if (socialWrap) {
      socialWrap.textContent = '';
      contactConfig.social.forEach((item) => {
        const badge = createEl('div', 'ea-social-demo-item');
        badge.setAttribute('aria-label', `${item.platform}: ${item.handle} (Sample profile)`);

        const iconWrap = createEl('span', 'ea-social-pill');
        const icon = createEl('i', `bi ${item.icon}`);
        icon.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(icon);

        const textWrap = createEl('span', 'ea-social-text');
        textWrap.appendChild(createEl('strong', 'ea-social-platform', item.platform));
        textWrap.appendChild(createEl('span', 'ea-social-handle', item.handle));

        badge.appendChild(iconWrap);
        badge.appendChild(textWrap);
        socialWrap.appendChild(badge);
      });
    }

    // 5. Office Hours
    const monFri = document.getElementById('eaHoursMonFri');
    const sat = document.getElementById('eaHoursSat');
    const sun = document.getElementById('eaHoursSun');
    const mapHours = document.getElementById('eaMapHours');

    if (monFri) monFri.textContent = contactConfig.officeHours.mondayToFriday;
    if (sat) sat.textContent = contactConfig.officeHours.saturday;
    if (sun) sun.textContent = contactConfig.officeHours.sunday;
    if (mapHours) {
      mapHours.textContent = `Mon–Fri: ${contactConfig.officeHours.mondayToFriday} · Sat: ${contactConfig.officeHours.saturday} · Sun: ${contactConfig.officeHours.sunday}`;
    }

    // Highlight current day of week
    const day = new Date().getDay();
    const rowMonFri = document.getElementById('eaRowMonFri');
    const rowSat = document.getElementById('eaRowSat');
    const rowSun = document.getElementById('eaRowSun');
    if (day >= 1 && day <= 5 && rowMonFri) rowMonFri.classList.add('is-today');
    if (day === 6 && rowSat) rowSat.classList.add('is-today');
    if (day === 0 && rowSun) rowSun.classList.add('is-today');

    // 6. Map Embed & General Area Directions Link
    const mapContainer = document.getElementById('eaMapContainer');
    const directionsBtn = document.getElementById('eaDirectionsBtn');
    if (mapContainer) {
      mapContainer.textContent = '';
      const iframe = document.createElement('iframe');
      iframe.src = contactConfig.address.mapEmbedUrl;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.title = 'EliteAssist – Sample Location (Race Course Area, Coimbatore)';
      mapContainer.appendChild(iframe);

      const overlayLabel = createEl('div', 'ea-map-sample-badge', 'EliteAssist – Sample Location');
      mapContainer.appendChild(overlayLabel);
    }

    if (directionsBtn) {
      directionsBtn.href = contactConfig.address.directionsUrl;
      directionsBtn.classList.remove('d-none');
    }
  }

  function prefillSubjectFromUrl() {
    const select = document.getElementById('eaSubject');
    if (!select) return;
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get('subject') || params.get('service') || params.get('plan');
    if (!subjectParam) return;

    const normalized = subjectParam.toLowerCase();
    for (const opt of select.options) {
      if (opt.value.toLowerCase().includes(normalized)) {
        select.value = opt.value;
        break;
      }
    }
  }

  async function submitEnquiry(payload) {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve({ delivered: false, demoMode: true, payload });
      }, 450);
    });
  }

  function initEnquiryForm() {
    const form = document.getElementById('eaContactForm');
    if (!form) return;

    const nameInput = document.getElementById('eaName');
    const emailInput = document.getElementById('eaEmail');
    const phoneInput = document.getElementById('eaPhone');
    const subjectSelect = document.getElementById('eaSubject');
    const messageInput = document.getElementById('eaMessage');
    const submitBtn = document.getElementById('eaSubmitBtn');
    const statusBox = document.getElementById('eaFormStatus');

    function setError(input, errId, show) {
      const errEl = document.getElementById(errId);
      input.classList.toggle('is-invalid', show);
      if (errEl) errEl.classList.toggle('is-visible', show);
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusBox) statusBox.classList.add('d-none');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const subjectVal = subjectSelect.value.trim();
      const messageVal = messageInput.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      const phoneValid = !phoneVal || /^[+\d\s().-]{7,20}$/.test(phoneVal);

      setError(nameInput, 'errName', !nameVal);
      setError(emailInput, 'errEmail', !emailValid);
      setError(phoneInput, 'errPhone', !phoneValid);
      setError(subjectSelect, 'errSubject', !subjectVal);
      setError(messageInput, 'errMessage', !messageVal);

      if (!nameVal || !emailValid || !phoneValid || !subjectVal || !messageVal) {
        return;
      }

      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Validating...';

      const result = await submitEnquiry({
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        subject: subjectVal,
        message: messageVal
      });

      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;

      if (statusBox) {
        statusBox.classList.remove('d-none');
        if (result.delivered) {
          statusBox.textContent = 'Thank you. Your enquiry has been submitted to our concierge desk.';
        } else {
          statusBox.textContent =
            'Demonstration Mode: Your enquiry passed validation, but this form is in demonstration mode with no live backend connected, so your message was not actually delivered.';
        }
        form.reset();
      }
    });
  }

  function init() {
    populateContactDetails();
    prefillSubjectFromUrl();
    initEnquiryForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.ELITEASSIST_CONTACT_CONFIG = contactConfig;
})();
