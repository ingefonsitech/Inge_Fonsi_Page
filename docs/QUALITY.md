# Calidad

## 1. Definición de terminado

Un cambio está terminado cuando:

1. La fuente está en el lugar correcto (no en `dist/`).
2. `npm run check` pasa.
3. No hay enlaces internos rotos.
4. La documentación afectada está actualizada.
5. El cambio es reversible con git.
6. Si es visible, hay entrada en `CHANGELOG.md`.

## 2. Pruebas automáticas

### `npm run check`

Hace el build y valida:

- Existencia de páginas y assets requeridos, incluido `.well-known/security.txt`.
- `lang="es-CO"`, meta viewport, `title`, `description`, canonical, OG, Twitter y
  JSON-LD.
- JSON-LD parseable, canonical absoluto y `og:url` igual al canonical.
- Exactamente un `<h1>` por página.
- Ausencia de tokens `{{...}}`, placeholders `__...__`, mojibake y URLs locales.
- Títulos y canonicals únicos; descripciones duplicadas solo como aviso.
- Balance de `div`, `section`, `main`, `header`, `footer`, `article` y `nav`.
- Enlaces internos resueltos.
- Ausencia de WhatsApp, hCaptcha, API de contacto y enlaces a servicios.
- Esquema de `content/projects.json`: campos, slug, `draft` booleano, stack y
  repo de GitHub.
- Frontmatter de los posts y slugs duplicados.
- Sitemap y RSS con XML bien formado y rutas principales.
- `robots.txt` con `Sitemap` absoluto y `site.webmanifest` con iconos.
- `security.txt` con `Contact`, `Expires` vigente y `Canonical`.
- `vercel.json` con `buildCommand`, `outputDirectory`, redirects 301 y headers
  de seguridad.
- HTML válido con `html-validate` (`npm run lint:html`).

### `npm run lint:html`

Valida todo el HTML generado con `html-validate` y la configuración de
`.htmlvalidate.json`. Se ejecuta también al final de `npm run check` y de
`npm run check:prod`.

### `npm run smoke`

Comprueba el sitio desplegado:

- `/`, `/about/`, `/blog/`, `/proyectos/`, `/privacidad/`.
- `/blog/feed.xml`, `/sitemap.xml`, `/robots.txt`.
- `/site.webmanifest` y `/.well-known/security.txt`.
- El CV en PDF y la imagen Open Graph.
- 404.
- Redirect 301 de `/servicios/`.

### `npm run check:prod`

Genera el sitio como en producción y verifica que:

- Ningún post con `draft: true` tenga página en `dist/`.
- El proyecto dummie no aparezca en `/proyectos/`.

### CI

`.github/workflows/ci.yml` ejecuta en cada push y pull request:

1. Checkout.
2. Node 22 con caché de npm.
3. `npm ci`.
4. `npm run check`.
5. `npm run check:prod`.
6. `npm run format:check`.

## 3. Accesibilidad

- Un solo `h1` por página y jerarquía de encabezados coherente.
- Enlace “Saltar al contenido”.
- `:focus-visible` con contraste suficiente.
- Navegación por teclado en el menú móvil.
- `aria-expanded`, `aria-controls` y `aria-current`.
- Textos alternativos en imágenes.
- Contraste mínimo 4.5:1 para texto normal.
- `prefers-reduced-motion` desactiva animaciones y scroll suave.
- El contenido se lee sin CSS y sin JS.

## 4. Rendimiento

Objetivos:

| Métrica      | Objetivo                         |
| ------------ | -------------------------------- |
| LCP          | < 2.0 s en móvil                 |
| CLS          | < 0.1                            |
| INP          | < 200 ms                         |
| Peso de HTML | < 60 KB por página               |
| Peso de CSS  | < 40 KB                          |
| Peso de JS   | < 10 KB                          |
| Fuentes      | Solo woff2, `font-display: swap` |

Prácticas:

- Sin frameworks de cliente.
- Sin CDNs de CSS o JS.
- GA4 se carga después del `load`, en tiempo idle.
- Fuentes locales con `preload` de las tres principales.
- Imágenes optimizadas y con dimensiones declaradas cuando se añadan.
- Caché inmutable para fuentes e imágenes.
- CSS y JS con caché corta y revalidación.

## 5. SEO

- Títulos únicos y descriptivos.
- Descripciones de 120–160 caracteres.
- Canonical absoluto en todas las páginas.
- Open Graph y Twitter Card.
- JSON-LD válido.
- Sitemap y RSS generados.
- `robots.txt` correcto.
- URLs limpias y estables.
- 301 de URLs retiradas.
- Sin contenido duplicado.
- Sin palabras clave artificiales.

Checklist detallada: [`seo/checklist.md`](seo/checklist.md).

## 6. HTML

- `<!DOCTYPE html>`.
- `lang="es-CO"`.
- Meta viewport.
- Etiquetas balanceadas.
- Atributos entre comillas.
- Sin IDs duplicados.
- Sin `style` inline (la CSP lo bloquea).
- Sin `onclick` ni manejadores inline.
- Sin comentarios con datos internos.
- Validado con `html-validate` (`npm run lint:html`).
- Un solo `<body>` y `</body>` por documento; el contenido nunca queda fuera de
  `<body>`.

## 7. Seguridad

- Sin backend.
- Sin secretos en el repositorio.
- CSP estricta.
- `X-Content-Type-Options: nosniff`.
- `X-Frame-Options: DENY`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` restrictiva.
- HSTS.
- `/.well-known/security.txt` con contacto, vigencia y URL canónica.
- Dependencias auditadas con `npm audit`.

Ver [`SECURITY.md`](SECURITY.md).

## 8. Prueba manual mínima

Antes de publicar:

- [ ] Abrir la home en móvil y escritorio.
- [ ] Navegar con Tab por toda la página.
- [ ] Abrir y cerrar el menú móvil con teclado.
- [ ] Desactivar JavaScript y comprobar que el contenido se ve.
- [ ] Probar con `prefers-reduced-motion`.
- [ ] Hacer clic en el CV.
- [ ] Hacer clic en GitHub, LinkedIn y correo.
- [ ] Abrir un post y volver al índice.
- [ ] Probar una URL inexistente.
- [ ] Revisar que el favicon y el manifest cargan.
- [ ] Abrir `/.well-known/security.txt` y comprobar que `Expires` está vigente.
- [ ] Revisar la consola sin errores.
- [ ] Revisar que GA4 no lanza errores de CSP.

## 9. Revisión de contenido

- [ ] Español correcto.
- [ ] Sin promesas comerciales.
- [ ] Sin datos inventados.
- [ ] Enlaces externos con `rel="noopener"` cuando abren pestaña.
- [ ] Fechas coherentes.
- [ ] Descripción útil.

## 10. Registro de calidad

Los informes de Lighthouse se guardan en `reports/lighthouse/` con la fecha en
el nombre. No se editan a mano; se generan con Lighthouse.

Un informe histórico de abril de 2026 está en
`reports/lighthouse/2026-04-20.json`. Corresponde a la versión anterior del
sitio y sirve como referencia, no como garantía del estado actual.
