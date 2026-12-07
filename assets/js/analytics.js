(() => {
  'use strict';

  const GA_ID = 'G-MV7L3WXM8X';

  function init() {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }

    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  }

  // Cargar GA4 después del contenido evita que compita con el render inicial.
  function schedule() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(init, { timeout: 3000 });
    } else {
      window.setTimeout(init, 1);
    }
  }

  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, { once: true });
  }
})();
