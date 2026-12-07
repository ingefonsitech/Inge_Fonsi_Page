/**
 * lib.mjs — funciones puras compartidas por el build, el generador de posts
 * y las pruebas unitarias.
 */

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const escapeXml = escapeHtml;

export function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function jsonLdScript(value) {
  const json = JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

export function parsePage(raw) {
  const source = String(raw).replace(/^\uFEFF/, '');
  const match = source.match(/^<!--PAGE\s*([\s\S]*?)-->\s*/);
  if (!match) throw new Error('La página no tiene el bloque <!--PAGE { ... } -->.');
  return { meta: JSON.parse(match[1]), body: source.slice(match[0].length) };
}

export function slugify(title) {
  return String(title)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function replaceTokens(template, tokens) {
  let output = String(template);
  for (const [key, value] of Object.entries(tokens)) {
    output = output.replaceAll(`{{${key}}}`, value);
  }
  const leftover = output.match(/\{\{[A-Z_]+\}\}/g);
  if (leftover) {
    throw new Error(`Tokens sin reemplazar: ${[...new Set(leftover)].join(', ')}`);
  }
  return output;
}
