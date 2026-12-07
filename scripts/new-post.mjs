/**
 * new-post.mjs — crea un post nuevo con frontmatter listo para editar.
 *
 * Uso:
 *   npm run new -- "Título del post"
 *   npm run new -- "Título del post" --date=2026-12-31
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(ROOT, 'blog', 'posts');

const args = process.argv.slice(2);
const dateArg = args.find((arg) => arg.startsWith('--date='));
const date = dateArg ? dateArg.split('=')[1] : new Date().toISOString().slice(0, 10);
const title = args
  .filter((arg) => !arg.startsWith('--'))
  .join(' ')
  .trim();

if (!title) {
  console.error('Uso: npm run new -- "Título del post" [--date=YYYY-MM-DD]');
  process.exit(1);
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error('La fecha debe tener el formato YYYY-MM-DD.');
  process.exit(1);
}

const slug = title
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 80);

if (!slug) {
  console.error('No se pudo generar un slug válido a partir del título.');
  process.exit(1);
}

fs.mkdirSync(POSTS_DIR, { recursive: true });

const filename = `${date}-${slug}.md`;
const target = path.join(POSTS_DIR, filename);

if (fs.existsSync(target)) {
  console.error(`Ya existe: blog/posts/${filename}`);
  process.exit(1);
}

const safeTitle = title.replaceAll('"', '\\"');
const body = `---
title: "${safeTitle}"
date: ${date}
description: "Escribe aquí el resumen que aparecerá en el índice, en las redes y en el RSS."
tags: []
draft: true
---

Empieza a escribir aquí.

Cuando el post esté listo, cambia \`draft: true\` por \`draft: false\` y ejecuta \`npm run build\`.
`;

fs.writeFileSync(target, body, 'utf8');

console.log(`✓ Post creado: blog/posts/${filename}`);
console.log('  Edítalo, cambia draft a false y ejecuta npm run build.');
