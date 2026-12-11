/**
 * EliteAssist – About Page Interactions
 * Handles clip-path image reveals, staggered philosophy cards,
 * and the interactive 4-stage process timeline.
 */
(function () {
  function revealVisibleElements(elements) {
    const triggerBottom = window.innerHeight + 160;
    elements.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  function initAboutReveals() {
    const clipItems = Array.from(document.querySelectorAll('.ea-clip-reveal'));
    if (!clipItems.length) return;

    revealVisibleElements(clipItems);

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
        { threshold: 0.01, rootMargin: '160px 0px 160px 0px' }
      );

      clipItems.forEach((el) => observer.observe(el));
    } else {
      clipItems.forEach((el) => el.classList.add('is-visible'));
    }

    window.addEventListener('scroll', () => revealVisibleElements(clipItems), { passive: true });
  }

  function initProcessTimeline() {
    const timeline = document.getElementById('eaProcessTimeline');
    const progress = document.getElementById('eaProcessProgress');
    const steps = document.querySelectorAll('.ea-process-step');
    if (!timeline || !progress || !steps.length) return;

    const progressMap = ['0%', '33.33%', '66.66%', '100%'];

    function activateStep(index) {
      steps.forEach((step, idx) => {
        step.classList.toggle('is-active', idx <= index);
      });
      progress.style.width = progressMap[index] || '100%';
    }

    steps.forEach((step, idx) => {
      step.addEventListener('click', () => activateStep(idx));
      step.addEventListener('mouseenter', () => activateStep(idx));
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activateStep(3);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '80px 0px 80px 0px' }
      );
      obs.observe(timeline);
    } else {
      activateStep(3);
    }
  }

  function init() {
    initAboutReveals();
    initProcessTimeline();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
