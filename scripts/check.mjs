/**
 * check.mjs — validaciones del sitio generado y de las fuentes.
 * Se ejecuta después del build: npm run check
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const errors = [];
const warnings = [];
const error = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const PROD_CHECK = process.argv.includes('--prod');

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

  const candidates = [];
  if (clean.startsWith('/')) {
    const base = path.join(DIST, clean);
    candidates.push(base);
  } else {
    const base = path.resolve(path.dirname(pageFile), clean);
    candidates.push(base);
  }

  for (const candidate of candidates) {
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
  }

  return false;
}

function checkBalancedTags(rel, html) {
  const tags = ['div', 'section', 'main', 'header', 'footer', 'article', 'nav'];
  for (const tag of tags) {
    const open = (html.match(new RegExp(`<${tag}\\b`, 'g')) || []).length;
    const close = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (open !== close) {
      error(`${rel}: <${tag}> desbalanceado (${open} abiertos, ${close} cerrados).`);
    }
  }
}

// ---------------------------------------------------------------------------
// Archivos requeridos
// ---------------------------------------------------------------------------
if (!fs.existsSync(DIST)) {
  error('No existe dist/. Ejecuta npm run build.');
  report();
}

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
  'assets/css/tailwind.css',
  'assets/css/custom.css',
  'assets/js/main.js',
  'assets/js/analytics.js',
  'assets/doc/CV_Oscar_Ochoa_2026.pdf',
  'assets/img/og.png',
  'assets/img/icon-192.png',
  'assets/img/icon-512.png',
  'site.webmanifest',
  '.well-known/security.txt',
];

for (const rel of required) {
  if (!fs.existsSync(path.join(DIST, rel))) error(`Falta dist/${rel}.`);
}

// ---------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------
const htmlFiles = walk(DIST).filter((file) => file.endsWith('.html'));
let linkCount = 0;
const seenTitles = new Map();
const seenCanonicals = new Map();
const seenDescriptions = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replaceAll('\\', '/');
  const html = fs.readFileSync(file, 'utf8');

  // Archivos de verificación de Google Search Console: no son páginas del sitio.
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
  if (!/<meta name="twitter:card"/.test(html)) error(`${rel}: falta twitter:card.`);
  if (!html.includes('application/ld+json')) error(`${rel}: falta JSON-LD.`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldBlocks.length) error(`${rel}: no hay bloques JSON-LD válidos.`);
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
  if (/__[A-Z_]+__/.test(html)) error(`${rel}: quedan placeholders __...__ sin reemplazar.`);
  if (/\uFFFD/.test(html) || /Ã[\x80-\xBF]|Â[\x80-\xBF]|â€|ï¿½/.test(html)) {
    error(`${rel}: posible mojibake (caracteres de reemplazo o doble codificación).`);
  }
  if (/localhost|127\.0\.0\.1/.test(html)) error(`${rel}: contiene una URL local.`);

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || '';
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] || '';

  if (seenTitles.has(title)) error(`${rel}: title duplicado con ${seenTitles.get(title)}.`);
  else seenTitles.set(title, rel);
  if (seenCanonicals.has(canonical)) {
    error(`${rel}: canonical duplicado con ${seenCanonicals.get(canonical)}.`);
  } else seenCanonicals.set(canonical, rel);
  if (seenDescriptions.has(description)) {
    warn(`${rel}: meta description duplicada con ${seenDescriptions.get(description)}.`);
  } else seenDescriptions.set(description, rel);

  if (description.length < 50) warn(`${rel}: meta description corta (${description.length}).`);
  if (description.length > 200) warn(`${rel}: meta description larga (${description.length}).`);

  checkBalancedTags(rel, html);

  const forbidden = [
    ['wa.me', 'WhatsApp'],
    ['h-captcha', 'hCaptcha'],
    ['api/contact', 'API de contacto'],
    ['hablemos de tu proyecto', 'CTA comercial'],
    ['workshops ia', 'servicios'],
    ['consultoría seo', 'servicios'],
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
    if (resolved === false) {
      error(`${rel}: enlace roto -> ${link}`);
    }
  }
}

// ---------------------------------------------------------------------------
// Proyectos
// ---------------------------------------------------------------------------
const projectsFile = path.join(ROOT, 'content', 'projects.json');
try {
  const projects = JSON.parse(fs.readFileSync(projectsFile, 'utf8'));
  if (!Array.isArray(projects)) throw new Error('debe ser un array');

  const slugs = new Set();
  for (const [index, project] of projects.entries()) {
    const id = `content/projects.json[${index}]`;
    if (!project.name) error(`${id}: falta name.`);
    if (!project.description) error(`${id}: falta description.`);
    if (!project.slug) error(`${id}: falta slug.`);
    if (!Array.isArray(project.stack)) error(`${id}: stack debe ser un array.`);
    if ((project.stack || []).some((tech) => !String(tech).trim())) {
      error(`${id}: stack no puede contener etiquetas vacías.`);
    }
    if (project.draft !== undefined && typeof project.draft !== 'boolean') {
      error(`${id}: draft debe ser true o false.`);
    }
    if (!/^https:\/\/github\.com\/[^/]+\/[^/]+/.test(project.repo || '')) {
      error(`${id}: repo debe ser una URL de repositorio de GitHub.`);
    }
    if (project.slug) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
        error(`${id}: slug debe usar minúsculas y guiones ("${project.slug}").`);
      }
      if (slugs.has(project.slug)) error(`${id}: slug duplicado "${project.slug}".`);
      slugs.add(project.slug);
    }
  }
} catch (exception) {
  error(`content/projects.json: ${exception.message}`);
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

if (!postFiles.length) warn('No hay posts en blog/posts/.');

for (const file of postFiles) {
  const rel = `blog/posts/${file}`;
  try {
    const parsed = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
    if (!parsed.data.title) error(`${rel}: falta title.`);
    if (!parsed.data.date) error(`${rel}: falta date.`);
    if (!parsed.data.description) warn(`${rel}: falta description.`);
    const slug = parsed.data.slug || file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
    if (postSlugs.has(slug)) error(`${rel}: slug duplicado "${slug}".`);
    postSlugs.add(slug);
    if (parsed.data.draft === true) draftSlugs.add(slug);
  } catch (exception) {
    error(`${rel}: ${exception.message}`);
  }
}

// ---------------------------------------------------------------------------
// Contenido en borrador (solo build de producción)
// ---------------------------------------------------------------------------
if (PROD_CHECK) {
  for (const slug of draftSlugs) {
    if (fs.existsSync(path.join(DIST, 'blog', slug, 'index.html'))) {
      error(`dist/blog/${slug}/index.html existe, pero el post es un borrador.`);
    }
  }

  const projectsPage = path.join(DIST, 'proyectos', 'index.html');
  if (fs.existsSync(projectsPage)) {
    const html = fs.readFileSync(projectsPage, 'utf8');
    if (html.includes('Proyecto Demo') || html.includes('proyecto-demo')) {
      error('dist/proyectos/index.html incluye el proyecto dummie en producción.');
    }
  }
}

// ---------------------------------------------------------------------------
// Sitemap / robots / deployment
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

const robotsPath = path.join(DIST, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!/^Sitemap:\s+https:\/\//m.test(robots)) {
    error('robots.txt no incluye una línea Sitemap absoluta.');
  }
}

const securityPath = path.join(DIST, '.well-known', 'security.txt');
if (fs.existsSync(securityPath)) {
  const security = fs.readFileSync(securityPath, 'utf8');
  for (const field of ['Contact', 'Expires', 'Canonical']) {
    if (!new RegExp(`^${field}:\\s*\\S`, 'm').test(security)) {
      error(`.well-known/security.txt: falta ${field}.`);
    }
  }
  const expires = security.match(/^Expires:\s*(.+)$/m)?.[1];
  if (expires && Number.isNaN(Date.parse(expires))) {
    error('.well-known/security.txt: Expires no es una fecha válida.');
  } else if (expires && Date.parse(expires) < Date.now()) {
    error('.well-known/security.txt: Expires ya pasó, hay que renovarlo.');
  }
}

try {
  const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'site.webmanifest'), 'utf8'));
  if (!manifest.name || !manifest.short_name) error('site.webmanifest: faltan name o short_name.');
  if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) {
    error('site.webmanifest: faltan iconos.');
  }
} catch (exception) {
  error(`site.webmanifest: ${exception.message}`);
}

try {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  if (vercel.outputDirectory !== 'dist') error('vercel.json: outputDirectory debe ser "dist".');
  if (!vercel.buildCommand) error('vercel.json: falta buildCommand.');
  if (!Array.isArray(vercel.redirects) || !vercel.redirects.length) {
    error('vercel.json: faltan los redirects de /servicios.');
  }
  const serviceRedirects = (vercel.redirects || []).filter((entry) =>
    String(entry.source).startsWith('/servicios'),
  );
  if (serviceRedirects.length < 2)
    error('vercel.json: faltan redirects de /servicios y /servicios/*.');
  for (const entry of serviceRedirects) {
    if (entry.statusCode !== 301 && entry.permanent !== true) {
      error(`vercel.json: el redirect ${entry.source} no es permanente.`);
    }
  }
  const headers = JSON.stringify(vercel.headers || []);
  for (const header of [
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options',
  ]) {
    if (!headers.includes(header)) error(`vercel.json: falta el header ${header}.`);
  }
} catch (exception) {
  error(`vercel.json: ${exception.message}`);
}

if (!fs.existsSync(path.join(DIST, 'assets', 'img', 'og.png'))) {
  warn('Falta assets/img/og.png (imagen para Open Graph).');
}

function report() {
  console.log(`\n→ Validación: ${htmlFiles.length} páginas HTML, ${linkCount} enlaces internos.`);

  if (warnings.length) {
    console.log('\nAvisos:');
    for (const item of warnings) console.log(`  ⚠ ${item}`);
  }

  if (errors.length) {
    console.log('\nErrores:');
    for (const item of errors) console.log(`  ✖ ${item}`);
    console.log(`\n✖ ${errors.length} error(es).`);
    process.exit(1);
  }

  console.log('\n✓ Todo en orden.');
}

report();
