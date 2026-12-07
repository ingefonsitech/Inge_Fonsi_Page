/**
 * smoke.mjs — comprueba el sitio desplegado.
 * Uso: npm run smoke
 *      SITE_URL=https://tu-dominio.com npm run smoke
 */
const site = (process.env.SITE_URL || 'https://ingefonsi.vercel.app').replace(/\/+$/, '');

const checks = [
  { path: '/', status: 200, contains: 'Oscar Ochoa' },
  { path: '/about/', status: 200, contains: 'Sobre mí' },
  { path: '/blog/', status: 200, contains: 'Notas y aprendizajes' },
  { path: '/proyectos/', status: 200, contains: 'Código y experimentos' },
  { path: '/privacidad/', status: 200, contains: 'Datos, en corto' },
  { path: '/blog/feed.xml', status: 200, contains: '<rss' },
  { path: '/sitemap.xml', status: 200, contains: '<urlset' },
  { path: '/robots.txt', status: 200, contains: 'Sitemap:' },
  { path: '/site.webmanifest', status: 200, contains: 'Inge Fonsi' },
  { path: '/.well-known/security.txt', status: 200, contains: 'Contact:' },
  { path: '/assets/img/og.png', status: 200, contains: null },
  { path: '/assets/doc/CV_Oscar_Ochoa_2026.pdf', status: 200, contains: null },
  { path: '/no-existe', status: 404, contains: 'Esta página no existe' },
  { path: '/servicios/', status: 301, contains: null, redirectTo: '/' },
];

let failures = 0;

for (const check of checks) {
  const url = `${site}${check.path}`;
  try {
    const response = await fetch(url, { redirect: 'manual' });
    const body = check.contains ? await response.text() : '';
    const statusOk = response.status === check.status;
    const contentOk = !check.contains || body.includes(check.contains);
    const redirectOk = !check.redirectTo || response.headers.get('location') === check.redirectTo;

    if (statusOk && contentOk && redirectOk) {
      console.log(`✓ ${check.path} (${response.status})`);
    } else {
      failures += 1;
      console.log(
        `✖ ${check.path}: status ${response.status} (esperado ${check.status})` +
          (contentOk ? '' : `, falta "${check.contains}"`) +
          (redirectOk ? '' : `, redirect a ${response.headers.get('location')}`),
      );
    }
  } catch (exception) {
    failures += 1;
    console.log(`✖ ${check.path}: ${exception.message}`);
  }
}

if (failures) {
  console.log(`\n✖ ${failures} comprobación(es) fallaron.`);
  process.exit(1);
}

console.log('\n✓ Smoke test correcto.');
