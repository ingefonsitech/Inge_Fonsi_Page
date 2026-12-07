/**
 * serve.mjs — servidor local mínimo para previsualizar dist/.
 * Reproduce las URLs limpias de Vercel y el redirect de /servicios/*.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function resolveFile(urlPath) {
  const safePath = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  let candidate = path.join(DIST, safePath);

  if (!candidate.startsWith(DIST)) return null;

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

  return null;
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);

  if (pathname === '/servicios' || pathname.startsWith('/servicios/')) {
    res.writeHead(301, { Location: '/' });
    res.end();
    return;
  }

  const file = resolveFile(pathname);

  if (!file) {
    const notFound = path.join(DIST, '404.html');
    if (fs.existsSync(notFound)) {
      res.writeHead(404, { 'Content-Type': MIME['.html'] });
      res.end(fs.readFileSync(notFound));
    } else {
      res.writeHead(404, { 'Content-Type': MIME['.txt'] });
      res.end('404');
    }
    return;
  }

  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});

server.listen(PORT, () => {
  console.log(`→ Preview: http://localhost:${PORT}`);
  console.log('  Sirviendo dist/. Ctrl+C para detener.');
});
