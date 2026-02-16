(function(){
  'use strict';

  const WHATSAPP_URL = 'https://wa.me/573173752073?text=Hola%20somos%20empresa%20y%20queremos%20cotizar%20(B2B)';

  function trackCatalogEvent(eventName, label) {
    const cfg = window.CATALOGO_CONFIG || {};
    const pdfName = (label || '').split('/').pop() || 'unknown';
    if (cfg.analyticsId && typeof gtag === 'function') {
      gtag('event', eventName, { event_category: 'catalog', event_label: pdfName });
    }
    if (cfg.plausibleDomain && typeof plausible === 'function') {
      plausible(eventName, { props: { catalog: pdfName } });
    }
  }

  function normalize(str) {
    return (str || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  }

  function matchesSearch(item, query) {
    if (!query.trim()) return true;
    const q = normalize(query);
    const title = normalize(item.title);
    const desc = normalize(item.description);
    const tags = item.tags.map(normalize).join(' ');
    return title.includes(q) || desc.includes(q) || tags.includes(q);
  }

  function renderCards(items, container) {
    container.innerHTML = items.length ? items.map(item => `
      <article class="card" data-pdf="${item.pdf}" data-title="${item.title.replace(/"/g, '&quot;')}">
        <div class="card-head">
          <div class="tag">${item.categoryLabel}</div>
          <h4>${item.title}</h4>
        </div>
        <p>${item.description}</p>
        <div class="card-actions">
          <button type="button" class="btn primary btn-preview" aria-label="Vista previa de ${item.title}">Ver preview</button>
          <a class="btn ghost" href="${item.pdf}" download target="_blank" rel="noopener">Descargar</a>
        </div>
      </article>
    `).join('') : `
      <div class="empty-state" style="grid-column:1/-1">
        <p>No hay resultados para tu búsqueda. Prueba con términos como <em>proteína</em>, <em>omega</em> o <em>colágeno</em>.</p>
      </div>
    `;

    container.querySelectorAll('.btn-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.card');
        trackCatalogEvent('catalog_preview', card.dataset.pdf);
        openModal(card.dataset.pdf, card.dataset.title);
      });
    });
    container.querySelectorAll('.card-actions a[href$=".pdf"]').forEach(a => {
      a.addEventListener('click', () => trackCatalogEvent('catalog_download', a.getAttribute('href')));
    });
  }

  let catalogData = { items: [], categories: [] };

  fetch('data/catalogo.json').then(r => r.json()).then(data => {
    catalogData = data;
    initSearchAndFilter();
  }).catch(() => {
    document.getElementById('searchSection')?.remove();
    document.getElementById('catalogGrid').innerHTML = '<p class="empty-state">Error cargando catálogo. Recarga la página.</p>';
  });

  function initSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const filterChips = document.querySelectorAll('.filter-chip');
    const grid = document.getElementById('catalogGrid');

    function applyFilters() {
      const query = searchInput?.value || '';
      const activeCat = document.querySelector('.filter-chip.active')?.dataset?.category ?? '';
      let filtered = catalogData.items.filter(item => {
        const matchSearch = matchesSearch(item, query);
        const matchCat = activeCat === '' || item.category === activeCat;
        return matchSearch && matchCat;
      });
      renderCards(filtered, grid);
    }

    searchInput?.addEventListener('input', applyFilters);
    filterChips.forEach(chip => {
      chip.setAttribute('role', 'button');
      chip.setAttribute('aria-pressed', chip.classList.contains('active'));
      chip.addEventListener('click', () => {
        filterChips.forEach(c => {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('active');
        chip.setAttribute('aria-pressed', 'true');
        applyFilters();
      });
    });
    renderCards(catalogData.items, grid);
  }

  let lastFocusedBeforeModal = null;

  function openModal(pdfUrl, title) {
    const modal = document.getElementById('pdfModal');
    const frame = document.getElementById('modalFrame');
    const fallback = document.getElementById('modalFallback');
    const titleEl = document.getElementById('modalTitle');
    const downloadBtn = document.getElementById('modalDownload');
    const closeBtn = document.getElementById('modalClose');

    lastFocusedBeforeModal = document.activeElement;
    titleEl.textContent = title;
    downloadBtn.href = pdfUrl;
    frame.src = pdfUrl;
    fallback.style.display = 'none';
    frame.style.display = 'block';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById('pdfModal');
    const frame = document.getElementById('modalFrame');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    frame.src = 'about:blank';
    if (lastFocusedBeforeModal && lastFocusedBeforeModal.focus) lastFocusedBeforeModal.focus();
  }

  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('pdfModal')?.addEventListener('click', e => {
    if (e.target.id === 'pdfModal') closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  document.querySelectorAll('[id^="whatsapp"]').forEach(el => { el.href = WHATSAPP_URL; });

  fetch('data/version.json').then(r => r.json()).then(v => {
    const el = document.getElementById('lastUpdate');
    if (el) el.textContent = `Actualizado: ${v.date}`;
  }).catch(() => {});
})();
