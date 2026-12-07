/**
 * build.mjs — genera el sitio completo en dist/.
 *
 * Responsabilidades:
 * 1. Cargar variables de entorno locales (.env / .env.local).
 * 2. Leer los posts en Markdown y los proyectos en JSON.
 * 3. Renderizar páginas, blog, sitemap y RSS.
 * 4. Copiar assets y archivos estáticos.
 *
 * Regla del arnés: nunca se edita dist/ a mano.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const DEV = process.argv.includes('--dev');
const BUILD_DATE = new Date();
const TODAY = BUILD_DATE.toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// Entorno
// ---------------------------------------------------------------------------
function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.trim().startsWith('#') || !line.includes('=')) continue;
    const index = line.indexOf('=');
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && !(key in process.env)) process.env[key] = value;
  }
}

loadEnvFile(path.join(ROOT, '.env'));
loadEnvFile(path.join(ROOT, '.env.local'));

const isVercel = process.env.VERCEL === '1';

const config = {
  siteUrl: (process.env.SITE_URL || 'https://ingefonsi.vercel.app').replace(/\/+$/, ''),
  email: process.env.CONTACT_EMAIL || 'oscar@ingefonsi.com',
  github: process.env.GITHUB_URL || 'https://github.com/ingefonsitech',
  linkedin: process.env.LINKEDIN_URL || 'https://linkedin.com/in/ingefonsi',
  cvUrl: '/assets/doc/CV_Oscar_Ochoa_2026.pdf',
  ogImage: '/assets/img/og.png',
};

if (isVercel && !process.env.CONTACT_EMAIL) {
  console.warn('⚠️  CONTACT_EMAIL no está definido en Vercel; se usa oscar@ingefonsi.com.');
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function write(rel, content) {
  const target = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
}

function copy(rel) {
  const source = path.join(ROOT, rel);
  if (!fs.existsSync(source)) return;
  const target = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(value = '') {
  return escapeHtml(value);
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function jsonLdScript(value) {
  const json = JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function parsePage(raw) {
  const source = raw.replace(/^\uFEFF/, '');
  const match = source.match(/^<!--PAGE\s*([\s\S]*?)-->\s*/);
  if (!match) throw new Error('La página no tiene el bloque <!--PAGE { ... } -->.');
  return { meta: JSON.parse(match[1]), body: source.slice(match[0].length) };
}

const tokens = {
  SITE_URL: config.siteUrl,
  CONTACT_EMAIL: config.email,
  GITHUB_URL: config.github,
  LINKEDIN_URL: config.linkedin,
  CV_URL: config.cvUrl,
  YEAR: String(BUILD_DATE.getFullYear()),
};

function applyTokens(html, extra = {}) {
  let output = html;
  for (const [key, value] of Object.entries({ ...tokens, ...extra })) {
    output = output.replaceAll(`{{${key}}}`, value);
  }
  const leftover = output.match(/\{\{[A-Z_]+\}\}/g);
  if (leftover) {
    throw new Error(`Tokens sin reemplazar: ${[...new Set(leftover)].join(', ')}`);
  }
  return output;
}

// ---------------------------------------------------------------------------
// Datos estructurados
// ---------------------------------------------------------------------------
function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${config.siteUrl}/#person`,
    name: 'Oscar Alfonso Ochoa Caballero',
    alternateName: 'Inge Fonsi',
    jobTitle: 'Ingeniero Mecatrónico',
    description:
      'Ingeniero mecatrónico con más de una década de experiencia en automatización, software e inteligencia artificial.',
    url: `${config.siteUrl}/`,
    email: config.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bogotá',
      addressCountry: 'CO',
    },
    sameAs: [config.github, config.linkedin].filter(Boolean),
  };
}

function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${config.siteUrl}/#website`,
    url: `${config.siteUrl}/`,
    name: 'Oscar Ochoa · Inge Fonsi',
    inLanguage: 'es-CO',
    publisher: { '@id': `${config.siteUrl}/#person` },
  };
}

function schemaFor(kind, context = {}) {
  const graph = [];
  if (kind === 'home') {
    graph.push(personSchema(), websiteSchema());
  } else if (kind === 'person') {
    graph.push(personSchema());
  } else if (kind === 'blog') {
    graph.push(personSchema(), {
      '@type': 'Blog',
      '@id': `${config.siteUrl}/blog/#blog`,
      url: `${config.siteUrl}/blog/`,
      name: 'Blog de Oscar Ochoa',
      description: 'Notas sobre ingeniería, automatización, software e inteligencia artificial.',
      inLanguage: 'es-CO',
      author: { '@id': `${config.siteUrl}/#person` },
    });
  } else if (kind === 'collection') {
    graph.push(personSchema(), {
      '@type': 'CollectionPage',
      '@id': `${config.siteUrl}/proyectos/#page`,
      url: `${config.siteUrl}/proyectos/`,
      name: 'Proyectos',
      inLanguage: 'es-CO',
      isPartOf: { '@id': `${config.siteUrl}/#website` },
    });
  } else if (kind === 'page') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${config.siteUrl}${context.path || '/'}#page`,
      url: `${config.siteUrl}${context.path || '/'}`,
      name: context.name || 'Página',
      description: context.description || '',
      inLanguage: 'es-CO',
      isPartOf: { '@id': `${config.siteUrl}/#website` },
      about: { '@id': `${config.siteUrl}/#person` },
    });
  } else if (kind === 'post' && context.post) {
    const { post } = context;
    const url = `${config.siteUrl}/blog/${post.slug}/`;
    graph.push(
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date.toISOString(),
        dateModified: post.date.toISOString(),
        inLanguage: 'es-CO',
        mainEntityOfPage: url,
        image: `${config.siteUrl}${config.ogImage}`,
        author: { '@id': `${config.siteUrl}/#person` },
        publisher: { '@id': `${config.siteUrl}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${config.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${config.siteUrl}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    );
  } else {
    return null;
  }

  if (graph.length === 1) {
    return { '@context': 'https://schema.org', ...graph[0] };
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------
function loadPosts() {
  const dir = path.join(ROOT, 'blog', 'posts');
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const parsed = matter(raw);
      const data = parsed.data;
      if (!data.title) throw new Error(`${file}: falta el campo title.`);
      if (!data.date) throw new Error(`${file}: falta el campo date.`);

      const date = new Date(data.date);
      if (Number.isNaN(date.getTime())) throw new Error(`${file}: date no es válida.`);

      const slug = data.slug || file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');

      const plain = parsed.content.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`[\]()!-]/g, ' ');
      const words = plain.trim().split(/\s+/).filter(Boolean).length;

      return {
        file,
        slug,
        title: data.title,
        description: data.description || '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        draft: data.draft === true,
        date,
        content: parsed.content,
        html: marked.parse(parsed.content, { gfm: true, breaks: false }),
        readingTime: Math.max(1, Math.round(words / 200)),
      };
    });
}

function renderPostList(posts) {
  if (!posts.length) {
    return `<p class="panel-ff p-8 font-mono text-sm text-text-muted">Todavía no he publicado nada. El primer post está en camino.</p>`;
  }

  return posts
    .map(
      (post) => `
      <a href="/blog/${post.slug}/" class="panel-ff group block p-6 transition-colors hover:border-accent-cyan">
        <time datetime="${isoDate(post.date)}" class="font-fira text-[11px] uppercase tracking-widest text-accent-cyan">${formatDate(post.date)}</time>
        <h3 class="mt-2 font-oswald text-xl uppercase tracking-wider text-white transition-colors group-hover:text-accent-cyan">${escapeHtml(post.title)}</h3>
        <p class="mt-2 font-mono text-sm leading-relaxed text-text-muted">${escapeHtml(post.description)}</p>
        <span class="mt-4 inline-block font-mono text-[10px] uppercase tracking-widest text-text-muted">${post.readingTime} min de lectura →</span>
      </a>`,
    )
    .join('\n');
}

// ---------------------------------------------------------------------------
// Proyectos
// ---------------------------------------------------------------------------
function loadProjects() {
  const file = path.join(ROOT, 'content', 'projects.json');
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(data)) throw new Error('content/projects.json debe ser un array.');
  return data;
}

function renderProjects(projects) {
  const includeDrafts = DEV || process.env.SHOW_DEMO_PROJECTS === 'true';
  const visible = projects.filter((project) => includeDrafts || project.draft !== true);

  if (!visible.length) {
    return `
      <div class="panel-ff p-8 md:p-10">
        <p class="font-mono text-sm leading-relaxed text-text-muted">
          Estoy rehaciendo los proyectos desde cero. Mientras tanto, el código y los experimentos
          están en GitHub.
        </p>
        <a href="${escapeHtml(config.github)}" target="_blank" rel="noopener" class="mt-6 inline-flex items-center gap-2 border border-accent-cyan px-5 py-3 font-montserrat text-xs font-bold uppercase tracking-wider text-accent-cyan transition-colors hover:bg-accent-cyan hover:text-black">
          Ver GitHub ↗
        </a>
      </div>`;
  }

  return `<div class="grid gap-6 md:grid-cols-2">${visible
    .map(
      (project) => `
      <article class="panel-ff flex h-full flex-col p-6">
        <div class="mb-3 flex items-start justify-between gap-3">
          <h2 class="font-oswald text-xl uppercase tracking-wider text-white">${escapeHtml(project.name)}</h2>
          ${project.draft === true ? '<span class="border border-accent-orange px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-accent-orange">Demo</span>' : ''}
        </div>
        <p class="flex-grow font-mono text-sm leading-relaxed text-text-muted">${escapeHtml(project.description)}</p>
        <div class="my-4 flex flex-wrap gap-2">
          ${(project.stack || [])
            .map(
              (tech) =>
                `<span class="border border-accent-cyan/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent-cyan">${escapeHtml(tech)}</span>`,
            )
            .join('')}
        </div>
        <a href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-oswald text-sm uppercase tracking-wider text-accent-cyan transition-colors hover:text-accent-orange">
          Ver en GitHub ↗
        </a>
      </article>`,
    )
    .join('\n')}</div>`;
}

// ---------------------------------------------------------------------------
// Render de documento
// ---------------------------------------------------------------------------
const templates = {
  head: read('_partials/head.html'),
  nav: read('_partials/nav.html'),
  footer: read('_partials/footer.html'),
  blogIndex: read('blog/_templates/index.html'),
  post: read('blog/_templates/post.html'),
};

function renderDocument(meta, body, schema) {
  const canonical = meta.canonical || `${config.siteUrl}${meta.path}`;
  const robots = meta.noindex ? '<meta name="robots" content="noindex, nofollow">' : '';
  const bodyClass =
    meta.bodyClass ||
    'bg-bg-base font-mono text-white antialiased selection:bg-accent-cyan selection:text-black';

  const articleMeta = meta.article
    ? [
        `<meta property="article:published_time" content="${escapeHtml(meta.article.published)}">`,
        `<meta property="article:modified_time" content="${escapeHtml(meta.article.modified || meta.article.published)}">`,
        `<meta property="article:author" content="${escapeHtml(`${config.siteUrl}/about/`)}">`,
        `<meta property="article:section" content="${escapeHtml(meta.article.section || 'Ingeniería')}">`,
        ...(meta.article.tags || []).map(
          (tag) => `<meta property="article:tag" content="${escapeHtml(tag)}">`,
        ),
      ].join('\n    ')
    : '';

  const head = templates.head
    .replaceAll('{{TITLE}}', escapeHtml(meta.title))
    .replaceAll('{{DESCRIPTION}}', escapeHtml(meta.description))
    .replaceAll('{{CANONICAL}}', escapeHtml(canonical))
    .replaceAll('{{OG_TYPE}}', meta.ogType || 'website')
    .replaceAll('{{ROBOTS}}', robots)
    .replaceAll('{{ARTICLE_META}}', articleMeta)
    .replaceAll('{{JSON_LD}}', schema ? jsonLdScript(schema) : '')
    .replaceAll('{{BODY_CLASS}}', bodyClass);

  const html =
    head +
    '\n' +
    templates.nav +
    '\n' +
    body +
    '\n' +
    templates.footer +
    '\n<script src="/assets/js/main.js" defer></script>\n</body>\n</html>\n';

  return applyTokens(html);
}

function buildPage(rel) {
  const { meta, body } = parsePage(read(rel));
  const title = meta.title;
  const description = meta.description;
  const pathname = meta.path;

  if (!title || !description || !pathname || !meta.out) {
    throw new Error(`${rel}: la metadata PAGE requiere title, description, path y out.`);
  }

  let renderedBody = body;
  renderedBody = renderedBody.replaceAll(
    '{{LATEST_POSTS}}',
    renderPostList(latestPosts.slice(0, 3)),
  );
  renderedBody = renderedBody.replaceAll('{{PROJECTS}}', renderProjects(projects));

  const schema = schemaFor(meta.schema || 'none', {
    path: pathname,
    name: meta.schemaName || title,
    description,
  });
  write(
    meta.out,
    renderDocument({ ...meta, title, description, path: pathname }, renderedBody, schema),
  );
}

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------
console.log('→ Limpiando dist/');
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const posts = loadPosts();
const visiblePosts = posts
  .filter((post) => DEV || !post.draft || process.env.SHOW_DEMO_POSTS === 'true')
  .sort((a, b) => b.date - a.date);

const projects = loadProjects();
const latestPosts = visiblePosts;

console.log(`→ Posts: ${visiblePosts.length} visibles de ${posts.length}`);
console.log(`→ Proyectos: ${projects.length} en content/projects.json`);

console.log('→ Generando páginas');
for (const page of [
  'index.html',
  'about/index.html',
  'proyectos/index.html',
  'privacidad/index.html',
  '404.html',
]) {
  buildPage(page);
}

console.log('→ Generando blog');
write(
  'blog/index.html',
  renderDocument(
    {
      title: 'Blog · Oscar Ochoa (Inge Fonsi)',
      description:
        'Notas sobre ingeniería, automatización, software e inteligencia artificial. Escribo cuando tengo algo que decir.',
      path: '/blog/',
      ogType: 'website',
    },
    templates.blogIndex.replaceAll('{{POSTS}}', renderPostList(visiblePosts)),
    schemaFor('blog'),
  ),
);

for (const post of visiblePosts) {
  const body = templates.post
    .replaceAll('{{TITLE}}', escapeHtml(post.title))
    .replaceAll('{{DESCRIPTION}}', escapeHtml(post.description))
    .replaceAll('{{DATE_ISO}}', isoDate(post.date))
    .replaceAll('{{DATE}}', formatDate(post.date))
    .replaceAll('{{READING_TIME}}', String(post.readingTime))
    .replaceAll('{{CONTENT}}', post.html);

  write(
    `blog/${post.slug}/index.html`,
    renderDocument(
      {
        title: `${post.title} · Oscar Ochoa`,
        description: post.description,
        path: `/blog/${post.slug}/`,
        ogType: 'article',
        article: {
          published: post.date.toISOString(),
          modified: post.date.toISOString(),
          tags: post.tags,
        },
      },
      body,
      schemaFor('post', { post }),
    ),
  );
}

console.log('→ Generando sitemap y RSS');
const staticUrls = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/about/', priority: '0.9', changefreq: 'monthly' },
  { path: '/blog/', priority: '0.9', changefreq: 'weekly' },
  { path: '/proyectos/', priority: '0.8', changefreq: 'monthly' },
  { path: '/privacidad/', priority: '0.3', changefreq: 'yearly' },
];

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  staticUrls
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(config.siteUrl + entry.path)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join('\n') +
  '\n' +
  visiblePosts
    .map(
      (post) =>
        `  <url>\n    <loc>${escapeXml(`${config.siteUrl}/blog/${post.slug}/`)}</loc>\n    <lastmod>${isoDate(post.date)}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    )
    .join('\n') +
  '\n</urlset>\n';
write('sitemap.xml', sitemap);

const rss =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
  `  <channel>\n` +
  `    <title>Blog de Oscar Ochoa (Inge Fonsi)</title>\n` +
  `    <link>${escapeXml(`${config.siteUrl}/blog/`)}</link>\n` +
  `    <description>Notas sobre ingeniería, automatización, software e inteligencia artificial.</description>\n` +
  `    <language>es-CO</language>\n` +
  `    <lastBuildDate>${BUILD_DATE.toUTCString()}</lastBuildDate>\n` +
  `    <atom:link href="${escapeXml(`${config.siteUrl}/blog/feed.xml`)}" rel="self" type="application/rss+xml" />\n` +
  visiblePosts
    .map(
      (post) =>
        `    <item>\n      <title>${escapeXml(post.title)}</title>\n      <link>${escapeXml(`${config.siteUrl}/blog/${post.slug}/`)}</link>\n      <guid isPermaLink="true">${escapeXml(`${config.siteUrl}/blog/${post.slug}/`)}</guid>\n      <pubDate>${post.date.toUTCString()}</pubDate>\n      <description>${escapeXml(post.description)}</description>\n    </item>`,
    )
    .join('\n') +
  `\n  </channel>\n</rss>\n`;
write('blog/feed.xml', rss);

console.log('→ Copiando assets y archivos estáticos');
copy('assets');
copy('robots.txt');
copy('site.webmanifest');
write('.well-known/security.txt', applyTokens(read('.well-known/security.txt')));
copy('googlebc5500a8c8f900af.html');
copy('favicon.ico');

console.log(`✓ Build listo en dist/ (${isVercel ? 'producción' : 'local'})`);
