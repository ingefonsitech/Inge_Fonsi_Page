import test from 'node:test';
import assert from 'node:assert/strict';

import {
  escapeHtml,
  isoDate,
  jsonLdScript,
  parsePage,
  replaceTokens,
  slugify,
} from '../scripts/lib.mjs';

test('escapeHtml neutraliza los caracteres peligrosos', () => {
  assert.equal(
    escapeHtml(`<a href="x">O'Reilly & Cía</a>`),
    '&lt;a href=&quot;x&quot;&gt;O&#39;Reilly &amp; Cía&lt;/a&gt;',
  );
});

test('isoDate usa UTC y formato YYYY-MM-DD', () => {
  assert.equal(isoDate(new Date('2026-12-07T23:30:00-05:00')), '2026-12-08');
});

test('jsonLdScript serializa y escapa el cierre de script', () => {
  const html = jsonLdScript({ name: '</script><b>' });
  assert.match(html, /application\/ld\+json/);
  assert.ok(!html.includes('</script><b>'));
  assert.match(html, /\\u003c\/script>/);
});

test('parsePage extrae la metadata y quita el BOM', () => {
  const raw = '\uFEFF<!--PAGE\n{"title":"Hola","path":"/"}\n-->\n<main>ok</main>';
  const { meta, body } = parsePage(raw);
  assert.equal(meta.title, 'Hola');
  assert.equal(body.trim(), '<main>ok</main>');
});

test('parsePage falla si falta el bloque PAGE', () => {
  assert.throws(() => parsePage('<main>sin metadata</main>'), /bloque <!--PAGE/);
});

test('slugify quita acentos, espacios y signos', () => {
  assert.equal(slugify('¿Cómo automatizar un informe?'), 'como-automatizar-un-informe');
  assert.equal(slugify('  Ingeniería   Mecatrónica  '), 'ingenieria-mecatronica');
});

test('replaceTokens reemplaza todos los tokens', () => {
  assert.equal(
    replaceTokens('{{A}} y {{A}} con {{B}}', { A: 'uno', B: 'dos' }),
    'uno y uno con dos',
  );
});

test('replaceTokens falla si queda un token sin resolver', () => {
  assert.throws(() => replaceTokens('{{A}} {{B}}', { A: 'uno' }), /Tokens sin reemplazar: \{\{B\}\}/);
});
