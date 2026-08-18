/* ==========================================================================
   TECNISPORT C.A. - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initCatalogFilters();
  initLiveCalculator();
  initQuoteModal();
  initHubSearchAndFilters();
});

/* 1. Theme Toggle (Dark / Light Mode) */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    toggleBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });
}

/* 2. Mobile Menu Navigation */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

/* 3. Catalog Filters */
function initCatalogFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* 4. Live Calculator Logic */
function initLiveCalculator() {
  const categorySelect = document.getElementById('calc-category');
  const qtyInput = document.getElementById('calc-qty');
  const optLogo = document.getElementById('opt-logo');
  const optExpress = document.getElementById('opt-express');
  const optEmpaque = document.getElementById('opt-empaque');

  const resProdName = document.getElementById('res-prod-name');
  const resUnitPrice = document.getElementById('res-unit-price');
  const resDiscount = document.getElementById('res-discount');
  const resTotalPrice = document.getElementById('res-total-price');

  if (!categorySelect || !qtyInput) return;

  const basePrices = {
    balones: { name: 'Balones Deportivos', base: 18.00 },
    medallas: { name: 'Medallas Troqueladas', base: 3.50 },
    trofeos: { name: 'Trofeos & Copas', base: 28.00 },
    uniformes: { name: 'Kits de Uniformes Sublimados', base: 16.00 },
    tapas: { name: 'Tapas de Botellón 19L (Paquete 1k)', base: 45.00 },
    envases: { name: 'Envases PET Industriales (Millar)', base: 85.00 }
  };

  function updateCalc() {
    const catKey = categorySelect.value;
    const qty = parseInt(qtyInput.value) || 1;

    const prodInfo = basePrices[catKey] || basePrices['balones'];
    let unitPrice = prodInfo.base;

    // Add extra costs for custom options
    if (optLogo && optLogo.checked) unitPrice += 0.80;
    if (optExpress && optExpress.checked) unitPrice += 1.20;
    if (optEmpaque && optEmpaque.checked) unitPrice += 0.50;

    // Discount based on volume
    let discountPct = 0;
    if (qty >= 50 && qty < 100) discountPct = 5;
    else if (qty >= 100 && qty < 500) discountPct = 10;
    else if (qty >= 500) discountPct = 18;

    const subtotal = unitPrice * qty;
    const discountAmt = subtotal * (discountPct / 100);
    const total = subtotal - discountAmt;

    resProdName.textContent = prodInfo.name;
    resUnitPrice.textContent = `$${unitPrice.toFixed(2)} USD`;
    resDiscount.textContent = discountPct > 0 ? `-${discountPct}% ($${discountAmt.toFixed(2)})` : '0%';
    resTotalPrice.textContent = `$${total.toFixed(2)} USD`;
  }

  [categorySelect, qtyInput, optLogo, optExpress, optEmpaque].forEach(el => {
    if (el) el.addEventListener('input', updateCalc);
  });

  updateCalc();

  // Enviar por WhatsApp desde Cotizador
  const btnSendCalc = document.getElementById('btn-send-whatsapp-calc');
  if (btnSendCalc) {
    btnSendCalc.addEventListener('click', () => {
      const prodName = resProdName.textContent;
      const qty = qtyInput.value;
      const total = resTotalPrice.textContent;
      const msg = `Hola Tecnisport C.A., me interesa solicitar cotización para: ${prodName}. Cantidad: ${qty} unidades. Presupuesto estimado: ${total}.`;
      const url = `https://wa.me/584120000000?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
    });
  }
}

/* 5. Quote Modal Handling */
function initQuoteModal() {
  const modal = document.getElementById('quote-modal');
  const openBtn = document.getElementById('btn-open-quote');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal) return;

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  // Attach event to quick quote buttons on cards
  document.querySelectorAll('.quick-quote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pName = btn.getAttribute('data-product');
      const inputInterest = document.getElementById('q-interest');
      if (inputInterest) inputInterest.value = pName;
      modal.classList.add('active');
    });
  });
}

function submitQuoteForm(e) {
  e.preventDefault();
  const name = document.getElementById('q-name').value;
  const phone = document.getElementById('q-phone').value;
  const interest = document.getElementById('q-interest').value;
  const notes = document.getElementById('q-notes').value;

  const msg = `Hola Tecnisport C.A.! Mi nombre/empresa es ${name} (Tel: ${phone}). Quisiera cotización para: ${interest}. Detalles adicionales: ${notes}`;
  const url = `https://wa.me/584120000000?text=${encodeURIComponent(msg)}`;
  
  window.open(url, '_blank');
  document.getElementById('quote-modal').classList.remove('active');
}

/* 6. Hub Search & Filtering */
function initHubSearchAndFilters() {
  const searchInput = document.getElementById('hub-search');
  const hubTags = document.querySelectorAll('.hub-tag');
  const hubCards = document.querySelectorAll('.hub-card');

  if (!searchInput) return;

  function filterHub() {
    const query = searchInput.value.toLowerCase();
    const activeTag = document.querySelector('.hub-tag.active');
    const catFilter = activeTag ? activeTag.getAttribute('data-hub-cat') : 'all';

    hubCards.forEach(card => {
      const cardCat = card.getAttribute('data-hub-cat');
      const text = card.textContent.toLowerCase();

      const matchesCat = (catFilter === 'all' || cardCat === catFilter);
      const matchesSearch = text.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  searchInput.addEventListener('input', filterHub);

  hubTags.forEach(tag => {
    tag.addEventListener('click', () => {
      hubTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      filterHub();
    });
  });
}

/* Helper: Copy Hex color to clipboard */
function copyColor(hex) {
  navigator.clipboard.writeText(hex);
  alert(`Código de color ${hex} copiado al portapapeles!`);
}

function openNewsModal(id) {
  alert(`Abriendo artículo de TecniSport Hub N° ${id}. En la versión final abrirá el lector dinámico de noticias.`);
}
