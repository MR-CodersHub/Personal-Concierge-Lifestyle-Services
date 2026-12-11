/**
 * EliteAssist – Main Interactions
 * Handles subtle scroll-reveal animations and testimonial pagination dots.
 */
(function () {
  function revealInViewport(elements) {
    const triggerBottom = window.innerHeight + 140;
    elements.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll('.ea-reveal'));
    if (!elements.length) return;

    revealInViewport(elements);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '140px 0px 140px 0px' }
      );

      elements.forEach((el) => observer.observe(el));
    } else {
      elements.forEach((el) => el.classList.add('is-visible'));
    }

    window.addEventListener('scroll', () => revealInViewport(elements), { passive: true });
  }

  function initTestimonialDots() {
    const track = document.getElementById('eaTestimonialsTrack');
    const dots = document.querySelectorAll('.ea-dot');
    if (!track || !dots.length) return;

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        dots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');

        const cards = track.querySelectorAll('.ea-testimonial-card');
        if (cards[idx]) {
          cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        }
      });
    });
  }

  function initVirtualParallax() {
    const target = document.getElementById('eaVirtualParallax');
    if (!target) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (window.innerWidth < 992) {
        target.style.transform = '';
        return;
      }
      const rect = target.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * -0.04;
      const clamped = Math.max(-18, Math.min(18, offset));
      target.style.transform = `translateY(${clamped.toFixed(1)}px)`;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  function init() {
    initScrollReveal();
    initTestimonialDots();
    initVirtualParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
