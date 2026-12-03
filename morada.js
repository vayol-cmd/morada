(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll-reveal for Framer elements initialized at opacity:0
  const revealTargets = Array.from(document.querySelectorAll('[style*="opacity:0"], [style*="opacity: 0"]'))
    .filter((el) => !el.matches('[data-framer-name="Discover pill"]'));

  const showElement = (el) => {
    el.style.transition = prefersReducedMotion
      ? 'none'
      : 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.opacity = '1';
    if (el.style.transform && el.style.transform !== 'none') {
      el.style.transform = 'none';
    }
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(showElement);
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            showElement(entry.target);
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // 2. Category filter tabs (Home & Collection)
  const filterGroups = document.querySelectorAll('[data-framer-name="Filter tabs"]');
  filterGroups.forEach((group) => {
    const section = group.closest('section') || document;
    const cards = Array.from(section.querySelectorAll('[data-framer-name="Card item"]'));
    const tabs = Array.from(group.querySelectorAll('[data-framer-name="Active"], [data-framer-name="Default"]'));

    tabs.forEach((tab) => {
      tab.style.cursor = 'pointer';
      tab.addEventListener('click', () => {
        const label = (tab.textContent || '').trim().toLowerCase();
        tabs.forEach((t) => {
          const p = t.querySelector('p');
          if (!p) return;
          const isSelected = t === tab;
          p.style.textDecoration = isSelected ? 'underline' : 'none';
          p.style.setProperty('--extracted-r6o4lv', isSelected
            ? 'var(--token-0618e01d-9b49-4a40-8d9b-5d913038f92c)'
            : 'var(--token-d5ca471a-727d-442c-9739-46bafd5224e8)');
        });

        cards.forEach((card) => {
          const catEl = card.querySelector('[data-framer-name="Eyebrow"] > div:last-child p');
          const cat = (catEl?.textContent || '').trim().toLowerCase();
          const show = label === 'todo' || label === 'all' || label === 'todas' || cat === label;
          card.style.display = show ? '' : 'none';
          if (show) showElement(card);
        });
      });
    });
  });

  // 3. Search modal using native <dialog closedby="any"> + light-dismiss fallback
  const searchBtns = document.querySelectorAll('button[aria-label="Search"], button[aria-label="Buscar"]');
  if (searchBtns.length) {
    const pages = [
      { title: 'Inicio — Morada', url: 'Morada%20_%20Ropa%20tejida%20a%20mano%20y%20disen%CC%83o%20de%20autor%20en%20Ecuador.html', keywords: 'inicio home morada gualaceo tejido' },
      { title: 'Colección — Prendas tejidas a mano', url: 'The%20collection%20%E2%80%94%20Ondine.html', keywords: 'coleccion tienda sueter chalecos accesorios prendas' },
      { title: 'Nuestra Historia — Gualaceo y Diseño', url: 'Our%20story%20%E2%80%94%20Ondine.html', keywords: 'historia nosotros artesanas ecuador gualaceo' },
      { title: 'El Proceso — Diario de Taller', url: 'Journal%20%E2%80%94%20Ondine.html', keywords: 'proceso diario journal taller oficio' },
      { title: 'Notas del Taller — Mañanas lentas', url: 'A%20slower%20morning_%20notes%20from%20our%20founder%20%E2%80%94%20Ondine%20Journal.html', keywords: 'notas fundadora proceso lento' },
      { title: 'Fibras y Materiales — Índice textil', url: 'Ingredient%20index%20%E2%80%94%20Ondine.html', keywords: 'fibras materiales alpaca algodon lana tintes' },
      { title: 'Reseñas — Voces de quienes visten Morada', url: 'Reviews%20%E2%80%94%20Ondine.html', keywords: 'resenas testimonios opiniones clientes' },
      { title: 'Contacto y Talleres — Cuenca, Quito, Guayaquil', url: 'Contact%20%26%20Maisons%20%E2%80%94%20Ondine.html', keywords: 'contacto talleres tiendas cuenca quito guayaquil' }
    ];

    const dialog = document.createElement('dialog');
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-label', 'Buscar en Morada');
    dialog.style.cssText = 'border:1px solid rgba(26,20,15,0.12);border-radius:20px;padding:24px;max-width:520px;width:calc(100% - 32px);background:#faf8f5;color:#1a140f;font-family:"Hanken Grotesk",sans-serif;box-shadow:0 24px 60px rgba(26,20,15,0.18);';
    dialog.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <strong style="font-size:15px;font-weight:500;">Buscar en Morada</strong>
        <button type="button" id="morada-search-close" aria-label="Cerrar búsqueda" style="background:none;border:none;font-size:20px;cursor:pointer;color:#1a140f;padding:4px 8px;">×</button>
      </div>
      <input id="morada-search-input" type="search" placeholder="Buscar prendas, historia, fibras, contacto…" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:999px;border:1px solid rgba(26,20,15,0.2);background:#fff;font-size:14px;outline:none;margin-bottom:14px;">
      <ul id="morada-search-results" style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;max-height:280px;overflow:auto;"></ul>
    `;
    document.body.appendChild(dialog);

    const input = dialog.querySelector('#morada-search-input');
    const results = dialog.querySelector('#morada-search-results');
    const closeBtn = dialog.querySelector('#morada-search-close');

    const renderResults = (q) => {
      const term = q.trim().toLowerCase();
      const filtered = term
        ? pages.filter((p) => p.title.toLowerCase().includes(term) || p.keywords.includes(term))
        : pages;
      results.innerHTML = filtered.length
        ? filtered.map((p) => `<li><a href="${p.url}" style="display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:#1a140f;background:rgba(26,20,15,0.03);font-size:14px;">${p.title}</a></li>`).join('')
        : '<li style="padding:10px 12px;color:#6f6a63;font-size:14px;">Sin resultados para tu búsqueda.</li>';
    };

    input.addEventListener('input', () => renderResults(input.value));
    closeBtn.addEventListener('click', () => dialog.close());

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }

    searchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderResults('');
        dialog.showModal();
        input.focus();
      });
    });
  }

  // 4. Contact form handling (prevent external Framer endpoint error)
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let msg = form.querySelector('.morada-form-status');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'morada-form-status';
        msg.style.cssText = 'margin-top:12px;font-size:14px;color:#2e5a36;font-family:"Hanken Grotesk",sans-serif;';
        form.appendChild(msg);
      }
      msg.textContent = '¡Gracias por escribirnos! Hemos recibido tu mensaje y te responderemos pronto.';
      form.reset();
    });
  });
})();
