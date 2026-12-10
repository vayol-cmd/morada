(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scriptEl = document.querySelector('script[src*="assets/js/morada.js"]');
  const rootPrefix = scriptEl && scriptEl.getAttribute('src').startsWith('../') ? '../' : '';

  // Editorial Preloader
  if (!prefersReducedMotion && document.body) {
    const isEnInit = (localStorage.getItem('morada_lang') || 'es') === 'en';
    const preloaderStyle = document.createElement('style');
    preloaderStyle.id = 'morada-preloader-style';
    preloaderStyle.textContent = `
      #morada-preloader {
        position: fixed;
        inset: 0;
        z-index: 999999;
        background: #faf8f5;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 24px;
        opacity: 1;
        visibility: visible;
        transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: all;
      }
      #morada-preloader.is-done {
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        pointer-events: none;
      }
      #morada-preloader .mp-logo {
        height: clamp(44px, 5.5vw, 62px);
        width: auto;
        max-width: 72vw;
        object-fit: contain;
        animation: moradaReveal 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards, moradaBreathe 2.2s ease-in-out 1.1s infinite;
      }
      #morada-preloader .mp-bar {
        width: min(220px, 55vw);
        height: 2px;
        background: rgba(26, 20, 15, 0.12);
        border-radius: 999px;
        overflow: hidden;
        position: relative;
      }
      #morada-preloader .mp-bar::after {
        content: "";
        position: absolute;
        inset: 0;
        width: 100%;
        background: #1a140f;
        border-radius: 999px;
        transform-origin: left center;
        animation: moradaFill 1.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      #morada-preloader .mp-sub {
        font-family: "Hanken Grotesk", sans-serif;
        font-size: 12px;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #6f6a63;
        margin: 0;
        opacity: 0;
        animation: moradaSubIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
      }
      @keyframes moradaReveal {
        0% { opacity: 0; transform: scale(0.88) translateY(8px); filter: blur(6px); }
        100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
      }
      @keyframes moradaBreathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.03); }
      }
      @keyframes moradaFill {
        0% { transform: scaleX(0); }
        100% { transform: scaleX(1); }
      }
      @keyframes moradaSubIn {
        0% { opacity: 0; transform: translateY(6px); }
        100% { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(preloaderStyle);

    const preloader = document.createElement('div');
    preloader.id = 'morada-preloader';
    preloader.setAttribute('aria-hidden', 'true');
    const preLogo = `${rootPrefix}assets/img/Jx6gq9SNb8PqnDbt01uM58SHCo8_Ujs1.avif`;
    preloader.innerHTML = `
      <img class="mp-logo" src="${preLogo}" alt="Morada">
      <div class="mp-bar"></div>
      <p class="mp-sub">${isEnInit ? 'AUTHOR DESIGN · HAND-KNITTED' : 'DISEÑO DE AUTOR · TEJIDO A MANO'}</p>
    `;
    document.body.prepend(preloader);

    const startTime = Date.now();
    const MIN_DURATION = 1850;
    let hidden = false;
    const hidePreloader = () => {
      if (hidden) return;
      hidden = true;
      preloader.classList.add('is-done');
      setTimeout(() => preloader.remove(), 680);
    };

    const scheduleHide = () => {
      const elapsed = Date.now() - startTime;
      const wait = Math.max(0, MIN_DURATION - elapsed);
      setTimeout(hidePreloader, wait);
    };

    if (document.readyState === 'complete') {
      scheduleHide();
    } else {
      window.addEventListener('load', scheduleHide, { once: true });
      setTimeout(hidePreloader, 2600);
    }
  }

  // Enforce minimum 14px for body/running text
  requestAnimationFrame(() => {
    document.querySelectorAll('p, li, input, textarea').forEach((el) => {
      if (el.closest('[data-framer-name="Odometer"], [data-framer-name="Counter"], [data-framer-name="Chip"], a.framer-ub8yxd')) return;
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
    @media (min-width: 810px) {
      [data-framer-name="Header"] > div:has(p.framer-styles-preset-ego8hj),
      section.framer-1xsnmrq > .morada-proceso-intro,
      .framer-1ru7ht9 {
        width: 100% !important;
        flex: 1 1 380px !important;
        max-width: 460px !important;
      }
      [data-framer-name="Header"] p.framer-styles-preset-ego8hj,
      section.framer-1xsnmrq > .morada-proceso-intro p,
      .framer-1ru7ht9 p {
        font-size: 17px !important;
        line-height: 1.55 !important;
      }
    }
    @media (min-width: 1200px) {
      section#about-intro.framer-s6zzcm,
      section.framer-1xsnmrq {
        grid-template-columns: minmax(0, 1fr) minmax(360px, 460px) !important;
        column-gap: 48px !important;
      }
    }
    /* Product card spacing & info breathing room across all pages */
    .framer-wj73lf {
      gap: 40px 22px !important;
    }
    a.framer-jtaJE [data-framer-name="Info"] {
      padding: 14px 10px 8px !important;
      gap: 8px !important;
    }
    a.framer-jtaJE .framer-nmgb2y {
      margin-top: 2px !important;
      line-height: 1.5 !important;
    }
    /* Product page single-line title scaling */
    body[data-morada-slug] [data-framer-name="Title"] .framer-1tn588d {
      display: none !important;
    }
    body[data-morada-slug] [data-framer-name="Title"] h1,
    body[data-morada-slug] [data-framer-name="Title"] h1 span {
      font-size: clamp(38px, 4.4vw, 66px) !important;
      line-height: 1.05 !important;
      white-space: nowrap !important;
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
      [data-framer-name="Products"],
      .framer-wj73lf,
      .framer-9arnr,
      .framer-1ji816p,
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
        display: flex !important;
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 14px !important;
        width: 100% !important;
      }
      [data-framer-name="Header"] > div {
        width: 100% !important;
        max-width: 100% !important;
        grid-column: auto !important;
        grid-row: auto !important;
        position: relative !important;
        top: auto !important;
        left: auto !important;
        right: auto !important;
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
      #main {
        padding-top: 76px !important;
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
      [data-framer-name="Hero"] .framer-1617iy4 p,
      .framer-1tn588d p {
        font-size: clamp(36px, 9.5vw, 54px) !important;
        line-height: 1.06 !important;
        overflow-wrap: break-word !important;
      }
      body[data-morada-slug] [data-framer-name="Title"] h1,
      body[data-morada-slug] [data-framer-name="Title"] h1 span {
        font-size: clamp(24px, 7.2vw, 42px) !important;
        line-height: 1.08 !important;
        white-space: nowrap !important;
      }
      a.framer-4m6GE,
      button.framer-BhRF8,
      .framer-1sg2vk7 {
        max-width: 100% !important;
      }
      h2 {
        font-size: clamp(28px, 7.8vw, 42px) !important;
        line-height: 1.12 !important;
        overflow-wrap: break-word !important;
      }
      [data-framer-name="Maison"] h3,
      [data-framer-name="Maisons"] h3 {
        font-size: clamp(26px, 7.5vw, 38px) !important;
        line-height: 1.1 !important;
        overflow-wrap: break-word !important;
        max-width: 100% !important;
      }
      #mudanza-pagos .mpay-card h3,
      #mudanza-protocolo .m-card h3 {
        font-size: 18px !important;
        line-height: 1.25 !important;
      }
      [data-framer-name="Maison"],
      [data-framer-name="Maison"] [data-framer-name="Text"],
      [data-framer-name="Maison"] [data-framer-name="Info"],
      [data-framer-name="Maison"] [data-framer-name="Actions"] {
        max-width: 100% !important;
        width: 100% !important;
        flex-wrap: wrap !important;
        box-sizing: border-box !important;
      }
      h1 span, h1 em, h2 span, h2 em, h3 span, h3 em, .framer-1tn588d span {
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
      /* Mobile hero video: less tall to show wider scene + keep bottom pill inside bounds */
      [data-framer-name="Hero image — Scroll Zoom Reveal"],
      .framer-1haje66 {
        height: auto !important;
        min-height: 230px !important;
        aspect-ratio: 4 / 3 !important;
        max-height: 310px !important;
      }
      a.framer-ub8yxd {
        left: 10px !important;
        right: 10px !important;
        bottom: 10px !important;
        width: auto !important;
        max-width: calc(100% - 20px) !important;
        flex-wrap: wrap !important;
        padding: 6px 12px !important;
        gap: 2px 8px !important;
        box-sizing: border-box !important;
      }
      a.framer-ub8yxd p {
        white-space: nowrap !important;
        font-size: clamp(9.5px, 2.65vw, 11.5px) !important;
        line-height: 1.25 !important;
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
      .framer-jtaJE [data-framer-name="Discover pill"],
      #mudanza-proceso-8 .mp-card,
      #mudanza-protocolo .m-card,
      #mudanza-proceso-8 .mp-icon,
      #mudanza-protocolo .m-icon {
        transition: none !important;
        transform: none !important;
        opacity: 1 !important;
      }
    }
    #mudanza-proceso-8 .mp-card,
    #mudanza-protocolo .m-card {
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, box-shadow 0.35s ease, border-color 0.35s ease !important;
    }
    #mudanza-proceso-8 .mp-card.morada-card-hidden,
    #mudanza-protocolo .m-card.morada-card-hidden {
      opacity: 0 !important;
      transform: translateY(22px) !important;
    }
    #mudanza-proceso-8 .mp-card:hover,
    #mudanza-protocolo .m-card:hover {
      transform: translateY(-4px) !important;
      border-color: rgba(26, 20, 15, 0.22) !important;
      box-shadow: 0 14px 32px rgba(26, 20, 15, 0.06) !important;
    }
    #mudanza-proceso-8 .mp-icon,
    #mudanza-protocolo .m-icon {
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease !important;
    }
    #mudanza-proceso-8 .mp-card:hover .mp-icon,
    #mudanza-protocolo .m-card:hover .m-icon {
      transform: scale(1.08) !important;
      background-color: rgba(26, 20, 15, 0.09) !important;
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
        <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7a746c;">MUDANZA · Colección 2026</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${rootPrefix}trenza/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">01. Trenza</a>
          <a href="${rootPrefix}punto-ingles/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">02. Punto inglés</a>
          <a href="${rootPrefix}pata-de-gallo/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">03. Pata de gallo</a>
          <a href="${rootPrefix}doble-lado/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">04. Doble lado</a>
          <a href="${rootPrefix}deconstruccion/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">05. Deconstrucción</a>
          <a href="${rootPrefix}levedad/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">06. Levedad</a>
        </div>
      </div>
      <div style="padding:10px 4px 12px;border-bottom:1px solid rgba(26,20,15,0.08);display:flex;flex-direction:column;gap:8px;">
        <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7a746c;">Colección 1</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${rootPrefix}bloques-de-color/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Bloques de color</a>
          <a href="${rootPrefix}juego-de-color/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Juego de color</a>
          <a href="${rootPrefix}lineas/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Líneas</a>
        </div>
      </div>
      <div style="padding:10px 4px 12px;border-bottom:1px solid rgba(26,20,15,0.08);display:flex;flex-direction:column;gap:8px;">
        <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7a746c;">Colección 2</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${rootPrefix}chalecos/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Chalecos</a>
          <a href="${rootPrefix}manchas/" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);font-size:13px;text-decoration:none;color:#1a140f;">Manchas</a>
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
      { title: 'Inicio — Morada | MUDANZA 2026', url: `${rootPrefix}index.html`, keywords: 'inicio home morada mudanza 2026 gualaceo tejido casa' },
      { title: 'Tienda — Colección MUDANZA 2026', url: `${rootPrefix}tienda/`, keywords: 'coleccion mudanza 2026 tienda prendas sueteres chalecos' },
      { title: '01. Trenza — Pertenencia', url: `${rootPrefix}trenza/`, keywords: 'trenza pertenencia pasado presente futuro t01 t02 t03 sueter' },
      { title: '02. Punto inglés — Doble lado', url: `${rootPrefix}punto-ingles/`, keywords: 'punto ingles doble lado reversible p01 p02 p03 p04 sueter' },
      { title: '03. Pata de gallo — Peso', url: `${rootPrefix}pata-de-gallo/`, keywords: 'pata de gallo peso ritual de paso pg01 pd02 pg03 sueter' },
      { title: '04. Doble lado — Dos direcciones', url: `${rootPrefix}doble-lado/`, keywords: 'doble lado dos direcciones reversible chaleco dd01 dd02 dd03' },
      { title: '05. Deconstrucción — Fragmentos de una casa', url: `${rootPrefix}deconstruccion/`, keywords: 'deconstruccion fragmentos casa conceptual chaleco d01 d02' },
      { title: '06. Levedad — Siembra y futuro', url: `${rootPrefix}levedad/`, keywords: 'levedad siembra futuro historia propia bordes l01 sueter' },
      { title: 'C1-01. Bloques de color — Colección 1', url: `${rootPrefix}bloques-de-color/`, keywords: 'bloques de color coleccion 1 sueter cardigan chaleco bufanda' },
      { title: 'C1-02. Juego de color — Colección 1', url: `${rootPrefix}juego-de-color/`, keywords: 'juego de color coleccion 1 sueter cardigan chaleco bufanda' },
      { title: 'C1-03. Líneas — Colección 1', url: `${rootPrefix}lineas/`, keywords: 'lineas coleccion 1 sueter cardigan chaleco bufanda' },
      { title: 'C2-01. Chalecos — Colección 2', url: `${rootPrefix}chalecos/`, keywords: 'chalecos coleccion 2 vest tejido a mano' },
      { title: 'C2-02. Manchas — Colección 2', url: `${rootPrefix}manchas/`, keywords: 'manchas coleccion 2 sueter cardigan chaleco bufanda' },
      { title: 'Nuestra Historia — Gualaceo y Diseño', url: `${rootPrefix}nosotros/`, keywords: 'historia nosotros artesanas ecuador gualaceo caridad carrion' },
      { title: 'El Proceso — 8 pasos y diario de taller', url: `${rootPrefix}el-proceso/`, keywords: 'proceso diario journal taller oficio 8 pasos 3 a 4 semanas' },
      { title: 'Notas del Taller — Mañanas lentas', url: `${rootPrefix}diario/`, keywords: 'notas fundadora proceso lento' },
      { title: 'Fibras y Materiales — Índice textil', url: `${rootPrefix}fibras/`, keywords: 'fibras materiales lana oveja tenidos artesanales paleta color' },
      { title: 'Reseñas — Voces de quienes visten Morada', url: `${rootPrefix}resenas/`, keywords: 'resenas testimonios opiniones clientes' },
      { title: 'Contacto — Pagos, WhatsApp y Envíos', url: `${rootPrefix}contacto/`, keywords: 'contacto taller gualaceo envios pagos alcancia banco pichincha payphone' }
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

  // 7. Interactive Garment Customizer on Product Pages (MUDANZA 2026 Protocol)
  const pillsContainer = document.querySelector('[data-framer-name="Pills"]');
  if (pillsContainer) {
    const sizeWrapper = pillsContainer.parentElement;
    const enquiryLinks = Array.from(document.querySelectorAll('[data-framer-name="Enquiry actions"] a'));
    const priceEl = document.querySelector('[data-morada-price="true"]');
    const slug = (document.body.dataset.moradaSlug || '').trim();
    const PRODUCT_NAMES = {
      trenza: 'Suéter Trenza (01)',
      'punto-ingles': 'Suéter Punto inglés (02)',
      'pata-de-gallo': 'Suéter Pata de gallo (03)',
      'doble-lado': 'Chaleco Doble lado (04)',
      deconstruccion: 'Chaleco Deconstrucción (05)',
      levedad: 'Suéter Levedad (06)',
      'bloques-de-color': 'Bloques de color (C1-01)',
      'juego-de-color': 'Juego de color (C1-02)',
      lineas: 'Líneas (C1-03)',
      chalecos: 'Chalecos (C2-01)',
      manchas: 'Manchas (C2-02)',
    };
    const productType = PRODUCT_NAMES[slug] || (document.body.dataset.moradaProduct || document.title.split('—')[0] || 'Prenda').trim();

    const MUDANZA_PALETTE = [
      { name: 'Beige origen (101)', hex: '#ebe4d8' },
      { name: 'Cafe jaspe claro (102)', hex: '#9e8f80' },
      { name: 'Cafe medio (103)', hex: '#634c3c' },
      { name: 'Cafe chocolate (207)', hex: '#3d2a1f' },
      { name: 'Amarillo sol intenso (104)', hex: '#e6c624' },
      { name: 'Naranja atardecer (204)', hex: '#df851d' },
      { name: 'Mostaza (204)', hex: '#b67d20' },
      { name: 'Verde hoja (218)', hex: '#647634' },
      { name: 'Verde jardin (219)', hex: '#4b6633' },
      { name: 'Verde que te gusta (223)', hex: '#414f3d' },
      { name: 'Verde bosque (221)', hex: '#14332a' },
      { name: 'Rojo naranja (208)', hex: '#c72c1c' },
      { name: 'Rojo sangre (209)', hex: '#a61414' },
      { name: 'Vino por favor (238)', hex: '#5a1618' },
      { name: 'Celeste cielo (225)', hex: '#5c8cb6' },
      { name: 'Azul mora oscuro (227)', hex: '#46526d' },
      { name: 'Lavanda (224)', hex: '#71788a' },
      { name: 'Turquesa agua (226)', hex: '#0b707a' },
      { name: 'Azul esfero (236)', hex: '#182b6e' },
      { name: 'Azul marino (228)', hex: '#161f2b' },
      { name: 'Lila (214)', hex: '#9f8799' },
      { name: 'Morado (215)', hex: '#5b396c' },
      { name: 'Rosa barbie (210)', hex: '#de8ca5' },
      { name: 'Fucsia oscuro (231)', hex: '#a12554' },
      { name: 'Rosa coral (211)', hex: '#c9715b' },
    ];

    const MUDANZA_PRICES = {
      trenza: {
        Mujer: { S: 185, M: 185, L: 190 },
        Hombre: { S: 190, M: 190, L: 195 },
      },
      'punto-ingles': {
        Mujer: { S: 190, M: 190, L: 196.5 },
        Hombre: { S: 196.5, M: 196.5, L: 202.99 },
      },
      'pata-de-gallo': {
        Mujer: { S: 188.8, M: 188.8, L: 194.52 },
        Hombre: { S: 194.52, M: 194.52, L: 200.24 },
      },
      'doble-lado': {
        Mujer: { S: 150.22, M: 150.22, L: 154.92 },
        Hombre: { S: 154.92, M: 159.61, L: 159.61 },
      },
      deconstruccion: {
        Mujer: { S: 175.6, M: 175.6, L: 181.09 },
        Hombre: { S: 181.09, M: 192.06, L: 192.06 },
      },
      levedad: {
        Mujer: { S: 145, M: 145, L: 148 },
        Hombre: { S: 148, M: 152, L: 152 },
      },
      'bloques-de-color': {
        Mujer: { S: 145, M: 150, L: 155 },
        Hombre: { S: 155, M: 160, L: 165 },
      },
      'juego-de-color': {
        Mujer: { S: 145, M: 150, L: 155 },
        Hombre: { S: 155, M: 160, L: 165 },
      },
      lineas: {
        Mujer: { S: 145, M: 150, L: 155 },
        Hombre: { S: 155, M: 160, L: 165 },
      },
      chalecos: {
        Mujer: { S: 145, M: 150, L: 155 },
        Hombre: { S: 155, M: 160, L: 165 },
      },
      manchas: {
        Mujer: { S: 145, M: 150, L: 155 },
        Hombre: { S: 155, M: 160, L: 165 },
      },
    };

    const REF_OPTIONS = {
      trenza: ['Personalizado (paleta)', 'T01 (Azul esfero / Beige)', 'T02 (Fucsia / Vino)', 'T03 (Morado / Chocolate)'],
      'punto-ingles': ['Personalizado (paleta)', 'P01 (Rosa / Azul / Marino)', 'P02 (Fucsia / Rojo / Beige)', 'P03 (Azul esfero / Celeste)', 'P04 (Morado / Lila reversible)'],
      'pata-de-gallo': ['Personalizado (paleta)', 'PG01 (Lila / Negro / Borde rojo)', 'PD02 (Verde bosque / Azul)', 'PG03 (Morado / Negro / Mostaza)'],
      'doble-lado': ['Personalizado (paleta)', 'DD01 (Lila pata de gallo / Verde hoja)', 'DD02 (Azul pata de gallo / Azul marino)', 'DD03 (Fucsia / Beige origen)'],
    };

    const isDeconstruccion = slug === 'deconstruccion';
    const isLevedad = slug === 'levedad';
    const isC12 = ['bloques-de-color', 'juego-de-color', 'lineas', 'chalecos', 'manchas'].includes(slug);

    const state = isDeconstruccion
      ? { corte: 'Mujer', talla: 'M', edicion: 'D01 (Rojo sobre crudo)', pago: 'En dos partes (50% / 50%)' }
      : isLevedad
        ? { corte: 'Mujer', talla: 'M', bordes: 'Fucsia oscuro (231)', pago: 'En dos partes (50% / 50%)' }
        : isC12
          ? {
              formato: slug === 'chalecos' ? 'Chaleco' : 'Suéter cerrado',
              corte: 'Mujer',
              talla: 'M',
              colorPrincipal: 'Beige origen (101)',
              colorSecundario: 'Fucsia oscuro (231)',
              cuello: 'Redondo / Tortuga',
              pago: 'En dos partes (50% / 50%)',
            }
          : {
              corte: 'Mujer',
              talla: 'M',
              referencia: (REF_OPTIONS[slug] || ['Personalizado (paleta)'])[0],
              colorPrincipal: 'Beige origen (101)',
              colorSecundario: 'Fucsia oscuro (231)',
              pago: 'En dos partes (50% / 50%)',
            };

    const customizer = document.createElement('div');
    customizer.id = 'morada-customizer';
    customizer.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;font-family:"Hanken Grotesk",sans-serif;margin-top:6px;';

    const mqStyle = document.createElement('style');
    mqStyle.textContent = `
      @media (max-width: 460px) {
        #morada-customizer { grid-template-columns: minmax(0, 1fr) !important; }
      }
      #morada-customizer select {
        appearance: none;
        -webkit-appearance: none;
        width: 100%;
        padding: 8px 30px 8px 12px;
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
      #morada-size-guide {
        grid-column: 1 / -1;
        border: 1px solid rgba(26, 20, 15, 0.12);
        border-radius: 14px;
        padding: 10px 14px;
        background: rgba(255, 255, 255, 0.65);
        font-size: 13px;
        color: #4a453f;
      }
      #morada-size-guide summary {
        cursor: pointer;
        font-weight: 500;
        color: #1a140f;
        list-style: none;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      #morada-size-guide table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
        font-size: 12.5px;
      }
      #morada-size-guide th, #morada-size-guide td {
        text-align: left;
        padding: 5px 6px;
        border-bottom: 1px solid rgba(26, 20, 15, 0.08);
      }
      #morada-size-guide th {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #6f6a63;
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

    const gCorte = makeSelectGroup('Corte base', ['Mujer', 'Hombre'], 'corte');
    const gTalla = makeSelectGroup('Talla (Oversized)', ['S', 'M', 'L', 'A medida'], 'talla');
    const gPago = makeSelectGroup('Forma de pago', ['En dos partes (50% / 50%)', 'Alcancía (8 semanas · inicia al 75%)'], 'pago');

    customizer.append(gCorte, gTalla);

    if (isDeconstruccion) {
      customizer.append(
        makeSelectGroup('Únicos colores disponibles', ['D01 (Rojo sobre crudo)', 'D02 (Azul sobre crudo)'], 'edicion'),
        gPago
      );
    } else if (isLevedad) {
      customizer.append(
        makeSelectGroup('Color de bordes (Base Beige origen 101)', MUDANZA_PALETTE, 'bordes', MUDANZA_PALETTE),
        gPago
      );
    } else if (isC12) {
      gPago.style.gridColumn = '1 / -1';
      customizer.append(
        makeSelectGroup('Formato / Silueta', ['Suéter cerrado', 'Abierta / Cárdigan', 'Chaleco', 'Bufanda'], 'formato'),
        makeSelectGroup('Cuello', ['Redondo / Tortuga', 'En V', 'Solapa / Botones'], 'cuello'),
        makeSelectGroup('Color principal', MUDANZA_PALETTE, 'colorPrincipal', MUDANZA_PALETTE),
        makeSelectGroup('Color secundario / detalle', MUDANZA_PALETTE, 'colorSecundario', MUDANZA_PALETTE),
        gPago
      );
    } else {
      const refs = REF_OPTIONS[slug] || ['Personalizado (paleta)'];
      customizer.append(
        makeSelectGroup('Referencia / Inspiración', refs, 'referencia'),
        gPago,
        makeSelectGroup('Color principal (Paleta 2026)', MUDANZA_PALETTE, 'colorPrincipal', MUDANZA_PALETTE),
        makeSelectGroup('Color secundario / detalle', MUDANZA_PALETTE, 'colorSecundario', MUDANZA_PALETTE)
      );
    }

    const note = document.createElement('p');
    note.style.cssText = 'grid-column:1/-1;margin:2px 0 0;font-size:12.5px;color:#6f6a63;line-height:1.4;';
    note.textContent = isDeconstruccion
      ? 'Nota: Las prendas son oversized. Pieza de edición única disponible exclusivamente en D01 y D02.'
      : isLevedad
        ? 'Nota: Las prendas son oversized. En esta pieza lo único que cambia de color son los bordes.'
        : isC12
          ? 'Nota: Las prendas son oversized. Todos los diseños de Colección 1 y 2 se personalizan en color, talla y formato (cerrada, abierta, chaleco o bufanda).'
          : 'Nota: Las prendas son oversized. Morada no trabaja con el negro para prendas completas, únicamente para detalles.';

    const summary = document.createElement('p');
    summary.style.cssText = 'grid-column:1/-1;margin:2px 0 0;font-size:14px;color:#1a140f;line-height:1.45;font-weight:500;';

    const sizeGuide = document.createElement('details');
    sizeGuide.id = 'morada-size-guide';
    sizeGuide.innerHTML = isC12
      ? `
      <summary><span>Cuadro de medidas base (ancho de espalda)</span><span>+</span></summary>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Corte</th><th>Talla S</th><th>Talla M</th><th>Talla L</th><th>Manga / Largo</th></tr></thead>
          <tbody>
            <tr><td><strong>Mujer</strong></td><td>42 cm ($145)</td><td>45 cm ($150)</td><td>50 cm ($155)</td><td>Manga 51 cm · Largo 54–58 cm</td></tr>
            <tr><td><strong>Hombre</strong></td><td>50 cm ($155)</td><td>55 cm ($160)</td><td>60 cm ($165)</td><td>Manga 55 cm · Largo 60–65 cm</td></tr>
          </tbody>
        </table>
        <p style="margin:8px 0 0;font-size:12px;color:#6f6a63;">Prendas oversized. Cada diseño permite personalizar medidas según tu alto y ancho.</p>
      </div>
    `
      : `
      <summary><span>Cuadro de medidas base (ancho de espalda)</span><span>+</span></summary>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Corte</th><th>Talla S</th><th>Talla M</th><th>Talla L</th><th>Manga / Largo</th></tr></thead>
          <tbody>
            <tr><td><strong>Mujer</strong></td><td>54 cm</td><td>57 cm</td><td>60 cm</td><td>Manga 51 cm · Largo 54–58 cm</td></tr>
            <tr><td><strong>Hombre</strong></td><td>60 cm</td><td>63 cm</td><td>65 cm</td><td>Manga 55 cm · Largo 60–65 cm</td></tr>
          </tbody>
        </table>
        <p style="margin:8px 0 0;font-size:12px;color:#6f6a63;">Cada prenda permite personalizar medidas según tu alto y ancho.</p>
      </div>
    `;
    sizeGuide.addEventListener('toggle', () => {
      const icon = sizeGuide.querySelector('summary span:last-child');
      if (icon) icon.textContent = sizeGuide.open ? '−' : '+';
    });

    customizer.append(summary);

    // Hide original static size label/pills and insert customizer
    const prevLabel = pillsContainer.previousElementSibling;
    if (prevLabel) prevLabel.style.display = 'none';
    pillsContainer.style.display = 'none';
    sizeWrapper.appendChild(customizer);

    // Place note and size guide below the primary CTA button so the button stays above the fold
    const enquiryWrap = document.querySelector('[data-framer-name="Enquiry actions"]');
    if (enquiryWrap && enquiryWrap.parentElement) {
      const postCta = document.createElement('div');
      postCta.id = 'morada-post-cta';
      postCta.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;margin-top:8px;font-family:"Hanken Grotesk",sans-serif;';
      postCta.append(note, sizeGuide);
      enquiryWrap.insertAdjacentElement('afterend', postCta);
    } else {
      customizer.append(note, sizeGuide);
    }

    const formatPrice = (val) => {
      if (val === undefined || val === null) return '';
      return '$' + Number(val).toFixed(2);
    };

    const updateAll = () => {
      const priceTable = MUDANZA_PRICES[slug];
      let currentPriceText = priceEl ? priceEl.textContent : '';
      if (priceTable && priceTable[state.corte]) {
        const sizeKey = state.talla === 'A medida' ? 'M' : state.talla;
        const val = priceTable[state.corte][sizeKey];
        if (val !== undefined) {
          currentPriceText = state.talla === 'A medida' ? `Desde ${formatPrice(val)}` : formatPrice(val);
          if (priceEl) priceEl.textContent = currentPriceText;
        }
      }

      const isEn = (localStorage.getItem('morada_lang') || 'es') === 'en';
      const labelMap = isEn
        ? {
            formato: 'Format',
            cuello: 'Collar',
            corte: 'Fit',
            talla: 'Size',
            edicion: 'Edition',
            bordes: 'Trim color',
            referencia: 'Reference',
            colorPrincipal: 'Main color',
            colorSecundario: 'Secondary color',
            pago: 'Payment plan',
          }
        : {
            formato: 'Formato',
            cuello: 'Cuello',
            corte: 'Corte',
            talla: 'Talla',
            edicion: 'Edición',
            bordes: 'Color de bordes',
            referencia: 'Referencia',
            colorPrincipal: 'Color principal',
            colorSecundario: 'Color secundario',
            pago: 'Forma de pago',
          };
      const entries = Object.entries(state);
      const parts = entries.map(([k, v]) => `${labelMap[k] || k}: ${v}`);
      summary.textContent = isEn
        ? `Your Morada · ${productType} (${currentPriceText}): ${parts.join(' · ')}`
        : `Tu Morada · ${productType} (${currentPriceText}): ${parts.join(' · ')}`;

      const collName = isC12 ? (isEn ? 'Collection 1 & 2' : 'Colección 1 y 2') : 'MUDANZA 2026';
      const waMsg = isEn
        ? `Hello Morada, I would like to build my ${collName} piece:\n• Piece: ${productType}\n• Estimated price: ${currentPriceText}\n${entries.map(([k, v]) => `• ${labelMap[k] || k}: ${v}`).join('\n')}`
        : `Hola Morada, quiero construir mi prenda de ${collName}:\n• Prenda: ${productType}\n• Valor estimado: ${currentPriceText}\n${entries.map(([k, v]) => `• ${labelMap[k] || k}: ${v}`).join('\n')}`;
      const waHref = `https://wa.me/593987053759?text=${encodeURIComponent(waMsg)}`;
      enquiryLinks.forEach((link) => {
        link.href = waHref;
        link.target = '_blank';
        link.rel = 'noopener';
      });
    };
    window.addEventListener('morada:langchange', updateAll);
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
  // 9b. Dynamic Diario Entry Hydration (?entrada=<slug>) so each card opens its assigned photo & story
  const diarioArticle = document.querySelector('article.framer-1pg79nz');
  if (diarioArticle) {
    const entradaSlug = new URLSearchParams(window.location.search).get('entrada');
    const DIARIO_ENTRIES = {
      'las-manos-detras-de-morada': {
        title: 'Las manos detrás de Morada.',
        meta: 'Oficio · 5 min lectura',
        lead: 'Diez maestras tejedoras de Gualaceo que dan vida, tiempo y memoria a cada prenda tejida a mano.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-modelo-sentada-sueter-azul-blanco-habitacion.jpg',
      },
      'entre-la-tradicion-y-la-forma': {
        title: 'Entre la tradición y la forma: el diseño en Morada.',
        meta: 'Oficio · 4 min lectura',
        lead: 'Cómo el patronaje oversized y los puntos heredados dialogan con las siluetas contemporáneas.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-abuela-cama-sueter-pata-de-gallo-01.jpg',
      },
      'talleres-que-transforman': {
        title: 'Talleres que transforman: cuando el tejido se vuelve encuentro.',
        meta: 'Materiales · 7 min lectura',
        lead: 'Tejer en comunidad en Gualaceo: historias de cocreación, autonomía económica y cuidado mutuo.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-pareja-separada-camino-rural-chalecos.jpg',
      },
      'cuida-tu-prenda': {
        title: 'Cuida tu prenda, cuida el planeta.',
        meta: 'Materiales · 6 min lectura',
        lead: 'Guía práctica para lavar en frío, secar en plano a la sombra y alargar la vida de la lana pura de oveja.',
        img: '../assets/mudanza%20imagenes/producto/sueter-tejido-cuello-tortuga-rayas-lila-morado-morada-02.jpg',
      },
      'vestir-con-proposito': {
        title: 'Vestir con propósito: por qué elegir moda lenta.',
        meta: 'Oficio · 3 min lectura',
        lead: 'Elegir piezas hechas bajo pedido en 3 a 4 semanas frente a la prisa de la producción en serie.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-modelo-chaqueta-fucsia-rojo-perchero-01.jpg',
      },
      'del-hilo-al-abrigo': {
        title: 'Del hilo al abrigo: así nace una prenda Morada.',
        meta: 'Taller · 5 min lectura',
        lead: 'El recorrido completo desde el teñido artesanal de la madeja hasta los acabados finales en dos agujas.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-modelo-chaleco-fucsia-camino-rural.jpg',
      },
      'espacio-que-abraza-la-diferencia': {
        title: 'Morada: un espacio que abraza la diferencia.',
        meta: 'Taller · 5 min lectura',
        lead: 'Cada cuerpo y cada historia habitan distinto: por qué personalizamos medidas, cortes y colores.',
        img: '../assets/mudanza%20imagenes/campana/campana-mudanza-morada-familia-cama-sueteres-tejidos-02.jpg',
      },
    };
    const entry = entradaSlug && DIARIO_ENTRIES[entradaSlug];
    if (entry) {
      document.title = `${entry.title.replace(/\.$/, '')} — Diario | Morada`;
      const heroImg = diarioArticle.previousElementSibling?.querySelector('img')
        || document.querySelector('img[src*="campana-mudanza-morada-modelo-sentada-sueter-azul-blanco-habitacion"]');
      if (heroImg) {
        heroImg.src = entry.img;
        heroImg.alt = entry.title;
      }
      const h1 = document.querySelector('.framer-ok4nij h1');
      if (h1) h1.textContent = entry.title;
      const leadEl = document.querySelector('.framer-1yri7nz p');
      if (leadEl) leadEl.textContent = entry.lead;
      const metaParts = entry.meta.split('·').map((x) => x.trim());
      const catEl = document.querySelector('.framer-ok4nij')?.previousElementSibling?.querySelector('p');
      if (catEl && metaParts[0]) catEl.textContent = metaParts[0];
    }
  }

  // 10. Language Switcher (Español / English) for international visitors
  (() => {
    const LANG_KEY = 'morada_lang';
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    let currentLang = (urlLang === 'en' || urlLang === 'es')
      ? urlLang
      : (localStorage.getItem(LANG_KEY) || 'es');

    const langStyle = document.createElement('style');
    langStyle.textContent = `
      .morada-lang-select {
        appearance: none;
        -webkit-appearance: none;
        width: auto !important;
        min-width: max-content !important;
        flex-shrink: 0 !important;
        background-color: rgba(255, 255, 255, 0.72);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%231a140f' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 10px center;
        border: 1px solid rgba(26, 20, 15, 0.16);
        border-radius: 999px;
        padding: 6px 28px 6px 12px;
        font-family: "Hanken Grotesk", sans-serif;
        font-size: 11px;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #1a140f;
        cursor: pointer;
        outline: none;
        line-height: 1.2;
      }
      .morada-lang-select:hover, .morada-lang-select:focus {
        border-color: #1a140f;
        background-color: #ffffff;
      }
      #morada-mobile-nav .morada-lang-select {
        padding: 5px 22px 5px 9px;
        font-size: 10px;
      }
    `;
    document.head.appendChild(langStyle);

    const ES_TO_EN = new Map([
      // Nav & Announcement & Footer
      ['Inicio', 'Home'],
      ['Tienda', 'Shop'],
      ['Nosotros', 'About'],
      ['El proceso', 'The Process'],
      ['Contacto', 'Contact'],
      ['Contacto · WhatsApp', 'Contact · WhatsApp'],
      ['Marca de Cuenca, Ecuador · Tejido en Gualaceo', 'Cuenca, Ecuador Brand · Hand-knitted in Gualaceo'],
      ['MUDANZA · Colección 2026 — Por Caridad Carrión', 'MUDANZA · 2026 Collection — By Caridad Carrión'],
      ['Gualaceo, Ecuador · Envíos internacionales', 'Gualaceo, Ecuador · Worldwide shipping'],
      ['Política de privacidad', 'Privacy Policy'],
      ['Términos de servicio', 'Terms of Service'],
      ['Privacidad', 'Privacy'],
      ['Términos', 'Terms'],
      ['Fibras y materiales', 'Fibers & Materials'],
      ['Reseñas', 'Reviews'],
      ['Preguntas frecuentes', 'FAQ'],
      ['Índice de fibras', 'Fiber Index'],
      ['Tiempos de taller', 'Workshop Lead Times'],
      ['Descubrir', 'Discover'],
      ['Ver toda la colección', 'View full collection'],
      ['Explorar colección', 'Explore collection'],

      // Home & Hero
      ['El futuro', 'The future'],
      ['Color, textura y libertad', 'Color, texture and freedom'],
      ['Piezas esenciales.', 'Essential pieces.'],
      ['El proceso, en tres tiempos.', 'The process, in three beats.'],
      ['Fibra pura. Luego diseño.', 'Pure fiber. Then design.'],
      ['En sus propias palabras.', 'In their own words.'],
      ['Notas de taller.', 'Workshop notes.'],
      ['Cartas desde el taller.', 'Letters from the workshop.'],
      ['Hilar', 'Spinning'],
      ['Tejer', 'Knitting'],
      ['Habitar', 'Inhabiting'],
      ['Suéteres', 'Sweaters'],
      ['Chalecos', 'Vests'],

      // Tienda & MUDANZA 2026
      ['Colección Mudanza.', 'Mudanza Collection.'],
      ['Seis piezas, casa como mudanza.', 'Six pieces, home as a move.'],
      ['Colección MUDANZA 2026 por Caridad Carrión. Seis piezas oversized tejidas a mano en Gualaceo con 100% lana de oveja, personalizables en nuestra paleta de 25 colores.', 'MUDANZA 2026 Collection by Caridad Carrión. Six oversized pieces hand-knitted in Gualaceo from 100% sheep wool, customizable in our 25-color palette.'],
      ['Pertenencia / Pasado + Presente + Futuro · Paleta 25 tonos', 'Belonging / Past + Present + Future · 25-shade palette'],
      ['Doble lado / Dos maneras de habitar · Reversible', 'Double-sided / Two ways to inhabit · Reversible'],
      ['Peso · Punto de partida / Ritual de paso', 'Weight · Starting point / Rite of passage'],
      ['Dos direcciones · Reversible Lado A / Lado B', 'Two directions · Reversible Side A / Side B'],
      ['Fragmentos de una casa · Ediciones únicas D01 y D02', 'Fragments of a home · Unique editions D01 & D02'],
      ['Siembra / Futuro / Historia propia · Bordes personalizables', 'Sowing / Future / Own story · Customizable trims'],
      ['Doble lado · Reversible · Paleta 25 tonos', 'Double-sided · Reversible · 25-shade palette'],
      ['Pertenencia · Personalizable en paleta de color', 'Belonging · Customizable color palette'],
      ['Siembra y futuro · Bordes personalizables', 'Sowing & future · Customizable trims'],
      ['Fragmentos de una casa · Ediciones D01 y D02', 'Fragments of a home · Editions D01 & D02'],

      // Protocol & Payments in Tienda
      ['Protocolo · MUDANZA 2026', 'Protocol · MUDANZA 2026'],
      ['¿Cómo construir tu Morada?', 'How to build your Morada?'],
      ['Todas las piezas son oversized y se tejen únicamente bajo pedido en 3 a 4 semanas.', 'All pieces are oversized and hand-knitted strictly made-to-order in 3 to 4 weeks.'],
      ['Elegir el diseño', 'Choose the design'],
      ['Elige la prenda en la que quieras habitar: Trenza, Punto inglés, Pata de gallo, Doble lado, Deconstrucción o Levedad.', 'Choose the garment you want to inhabit: Trenza, Punto inglés, Pata de gallo, Doble lado, Deconstrucción, or Levedad.'],
      ['Elegir los colores', 'Choose the colors'],
      ['Personaliza desde nuestra paleta de 25 tonos. Morada no trabaja con negro para prendas completas, solo en detalles.', 'Customize from our 25-shade palette. Morada does not use black for full garments, only for small details.'],
      ['Coordinar medidas', 'Coordinate measurements'],
      ['Escoge corte Mujer (S 54 · M 57 · L 60 cm) u Hombre (S 60 · M 63 · L 65 cm), o personaliza según tu alto y ancho.', 'Choose Women’s fit (S 54 · M 57 · L 60 cm) or Men’s fit (S 60 · M 63 · L 65 cm), or tailor to your height and width.'],
      ['Pagos · Bajo pedido', 'Payments · Made to order'],
      ['Formas y métodos de pago.', 'Payment plans & methods.'],
      ['Formas de pago', 'Payment plans'],
      ['Métodos de pago', 'Payment methods'],
      ['En dos partes: 50% de abono inicial y 50% contra entrega (3 a 4 semanas).', 'Two installments: 50% initial deposit and 50% upon delivery (3 to 4 weeks).'],
      ['Alcancía: paga a tu ritmo en 8 semanas; tu Morada se empieza a construir al alcanzar el 75%.', 'Layaway (Alcancía): pay at your own pace over 8 weeks; your Morada begins knitting once you reach 75%.'],
      ['Transferencia bancaria: Banco Pichincha · Cuenta de ahorro transaccional #2204943160 · C.I. 0105334296 · María Caridad Carrión Vidal.', 'Bank transfer: Banco Pichincha · Transactional savings #2204943160 · ID 0105334296 · María Caridad Carrión Vidal.'],
      ['Tarjeta de crédito: mediante link de Payphone.', 'Credit card: via Payphone payment link.'],

      // Product Pages
      ['Consultar por esta prenda', 'Inquire about this piece'],
      ['Composición y origen', 'Composition & origin'],
      ['Tiempos de elaboración', 'Production lead time'],
      ['Cuidado de la prenda', 'Garment care'],
      ['Completa el conjunto.', 'Complete the look.'],
      ['De la fibra, a tus manos.', 'From fiber, to your hands.'],
      ['Desliza para comparar', 'Slide to compare'],
      ['HILADO', 'YARN'],
      ['PRENDA FINAL', 'FINAL PIECE'],
      ['reseñas', 'reviews'],
      ['tejido a mano en Ecuador', 'hand-knitted in Ecuador'],
      ['horas de oficio artesanal', 'hours of artisan craft'],
      ['volverían a elegir Morada', 'would choose Morada again'],
      ['100% lana de oveja ecuatoriana con teñidos artesanales. Tejido a mano en Gualaceo (Azuay) para Morada, marca de Cuenca, Ecuador.', '100% Ecuadorian sheep wool with artisan dyes. Hand-knitted in Gualaceo (Azuay) for Morada, Cuenca, Ecuador.'],
      ['Trabajamos únicamente bajo pedido. El tiempo de elaboración y entrega es de 3 a 4 semanas: lavado de hilo, entrega a las artesanas, tejido a palillo, doble control de calidad, lavado y secado, etiquetado y traslado Gualaceo/Cuenca.', 'Made strictly to order. Production and delivery take 3 to 4 weeks: yarn washing, hand-off to artisans, hand-knitting, double quality check, washing & drying, labeling, and Gualaceo/Cuenca transport.'],
      ['Dar la vuelta antes de lavar. Lavar a mano en agua fría o tibia con detergente suave (sin remojo y sin exprimir), y secar a la sombra en superficie plana. No usar secadora.', 'Turn inside out before washing. Hand wash in cold or lukewarm water with mild soap (do not soak or wring), and dry flat in the shade. Do not tumble dry.'],

      // Product Descriptions
      ['Suéter oversized de la colección MUDANZA 2026: pertenencia, pasado + presente + futuro. Tejido a mano en Gualaceo con 100% lana de oveja. Referencias: T01, T02 y T03 — cada persona puede crear su propia combinación desde la paleta de color.', 'Oversized sweater from the MUDANZA 2026 collection: belonging, past + present + future. Hand-knitted in Gualaceo with 100% sheep wool. References: T01, T02 & T03 — create your own combination from our color palette.'],
      ['Suéter oversized reversible de la colección MUDANZA 2026: doble lado, dos maneras de habitar. Una misma pieza tejida a mano en Gualaceo con 100% lana de oveja. Referencias: P01, P02, P03 y P04 — personalizable desde nuestra paleta de 25 colores.', 'Reversible oversized sweater from the MUDANZA 2026 collection: double-sided, two ways to inhabit. Hand-knitted in Gualaceo with 100% sheep wool. References: P01–P04 — customizable from our 25-color palette.'],
      ['Suéter oversized de la colección MUDANZA 2026: peso, punto de partida y ritual de paso. Tejido a mano en Gualaceo con 100% lana de oveja. Referencias: PG01, PD02 y PG03 — personalizable desde nuestra paleta de 25 colores.', 'Oversized sweater from the MUDANZA 2026 collection: weight, starting point, and rite of passage. Hand-knitted in Gualaceo with 100% sheep wool. References: PG01, PD02 & PG03 — customizable from our 25-color palette.'],
      ['Chaleco oversized reversible de la colección MUDANZA 2026: dos direcciones, una misma pieza y dos maneras de habitar (Lado A / Lado B). Referencias: DD01, DD02 y DD03 — personalizable desde nuestra paleta de 25 colores.', 'Reversible oversized vest from the MUDANZA 2026 collection: two directions, one piece, two ways to inhabit (Side A / Side B). References: DD01, DD02 & DD03 — customizable from our 25-color palette.'],
      ['La pieza más conceptual de la colección MUDANZA 2026: fragmentos de una casa. Chaleco oversized tejido a mano en Gualaceo con 100% lana de oveja. Únicos colores disponibles: ediciones D01 y D02.', 'The most conceptual piece of MUDANZA 2026: fragments of a home. Oversized vest hand-knitted in Gualaceo with 100% sheep wool. Available exclusively in editions D01 and D02.'],
      ['Suéter oversized de la colección MUDANZA 2026: siembra, futuro e historia propia. Después del peso y todo el proceso de cambio, queda espacio para comenzar de nuevo. En esta pieza (Ref. L01) lo único que cambia de color son los bordes.', 'Oversized sweater from the MUDANZA 2026 collection: sowing, future, and your own story. After the weight and change comes space to begin anew. In this piece (Ref. L01), only the trim colors are customized.'],

      // El Proceso 8 steps
      ['Proceso de una Morada', 'Process of a Morada'],
      ['Cada pieza atraviesa distintas manos, tiempos y lugares antes de llegar a su nueva casa. En MORADA trabajamos únicamente bajo pedido: el tiempo de entrega de una prenda es de 3 a 4 semanas, tejida a palillo y con diferentes técnicas hechas a mano.', 'Each piece passes through different hands, times, and places before reaching its new home. At MORADA we work strictly made-to-order: delivery takes 3 to 4 weeks, hand-knitted with traditional techniques.'],
      ['Lavado de hilo', 'Yarn washing'],
      ['Entregar materia prima a las artesanas', 'Delivering raw wool to artisans'],
      ['Elaboración de la prenda', 'Hand-knitting the garment'],
      ['Primer control de calidad', 'First quality check'],
      ['Lavado y secado de la prenda', 'Garment washing & drying'],
      ['Etiquetado', 'Labeling'],
      ['Traslado Gualaceo / Cuenca', 'Gualaceo / Cuenca transport'],
      ['Control de calidad final, empaque y envío', 'Final quality check, packing & shipping'],

      // Customizer labels
      ['Corte base', 'Base fit'],
      ['Talla (Oversized)', 'Size (Oversized)'],
      ['Forma de pago', 'Payment plan'],
      ['Referencia / Inspiración', 'Reference / Inspiration'],
      ['Color principal (Paleta 2026)', 'Main color (2026 Palette)'],
      ['Color secundario / detalle', 'Secondary / trim color'],
      ['Color de bordes (Base Beige origen 101)', 'Trim color (Beige origen 101 base)'],
      ['Únicos colores disponibles', 'Only available editions'],
      ['Cuadro de medidas base (ancho de espalda)', 'Base size chart (back width)'],
      ['Nota: Las prendas son oversized. Morada no trabaja con el negro para prendas completas, únicamente para detalles.', 'Note: Garments are oversized. Morada does not use black for full pieces, only for small details.'],
      ['Nota: Las prendas son oversized. En esta pieza lo único que cambia de color son los bordes.', 'Note: Garments are oversized. In this piece, only the trim colors change.'],
      ['Nota: Las prendas son oversized. Pieza de edición única disponible exclusivamente en D01 y D02.', 'Note: Garments are oversized. Unique edition available exclusively in D01 and D02.'],
      ['Cada prenda permite personalizar medidas según tu alto y ancho.', 'Every piece can be custom-sized to your height and width.'],

      // Contacto
      ['Escríbenos, cotiza por WhatsApp.', 'Write to us, quote via WhatsApp.'],
      ['Nuestros Taller y Envíos.', 'Our Workshop & Shipping.'],
      ['Envíos nacionales', 'Domestic shipping'],
      ['Envíos internacionales', 'International shipping'],
      ['Preguntas, respondidas.', 'Questions, answered.'],
      ['Escríbenos por WhatsApp.', 'Write to us on WhatsApp.'],
      ['Escribir por WhatsApp', 'Chat on WhatsApp'],
      ['Todas las provincias del Ecuador', 'All provinces of Ecuador'],
      ['Envíos a todo el mundo', 'Worldwide shipping'],
      ['Cuenca, Ecuador · Tejido en Gualaceo', 'Cuenca, Ecuador · Hand-knitted in Gualaceo'],

      // Index / Home
      ['DISEÑO DE AUTOR · HECHO A MANO EN ECUADOR', 'AUTHOR DESIGN · HANDMADE IN ECUADOR'],
      ['es artesanal.', 'is handmade.'],
      ['Marca de diseño de autor hecha a mano por artesanas de Gualaceo: Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji y Luisa Muy.', 'Author knitwear brand handmade by women artisans of Gualaceo: Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji & Luisa Muy.'],
      ['Mi palabra favorita es casa: como abrigo, lugar, derecho, límite, punto de partida y lugar de paso. Colección MUDANZA 2026 por Caridad Carrión, tejida a mano en Gualaceo.', 'My favorite word is home: as shelter, place, right, boundary, starting point, and place of passage. MUDANZA 2026 Collection by Caridad Carrión, hand-knitted in Gualaceo.'],
      ['Cada prenda contiene tiempo.', 'Every garment holds time.'],
      ['MUDANZA · Colección 2026 · Gualaceo, Ecuador', 'MUDANZA · 2026 Collection · Gualaceo, Ecuador'],
      ['DESLIZA', 'SCROLL'],
      ['NUESTRA ESENCIA', 'OUR ESSENCE'],
      ['Creemos en por forma de vestir que respeta los tiempos, reconoce las manos y celebra la individualidad. Creamos desde el diseño, la innovación y la responsabilidad social.', 'We believe in a way of dressing that respects time, honors the hands behind it, and celebrates individuality. We create through design, innovation, and social responsibility.'],
      ['(02) EL LENGUAJE DEL TEJIDO', '(02) THE LANGUAGE OF KNITWEAR'],
      ['Cada pieza es un encuentro entre el diseño contemporáneo y el saber artesanal. Siluetas amplias, combinaciones de color y detalles que invitan a vestir desde tu propia identidad.', 'Each piece is a meeting point between contemporary design and ancestral craft. Generous silhouettes, color combinations, and details made to dress your own identity.'],
      ['Diseño de autor', 'Author design'],
      ['Siluetas amplias, unisex y atemporales que celebran tu libertad.', 'Generous, unisex, timeless silhouettes celebrating your freedom.'],
      ['Innovación artesanal', 'Artisan innovation'],
      ['Cocreación entre saber ancestral y diseño contemporáneo.', 'Co-creation between ancestral craft and contemporary design.'],
      ['Producción responsable', 'Responsible production'],
      ['Pequeñas cantidades y ritmos humanos.', 'Small batches and human-paced rhythms.'],
      ['Descubrir las prendas', 'Discover the pieces'],
      ['o escríbenos directo por WhatsApp', 'or message us directly on WhatsApp'],
      ['(04) LA COLECCIÓN', '(04) THE COLLECTION'],
      ['(05) Oficio y territorio', '(05) Craft & territory'],
      ['Desde el hilado hasta tus manos. Sin prisas.', 'From spinning to your hands. Without rush.'],
      ['Paso', 'Step'],
      ['Fibras seleccionadas en origen. 100% lana de oveja con teñidos artesanales hilados con cuidado y respeto por la tierra.', 'Fibers selected at origin. 100% sheep wool with artisan dyes, spun with care and respect for the land.'],
      ['Cada punto toma forma en las manos de artesanas de Gualaceo. Horas de oficio que quedan en la trama.', 'Every stitch takes shape in the hands of Gualaceo artisans. Hours of craft woven into every thread.'],
      ['Prendas unisex pensadas para acompañarte durante años, adaptándose a tu cuerpo y tu historia.', 'Unisex garments designed to stay with you for years, adapting to your body and your story.'],
      ['(06) Impacto artesanal · Cocreación · Gualaceo', '(06) Artisan impact · Co-creation · Gualaceo'],
      ['Trabajo justo y directo con talleres locales en Ecuador.', 'Fair, direct collaboration with local workshops in Ecuador.'],
      ['tejido íntegramente a mano en Ecuador', '100% hand-knitted in Ecuador'],
      ['horas de oficio en cada prenda', 'hours of craft in every piece'],
      ['durabilidad frente al tejido industrial', 'durability vs. industrial knitwear'],
      ['(07) Materias primas', '(07) Raw materials'],
      ['Cada prenda nace de fibras naturales de origen trazable — lana de oveja y teñidos artesanales — trabajadas sin procesos industriales.', 'Each piece is born from traceable natural fibers — sheep wool and artisan dyes — crafted without industrial processes.'],
      ['Lana de Oveja 100%', '100% Sheep Wool'],
      ['Hilado Artesanal', 'Hand-Spun Yarn'],
      ['Teñidos Artesanales', 'Artisan Dyes'],
      ['Tejido a Mano', 'Hand-Knitted'],
      ['Explorar índice de fibras', 'Explore fiber index'],
      ['(08) 4.9 / 5 de quienes visten Morada', '(08) 4.9 / 5 from those who wear Morada'],
      ['Leer todas las reseñas', 'Read all reviews'],
      ['“La textura del suéter se siente viva, suave y con una caída increíble. Es mi prenda favorita.”', '“The sweater texture feels alive, soft, and drapes beautifully. It is my favorite piece.”'],
      ['“Se nota el tiempo y el cariño detrás de cada puntada. Abriga sin pesar.”', '“You can feel the time and care behind every stitch. Warm without feeling heavy.”'],
      ['“Tres prendas de Morada reemplazaron medio clóset. Versátiles, unisex y atemporales.”', '“Three Morada pieces replaced half my closet. Versatile, unisex, and timeless.”'],
      ['“Diseño limpio, fibras honestas y producción en Ecuador. No se puede pedir más.”', '“Clean design, honest fibers, and made in Ecuador. You could not ask for more.”'],
      ['(09) Diario', '(09) Journal'],
      ['Todas las notas', 'All notes'],
      ['Oficio', 'Craft'],
      ['Materiales', 'Materials'],
      ['Taller', 'Workshop'],
      ['Las manos detrás de Morada: Ana, Maribel, Martha y más', 'The hands behind Morada: Ana, Maribel, Martha & more'],
      ['Cuida tu prenda, cuida el planeta: guía de lana artesanal', 'Care for your garment, care for the planet: artisan wool guide'],
      ['Del hilo al abrigo: así nace una prenda Morada', 'From yarn to warmth: how a Morada piece is born'],
      ['Ocasionales, pensadas, nunca más de dos veces al mes.', 'Occasional, thoughtful, never more than twice a month.'],
      ['Suscribirse', 'Subscribe'],
      ['COLECCIÓN', 'COLLECTION'],
      ['Todas las prendas', 'All pieces'],
      ['MORADA', 'MORADA'],
      ['Nuestra historia', 'Our story'],
      ['Impacto artesanal', 'Artisan impact'],
      ['ATENCIÓN', 'SUPPORT'],
      ['LEGAL', 'LEGAL'],

      // Nosotros
      ['Nosotros — Nuestra historia', 'About — Our story'],
      ['El diseño fracasa cuando se aleja de la vida.', 'Design fails when it drifts away from life.'],
      ['Morada nace en diciembre de 2020 de la mano de Caridad Carrión, dueña, fundadora y diseñadora textil y de modas, junto a tejedoras rurales de Gualaceo. En 2024 retomamos nuestra producción demostrando que Morada tiene su propio tiempo y proceso.', 'Morada was born in December 2020 by Caridad Carrión—owner, founder, and textile & fashion designer—together with rural knitters from Gualaceo. In 2024 we resumed production, proving Morada moves to its own time and rhythm.'],
      ['(01) El Origen', '(01) The Origin'],
      ['“El diseño fracasa cuando se aleja de la vida; se trata de generar diálogo, empatía, respeto y responsabilidad.”', '“Design fails when it drifts away from life; it is about creating dialogue, empathy, respect, and responsibility.”'],
      ['Caridad Carrión, dueña y fundadora de Morada, trabaja en cocreación con Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji y Luisa Muy. Cada pieza traduce introspección, memoria y territorio en hilo, textura y estructura.', 'Caridad Carrión, owner and founder of Morada, co-creates with Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji & Luisa Muy. Every piece translates introspection, memory, and territory into yarn, texture, and form.'],
      ['Morada — Cuenca, Ecuador · Tejido en Gualaceo', 'Morada — Cuenca, Ecuador · Hand-knitted in Gualaceo'],
      ['fundado en Gualaceo', 'founded in Gualaceo'],
      ['prendas tejidas a mano', 'hand-knitted garments'],
      ['años en el mercado', 'years in the market'],
      ['procesos industriales', 'industrial processes'],
      ['(02) Principios', '(02) Principles'],
      ['Tres promesas esenciales.', 'Three essential promises.'],
      ['Producción responsable.', 'Responsible production.'],
      ['Morada produce desde la conciencia, no desde la prisa: pequeñas cantidades, ritmos humanos, transparencia en costos y pago justo a nuestras tejedoras.', 'Morada produces from awareness, never from haste: small batches, human-paced rhythms, cost transparency, and fair pay for our knitters.'],
      ['Hecho a mano como acto político.', 'Handmade as a political act.'],
      ['Cada prenda contiene tiempo. El error es parte de la belleza, el tejido es memoria material y lo manual no es imperfecto: es humano.', 'Every garment holds time. Imperfection is part of its beauty, knitwear is material memory, and handmade is not flawed: it is human.'],
      ['Diseño unisex y libertad corporal.', 'Unisex design & body freedom.'],
      ['La prenda no tiene género. Siluetas amplias, neutralidad intencional y libertad para habitar cada pieza como quieras.', 'Garments have no gender. Generous silhouettes, intentional neutrality, and freedom to inhabit each piece your own way.'],
      ['(03) Atención por WhatsApp', '(03) WhatsApp Support'],

      // El Proceso & Diario
      ['Desde la lana de oveja y los teñidos artesanales hasta el tejido a mano en Gualaceo. Historias, procesos y cuidado textil de Morada.', 'From sheep wool and artisan dyes to hand-knitting in Gualaceo. Stories, processes, and textile care by Morada.'],
      ['Las manos detrás de Morada', 'The hands behind Morada'],
      ['Ana, Maribel, Martha, Victoria, Elsa, Ruth, Carmita y Luisa transforman la lana de oveja en abrigo y el tiempo en arte.', 'Ana, Maribel, Martha, Victoria, Elsa, Ruth, Carmita & Luisa turn sheep wool into warmth and time into art.'],
      ['Leer la historia →', 'Read the story →'],
      ['Entre la tradición y la forma: el diseño en Morada', 'Between tradition and form: design at Morada'],
      ['Talleres que transforman: cuando el tejido se vuelve encuentro', 'Workshops that transform: when knitting becomes gathering'],
      ['Cuida tu prenda, cuida el planeta', 'Care for your piece, care for the planet'],
      ['Vestir con propósito: por qué elegir moda lenta', 'Dressing with purpose: why choose slow fashion'],
      ['Morada: un espacio que abraza la diferencia', 'Morada: a space that embraces difference'],

      // Fibras
      ['Índice de fibras — 100% lana de oveja', 'Fiber Index — 100% sheep wool'],
      ['Índice de fibras y materiales.', 'Fiber & material index.'],
      ['Cada fibra que utilizamos en Morada — su origen, su textura y su papel en la prenda. Trazabilidad total desde el hilado.', 'Every fiber we use at Morada — its origin, texture, and role in the garment. Full traceability from spinning.'],
      ['Actualizado 2026 · Gualaceo, Azuay', 'Updated 2026 · Gualaceo, Azuay'],
      ['(01) Por función', '(01) By function'],
      ['Qué aporta cada etapa.', 'What each stage brings.'],
      ['100% lana de oveja con teñidos artesanales en Ecuador.', '100% sheep wool with artisan dyes in Ecuador.'],
      ['Material / Técnica', 'Material / Technique'],
      ['Función', 'Function'],
      ['Proporción', 'Share'],
      ['Presente en', 'Used in'],
      ['Lana de Oveja', 'Sheep Wool'],
      ['Lavado Artesanal', 'Artisan Washing'],
      ['Hilado Manual', 'Hand Spinning'],
      ['Lana Cardada', 'Carded Wool'],
      ['Remates a Mano', 'Hand-Finished Trims'],
      ['Tejido en Telar', 'Loom Weaving'],
      ['Punto a Dos Agujas', 'Hand-Knitting Needles'],

      // Privacidad, Términos, 404
      ['Política de privacidad.', 'Privacy Policy.'],
      ['Actualizado 2026 · Cuenca, Ecuador', 'Updated 2026 · Cuenca, Ecuador'],
      ['En esta página', 'On this page'],
      ['Quiénes somos', 'Who we are'],
      ['Qué datos recopilamos', 'What data we collect'],
      ['Cómo los utilizamos', 'How we use it'],
      ['Base legal', 'Legal basis'],
      ['Conservación y terceros', 'Retention & third parties'],
      ['Tus derechos', 'Your rights'],
      ['¿Tienes dudas?', 'Have questions?'],
      ['Términos de servicio.', 'Terms of Service.'],
      ['En resumen: nuestras prendas se tejen a mano en Gualaceo bajo pedido (3 a 4 semanas), la atención es directa por WhatsApp y siempre seremos transparentes contigo.', 'In short: our pieces are hand-knitted in Gualaceo made-to-order (3 to 4 weeks), support is direct via WhatsApp, and we are always transparent with you.'],
      ['Sobre estos términos', 'About these terms'],
      ['Consultas y pedidos', 'Inquiries & orders'],
      ['Cambios y devoluciones', 'Exchanges & returns'],
      ['Propiedad intelectual', 'Intellectual property'],
      ['Responsabilidad', 'Liability'],
      ['Legislación aplicable', 'Governing law'],
      ['Esta página se ha perdido en el camino.', 'This page got lost along the way.'],
      ['La página que buscas pudo haber cambiado de lugar o ya no existe.', 'The page you are looking for may have moved or no longer exists.'],
      ['Volver al inicio', 'Back to home'],

      // Diario
      ['Una mañana lenta.', 'A slower morning.'],
      ['por Caridad Carrión, dueña y fundadora de Morada', 'by Caridad Carrión, owner & founder of Morada'],
      ['12 de septiembre de 2026', 'September 12, 2026'],
      ['En esta nota', 'In this note'],
      ['Luz de taller', 'Workshop light'],
      ['Tiempo y manos', 'Time & hands'],
      ['Una prenda', 'One garment'],
      ['Qué evitar', 'What to avoid'],
      ['En el taller de Gualaceo la jornada empieza sin prisa, con el sonido de las agujas y la luz de la mañana sobre las madejas de lana.', 'In the Gualaceo workshop the day begins unhurried, with the sound of knitting needles and morning light across skeins of wool.'],
      ['Durante años la industria nos hizo creer que vestir bien significaba acumular más prendas. Hoy sabemos que menos piezas, mejor hechas, lo cambian todo. El cambio llegó cuando empezamos a entender el vestir como una pausa consciente, no como una acumulación sin sentido.', 'For years the industry made us believe dressing well meant owning more clothes. Today we know fewer, better-made pieces change everything. The shift came when we began to see dressing as a mindful pause, not mindless accumulation.'],
      ['Tiempo, manos y territorio', 'Time, hands & territory'],
      ['Elegir una fibra noble, respetar el ritmo de quien la teje y habitar la prenda con libertad. Cuanto más respetamos el tiempo de las manos, más alma guarda cada pieza.', 'Choosing a noble fiber, honoring the rhythm of the maker, and inhabiting the garment with freedom. The more we respect handmade time, the more soul each piece holds.'],
      ['“Cada prenda de Morada lleva la historia de las manos que la tejen. Transforman la lana en abrigo y el tiempo en arte.”', '“Every Morada piece carries the story of the hands that knit it. They turn wool into warmth and time into art.”'],
      ['Lo que dejamos atrás: la producción en serie, los materiales sintéticos descartables y la prisa de la moda rápida.', 'What we leave behind: mass production, disposable synthetics, and the rush of fast fashion.'],
      ['Suéter Trenza', 'Trenza Sweater'],
      ['Colección MUDANZA 2026 · 100% lana de oveja', 'MUDANZA 2026 Collection · 100% sheep wool'],
      ['Descubrir →', 'Discover →'],
      ['Compartir', 'Share'],
      ['Copiar enlace', 'Copy link'],
      ['Seguir leyendo.', 'Keep reading.'],
      ['lectura', 'read'],

      // Archive Collections & Artisans in Tienda
      ['Archivo · Colecciones anteriores', 'Archive · Previous collections'],
      ['Colección 1 y Colección 2.', 'Collection 1 & Collection 2.'],
      ['Piezas de nuestras primeras colecciones tejidas a mano en Gualaceo, disponibles bajo pedido en tus colores favoritos.', 'Pieces from our earliest hand-knitted collections in Gualaceo, available made-to-order in your favorite colors.'],
      ['Diseños de nuestras primeras dos colecciones tejidos a mano en Gualaceo. Todos se personalizan en color, talla y formato (cerrada, abierta, chaleco o bufanda).', 'Designs from our first two collections hand-knitted in Gualaceo. All can be customized in color, size, and format (closed, open cardigan, vest, or scarf).'],
      ['Colección 1 · 6 piezas', 'Collection 1 · 6 pieces'],
      ['Colección 2 · 3 piezas', 'Collection 2 · 3 pieces'],
      ['Colección 1 · 3 diseños', 'Collection 1 · 3 designs'],
      ['Colección 2 · 2 diseños', 'Collection 2 · 2 designs'],
      ['Colección 1', 'Collection 1'],
      ['Colección 2', 'Collection 2'],
      ['Mudanza · Colección 2026', 'Mudanza · 2026 Collection'],
      ['Fibras y colores', 'Fibers & colors'],
      ['Eliges tu diseño, talla o medidas y combinación de colores de nuestra paleta de 25 tonos. Puedes pagar en dos partes (50% al iniciar y 50% al entregar) o mediante alcancía a 8 semanas (inicia producción al completar el 75%).', 'Choose your design, size or custom measurements, and color combination from our 25-shade palette. You can pay in two parts (50% upfront, 50% on delivery) or via an 8-week layaway plan (production starts at 75%).'],
      ['Sí, realizamos envíos a todo Ecuador y envíos internacionales desde Cuenca/Gualaceo. Escríbenos por WhatsApp para coordinar el envío y los tiempos de entrega según tu ciudad o país.', 'Yes, we ship across Ecuador and internationally from Cuenca/Gualaceo. Message us on WhatsApp to coordinate shipping rates and delivery times for your destination.'],
      ['Lava a mano del revés con agua fría o tibia y jabón suave. No exprimas ni uses secadora; retira el exceso de agua presionando con una toalla y seca a la sombra en superficie plana.', 'Hand wash inside out in cold or lukewarm water with mild soap. Do not wring or tumble dry; press out excess water with a towel and dry flat in the shade.'],
      ['Cada prenda se teje a mano en Gualaceo bajo pedido en un plazo de 3 a 4 semanas. Para conservarla por años, lávala a mano del revés en agua fría o tibia, sin exprimir y sécala en plano a la sombra.', 'Each garment is hand-knitted to order in Gualaceo in 3 to 4 weeks. To keep it looking its best for years, hand wash inside out in cold or lukewarm water without wringing and dry flat in the shade.'],
      ['C1-01 — Colección 1', 'C1-01 — Collection 1'],
      ['C1-02 — Colección 1', 'C1-02 — Collection 1'],
      ['C1-03 — Colección 1', 'C1-03 — Collection 1'],
      ['C2-01 — Colección 2', 'C2-01 — Collection 2'],
      ['C2-02 — Colección 2', 'C2-02 — Collection 2'],
      ['Bloques de color', 'Color Blocks'],
      ['Juego de color', 'Color Play'],
      ['Líneas', 'Lines'],
      ['Chalecos', 'Vests'],
      ['Manchas', 'Spots'],
      ['Personalizable en color, talla y formato (cerrada, abierta, chaleco o bufanda)', 'Customizable in color, size, and format (closed, open cardigan, vest, or scarf)'],
      ['Personalizable en color, talla y formato · Colección 2', 'Customizable in color, size, and format · Collection 2'],
      ['Consultar →', 'Inquire →'],
      ['Personalizar →', 'Customize →'],
      ['Tejido a mano en Gualaceo · Colección 1', 'Hand-knitted in Gualaceo · Collection 1'],
      ['Tejido a mano en Gualaceo · Colección 2', 'Hand-knitted in Gualaceo · Collection 2'],
      ['Cárdigans', 'Cardigans'],
      ['Manos detrás de Morada · Gualaceo', 'Hands behind Morada · Gualaceo'],
      ['Nuestras artesanas.', 'Our artisans.'],
      ['Cada prenda nace en cocreación con Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji y Luisa Muy.', 'Every piece is co-created with Victoria Ruiz, Ana Ruiz, María Ruiz, Martha Ruiz, Elsa Borja, Ana Borja, Maribel Lucero, Ruth Lucero, Carmita Cuji & Luisa Muy.'],
    ]);

    const originals = new WeakMap();
    const textTargetsSelector = 'h1, h2, h3, h4, h5, p, a, span, button, label, th, td, strong';

    const applyLang = (lang) => {
      currentLang = lang;
      localStorage.setItem(LANG_KEY, lang);
      document.documentElement.lang = lang;

      document.querySelectorAll('.morada-lang-select').forEach((sel) => {
        sel.value = lang;
      });

      document.querySelectorAll(textTargetsSelector).forEach((el) => {
        if (el.closest('.morada-lang-select')) return;
        // Only translate leaf-ish text containers or elements without child elements (except simple inline formatting)
        const hasBlockChild = Array.from(el.children).some((c) => !['EM', 'STRONG', 'BR', 'SPAN', 'TIME'].includes(c.tagName));
        if (hasBlockChild) return;

        if (!originals.has(el)) {
          originals.set(el, el.innerHTML);
        }
        const origHTML = originals.get(el);
        const plain = el.textContent.replace(/\s+/g, ' ').trim();

        if (lang === 'en') {
          if (ES_TO_EN.has(plain)) {
            const translated = ES_TO_EN.get(plain);
            // Preserve simple <em> wrapper if the whole element had one
            if (el.tagName === 'H1' && el.querySelector('em') && !el.textContent.includes(' ')) {
              el.innerHTML = `<span><em class="framer-text" style="font-style:italic">${translated}</em></span>`;
            } else {
              el.textContent = translated;
            }
          }
        } else {
          el.innerHTML = origHTML;
        }
      });

      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((inp) => {
        if (!originals.has(inp)) {
          originals.set(inp, inp.getAttribute('placeholder') || '');
        }
        const origPh = originals.get(inp);
        if (lang === 'en') {
          if (origPh.includes('correo')) inp.setAttribute('placeholder', 'Your email address');
          else if (origPh.includes('Buscar')) inp.setAttribute('placeholder', 'Search pieces, story, fibers, contact…');
          else if (origPh.includes('mensaje') || origPh.includes('Cuéntanos')) inp.setAttribute('placeholder', 'Tell us about the piece you would like…');
        } else {
          inp.setAttribute('placeholder', origPh);
        }
      });

      // Notify customizer if present so summary & WhatsApp link update language
      window.dispatchEvent(new CustomEvent('morada:langchange', { detail: { lang } }));
    };

    const makeLangSelect = () => {
      const sel = document.createElement('select');
      sel.className = 'morada-lang-select';
      sel.setAttribute('aria-label', 'Language / Idioma');
      sel.innerHTML = '<option value="es">Español</option><option value="en">English</option>';
      sel.value = currentLang;
      sel.addEventListener('change', () => applyLang(sel.value));
      return sel;
    };

    const desktopActions = document.querySelector('nav[data-framer-name="Desktop"] [data-framer-name="Actions"]');
    if (desktopActions) {
      desktopActions.prepend(makeLangSelect());
    }
    const mobileActions = document.querySelector('#morada-mobile-nav .morada-m-actions');
    if (mobileActions) {
      mobileActions.prepend(makeLangSelect());
    }

    if (currentLang === 'en') {
      applyLang('en');
    }
    // 12. Hero video audio toggle
  const heroVideo = document.getElementById('morada-hero-video');
  const heroAudioBtn = document.getElementById('morada-hero-audio');
  if (heroVideo && heroAudioBtn) {
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.defaultMuted = true;
    heroVideo.muted = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('autoplay', '');
    heroVideo.setAttribute('loop', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', 'true');
    const ensureHeroPlay = () => {
      if (heroVideo.paused) {
        const p = heroVideo.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };
    ensureHeroPlay();
    ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'].forEach((ev) => {
      heroVideo.addEventListener(ev, ensureHeroPlay);
    });
    setTimeout(ensureHeroPlay, 1950);
    setTimeout(ensureHeroPlay, 2650);
    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      ensureHeroPlay();
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) ensureHeroPlay();
    });
    const unlockOnGesture = () => {
      ensureHeroPlay();
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { once: true, passive: true });

    const iconMuted = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" x2="17" y1="9" y2="15"/><line x1="17" x2="23" y1="9" y2="15"/></svg>';
    const iconSound = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const syncAudioUI = () => {
      const isEn = (localStorage.getItem('morada_lang') || 'es') === 'en';
      const muted = heroVideo.muted;
      const label = muted ? (isEn ? 'Sound' : 'Activar sonido') : (isEn ? 'Mute' : 'Silenciar');
      heroAudioBtn.setAttribute('aria-label', label);
      heroAudioBtn.setAttribute('title', label);
      heroAudioBtn.innerHTML = muted ? iconMuted : iconSound;
    };
    heroAudioBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      heroVideo.muted = !heroVideo.muted;
      if (!heroVideo.muted) heroVideo.play().catch(() => {});
      syncAudioUI();
    });
    window.addEventListener('morada:langchange', syncAudioUI);
    syncAudioUI();
  }

  // 13. Interactive Customizer Modal for Colección 1 & Colección 2 cards in Tienda
  const archCards = document.querySelectorAll('#colecciones-anteriores .m-arch-card');
  if (archCards.length) {
    const ARCH_PALETTE = [
      { name: 'Beige origen (101)', hex: '#ebe4d8' },
      { name: 'Cafe jaspe claro (102)', hex: '#9e8f80' },
      { name: 'Cafe medio (103)', hex: '#634c3c' },
      { name: 'Cafe chocolate (207)', hex: '#3d2a1f' },
      { name: 'Amarillo sol intenso (104)', hex: '#e6c624' },
      { name: 'Naranja atardecer (204)', hex: '#df851d' },
      { name: 'Mostaza (204)', hex: '#b67d20' },
      { name: 'Verde hoja (218)', hex: '#647634' },
      { name: 'Verde jardin (219)', hex: '#4b6633' },
      { name: 'Verde que te gusta (223)', hex: '#414f3d' },
      { name: 'Verde bosque (221)', hex: '#14332a' },
      { name: 'Rojo naranja (208)', hex: '#c72c1c' },
      { name: 'Rojo sangre (209)', hex: '#a61414' },
      { name: 'Vino por favor (238)', hex: '#5a1618' },
      { name: 'Celeste cielo (225)', hex: '#5c8cb6' },
      { name: 'Azul mora oscuro (227)', hex: '#46526d' },
      { name: 'Lavanda (224)', hex: '#71788a' },
      { name: 'Turquesa agua (226)', hex: '#0b707a' },
      { name: 'Azul esfero (236)', hex: '#182b6e' },
      { name: 'Azul marino (228)', hex: '#161f2b' },
      { name: 'Lila (214)', hex: '#9f8799' },
      { name: 'Morado (215)', hex: '#5b396c' },
      { name: 'Rosa barbie (210)', hex: '#de8ca5' },
      { name: 'Fucsia oscuro (231)', hex: '#a12554' },
      { name: 'Rosa coral (211)', hex: '#c9715b' },
    ];

    const archStyle = document.createElement('style');
    archStyle.textContent = `
      #morada-arch-dialog {
        border: 1px solid rgba(26, 20, 15, 0.12);
        border-radius: 24px;
        padding: 24px;
        max-width: 720px;
        width: calc(100% - 28px);
        max-height: 90dvh;
        overflow-y: auto;
        background: #faf8f5;
        color: #1a140f;
        font-family: "Hanken Grotesk", sans-serif;
        box-shadow: 0 24px 60px rgba(26, 20, 15, 0.22);
      }
      #morada-arch-dialog::backdrop {
        background: rgba(26, 20, 15, 0.45);
        backdrop-filter: blur(4px);
      }
      #morada-arch-dialog .mad-wrap {
        display: grid;
        grid-template-columns: 220px minmax(0, 1fr);
        gap: 22px;
        align-items: start;
      }
      #morada-arch-dialog .mad-img {
        width: 100%;
        aspect-ratio: 3 / 4;
        object-fit: cover;
        border-radius: 14px;
        display: block;
      }
      #morada-arch-dialog .mad-thumbs {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding: 8px 2px 4px;
        scrollbar-width: thin;
      }
      #morada-arch-dialog .mad-thumb {
        flex: 0 0 auto;
        width: 46px;
        height: 60px;
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        border: 2px solid transparent;
        background: #ede9e0;
        cursor: pointer;
        opacity: 0.72;
        transition: opacity 0.2s ease, border-color 0.2s ease;
      }
      #morada-arch-dialog .mad-thumb.is-active,
      #morada-arch-dialog .mad-thumb:hover {
        opacity: 1;
        border-color: #1a140f;
      }
      #morada-arch-dialog .mad-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      #morada-arch-dialog .mad-price-row {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin: 8px 0 6px;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(26, 20, 15, 0.06);
        font-size: 13px;
        color: #1a140f;
      }
      #morada-arch-dialog .mad-size-guide {
        margin-top: 10px;
        padding: 9px 12px;
        border-radius: 12px;
        border: 1px solid rgba(26, 20, 15, 0.12);
        background: rgba(255, 255, 255, 0.7);
        font-size: 12px;
        line-height: 1.5;
        color: #4a453f;
      }
      #morada-arch-dialog .mad-size-guide summary {
        cursor: pointer;
        font-weight: 500;
        color: #1a140f;
      }
      #morada-arch-dialog .mad-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        margin-top: 12px;
      }
      #morada-arch-dialog select {
        appearance: none;
        -webkit-appearance: none;
        width: 100%;
        padding: 9px 30px 9px 12px;
        border-radius: 999px;
        border: 1px solid rgba(26, 20, 15, 0.2);
        background-color: #ffffff;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231a140f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 11px center;
        font-family: "Hanken Grotesk", sans-serif;
        font-size: 13.5px;
        color: #1a140f;
        cursor: pointer;
      }
      @media (max-width: 639.98px) {
        #morada-arch-dialog { padding: 18px; }
        #morada-arch-dialog .mad-wrap { grid-template-columns: 1fr; gap: 14px; }
        #morada-arch-dialog .mad-img { max-height: 240px; }
        #morada-arch-dialog .mad-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(archStyle);

    const archDlg = document.createElement('dialog');
    archDlg.id = 'morada-arch-dialog';
    archDlg.setAttribute('closedby', 'any');
    document.body.appendChild(archDlg);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      archDlg.addEventListener('click', (ev) => {
        if (ev.target !== archDlg) return;
        const r = archDlg.getBoundingClientRect();
        if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) {
          archDlg.close();
        }
      });
    }

    const C12_PRICE_TABLE = {
      Mujer: { S: '$145', M: '$150', L: '$155', 'A medida': 'Desde $150' },
      Hombre: { S: '$155', M: '$160', L: '$165', 'A medida': 'Desde $160' },
      Women: { S: '$145', M: '$150', L: '$155', Custom: 'From $150' },
      Men: { S: '$155', M: '$160', L: '$165', Custom: 'From $160' },
    };
    const C12_BACK_WIDTH = {
      Mujer: { S: '42 cm', M: '45 cm', L: '50 cm', 'A medida': 'A tu medida' },
      Hombre: { S: '50 cm', M: '55 cm', L: '60 cm', 'A medida': 'A tu medida' },
      Women: { S: '42 cm', M: '45 cm', L: '50 cm', Custom: 'Custom fit' },
      Men: { S: '50 cm', M: '55 cm', L: '60 cm', Custom: 'Custom fit' },
    };

    const openArchiveCustomizer = (card) => {
      const isEn = (localStorage.getItem('morada_lang') || 'es') === 'en';
      const imgEl = card.querySelector('.m-arch-media img');
      const mainSrc = imgEl?.getAttribute('src') || '';
      const rawGallery = (card.dataset.gallery || '').split(',').map((s) => s.trim()).filter(Boolean);
      const gallery = rawGallery.length ? rawGallery : (mainSrc ? [mainSrc] : []);
      const codeCat = (card.querySelector('.m-arch-eyebrow')?.textContent || '').trim();
      const title = (card.querySelector('.m-arch-title')?.textContent || '').trim();
      const desc = (card.querySelector('.m-arch-desc')?.textContent || '').trim();
      const defFmt = card.dataset.defaultFormato || '';

      const formatoOptions = isEn
        ? ['Closed sweater', 'Open / Cardigan', 'Vest', 'Scarf']
        : ['Suéter cerrado', 'Abierta / Cárdigan', 'Chaleco', 'Bufanda'];
      const initialFormato = defFmt === 'Chaleco'
        ? (isEn ? 'Vest' : 'Chaleco')
        : formatoOptions[0];

      const state = {
        formato: initialFormato,
        corte: isEn ? 'Women' : 'Mujer',
        talla: 'M',
        colorPrincipal: 'Beige origen (101)',
        colorSecundario: 'Fucsia oscuro (231)',
        cuello: isEn ? 'Round / Turtleneck' : 'Redondo / Tortuga',
        pago: isEn ? 'Two installments (50% / 50%)' : 'En dos partes (50% / 50%)',
      };

      const colorOpts = ARCH_PALETTE.map((c) => `<option value="${c.name}">${c.name}</option>`).join('');
      const thumbsHtml = gallery.length > 1
        ? `<div class="mad-thumbs" aria-label="${isEn ? 'Design photos' : 'Fotos del diseño'}">
            ${gallery.map((src, idx) => `<button type="button" class="mad-thumb${idx === 0 ? ' is-active' : ''}" data-src="${src}" aria-label="${title} ${idx + 1}"><img src="${src}" alt="${title} ${idx + 1}" loading="lazy"></button>`).join('')}
          </div>`
        : '';

      archDlg.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#6f6a63;">${codeCat}</span>
          <button type="button" id="mad-close" aria-label="${isEn ? 'Close' : 'Cerrar'}" style="width:34px;height:34px;border-radius:999px;border:1px solid rgba(26,20,15,0.16);background:#fff;font-size:18px;cursor:pointer;color:#1a140f;display:inline-flex;align-items:center;justify-content:center;">×</button>
        </div>
        <div class="mad-wrap">
          <div>
            <img class="mad-img" id="mad-main-img" src="${gallery[0] || ''}" alt="${title}">
            ${thumbsHtml}
          </div>
          <div>
            <h3 style="font-family:'Newsreader Variable',serif;font-weight:200;font-size:28px;line-height:1.1;margin:0 0 6px;">${title}</h3>
            <p style="margin:0;font-size:14px;color:#4a453f;line-height:1.5;">${desc}</p>
            <div class="mad-price-row" id="mad-price-pill"></div>
            <div class="mad-grid">
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Format' : 'Formato'}</label><select data-key="formato">${formatoOptions.map((o) => `<option${o === state.formato ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Base fit' : 'Corte base'}</label><select data-key="corte"><option>${isEn ? 'Women' : 'Mujer'}</option><option>${isEn ? 'Men' : 'Hombre'}</option></select></div>
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Size' : 'Talla'}</label><select data-key="talla"><option>S</option><option selected>M</option><option>L</option><option>${isEn ? 'Custom' : 'A medida'}</option></select></div>
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Main color' : 'Color principal'}</label><select data-key="colorPrincipal">${colorOpts}</select></div>
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Secondary / trim' : 'Color secundario'}</label><select data-key="colorSecundario">${colorOpts}</select></div>
              <div><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Collar' : 'Cuello'}</label><select data-key="cuello"><option>${isEn ? 'Round / Turtleneck' : 'Redondo / Tortuga'}</option><option>${isEn ? 'V-neck' : 'En V'}</option><option>${isEn ? 'Buttoned / Lapel' : 'Solapa / Botones'}</option></select></div>
              <div style="grid-column:1 / -1;"><label style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6a63;margin-bottom:4px;">${isEn ? 'Payment plan' : 'Forma de pago'}</label><select data-key="pago"><option>${isEn ? 'Two installments (50% / 50%)' : 'En dos partes (50% / 50%)'}</option><option>${isEn ? 'Layaway (8 weeks · starts at 75%)' : 'Alcancía (8 semanas · inicia al 75%)'}</option></select></div>
            </div>
            <details class="mad-size-guide">
              <summary>${isEn ? 'Base size chart (oversized fit)' : 'Cuadro de medidas base (prendas oversized)'}</summary>
              <div style="margin-top:6px;">
                <div><strong>${isEn ? 'Women' : 'Mujer'}:</strong> S 42 cm ($145) · M 45 cm ($150) · L 50 cm ($155) · ${isEn ? 'Sleeve' : 'Manga'} 51 cm · ${isEn ? 'Length' : 'Largo'} 54–58 cm</div>
                <div><strong>${isEn ? 'Men' : 'Hombre'}:</strong> S 50 cm ($155) · M 55 cm ($160) · L 60 cm ($165) · ${isEn ? 'Sleeve' : 'Manga'} 55 cm · ${isEn ? 'Length' : 'Largo'} 60–65 cm</div>
              </div>
            </details>
            <p id="mad-summary" style="margin:12px 0 14px;font-size:13.5px;color:#1a140f;font-weight:500;line-height:1.45;"></p>
            <a id="mad-wa" href="#" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:13px 20px;border-radius:999px;background:#1a140f;color:#faf8f5;text-decoration:none;font-size:14px;font-weight:500;">${isEn ? 'Inquire about this piece →' : 'Consultar por esta prenda →'}</a>
          </div>
        </div>
      `;

      const secSel = archDlg.querySelector('select[data-key="colorSecundario"]');
      if (secSel) secSel.value = state.colorSecundario;

      const mainImgEl = archDlg.querySelector('#mad-main-img');
      archDlg.querySelectorAll('.mad-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (mainImgEl) mainImgEl.src = btn.dataset.src;
          archDlg.querySelectorAll('.mad-thumb').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
        });
      });

      const pricePillEl = archDlg.querySelector('#mad-price-pill');
      const sumEl = archDlg.querySelector('#mad-summary');
      const waBtn = archDlg.querySelector('#mad-wa');

      const syncArchive = () => {
        const priceVal = (C12_PRICE_TABLE[state.corte] && C12_PRICE_TABLE[state.corte][state.talla]) || '$150';
        const backWidth = (C12_BACK_WIDTH[state.corte] && C12_BACK_WIDTH[state.corte][state.talla]) || '';
        if (pricePillEl) {
          pricePillEl.innerHTML = `<strong>${priceVal} USD</strong> · ${isEn ? 'Back width' : 'Ancho espalda'}: ${backWidth} · Oversized`;
        }
        const summaryTxt = isEn
          ? `Your Morada · ${title} (${state.formato}): Fit ${state.corte} · Size ${state.talla} (${priceVal}) · Main ${state.colorPrincipal} · Trim ${state.colorSecundario} · Collar ${state.cuello} · ${state.pago}`
          : `Tu Morada · ${title} (${state.formato}): Corte ${state.corte} · Talla ${state.talla} (${priceVal}) · Principal ${state.colorPrincipal} · Secundario ${state.colorSecundario} · Cuello ${state.cuello} · ${state.pago}`;
        sumEl.textContent = summaryTxt;
        const msg = isEn
          ? `Hello Morada, I would like to customize and inquire about this design:\n• Design: ${title} (${codeCat})\n• Format: ${state.formato}\n• Fit: ${state.corte}\n• Size: ${state.talla} (${backWidth} · ${priceVal} USD)\n• Main color: ${state.colorPrincipal}\n• Secondary color: ${state.colorSecundario}\n• Collar: ${state.cuello}\n• Payment plan: ${state.pago}`
          : `Hola Morada, quiero personalizar y consultar por este diseño:\n• Diseño: ${title} (${codeCat})\n• Formato: ${state.formato}\n• Corte: ${state.corte}\n• Talla: ${state.talla} (${backWidth} · ${priceVal} USD)\n• Color principal: ${state.colorPrincipal}\n• Color secundario: ${state.colorSecundario}\n• Cuello: ${state.cuello}\n• Forma de pago: ${state.pago}`;
        waBtn.href = `https://wa.me/593987053759?text=${encodeURIComponent(msg)}`;
      };

      archDlg.querySelectorAll('select[data-key]').forEach((sel) => {
        sel.addEventListener('change', () => {
          state[sel.dataset.key] = sel.value;
          syncArchive();
        });
      });
      archDlg.querySelector('#mad-close').addEventListener('click', () => archDlg.close());
      syncArchive();
      archDlg.showModal();
    };

    archCards.forEach((card) => {
      const href = card.getAttribute('href') || '';
      if (!href || href === '#' || href.includes('wa.me')) {
        card.addEventListener('click', (e) => {
          e.preventDefault();
          openArchiveCustomizer(card);
        });
      }
    });
  }

  // 14. Fullscreen Lightbox with Zoom & Pan for Product Images & Galleries
  const collectZoomableImages = () => {
    const selectors = [
      'section.framer-d6evxb img',
      '#c12-galeria img',
      'section.framer-5u51cf img',
      '#tienda-artesanas img',
    ];
    const imgs = [];
    const seen = new Set();
    document.querySelectorAll(selectors.join(',')).forEach((img) => {
      if (img.closest('a[href]')) return;
      const src = img.currentSrc || img.getAttribute('src') || '';
      if (!src || src.endsWith('.svg')) return;
      if (seen.has(img)) return;
      seen.add(img);
      imgs.push(img);
    });
    return imgs;
  };

  const zoomableImgs = collectZoomableImages();
  if (zoomableImgs.length) {
    const lbStyle = document.createElement('style');
    lbStyle.textContent = `
      .morada-zoomable { cursor: zoom-in !important; }
      #morada-lightbox {
        border: none;
        padding: 0;
        margin: 0;
        width: 100vw;
        max-width: 100vw;
        height: 100dvh;
        max-height: 100dvh;
        background: rgba(18, 14, 11, 0.94);
        backdrop-filter: blur(8px);
        color: #faf8f5;
        font-family: "Hanken Grotesk", sans-serif;
        overflow: hidden;
      }
      #morada-lightbox::backdrop {
        background: rgba(18, 14, 11, 0.9);
      }
      #morada-lightbox .mlb-shell {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        user-select: none;
      }
      #morada-lightbox .mlb-bar {
        position: relative;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 20px;
        gap: 12px;
      }
      #morada-lightbox .mlb-controls {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      #morada-lightbox .mlb-btn {
        height: 36px;
        min-width: 36px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid rgba(250, 248, 245, 0.24);
        background: rgba(250, 248, 245, 0.1);
        color: #faf8f5;
        font-family: "Hanken Grotesk", sans-serif;
        font-size: 13px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 0.18s ease;
      }
      #morada-lightbox .mlb-btn:hover {
        background: rgba(250, 248, 245, 0.22);
      }
      #morada-lightbox .mlb-stage {
        position: relative;
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 8px 56px 24px;
        touch-action: none;
      }
      #morada-lightbox .mlb-img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 8px;
        transform-origin: center center;
        transition: transform 0.16s ease-out;
        cursor: zoom-in;
        will-change: transform;
      }
      #morada-lightbox .mlb-img.is-zoomed {
        cursor: grab;
      }
      #morada-lightbox .mlb-img.is-dragging {
        transition: none;
        cursor: grabbing;
      }
      #morada-lightbox .mlb-nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 3;
        width: 42px;
        height: 42px;
        border-radius: 999px;
        border: 1px solid rgba(250, 248, 245, 0.24);
        background: rgba(18, 14, 11, 0.65);
        color: #faf8f5;
        font-size: 20px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      #morada-lightbox .mlb-prev { left: 14px; }
      #morada-lightbox .mlb-next { right: 14px; }
      @media (max-width: 639.98px) {
        #morada-lightbox .mlb-stage { padding: 8px 12px 20px; }
        #morada-lightbox .mlb-nav { width: 36px; height: 36px; font-size: 18px; }
        #morada-lightbox .mlb-prev { left: 8px; }
        #morada-lightbox .mlb-next { right: 8px; }
      }
    `;
    document.head.appendChild(lbStyle);

    const lb = document.createElement('dialog');
    lb.id = 'morada-lightbox';
    lb.setAttribute('closedby', 'any');
    lb.innerHTML = `
      <div class="mlb-shell">
        <div class="mlb-bar">
          <span id="mlb-counter" style="font-size:13px;letter-spacing:0.08em;opacity:0.85;"></span>
          <div class="mlb-controls">
            <button type="button" class="mlb-btn" id="mlb-zout" aria-label="Alejar">−</button>
            <button type="button" class="mlb-btn" id="mlb-zreset" aria-label="Restablecer zoom">100%</button>
            <button type="button" class="mlb-btn" id="mlb-zin" aria-label="Acercar">+</button>
            <button type="button" class="mlb-btn" id="mlb-close" aria-label="Cerrar" style="font-size:18px;">×</button>
          </div>
        </div>
        <div class="mlb-stage" id="mlb-stage">
          <button type="button" class="mlb-nav mlb-prev" id="mlb-prev" aria-label="Anterior">‹</button>
          <img class="mlb-img" id="mlb-img" src="" alt="">
          <button type="button" class="mlb-nav mlb-next" id="mlb-next" aria-label="Siguiente">›</button>
        </div>
      </div>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector('#mlb-img');
    const lbCounter = lb.querySelector('#mlb-counter');
    const lbZoomBtn = lb.querySelector('#mlb-zreset');
    const lbPrev = lb.querySelector('#mlb-prev');
    const lbNext = lb.querySelector('#mlb-next');
    const lbStage = lb.querySelector('#mlb-stage');

    const uniqueSources = [];
    const srcToIdx = new Map();
    zoomableImgs.forEach((img) => {
      const s = img.src || img.currentSrc || img.getAttribute('src') || '';
      if (!s) return;
      if (!srcToIdx.has(s)) {
        srcToIdx.set(s, uniqueSources.length);
        uniqueSources.push({ src: s, alt: img.alt || 'Morada' });
      }
      img.dataset.moradaLbIdx = String(srcToIdx.get(s));
      img.classList.add('morada-zoomable');
    });

    let curIdx = 0;
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;

    const applyTransform = () => {
      lbImg.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
      lbImg.classList.toggle('is-zoomed', scale > 1.01);
      lbZoomBtn.textContent = `${Math.round(scale * 100)}%`;
    };

    const resetZoom = () => {
      scale = 1;
      panX = 0;
      panY = 0;
      applyTransform();
    };

    const setZoom = (nextScale) => {
      scale = Math.min(3.5, Math.max(1, nextScale));
      if (scale === 1) {
        panX = 0;
        panY = 0;
      }
      applyTransform();
    };

    const showSlide = (idx) => {
      if (!uniqueSources.length) return;
      curIdx = (idx + uniqueSources.length) % uniqueSources.length;
      const item = uniqueSources[curIdx];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCounter.textContent = `${curIdx + 1} / ${uniqueSources.length}`;
      const showNav = uniqueSources.length > 1;
      lbPrev.style.display = showNav ? 'inline-flex' : 'none';
      lbNext.style.display = showNav ? 'inline-flex' : 'none';
      resetZoom();
    };

    const openLightboxAt = (img) => {
      const storedIdx = img.dataset.moradaLbIdx;
      const s = img.src || img.currentSrc || img.getAttribute('src') || '';
      const idx = storedIdx !== undefined ? Number(storedIdx) : (srcToIdx.get(s) ?? 0);
      showSlide(Number.isFinite(idx) ? idx : 0);
      if (!lb.open) lb.showModal();
    };

    zoomableImgs.forEach((img) => {
      img.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLightboxAt(img);
      });
    });

    // Also hook Framer's expand icon button if present in product hero
    const heroGallery = document.querySelector('section.framer-d6evxb');
    if (heroGallery) {
      heroGallery.querySelectorAll('[data-framer-name="Expand"], [aria-label*="expand" i], [aria-label*="zoom" i]').forEach((btn) => {
        btn.style.cursor = 'zoom-in';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const first = zoomableImgs[0];
          if (first) openLightboxAt(first);
        });
      });
    }

    lb.querySelector('#mlb-close').addEventListener('click', () => lb.close());
    lbPrev.addEventListener('click', (e) => { e.stopPropagation(); showSlide(curIdx - 1); });
    lbNext.addEventListener('click', (e) => { e.stopPropagation(); showSlide(curIdx + 1); });
    lb.querySelector('#mlb-zin').addEventListener('click', () => setZoom(scale + 0.6));
    lb.querySelector('#mlb-zout').addEventListener('click', () => setZoom(scale - 0.6));
    lbZoomBtn.addEventListener('click', resetZoom);

    lbStage.addEventListener('wheel', (e) => {
      if (!lb.open) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoom(scale + delta);
    }, { passive: false });

    lbImg.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origX = panX;
      origY = panY;
      lbImg.classList.add('is-dragging');
      lbImg.setPointerCapture(e.pointerId);
    });

    lbImg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (scale > 1.01) {
        panX = origX + dx;
        panY = origY + dy;
        applyTransform();
      }
    });

    const endPointer = (e) => {
      if (!dragging) return;
      dragging = false;
      lbImg.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      if (!moved) {
        setZoom(scale > 1.05 ? 1 : 2.2);
      } else if (scale <= 1.01 && Math.abs(dx) > 55 && uniqueSources.length > 1) {
        showSlide(dx < 0 ? curIdx + 1 : curIdx - 1);
      }
    };
    lbImg.addEventListener('pointerup', endPointer);
    lbImg.addEventListener('pointercancel', endPointer);

    lbStage.addEventListener('click', (e) => {
      if (e.target === lbStage) lb.close();
    });

    document.addEventListener('keydown', (e) => {
      if (!lb.open) return;
      if (e.key === 'ArrowLeft') showSlide(curIdx - 1);
      else if (e.key === 'ArrowRight') showSlide(curIdx + 1);
      else if (e.key === '+' || e.key === '=') setZoom(scale + 0.5);
      else if (e.key === '-') setZoom(scale - 0.5);
    });
  }

  // 15. Update Footer Collection column across all pages to include Mudanza, Colección 1 & Colección 2
  const footerColNav = document.querySelector('footer nav[data-framer-name="COLLECTION"]');
  if (footerColNav) {
    const colLinks = footerColNav.querySelectorAll('a');
    const colItems = [
      { label: 'Todas las prendas', href: `${rootPrefix}tienda/` },
      { label: 'Mudanza · Colección 2026', href: `${rootPrefix}tienda/` },
      { label: 'Colección 1', href: `${rootPrefix}tienda/#colecciones-anteriores` },
      { label: 'Colección 2', href: `${rootPrefix}tienda/#colecciones-anteriores` },
      { label: 'Nuestras artesanas', href: `${rootPrefix}nosotros/#tienda-artesanas` },
      { label: 'Fibras y colores', href: `${rootPrefix}fibras/` },
    ];
    colLinks.forEach((a, idx) => {
      if (!colItems[idx]) return;
      a.textContent = colItems[idx].label;
      a.setAttribute('href', colItems[idx].href);
    });
  }

  // 16. Make Desktop Header Brand Logo link to Home across all pages
  document.querySelectorAll('header [data-framer-name="Brand"]').forEach((brand) => {
    if (brand.closest('a[href]')) return;
    brand.style.cursor = 'pointer';
    brand.setAttribute('role', 'link');
    brand.setAttribute('tabindex', '0');
    brand.setAttribute('aria-label', 'Morada — Inicio');
    const goHome = () => {
      window.location.href = `${rootPrefix}index.html`;
    };
    brand.addEventListener('click', goHome);
    brand.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goHome();
      }
    });
  });

  // 17. Interactive FAQ Accordions (populate closed SSR answers & toggle open/close)
  const FAQ_ANSWERS = {
    '¿Cómo funciona el proceso de compra?': 'Eliges tu diseño, talla o medidas y combinación de colores de nuestra paleta de 25 tonos. Puedes pagar en dos partes (50% al iniciar y 50% al entregar) o mediante alcancía a 8 semanas (inicia producción al completar el 75%).',
    '¿Hacen envíos internacionales?': 'Sí, realizamos envíos a todo Ecuador y envíos internacionales desde Cuenca/Gualaceo. Escríbenos por WhatsApp para coordinar el envío y los tiempos de entrega según tu ciudad o país.',
    '¿Cómo cuido mi prenda artesanal de lana de oveja?': 'Lava a mano del revés con agua fría o tibia y jabón suave. No exprimas ni uses secadora; retira el exceso de agua presionando con una toalla y seca a la sombra en superficie plana.',
    '¿Cuánto tarda una prenda bajo pedido y cómo la cuido?': 'Cada prenda se teje a mano en Gualaceo bajo pedido en un plazo de 3 a 4 semanas. Para conservarla por años, lávala a mano del revés en agua fría o tibia, sin exprimir y sécala en plano a la sombra.',
  };

  document.querySelectorAll('[data-framer-name="FAQ"] [data-framer-name="Row"][role="button"], .framer-WLdpL [data-framer-name="Row"][role="button"]').forEach((row) => {
    const item = row.closest('.framer-WLdpL') || row.parentElement?.parentElement;
    if (!item) return;

    row.style.cursor = 'pointer';
    const qText = (row.querySelector('h5, h4, p')?.textContent || '').trim();
    let answer = item.querySelector('[data-framer-name="Answer"]');

    if (!answer && FAQ_ANSWERS[qText]) {
      answer = document.createElement('div');
      answer.className = 'framer-1pld0t1';
      answer.setAttribute('data-framer-name', 'Answer');
      answer.style.cssText = 'padding:0 0 18px 0;display:none;';
      const p = document.createElement('p');
      p.className = 'framer-text';
      p.style.cssText = 'font-family:"Hanken Grotesk",sans-serif;font-size:15px;line-height:1.55;color:var(--token-692b8633-804b-495f-bf19-85d93807fcbd, #4a4845);margin:0;';
      p.textContent = FAQ_ANSWERS[qText];
      answer.appendChild(p);
      const rowWrap = row.parentElement;
      if (rowWrap && rowWrap.parentElement) {
        rowWrap.insertAdjacentElement('afterend', answer);
      } else {
        item.appendChild(answer);
      }
    }

    const syncIcon = (expanded) => {
      const useEl = row.querySelector('svg use');
      if (useEl) {
        useEl.setAttribute('href', expanded ? '#1154518178' : '#3356954461');
      }
      if (answer) {
        answer.style.display = expanded ? 'block' : 'none';
      }
    };

    const toggleFaq = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = row.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;
      row.setAttribute('aria-expanded', next ? 'true' : 'false');
      syncIcon(next);
    };

    row.addEventListener('click', toggleFaq);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') toggleFaq(e);
    });
  });
  })();
})();
