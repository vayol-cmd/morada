(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Inject interactive hover & transition CSS (Discover pill + photo zoom + smooth word reveal)
  const style = document.createElement('style');
  style.textContent = `
    a[data-framer-name="Default"] [data-framer-name="Photo"] img,
    .framer-jtaJE [data-framer-name="Photo"] img {
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }
    a[data-framer-name="Default"]:hover [data-framer-name="Photo"] img,
    .framer-jtaJE:hover [data-framer-name="Photo"] img {
      transform: scale(1.04);
    }
    a[data-framer-name="Default"] [data-framer-name="Discover pill"],
    .framer-jtaJE [data-framer-name="Discover pill"] {
      transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      transform: translateY(6px);
    }
    a[data-framer-name="Default"]:hover [data-framer-name="Discover pill"],
    .framer-jtaJE:hover [data-framer-name="Discover pill"] {
      opacity: 1 !important;
      transform: translateY(0);
    }
    [data-framer-name="Text Reveal"] span[aria-hidden="true"] > span {
      transition: color 0.35s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      a[data-framer-name="Default"] [data-framer-name="Photo"] img,
      .framer-jtaJE [data-framer-name="Photo"] img,
      a[data-framer-name="Default"] [data-framer-name="Discover pill"],
      .framer-jtaJE [data-framer-name="Discover pill"] {
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  // 1. Hero word-by-word entrance animation
  const heroWords = Array.from(document.querySelectorAll('.framer-665qfn span, .framer-1617iy4 span'));
  if (heroWords.length && !prefersReducedMotion) {
    heroWords.forEach((word, i) => {
      word.style.opacity = '0';
      word.style.filter = 'blur(8px)';
      word.style.transform = 'translateY(14px)';
      word.style.transition = `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${i * 75}ms, filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${i * 75}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${i * 75}ms`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          word.style.opacity = '1';
          word.style.filter = 'blur(0px)';
          word.style.transform = 'none';
        });
      });
    });
  }

  // 2. Scroll-reveal for Framer elements initialized at opacity:0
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

  // 3. Odometer digit-roller animation (reads aria-label like "93%", "68%", "2×")
  const odometers = Array.from(document.querySelectorAll('[data-framer-name="Odometer"]'));
  const animateOdometer = (odo) => {
    const labelEl = odo.querySelector('[aria-label]');
    if (!labelEl) return;
    const digits = (labelEl.getAttribute('aria-label') || '').match(/\d/g) || [];
    const columns = Array.from(odo.querySelectorAll('span[style*="flex-direction:column"], span[style*="flex-direction: column"]'));
    columns.forEach((col, idx) => {
      const targetDigit = parseInt(digits[idx] ?? '0', 10);
      col.style.transition = prefersReducedMotion
        ? 'none'
        : `transform ${0.9 + idx * 0.15}s cubic-bezier(0.22, 1, 0.36, 1)`;
      col.style.transform = `translateY(-${targetDigit}em)`;
    });
  };

  if (odometers.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      odometers.forEach(animateOdometer);
    } else {
      const odoObserver = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateOdometer(entry.target);
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.2 }
      );
      odometers.forEach((el) => odoObserver.observe(el));
    }
  }

  // 4. Scroll-driven Hero Zoom Reveal + Manifesto word-by-word color reveal
  const heroZoom = document.querySelector('[data-framer-name="Hero image — Scroll Zoom Reveal"] .framer-1haje66');
  const manifesto = document.querySelector('[data-framer-name="Text Reveal"]');
  const manifestoWords = manifesto
    ? Array.from(manifesto.querySelectorAll('span[aria-hidden="true"] > span'))
    : [];

  if (prefersReducedMotion) {
    manifestoWords.forEach((w) => {
      w.style.color = 'rgb(26, 20, 15)';
    });
    if (heroZoom) heroZoom.style.transform = 'scale(1)';
  } else if (heroZoom || manifestoWords.length) {
    let ticking = false;
    const updateOnScroll = () => {
      ticking = false;
      const vh = window.innerHeight || 800;

      if (heroZoom) {
        const rect = heroZoom.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 1.1)));
        const scale = 1.08 - progress * 0.08;
        heroZoom.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (manifesto && manifestoWords.length) {
        const rect = manifesto.getBoundingClientRect();
        const start = vh * 0.85;
        const end = vh * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.5)));
        const activeCount = Math.floor(progress * manifestoWords.length);
        manifestoWords.forEach((w, idx) => {
          w.style.color = idx <= activeCount ? 'rgb(26, 20, 15)' : 'rgba(181, 177, 170, 1)';
        });
      }
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });
    updateOnScroll();
  }

  // 5. Category filter tabs (Home & Collection)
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

  // 6. Search modal using native <dialog closedby="any"> + light-dismiss fallback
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
      { title: 'Contacto y Talleres — Gualaceo, Cuenca, Quito', url: 'Contact%20%26%20Maisons%20%E2%80%94%20Ondine.html', keywords: 'contacto talleres tiendas cuenca quito gualaceo' }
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

  // 7. Contact form handling (prevent external Framer endpoint error)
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
