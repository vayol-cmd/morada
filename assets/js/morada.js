(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scriptEl = document.querySelector('script[src*="assets/js/morada.js"]');
  const rootPrefix = scriptEl && scriptEl.getAttribute('src').startsWith('../') ? '../' : '';

  // Enforce minimum 14px for body/running text
  requestAnimationFrame(() => {
    document.querySelectorAll('p, li, input, textarea').forEach((el) => {
      if (el.closest('[data-framer-name="Odometer"], [data-framer-name="Counter"], [data-framer-name="Chip"]')) return;
      const cs = window.getComputedStyle(el);
      const size = parseFloat(cs.fontSize);
      if (size > 0 && size < 14 && cs.textTransform !== 'uppercase') {
        el.style.setProperty('font-size', '14px', 'important');
      }
    });
  });

  // Inject interactive hover, transition & mobile responsive CSS
  const style = document.createElement('style');
  style.id = 'morada-responsive-styles';
  style.textContent = `
    *, *::before, *::after {
      box-sizing: border-box;
    }
    html, body {
      overflow-x: clip;
      max-width: 100%;
    }
    footer .framer-uo00mv {
      width: 100% !important;
      max-width: 1085px !important;
      height: auto !important;
      aspect-ratio: 1443 / 346 !important;
    }
    footer .framer-uo00mv img {
      object-fit: contain !important;
    }
    @media (min-width: 1200px) {
      .framer-c7hyf .framer-1e60uqi {
        justify-content: flex-start !important;
        padding-left: 140px !important;
      }
    }
    /* Tablet & smaller (<= 1199.98px): prevent right-edge clipping */
    @media (max-width: 1199.98px) {
      section,
      [data-framer-name="Inner"],
      [data-framer-name="Header"],
      [data-framer-name="Row"] {
        max-width: 100% !important;
      }
      [data-framer-name="Header"] {
        flex-wrap: wrap !important;
        gap: 12px !important;
      }
      [data-framer-name="Header"] p {
        white-space: normal !important;
      }
      header[data-framer-name="Nav Wrap"] {
        left: 16px !important;
        right: 16px !important;
        width: auto !important;
        max-width: calc(100vw - 32px) !important;
      }
      header[data-framer-name="Nav Wrap"] .framer-1ylwip1-container,
      nav[data-framer-name="Desktop"] {
        width: 100% !important;
        max-width: 100% !important;
      }
      nav[data-framer-name="Desktop"] [data-framer-name="Top Bar"] {
        padding-inline: 16px !important;
        gap: 10px !important;
      }
      [data-framer-name="Products grid"],
      [data-framer-name="Masonry"],
      [data-framer-name="Articles"] {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 20px !important;
        width: 100% !important;
      }
      [data-framer-name="Card item"],
      [data-framer-name="Tile"],
      [data-framer-name="Article"] {
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
      }
      /* Hide tablet/mobile-hidden columns (e.g. Presente en in Fibras) */
      .hidden-1h56re5 {
        display: none !important;
      }
    }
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

    /* Mobile navbar (shown <= 809.98px) */
    #morada-mobile-nav {
      display: none;
    }
    @media (max-width: 809.98px) {
      /* Stack all section Headers vertically on mobile */
      [data-framer-name="Header"] {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 12px !important;
        width: 100% !important;
      }
      [data-framer-name="Header"] > div {
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Header"] h2 {
        font-size: clamp(32px, 8.5vw, 48px) !important;
        line-height: 1.08 !important;
      }
      /* Hide desktop navbar and top announcement bar on mobile */
      header[data-framer-name="Nav Wrap"],
      [data-framer-name="Announcement"] {
        display: none !important;
      }
      /* Un-hide ALL SSR section/footer variants on mobile (except Nav Wrap & Scroll cue) */
      section .ssr-variant,
      footer .ssr-variant,
      [data-framer-name="Benefits"] {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Chips"] {
        display: flex !important;
        flex-flow: row wrap !important;
        gap: 6px !important;
        width: 100% !important;
      }
      [data-framer-name="Chip"] {
        padding: 5px 10px !important;
        width: auto !important;
        flex: 0 1 auto !important;
      }
      [data-framer-name="Chip"] p {
        font-size: 11px !important;
        line-height: 1.2 !important;
      }
      [data-framer-name="Scroll cue"],
      .hidden-im3m4l,
      aside.hidden-1hcad3t {
        display: none !important;
      }
      /* Universal H1 / H2 mobile scaling across all 16 pages */
      h1,
      [data-framer-name="Hero"] h1,
      [data-framer-name="Hero"] .framer-1617iy4 p {
        font-size: clamp(36px, 10vw, 56px) !important;
        line-height: 1.06 !important;
        overflow-wrap: break-word !important;
      }
      h2 {
        font-size: clamp(28px, 7.8vw, 42px) !important;
        line-height: 1.12 !important;
        overflow-wrap: break-word !important;
      }
      h1 span, h1 em, h2 span, h2 em, h3 span, h3 em {
        font-size: inherit !important;
        line-height: inherit !important;
      }
      /* Stack multi-column containers across Product, Tienda, Contacto, Fibras, Diario, Footer */
      section[data-framer-name="Product"],
      [data-framer-name="Split"],
      [data-framer-name="Featured"],
      [data-framer-name="Maisons"],
      [data-framer-name="FAQ"],
      [data-framer-name="Row"],
      [data-framer-name="Stats"],
      [data-framer-name="Columns"],
      footer [data-framer-name="Top"],
      footer [data-framer-name="Newsletter"] form {
        flex-direction: column !important;
        grid-template-columns: minmax(0, 1fr) !important;
        gap: 24px !important;
        width: 100% !important;
      }
      /* Keep mini product link inside process cards horizontal & left-aligned */
      a[data-framer-name="Product"] {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 16px !important;
        width: 100% !important;
      }
      a[data-framer-name="Product"] > .ssr-variant {
        display: contents !important;
      }
      a[data-framer-name="Product"] [data-framer-name="Text"] {
        align-items: flex-start !important;
        text-align: left !important;
        flex: 1 1 auto !important;
        min-width: 0 !important;
      }
      footer [data-framer-name="Links"] {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 24px 16px !important;
        width: 100% !important;
      }
      [data-framer-name="Grid"],
      [data-framer-name="List"] {
        grid-template-columns: minmax(0, 1fr) !important;
        gap: 20px !important;
      }
      [data-framer-name="Gallery"],
      [data-framer-name="Gallery"] > div {
        width: 100% !important;
        max-width: 100% !important;
      }
      /* Product gallery thumbnails: 3-column horizontal row on mobile instead of narrow vertical stack */
      [data-framer-name="Gallery grid"] {
        display: grid !important;
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 6px !important;
        width: 100% !important;
      }
      [data-framer-name="Gallery grid"] > .ssr-variant {
        display: contents !important;
      }
      [data-framer-name="Gallery image"] {
        width: 100% !important;
        min-width: 0 !important;
        flex: none !important;
        aspect-ratio: 3 / 4 !important;
        height: auto !important;
      }
      [data-framer-name="Manifesto — Text Reveal"] [data-framer-name="Text Reveal"],
      .framer-1x6mop4-container {
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Manifesto — Text Reveal"] [data-framer-name="Text Reveal"] p,
      [data-framer-name="Text Reveal"] p,
      [data-framer-name="Text Reveal"] p[style] {
        font-size: clamp(23px, 6vw, 29px) !important;
        line-height: 1.3 !important;
        width: 100% !important;
        max-width: 100% !important;
        overflow-wrap: break-word !important;
      }
      [data-framer-name="Products grid"],
      [data-framer-name="Products"],
      [data-framer-name="Products A"],
      [data-framer-name="Products B"],
      [data-framer-name="Grid"] > div,
      [data-framer-name="Masonry"],
      [data-framer-name="Articles"],
      .framer-128zq46 {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) !important;
        gap: 28px !important;
        width: 100% !important;
      }
      [data-framer-name="Products"] > .ssr-variant {
        display: contents !important;
      }
      [data-framer-name="Products A"] > div,
      [data-framer-name="Products B"] > div,
      [data-framer-name="Card item"] > div,
      [data-framer-name="Card item"] a,
      [data-framer-name="Article"] a,
      [data-framer-name="Tile"] > div {
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Card item"] [data-framer-name="Media"],
      [data-framer-name="Article"] [data-framer-name="Media"] {
        width: 100% !important;
        aspect-ratio: 3 / 4 !important;
        height: auto !important;
      }
      [data-framer-name="Tile"][data-framer-name="Tile"] {
        height: auto !important;
        min-height: 0 !important;
      }
      [data-framer-name="Image tile"] {
        aspect-ratio: 4 / 5 !important;
        height: auto !important;
        width: 100% !important;
      }
      [data-framer-name="Counters"] {
        display: flex !important;
        flex-direction: column !important;
        gap: 28px !important;
        align-items: flex-start !important;
      }
      [data-framer-name="Benefits"] {
        display: flex !important;
        flex-direction: column !important;
        gap: 0 !important;
        width: 100% !important;
      }
      [data-framer-name="Benefit"] {
        display: flex !important;
        flex-flow: row wrap !important;
        align-items: baseline !important;
        gap: 6px 12px !important;
        padding: 16px 0 !important;
        width: 100% !important;
      }
      [data-framer-name="Benefit"] > div:nth-child(1) {
        flex: 0 0 auto !important;
        width: auto !important;
      }
      [data-framer-name="Benefit"] > div:nth-child(2) {
        flex: 1 1 auto !important;
        width: auto !important;
      }
      [data-framer-name="Benefit"] > div:nth-child(3) {
        flex: 1 0 100% !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Text Reveal"] p {
        font-size: clamp(23px, 6vw, 29px) !important;
        line-height: 1.3 !important;
      }
      [data-framer-name="Hero"] h1,
      [data-framer-name="Hero"] .framer-1617iy4 p {
        font-size: clamp(44px, 12.5vw, 68px) !important;
        line-height: 1.02 !important;
      }
      [data-framer-root] > section:first-of-type,
      [data-framer-name="Hero"] {
        padding-top: 96px !important;
        padding-inline: 20px !important;
      }
      [data-framer-name="Inner"] {
        padding-inline: 20px !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      [data-framer-name="Hero"] [data-framer-name="Inner"] {
        padding-inline: 0 !important;
      }
      /* Scale down oversized odometer numbers on mobile (only inside Counter/Odometer, not Text Reveal) */
      [data-framer-name="Counter"] [aria-label] > span[aria-hidden="true"],
      [data-framer-name="Odometer"] [aria-label] > span[aria-hidden="true"],
      [data-framer-name="Counters"] [aria-label] > span[aria-hidden="true"] {
        font-size: clamp(54px, 17vw, 96px) !important;
      }
      [data-framer-name="Stat"] {
        min-width: 0 !important;
        overflow: hidden !important;
      }
      [data-framer-name="Stat"] [aria-label] > span[aria-hidden="true"],
      [data-framer-name="Stat"] [aria-label] span[style*="font-size"] {
        font-size: clamp(34px, 9.5vw, 48px) !important;
      }
      /* Stack 2-column rows on mobile, but keep FAQ accordion rows horizontal */
      [data-framer-name="Row"],
      [data-framer-name="Stats"] {
        flex-direction: column !important;
        gap: 24px !important;
      }
      [data-framer-name="Row"][role="button"] {
        flex-direction: row !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 16px !important;
      }
      [data-framer-name="Row"][role="button"] > div:first-child {
        flex: 1 1 auto !important;
        width: auto !important;
        min-width: 0 !important;
      }
      /* Fix width:1px flex children collapsing to 1 letter per line when stacked on mobile */
      [data-framer-name="Stats"] > div,
      [data-framer-name="Split"] > div,
      [data-framer-name="Featured"] > div,
      [data-framer-name="Maisons"] > div,
      footer [data-framer-name="Top"] > div {
        width: 100% !important;
        max-width: 100% !important;
        flex: none !important;
        min-width: 0 !important;
      }
      [data-framer-name="Stats"] > div {
        padding: 16px 0 0 !important;
        --border-left-width: 0px !important;
        --border-top-width: 1px !important;
      }
      [data-framer-name="Stats"] > div:first-child {
        padding-top: 0 !important;
        --border-top-width: 0px !important;
      }
      [data-framer-name="Stats"] [data-framer-component-type="RichTextContainer"],
      [data-framer-name="Stats"] p {
        width: 100% !important;
        max-width: 100% !important;
        white-space: normal !important;
      }
      [data-framer-name="Stats"] p[style*="72px"] {
        font-size: clamp(44px, 12vw, 60px) !important;
      }
      /* Fibras table rows on mobile: left-aligned and full-width */
      #index article[data-framer-name="Row"] {
        align-items: flex-start !important;
        text-align: left !important;
      }
      #index article[data-framer-name="Row"] .framer-1t1sbqt {
        width: 100% !important;
        flex: none !important;
        justify-content: flex-start !important;
      }
      [data-framer-name="Sticky image"] {
        position: relative !important;
        top: 0 !important;
        width: 100% !important;
        max-height: 440px !important;
      }
      /* Mobile floating glass nav */
      #morada-mobile-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: fixed;
        top: 12px;
        left: 16px;
        right: 16px;
        z-index: 9999;
        padding: 10px 14px 10px 18px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        box-shadow: 0 10px 24px rgba(26, 20, 15, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.9);
        font-family: "Hanken Grotesk", sans-serif;
      }
      #morada-mobile-nav .morada-m-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      #morada-mobile-nav button {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid rgba(26, 20, 15, 0.1);
        background: rgba(255, 255, 255, 0.6);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #1a140f;
        padding: 0;
      }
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

  // 0. Mobile Hamburger Navbar + Drawer (<dialog closedby="any">)
  const desktopLogo = document.querySelector('header img');
  const logoSrc = desktopLogo ? desktopLogo.getAttribute('src') : `${rootPrefix}assets/MORADA%20antiguas/logos/morada-isotipo-m-negro.webp`;

  const mobileNav = document.createElement('nav');
  mobileNav.id = 'morada-mobile-nav';
  mobileNav.setAttribute('aria-label', 'Navegación móvil');
  mobileNav.innerHTML = `
    <a href="${rootPrefix}index.html" style="display:inline-flex;align-items:center;text-decoration:none;">
      <img src="${logoSrc}" alt="Morada" style="height:22px;width:auto;object-fit:contain;display:block;">
    </a>
    <div class="morada-m-actions">
      <button type="button" id="morada-m-search" aria-label="Buscar">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
      </button>
      <button type="button" id="morada-m-menu" aria-label="Abrir menú" aria-expanded="false">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
      </button>
    </div>
  `;
  document.body.prepend(mobileNav);

  const drawer = document.createElement('dialog');
  drawer.id = 'morada-mobile-drawer';
  drawer.setAttribute('closedby', 'any');
  drawer.setAttribute('aria-label', 'Menú de navegación');
  drawer.style.cssText = 'margin:0 0 0 auto;height:100dvh;max-height:100dvh;width:min(86vw, 340px);border:none;border-left:1px solid rgba(26,20,15,0.1);padding:24px;background:#faf8f5;color:#1a140f;font-family:"Hanken Grotesk",sans-serif;box-shadow:-16px 0 48px rgba(26,20,15,0.16);box-sizing:border-box;';
  drawer.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;">
      <img src="${logoSrc}" alt="Morada" style="height:22px;width:auto;object-fit:contain;">
      <button type="button" id="morada-drawer-close" aria-label="Cerrar menú" style="width:38px;height:38px;border-radius:999px;border:1px solid rgba(26,20,15,0.14);background:#fff;font-size:20px;cursor:pointer;color:#1a140f;display:inline-flex;align-items:center;justify-content:center;">×</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      <a href="${rootPrefix}index.html" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">Inicio</a>
      <a href="${rootPrefix}tienda/" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">Tienda</a>
      <div style="padding:10px 4px 12px;border-bottom:1px solid rgba(26,20,15,0.08);display:flex;flex-direction:column;gap:8px;">
        <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7a746c;">Prendas personalizables</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${rootPrefix}sueteres/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Suéteres</a>
          <a href="${rootPrefix}chalecos/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Chalecos</a>
          <a href="${rootPrefix}chompas/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Chompas</a>
          <a href="${rootPrefix}accesorios/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Accesorios</a>
        </div>
      </div>
      <a href="${rootPrefix}nosotros/" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">Nosotros</a>
      <a href="${rootPrefix}el-proceso/" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">El proceso</a>
      <a href="${rootPrefix}fibras/" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">Fibras y materiales</a>
      <a href="${rootPrefix}resenas/" style="padding:12px 4px;font-size:18px;text-decoration:none;color:#1a140f;border-bottom:1px solid rgba(26,20,15,0.08);">Reseñas</a>
      <a href="${rootPrefix}contacto/" style="margin-top:16px;padding:14px 20px;border-radius:999px;background:#1a140f;color:#faf8f5;text-align:center;font-size:15px;font-weight:500;text-decoration:none;">Contacto · WhatsApp</a>
    </div>
    <p style="margin-top:24px;font-size:12px;color:#7a746c;line-height:1.5;">100% lana de oveja con teñidos artesanales · Marca de Cuenca, Ecuador · Tejido en Gualaceo · Envíos internacionales</p>
  `;
  document.body.appendChild(drawer);

  const menuBtn = mobileNav.querySelector('#morada-m-menu');
  const drawerClose = drawer.querySelector('#morada-drawer-close');
  menuBtn.addEventListener('click', () => {
    menuBtn.setAttribute('aria-expanded', 'true');
    drawer.showModal();
  });
  drawerClose.addEventListener('click', () => drawer.close());
  drawer.addEventListener('close', () => menuBtn.setAttribute('aria-expanded', 'false'));
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    drawer.addEventListener('click', (event) => {
      if (event.target !== drawer) return;
      const rect = drawer.getBoundingClientRect();
      const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
      if (!inside) drawer.close();
    });
  }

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

  // 3. Odometer digit-roller animation (reads aria-label like "93%", "68%", "2×", "2021", "500+", "5")
  const odometers = Array.from(document.querySelectorAll('[aria-label]')).filter((el) =>
    el.querySelector('span[style*="flex-direction:column"], span[style*="flex-direction: column"]')
  );
  const animateOdometer = (labelEl) => {
    const digits = (labelEl.getAttribute('aria-label') || '').match(/\d/g) || [];
    const columns = Array.from(labelEl.querySelectorAll('span[style*="flex-direction:column"], span[style*="flex-direction: column"]'));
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
  const manifestoP = manifesto ? manifesto.querySelector('p') : null;
  if (manifestoP) {
    const syncManifestoSize = () => {
      if (window.innerWidth <= 809.98) {
        manifestoP.style.setProperty('font-size', 'clamp(23px, 6vw, 29px)', 'important');
        manifestoP.style.setProperty('line-height', '1.3', 'important');
      } else {
        manifestoP.style.fontSize = '56px';
        manifestoP.style.lineHeight = '1.18em';
      }
    };
    syncManifestoSize();
    window.addEventListener('resize', syncManifestoSize, { passive: true });
  }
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
      { title: 'Inicio — Morada', url: `${rootPrefix}index.html`, keywords: 'inicio home morada gualaceo tejido' },
      { title: 'Tienda — Todas las prendas', url: `${rootPrefix}tienda/`, keywords: 'coleccion tienda prendas' },
      { title: 'Suéter Andino — Personalizar', url: `${rootPrefix}sueteres/`, keywords: 'sueter sueteres personalizar color talla mangas cuello' },
      { title: 'Chaleco Páramo — Personalizar', url: `${rootPrefix}chalecos/`, keywords: 'chaleco chalecos personalizar color talla cuello' },
      { title: 'Chompa Solsticio — Personalizar', url: `${rootPrefix}chompas/`, keywords: 'chompa chompas personalizar color talla mangas cuello' },
      { title: 'Accesorios Niebla — Personalizar', url: `${rootPrefix}accesorios/`, keywords: 'accesorios bufanda gorro personalizar color textura' },
      { title: 'Nuestra Historia — Gualaceo y Diseño', url: `${rootPrefix}nosotros/`, keywords: 'historia nosotros artesanas ecuador gualaceo' },
      { title: 'El Proceso — Diario de Taller', url: `${rootPrefix}el-proceso/`, keywords: 'proceso diario journal taller oficio' },
      { title: 'Notas del Taller — Mañanas lentas', url: `${rootPrefix}diario/`, keywords: 'notas fundadora proceso lento' },
      { title: 'Fibras y Materiales — Índice textil', url: `${rootPrefix}fibras/`, keywords: 'fibras materiales lana oveja tenidos artesanales fibras' },
      { title: 'Reseñas — Voces de quienes visten Morada', url: `${rootPrefix}resenas/`, keywords: 'resenas testimonios opiniones clientes' },
      { title: 'Contacto — Atención por WhatsApp y Envíos Internacionales', url: `${rootPrefix}contacto/`, keywords: 'contacto taller gualaceo envios internacionales ecuador' }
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

  // 7. Interactive Garment Customizer on Product Pages (no Prenda selector; inferred from page)
  const pillsContainer = document.querySelector('[data-framer-name="Pills"]');
  if (pillsContainer) {
    const sizeWrapper = pillsContainer.parentElement;
    const enquiryLinks = Array.from(document.querySelectorAll('[data-framer-name="Enquiry actions"] a'));
    const productType = (document.body.dataset.moradaProduct || document.title.split('—')[0] || 'Prenda').trim();
    const isVest = /chaleco/i.test(productType);
    const isAccessory = /accesorio|bufanda|gorro/i.test(productType);

    const state = isAccessory
      ? { formato: 'Estándar', fondo: 'Crudo Natural', diseno: 'Manchas', detalle: 'Negro', textura: 'Punto grueso' }
      : isVest
        ? { talla: 'M', fondo: 'Crudo Natural', diseno: 'Manchas', detalle: 'Negro', cuello: 'En V' }
        : { talla: 'M', fondo: 'Crudo Natural', diseno: 'Cuadros', detalle: 'Fucsia / Rosa', mangas: 'Larga', cuello: 'Redondo' };

    const baseColors = [
      { name: 'Crudo Natural', hex: '#ebe4d8' },
      { name: 'Lila', hex: '#b8a1c9' },
      { name: 'Rosa', hex: '#eab3c6' },
      { name: 'Fucsia', hex: '#b8296e' },
      { name: 'Verde Oliva', hex: '#646b47' },
      { name: 'Azul Marino', hex: '#223659' },
      { name: 'Gris Topo', hex: '#857b75' },
      { name: 'Carbón', hex: '#22201e' },
    ];

    const detailColors = [
      { name: 'Negro', hex: '#22201e' },
      { name: 'Fucsia / Rosa', hex: '#d9488a' },
      { name: 'Naranja / Mostaza', hex: '#d9822b' },
      { name: 'Lila', hex: '#b8a1c9' },
      { name: 'Verde', hex: '#4c6e51' },
      { name: 'Azul', hex: '#3867a6' },
      { name: 'Crudo', hex: '#ebe4d8' },
    ];

    const customizer = document.createElement('div');
    customizer.id = 'morada-customizer';
    customizer.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;font-family:"Hanken Grotesk",sans-serif;margin-top:6px;';

    // Responsive 1-col on very narrow phones (<= 460px)
    const mqStyle = document.createElement('style');
    mqStyle.textContent = `
      @media (max-width: 460px) {
        #morada-customizer { grid-template-columns: minmax(0, 1fr) !important; }
      }
      #morada-customizer select {
        appearance: none;
        -webkit-appearance: none;
        width: 100%;
        padding: 10px 32px 10px 14px;
        border-radius: 999px;
        border: 1px solid rgba(26, 20, 15, 0.2);
        background-color: #faf8f5;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231a140f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 12px center;
        font-family: "Hanken Grotesk", sans-serif;
        font-size: 14px;
        color: #1a140f;
        cursor: pointer;
        outline: none;
      }
      #morada-customizer select:focus {
        border-color: #1a140f;
      }
    `;
    document.head.appendChild(mqStyle);

    const makeSelectGroup = (label, options, key, colorList = null) => {
      const group = document.createElement('div');
      group.style.cssText = 'display:flex;flex-direction:column;gap:5px;min-width:0;';
      const title = document.createElement('label');
      title.textContent = label;
      title.style.cssText = 'font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:var(--token-d5ca471a-727d-442c-9739-46bafd5224e8, #6f6a63);';
      group.appendChild(title);

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;display:flex;align-items:center;';

      let dot = null;
      if (colorList) {
        dot = document.createElement('span');
        dot.style.cssText = 'position:absolute;left:12px;width:12px;height:12px;border-radius:50%;border:1px solid rgba(0,0,0,0.18);pointer-events:none;';
        wrap.appendChild(dot);
      }

      const sel = document.createElement('select');
      if (colorList) sel.style.paddingLeft = '30px';

      options.forEach((opt) => {
        const val = colorList ? opt.name : opt;
        const o = document.createElement('option');
        o.value = val;
        o.textContent = val;
        if (state[key] === val) o.selected = true;
        sel.appendChild(o);
      });

      const syncDot = () => {
        if (!dot || !colorList) return;
        const found = colorList.find((c) => c.name === state[key]);
        if (found) dot.style.background = found.hex;
      };
      syncDot();

      sel.addEventListener('change', () => {
        state[key] = sel.value;
        syncDot();
        updateAll();
      });

      wrap.appendChild(sel);
      group.appendChild(wrap);
      return group;
    };

    const summary = document.createElement('p');
    summary.style.cssText = 'grid-column:1/-1;margin:4px 0 0;font-size:14px;color:#4a453f;line-height:1.45;';

    const gFondo = makeSelectGroup('Color de fondo', baseColors, 'fondo', baseColors);
    const gDiseno = makeSelectGroup('Diseño / Trama', ['Liso', 'Manchas', 'Cuadros', 'Rayas / Franjas', 'Bicolor'], 'diseno');
    const gDetalle = makeSelectGroup('Color de diseño', detailColors, 'detalle', detailColors);

    if (isAccessory) {
      customizer.append(
        makeSelectGroup('Formato', ['Estándar', 'Oversize / Largo', 'A medida'], 'formato'),
        makeSelectGroup('Textura', ['Punto grueso', 'Punto acanalado', 'Tejido liso'], 'textura'),
        gDiseno,
        gFondo,
        gDetalle
      );
    } else if (isVest) {
      customizer.append(
        makeSelectGroup('Talla', ['XS', 'S', 'M', 'L', 'XL', 'A medida'], 'talla'),
        makeSelectGroup('Cuello', ['En V', 'Redondo', 'Alto / Tortuga', 'Solapa'], 'cuello'),
        gDiseno,
        gFondo,
        gDetalle
      );
    } else {
      customizer.append(
        makeSelectGroup('Talla', ['XS', 'S', 'M', 'L', 'XL', 'A medida'], 'talla'),
        makeSelectGroup('Cuello', ['Redondo', 'En V', 'Alto / Tortuga', 'Solapa'], 'cuello'),
        makeSelectGroup('Mangas', ['Larga', 'Tres cuartos', 'Amplia / Globo'], 'mangas'),
        gDiseno,
        gFondo,
        gDetalle
      );
    }

    customizer.appendChild(summary);

    // Hide original static size label/pills and insert customizer
    const prevLabel = pillsContainer.previousElementSibling;
    if (prevLabel) prevLabel.style.display = 'none';
    pillsContainer.style.display = 'none';
    sizeWrapper.appendChild(customizer);

    const updateAll = () => {
      gDetalle.style.display = state.diseno === 'Liso' ? 'none' : 'flex';
      const entries = Object.entries(state).filter(([k]) => !(k === 'detalle' && state.diseno === 'Liso'));
      const labelMap = {
        formato: 'Formato',
        talla: 'Talla',
        fondo: 'Color de fondo',
        diseno: 'Diseño',
        detalle: 'Color de diseño',
        mangas: 'Mangas',
        cuello: 'Cuello',
        textura: 'Textura',
      };
      const parts = entries.map(([k, v]) => `${labelMap[k] || k}: ${v}`);
      const desc = `${productType} · ${parts.join(' · ')}`;
      summary.textContent = `Tu personalización: ${desc}`;
      const waMsg = `Hola Morada, quiero personalizar y consultar esta prenda:\n• ${productType}\n${entries.map(([k, v]) => `• ${labelMap[k] || k}: ${v}`).join('\n')}`;
      const waHref = `https://wa.me/593987053759?text=${encodeURIComponent(waMsg)}`;
      enquiryLinks.forEach((link) => {
        link.href = waHref;
        link.target = '_blank';
        link.rel = 'noopener';
      });
    };
    updateAll();
  }

  // 8. Contact form handling & pre-fill from product customizer
  const params = new URLSearchParams(window.location.search);
  const prendaParam = params.get('prenda');
  if (prendaParam) {
    const textarea = document.querySelector('textarea');
    if (textarea && !textarea.value) {
      textarea.value = `Hola Morada, me gustaría consultar/encargar esta prenda personalizada:\n${prendaParam}`;
    }
  }

  // Toggle "+" / "−" on .morada-accordion <details>
  document.querySelectorAll('.morada-accordion details').forEach((det) => {
    const icon = det.querySelector('summary span[aria-hidden]');
    if (!icon) return;
    det.addEventListener('toggle', () => {
      icon.textContent = det.open ? '−' : '+';
    });
  });

  // 9. Interactive Before/After Comparison Slider ("Desliza para comparar")
  document.querySelectorAll('img[style*="clip-path"]').forEach((topImg) => {
    const container = topImg.parentElement;
    if (!container || container.dataset.moradaCompareInit) return;
    container.dataset.moradaCompareInit = '1';
    container.style.cursor = 'ew-resize';
    container.style.touchAction = 'pan-y';

    const divider = Array.from(container.children).find(
      (el) => el.tagName === 'DIV' && (el.style.width === '1px' || el.style.left === '50%') && !el.querySelector('svg')
    );
    const handle = Array.from(container.children).find(
      (el) => el.tagName === 'DIV' && el.querySelector('svg')
    );

    const setSplit = (clientX) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100));
      topImg.style.clipPath = `inset(0 0 0 ${pct.toFixed(2)}%)`;
      if (divider) divider.style.left = `${pct.toFixed(2)}%`;
      if (handle) handle.style.left = `${pct.toFixed(2)}%`;
    };

    let dragging = false;
    container.addEventListener('pointerdown', (e) => {
      dragging = true;
      container.setPointerCapture?.(e.pointerId);
      setSplit(e.clientX);
    });
    container.addEventListener('pointermove', (e) => {
      if (dragging) setSplit(e.clientX);
    });
    const stopDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };
    container.addEventListener('pointerup', stopDrag);
    container.addEventListener('pointercancel', stopDrag);
  });

  // Route all other "Escribir por WhatsApp" links directly to WhatsApp (skip Enquiry actions which already carry customizer options)
  document.querySelectorAll('a').forEach((a) => {
    if (a.closest('[data-framer-name="Enquiry actions"]')) return;
    const txt = (a.textContent || '').trim();
    if (/whatsapp/i.test(txt) && !a.href.includes('wa.me')) {
      a.href = 'https://wa.me/593987053759?text=' + encodeURIComponent('Hola Morada, quisiera consultar sobre sus prendas tejidas a mano.');
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const textarea = form.querySelector('textarea');
      const textVal = textarea ? textarea.value.trim() : '';
      let msg = form.querySelector('.morada-form-status');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'morada-form-status';
        msg.style.cssText = 'margin-top:12px;font-size:14px;color:#2e5a36;font-family:"Hanken Grotesk",sans-serif;line-height:1.5;';
        form.appendChild(msg);
      }
      const waUrl = `https://wa.me/593987053759?text=${encodeURIComponent(textVal || 'Hola Morada, quisiera más información sobre sus prendas tejidas a mano.')}`;
      msg.innerHTML = `¡Gracias por escribirnos! También puedes enviarnos tu consulta directo por <a href="${waUrl}" target="_blank" rel="noopener" style="color:#1a140f;text-decoration:underline;font-weight:500;">WhatsApp (0987053759)</a> o escribirnos a <a href="mailto:caridadcarrionvidal@gmail.com" style="color:#1a140f;text-decoration:underline;">caridadcarrionvidal@gmail.com</a>.`;
      form.reset();
    });
  });
})();
