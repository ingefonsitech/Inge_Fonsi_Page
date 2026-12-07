(() => {
  'use strict';

  // Menú móvil
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = document.querySelector('[data-menu-icon-open]');
  const closeIcon = document.querySelector('[data-menu-icon-close]');

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (openIcon) openIcon.classList.toggle('hidden', open);
    if (closeIcon) closeIcon.classList.toggle('hidden', !open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => setMenu(mobileMenu.hidden));

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });

    const desktop = window.matchMedia('(min-width: 768px)');
    desktop.addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });
  }

  // Año del footer
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  // Enlace activo
  const path = window.location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const isHome = href === '/' && (path === '/' || path === '');
    const isSection = href !== '/' && (path === href || path.startsWith(href));
    if (isHome || isSection) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('nav-active');
    }
  });

  // Barra de progreso de lectura
  const progress = document.querySelector('[data-scroll-progress]');
  if (progress) {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.style.width = `${(ratio * 100).toFixed(2)}%`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }
})();
