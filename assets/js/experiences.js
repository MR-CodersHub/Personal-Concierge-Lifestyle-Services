/**
 * EliteAssist – Experiences Page Interactions
 * Renders category filters, asymmetric property gallery, preview gallery modal,
 * and curated lifestyle experiences using safe DOM construction.
 */
(function () {
  let activeCategory = 'All Spaces';

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function openPreviewGallery(property) {
    const modalEl = document.getElementById('eaPropertyPreviewModal');
    const titleEl = document.getElementById('eaPreviewTitle');
    const subtitleEl = document.getElementById('eaPreviewSubtitle');
    const mainImg = document.getElementById('eaPreviewMainImg');
    const thumbsWrap = document.getElementById('eaPreviewThumbs');
    const descEl = document.getElementById('eaPreviewDesc');
    const highlightsList = document.getElementById('eaPreviewHighlights');

    if (!modalEl || !property) return;

    titleEl.textContent = property.name;
    subtitleEl.textContent = `${property.category} · ${property.tourType}`;
    descEl.textContent = property.description;

    const images = property.galleryImages && property.galleryImages.length
      ? property.galleryImages
      : [{ label: property.name, src: property.coverImage }];

    mainImg.src = images[0].src;
    mainImg.alt = images[0].label;

    thumbsWrap.textContent = '';
    images.forEach((imgObj, idx) => {
      const btn = createEl('button', `ea-preview-thumb-btn ${idx === 0 ? 'is-active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('aria-label', imgObj.label);
      const img = createEl('img');
      img.src = imgObj.src;
      img.alt = imgObj.label;
      btn.appendChild(img);

      btn.addEventListener('click', () => {
        mainImg.src = imgObj.src;
        mainImg.alt = imgObj.label;
        thumbsWrap.querySelectorAll('.ea-preview-thumb-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });

      thumbsWrap.appendChild(btn);
    });

    highlightsList.textContent = '';
    (property.highlights || []).forEach((item) => {
      const li = createEl('li', '', item);
      highlightsList.appendChild(li);
    });

    if (typeof window.bootstrap !== 'undefined') {
      const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  }

  function renderFilters() {
    const bar = document.getElementById('eaPropertyFilterBar');
    const categories = window.ELITEASSIST_PROPERTY_CATEGORIES || [];
    if (!bar || !categories.length) return;

    bar.textContent = '';
    categories.forEach((cat) => {
      const btn = createEl('button', `ea-filter-btn ${cat === activeCategory ? 'is-active' : ''}`, cat);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', cat === activeCategory ? 'true' : 'false');

      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderFilters();
        renderPropertyGrid();
      });

      bar.appendChild(btn);
    });
  }

  function renderPropertyGrid() {
    const grid = document.getElementById('eaPropertyGrid');
    const properties = window.ELITEASSIST_PROPERTIES || [];
    if (!grid) return;

    const filtered = activeCategory === 'All Spaces'
      ? properties
      : properties.filter(
          (p) => p.category === activeCategory || (p.filterTags && p.filterTags.includes(activeCategory))
        );

    grid.textContent = '';

    filtered.forEach((prop, idx) => {
      const hasTour =
        window.EliteAssistVirtualTour && window.EliteAssistVirtualTour.hasValidPanoramas(prop);

      const card = createEl('article', 'ea-property-card');
      if (activeCategory === 'All Spaces' && (idx === 0 || idx === 3)) {
        card.classList.add('is-featured');
      }

      const media = createEl('div', 'ea-property-media');
      const img = createEl('img');
      img.src = prop.coverImage;
      img.alt = prop.name;
      media.appendChild(img);

      const statusText = hasTour ? 'Virtual Tour Available' : '360° Tour Coming Soon';
      const statusBadge = createEl('span', `ea-property-status ${hasTour ? 'is-live' : ''}`, statusText);
      media.appendChild(statusBadge);
      card.appendChild(media);

      const body = createEl('div', 'ea-property-body');
      const top = createEl('div');
      top.appendChild(createEl('p', 'ea-eyebrow mb-1', prop.category));
      top.appendChild(createEl('h3', 'ea-card-title mb-1', prop.name));
      top.appendChild(
        createEl(
          'div',
          'ea-property-meta',
          hasTour ? `${prop.roomCount} Connected Spaces · 360° Tour Ready` : `${prop.roomCount} Rooms · 360° tour coming soon`
        )
      );
      top.appendChild(createEl('p', 'ea-card-desc mb-3', prop.shortDescription));
      body.appendChild(top);

      const actions = createEl('div', 'ea-property-actions');

      if (hasTour) {
        const tourBtn = createEl('button', 'btn ea-btn-gold', 'Explore Virtual 360°');
        tourBtn.type = 'button';
        tourBtn.addEventListener('click', () => {
          window.EliteAssistVirtualTour.open(prop);
        });
        actions.appendChild(tourBtn);

        const previewBtn = createEl('button', 'btn ea-btn-ivory', 'Preview Gallery');
        previewBtn.type = 'button';
        previewBtn.addEventListener('click', () => openPreviewGallery(prop));
        actions.appendChild(previewBtn);
      } else {
        const previewBtn = createEl('button', 'btn ea-btn-ivory', 'View Property Preview');
        previewBtn.type = 'button';
        previewBtn.addEventListener('click', () => openPreviewGallery(prop));
        actions.appendChild(previewBtn);

        const comingSoonNote = createEl('span', 'small ea-muted-text', '360° tour coming soon');
        actions.appendChild(comingSoonNote);
      }

      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderCuratedExperiences() {
    const grid = document.getElementById('eaCuratedGrid');
    const items = window.ELITEASSIST_CURATED_EXPERIENCES || [];
    if (!grid || !items.length) return;

    grid.textContent = '';
    items.forEach((item, idx) => {
      const card = createEl('article', `ea-curated-item ea-curated-${idx + 1}`);
      const img = createEl('img');
      img.src = item.image;
      img.alt = item.title;
      card.appendChild(img);
      card.appendChild(createEl('div', 'ea-curated-overlay'));

      const content = createEl('div', 'ea-curated-content');
      content.appendChild(createEl('p', 'ea-eyebrow mb-1', item.number));
      content.appendChild(createEl('h3', '', item.title));
      content.appendChild(createEl('p', '', item.description));

      const link = createEl('a', 'ea-explore-link');
      link.href = item.href;
      link.appendChild(createEl('span', '', item.linkLabel));
      const icon = createEl('i', 'bi bi-arrow-right');
      icon.setAttribute('aria-hidden', 'true');
      link.appendChild(icon);
      content.appendChild(link);

      card.appendChild(content);
      grid.appendChild(card);
    });
  }

  function init() {
    renderFilters();
    renderPropertyGrid();
    renderCuratedExperiences();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
