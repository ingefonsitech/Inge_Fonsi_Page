/**
 * check.mjs — validaciones del sitio generado.
 * Se ejecuta después del build: npm run check
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PROD_CHECK = process.argv.includes('--prod');

const errors = [];
const error = (message) => errors.push(message);

let htmlFiles = [];
let linkCount = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function stripQuery(value) {
  return value.split('#')[0].split('?')[0];
}

function resolveLink(pageFile, link) {
  if (
    !link ||
    link.startsWith('http://') ||
    link.startsWith('https://') ||
    link.startsWith('mailto:') ||
    link.startsWith('tel:') ||
    link.startsWith('data:') ||
    link.startsWith('javascript:') ||
    link.startsWith('//') ||
    link.startsWith('#')
  ) {
    return null;
  }

  const clean = stripQuery(link);
  if (!clean) return null;

  const candidate = clean.startsWith('/')
    ? path.join(DIST, clean)
    : path.resolve(path.dirname(pageFile), clean);

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    const index = path.join(candidate, 'index.html');
    if (fs.existsSync(index)) return index;
  }
  if (!path.extname(candidate)) {
    if (fs.existsSync(`${candidate}.html`)) return `${candidate}.html`;
    const index = path.join(candidate, 'index.html');
    if (fs.existsSync(index)) return index;
  }

  return false;
}

function report() {
  console.log(`\n→ Validación: ${htmlFiles.length} páginas HTML, ${linkCount} enlaces internos.`);

  if (errors.length) {
    console.log('\nErrores:');
    for (const item of errors) console.log(`  ✖ ${item}`);
    console.log(`\n✖ ${errors.length} error(es).`);
    process.exit(1);
  }

  console.log('\n✓ Todo en orden.');
}

if (!fs.existsSync(DIST)) {
  error('No existe dist/. Ejecuta npm run build.');
  report();
}

// ---------------------------------------------------------------------------
// Archivos requeridos
// ---------------------------------------------------------------------------
const required = [
  'index.html',
  'about/index.html',
  'blog/index.html',
  'proyectos/index.html',
  'privacidad/index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'blog/feed.xml',
  'assets/img/favicon.png',
  'assets/css/tailwind.css',
  'assets/css/custom.css',
  'assets/js/main.js',
  'assets/js/analytics.js',
  'assets/doc/CV_Oscar_Ochoa_2026.pdf',
  'assets/img/og.png',
];

for (const rel of required) {
  if (!fs.existsSync(path.join(DIST, rel))) error(`Falta dist/${rel}.`);
}

// ---------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------
htmlFiles = walk(DIST).filter((file) => file.endsWith('.html'));
const seenTitles = new Map();
const seenCanonicals = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replaceAll('\\', '/');
  const html = fs.readFileSync(file, 'utf8');

  // Archivo de verificación de Google Search Console: no es una página del sitio.
  if (/^google[a-z0-9]+\.html$/i.test(rel)) continue;

  if (!html.includes('<html lang="es-CO">')) error(`${rel}: falta lang="es-CO".`);
  if (!/<meta name="viewport"/.test(html)) error(`${rel}: falta meta viewport.`);
  if (!/<title>[^<]+<\/title>/.test(html)) error(`${rel}: falta <title> o está vacío.`);
  if (!/<meta name="description" content="[^"]+"/.test(html))
    error(`${rel}: falta meta description.`);
  if (!/<link rel="canonical" href="[^"]+"/.test(html)) error(`${rel}: falta canonical.`);
  if (!/<meta property="og:title"/.test(html)) error(`${rel}: falta og:title.`);
  if (!/<meta property="og:description"/.test(html)) error(`${rel}: falta og:description.`);
  if (!/<meta property="og:image"/.test(html)) error(`${rel}: falta og:image.`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldBlocks.length) error(`${rel}: falta JSON-LD.`);
  for (const block of ldBlocks) {
    try {
      JSON.parse(block[1]);
    } catch (exception) {
      error(`${rel}: JSON-LD inválido (${exception.message}).`);
    }
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || '';
  if (!/^https:\/\//.test(canonical)) error(`${rel}: canonical no es una URL absoluta.`);

  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] || '';
  if (ogUrl && ogUrl !== canonical) error(`${rel}: og:url no coincide con canonical.`);

  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) error(`${rel}: debe tener exactamente un <h1> (tiene ${h1Count}).`);

  if (/\{\{[A-Z_]+\}\}/.test(html)) error(`${rel}: quedan tokens {{...}} sin reemplazar.`);
  if (/localhost|127\.0\.0\.1/.test(html)) error(`${rel}: contiene una URL local.`);

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || '';
  if (seenTitles.has(title)) error(`${rel}: title duplicado con ${seenTitles.get(title)}.`);
  else seenTitles.set(title, rel);
  if (seenCanonicals.has(canonical)) {
    error(`${rel}: canonical duplicado con ${seenCanonicals.get(canonical)}.`);
  } else seenCanonicals.set(canonical, rel);

  const forbidden = [
    ['wa.me', 'WhatsApp'],
    ['h-captcha', 'hCaptcha'],
    ['api/contact', 'API de contacto'],
    ['hablemos de tu proyecto', 'CTA comercial'],
    ['/servicios/', 'enlace a servicios'],
  ];

  for (const [needle, label] of forbidden) {
    if (html.toLowerCase().includes(needle.toLowerCase())) {
      error(`${rel}: contiene "${needle}" (${label}).`);
    }
  }

  for (const match of html.matchAll(/(?:href|src)\s*=\s*"([^"]+)"/g)) {
    const link = match[1];
    const resolved = resolveLink(file, link);
    linkCount += 1;
    if (resolved === false) error(`${rel}: enlace roto -> ${link}`);
  }
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------
const postsDir = path.join(ROOT, 'blog', 'posts');
const postSlugs = new Set();
const draftSlugs = new Set();
const postFiles = fs.existsSync(postsDir)
  ? fs.readdirSync(postsDir).filter((file) => file.endsWith('.md'))
  : [];

if (!postFiles.length) error('No hay posts en blog/posts/.');

for (const file of postFiles) {
  const rel = `blog/posts/${file}`;
  try {
    const parsed = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
    if (!parsed.data.title) error(`${rel}: falta title.`);
    if (!parsed.data.date) error(`${rel}: falta date.`);
    if (!parsed.data.description) error(`${rel}: falta description.`);
    if (parsed.data.tags) error(`${rel}: tags ya no se usa; elimina ese campo.`);
    const slug = parsed.data.slug || file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
    if (postSlugs.has(slug)) error(`${rel}: slug duplicado "${slug}".`);
    postSlugs.add(slug);
    if (parsed.data.draft === true) draftSlugs.add(slug);
  } catch (exception) {
    error(`${rel}: ${exception.message}`);
  }
}

if (PROD_CHECK) {
  for (const slug of draftSlugs) {
    if (fs.existsSync(path.join(DIST, 'blog', slug, 'index.html'))) {
      error(`dist/blog/${slug}/index.html existe, pero el post es un borrador.`);
    }
  }
}

// ---------------------------------------------------------------------------
// Sitemap, RSS y despliegue
// ---------------------------------------------------------------------------
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemap.trimStart().startsWith('<?xml')) error('sitemap.xml no empieza con <?xml.');
  if (!sitemap.trimEnd().endsWith('</urlset>')) error('sitemap.xml no cierra con </urlset>.');
  if (sitemap.includes('/servicios')) error('sitemap.xml contiene /servicios.');
  for (const requiredPath of ['/about/', '/blog/', '/proyectos/', '/privacidad/']) {
    if (!sitemap.includes(requiredPath)) error(`sitemap.xml no incluye ${requiredPath}.`);
  }
}

const feedPath = path.join(DIST, 'blog', 'feed.xml');
if (fs.existsSync(feedPath)) {
  const feed = fs.readFileSync(feedPath, 'utf8');
  if (!feed.trimStart().startsWith('<?xml')) error('blog/feed.xml no empieza con <?xml.');
  if (!feed.trimEnd().endsWith('</rss>')) error('blog/feed.xml no cierra con </rss>.');
  if (!feed.includes('<channel>')) error('blog/feed.xml no tiene <channel>.');
}

try {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  if (vercel.outputDirectory !== 'dist') error('vercel.json: outputDirectory debe ser "dist".');
  if (!vercel.buildCommand) error('vercel.json: falta buildCommand.');
  const serviceRedirects = (vercel.redirects || []).filter((entry) =>
    String(entry.source).startsWith('/servicios'),
  );
  if (serviceRedirects.length < 2) {
    error('vercel.json: faltan los redirects de /servicios y /servicios/*.');
  }
  for (const entry of serviceRedirects) {
    if (entry.statusCode !== 301 && entry.permanent !== true) {
      error(`vercel.json: el redirect ${entry.source} no es permanente.`);
    }
  }
  const headers = JSON.stringify(vercel.headers || []);
  if (!headers.includes('Content-Security-Policy')) {
    error('vercel.json: falta el header Content-Security-Policy.');
  }
} catch (exception) {
  error(`vercel.json: ${exception.message}`);
}

report();
