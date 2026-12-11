/**
 * EliteAssist – Global Luxury Gold Dust, Sparkles & Empty-Space Decorations
 * Strategically decorates empty top/bottom bands, side gutters, heroes, CTAs,
 * and footer across every page without obstructing text or interactive UI.
 */
(function () {
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function createSVGElement(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
    return el;
  }

  function buildCornerArcSVG(posClass) {
    const svg = createSVGElement('svg', {
      class: `ea-deco-arc ${posClass}`,
      viewBox: '0 0 360 120',
      fill: 'none',
      'aria-hidden': 'true'
    });
    svg.appendChild(
      createSVGElement('path', {
        d: 'M10 15 Q 140 15, 220 68 T 350 105',
        stroke: 'currentColor',
        'stroke-width': '1'
      })
    );
    svg.appendChild(
      createSVGElement('path', {
        d: 'M10 30 Q 125 32, 200 78 T 320 112',
        stroke: 'currentColor',
        'stroke-width': '0.6',
        'stroke-dasharray': '3 4'
      })
    );
    return svg;
  }

  function buildEdgeOrnamentSVG(posClass) {
    const svg = createSVGElement('svg', {
      class: `ea-deco-edge-ornament ${posClass}`,
      viewBox: '0 0 360 18',
      fill: 'none',
      'aria-hidden': 'true'
    });
    svg.appendChild(createSVGElement('path', { d: 'M0 9 H164 M196 9 H360', stroke: 'currentColor', 'stroke-width': '0.75' }));
    svg.appendChild(createSVGElement('path', { d: 'M180 2 L187 9 L180 16 L173 9 Z', stroke: 'currentColor', 'stroke-width': '0.9' }));
    svg.appendChild(createSVGElement('circle', { cx: '180', cy: '9', r: '1.5', fill: 'currentColor' }));
    return svg;
  }

  // Empty-space coordinates strictly in top/bottom bands & outer left/right gutters
  const GUTTER_ZONES = [
    { left: 3, top: 8 },
    { left: 93, top: 10 },
    { left: 6, top: 86 },
    { left: 90, top: 88 },
    { left: 2, top: 46 },
    { left: 95, top: 52 },
    { left: 16, top: 6 },
    { left: 80, top: 7 },
    { left: 20, top: 91 },
    { left: 78, top: 90 }
  ];

  function createParticleLayer(container, dustCount, sparkleCount, useGutterZones) {
    if (!container || container.querySelector('.ea-gold-particles')) return;

    const computed = window.getComputedStyle(container);
    if (computed.position === 'static') {
      container.style.position = 'relative';
    }

    const layer = document.createElement('div');
    layer.className = 'ea-gold-particles';
    layer.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < dustCount; i++) {
      const dot = document.createElement('span');
      dot.className = 'ea-dust-particle';
      const size = 2 + ((i * 3) % 4);
      const zone = useGutterZones
        ? GUTTER_ZONES[i % GUTTER_ZONES.length]
        : { left: 6 + ((i * 19 + 7) % 88), top: 12 + ((i * 23 + 11) % 76) };

      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${zone.left}%`;
      dot.style.top = `${zone.top}%`;
      dot.style.setProperty('--ea-dur', `${10 + (i % 6) * 2}s`);
      dot.style.setProperty('--ea-delay', `${(i % 5) * 1.3}s`);
      dot.style.setProperty('--ea-drift-x', `${(i % 2 === 0 ? 1 : -1) * (6 + (i % 8))}px`);
      dot.style.setProperty('--ea-max-op', '0.45');
      layer.appendChild(dot);
    }

    for (let j = 0; j < sparkleCount; j++) {
      const sp = document.createElement('span');
      sp.className = 'ea-sparkle-dot';
      const zone = useGutterZones
        ? GUTTER_ZONES[(j * 2 + 1) % GUTTER_ZONES.length]
        : { left: 10 + ((j * 29 + 13) % 80), top: 16 + ((j * 31 + 9) % 70) };

      sp.style.left = `${zone.left}%`;
      sp.style.top = `${zone.top}%`;
      sp.style.setProperty('--ea-dur', `${5 + (j % 4) * 1.4}s`);
      sp.style.setProperty('--ea-delay', `${j * 1.5}s`);
      sp.style.setProperty('--ea-max-op', '0.55');
      layer.appendChild(sp);
    }

    container.prepend(layer);
  }

  function decorateContentSection(section, variantIdx, reducedMotion) {
    if (
      !section ||
      section.classList.contains('ea-hero-section') ||
      section.classList.contains('ea-estate-section') ||
      section.classList.contains('ea-living-banner-section') ||
      section.classList.contains('ea-services-cta') ||
      section.classList.contains('ea-final-cta-section') ||
      section.classList.contains('ea-about-cta-section') ||
      section.querySelector('.ea-section-deco-layer')
    ) {
      return;
    }

    section.classList.add('ea-deco-host');

    const decoLayer = document.createElement('div');
    decoLayer.className = 'ea-section-deco-layer';
    decoLayer.setAttribute('aria-hidden', 'true');

    // Vary bokeh placement naturally across sections
    const bokehA = document.createElement('span');
    bokehA.className = 'ea-gold-bokeh';
    bokehA.style.width = '240px';
    bokehA.style.height = '240px';
    if (variantIdx % 2 === 0) {
      bokehA.style.top = '-40px';
      bokehA.style.left = '-40px';
    } else {
      bokehA.style.top = '-30px';
      bokehA.style.right = '-40px';
    }
    decoLayer.appendChild(bokehA);

    const bokehB = document.createElement('span');
    bokehB.className = 'ea-gold-bokeh';
    bokehB.style.width = '210px';
    bokehB.style.height = '210px';
    if (variantIdx % 2 === 0) {
      bokehB.style.bottom = '-40px';
      bokehB.style.right = '-30px';
    } else {
      bokehB.style.bottom = '-35px';
      bokehB.style.left = '-30px';
    }
    decoLayer.appendChild(bokehB);

    // Curved gold arcs or top/bottom edge diamond dividers depending on variant
    const mod = variantIdx % 3;
    if (mod === 0) {
      decoLayer.appendChild(buildCornerArcSVG('ea-deco-arc-top-right'));
      decoLayer.appendChild(buildEdgeOrnamentSVG('is-bottom'));
    } else if (mod === 1) {
      decoLayer.appendChild(buildCornerArcSVG('ea-deco-arc-bottom-left'));
      decoLayer.appendChild(buildEdgeOrnamentSVG('is-top'));
    } else {
      decoLayer.appendChild(buildCornerArcSVG('ea-deco-arc-top-left'));
      decoLayer.appendChild(buildCornerArcSVG('ea-deco-arc-bottom-right'));
    }

    if (!reducedMotion) {
      const isMobile = window.innerWidth < 768;
      // Add subtle floating diamond particles in outer empty zones
      const diamondCount = isMobile ? 2 : 4;
      for (let d = 0; d < diamondCount; d++) {
        const dia = document.createElement('span');
        dia.className = 'ea-diamond-particle';
        const zone = GUTTER_ZONES[(variantIdx + d * 3) % GUTTER_ZONES.length];
        dia.style.left = `${zone.left}%`;
        dia.style.top = `${zone.top}%`;
        dia.style.setProperty('--ea-dur', `${9 + d * 2}s`);
        dia.style.setProperty('--ea-delay', `${d * 1.4}s`);
        decoLayer.appendChild(dia);
      }

      createParticleLayer(section, isMobile ? 3 : 6, isMobile ? 1 : 3, true);
    }

    section.prepend(decoLayer);
  }

  function initGlobalEffects() {
    const reduced = prefersReducedMotion();
    const isMobile = window.innerWidth < 768;

    if (!reduced) {
      document.querySelectorAll('.ea-hero-wrapper').forEach((el) => {
        createParticleLayer(el, isMobile ? 5 : 9, isMobile ? 2 : 4, false);
      });

      document
        .querySelectorAll('.ea-services-cta, .ea-final-cta-section, .ea-about-cta-section, .ea-footer')
        .forEach((el) => {
          createParticleLayer(el, isMobile ? 4 : 7, isMobile ? 2 : 3, false);
        });
    }

    // Decorate empty spaces of every content section across all pages
    const sections = document.querySelectorAll('main section');
    sections.forEach((sec, idx) => {
      decorateContentSection(sec, idx, reduced);
    });

    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('ea-animations-paused', document.hidden);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalEffects);
  } else {
    initGlobalEffects();
  }
})();
