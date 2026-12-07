# Arquitectura

## 1. Resumen

El sitio es **estático generado en build time**. No hay servidor de aplicación,
base de datos ni API. Un script de Node lee plantillas, Markdown y JSON, y
escribe HTML completo en `dist/`. Vercel publica `dist/`.

```
Fuentes                         Build                         Salida
┌──────────────────┐      ┌──────────────────┐      ┌──────────────────┐
│ index.html       │      │                  │      │ dist/index.html  │
│ about/           │      │ scripts/build.mjs│      │ dist/about/...   │
│ proyectos/       │─────▶│  + Tailwind CLI  │─────▶│ dist/blog/...    │
│ privacidad/      │      │                  │      │ dist/sitemap.xml │
│ blog/posts/*.md  │      │                  │      │ dist/feed.xml    │
│ content/*.json   │      │                  │      │ dist/assets/...  │
│ _partials/*.html │      │                  │      │                  │
└──────────────────┘      └──────────────────┘      └──────────────────┘
```

## 2. Stack

| Capa      | Herramienta               | Por qué                         |
| --------- | ------------------------- | ------------------------------- |
| Build     | Node.js 20+               | Disponible en Vercel y en local |
| Markdown  | `gray-matter` + `marked`  | Simple, sin runtime             |
| CSS       | Tailwind 3 + `custom.css` | Utilidades + estilos propios    |
| JS        | Vanilla                   | Menú, año, progreso, nav activa |
| Hosting   | Vercel                    | Estático, redirects y headers   |
| Analítica | GA4                       | Medición mínima                 |

No hay React, Vue, Astro, Next, Eleventy ni similares. El build son unas 500
líneas de JavaScript legible.

## 3. Estructura de fuentes

```
_partials/
  head.html          # <head> completo, tokens de SEO
  nav.html           # header, navegación y menú móvil
  footer.html        # footer y enlaces

index.html           # home (bloque PAGE + <main>)
about/index.html     # sobre mí
proyectos/index.html # listado de proyectos
privacidad/index.html# política de privacidad
404.html             # error

blog/
  posts/*.md         # contenido publicado
  drafts/*.md        # borradores (no se compilan)
  _templates/
    index.html       # plantilla del índice
    post.html        # plantilla del artículo

content/
  projects.json      # datos de proyectos

.well-known/
  security.txt       # contacto de seguridad (RFC 9116)
site.webmanifest     # manifest de la PWA/instalación
robots.txt           # rastreo y sitemap
vercel.json          # build, redirects y headers

assets/
  css/tailwind-input.css  # entrada de Tailwind
  css/tailwind.css        # salida compilada y minificada
  css/custom.css          # estilos propios
  js/main.js              # interacción
  js/analytics.js         # GA4
  fonts/*.woff2           # fuentes locales
  img/                    # favicon, iconos, og
  doc/CV_...pdf           # hoja de vida
```

Archivos de validación: `.htmlvalidate.json` y `.htmlvalidateignore` para el
HTML generado; `.prettierrc` y `.prettierignore` para el formato.

`_partials/head.html` termina en `<body>` a propósito: el build añade el
contenido, el footer, el script y los cierres `</body></html>`. Por eso está en
`.prettierignore`; si Prettier lo procesa como documento completo, inserta
cierres y rompe el HTML generado.

## 4. Bloques de página

Cada página fuente empieza con un comentario JSON que el build interpreta:

```html
<!--PAGE
{
  "title": "Título de la página",
  "description": "Meta description.",
  "path": "/ruta/",
  "out": "ruta/index.html",
  "ogType": "website",
  "schema": "home"
}
-->
<main id="contenido">...</main>
```

Campos:

| Campo         | Obligatorio | Uso                                                    |
| ------------- | ----------- | ------------------------------------------------------ |
| `title`       | Sí          | `<title>`, OG y Twitter                                |
| `description` | Sí          | Meta description y OG                                  |
| `path`        | Sí          | Canonical y JSON-LD                                    |
| `out`         | Sí          | Ruta de salida en `dist/`                              |
| `ogType`      | No          | `website`, `profile`, `article`                        |
| `schema`      | No          | `home`, `person`, `blog`, `collection`, `page`, `post` |
| `noindex`     | No          | Añade `noindex, nofollow`                              |
| `bodyClass`   | No          | Sobrescribe clases del `<body>`                        |

El build falla si falta un campo obligatorio o si queda un token sin resolver.

## 5. Tokens

Los partials y las páginas usan `{{TOKEN}}`:

- `{{SITE_URL}}`, `{{CONTACT_EMAIL}}`, `{{GITHUB_URL}}`, `{{LINKEDIN_URL}}`,
  `{{CV_URL}}`, `{{YEAR}}`.
- `{{LATEST_POSTS}}`, `{{PROJECTS}}`, `{{POSTS}}` se resuelven en el contexto de
  cada página.

`applyTokens()` recorre todos los tokens y lanza un error si encuentra un
`{{...}}` residual. Esto evita publicar placeholders.

## 6. Blog

1. `loadPosts()` lee `blog/posts/*.md`.
2. `gray-matter` separa frontmatter y cuerpo.
3. `marked` convierte el cuerpo a HTML.
4. Se calcula el tiempo de lectura (200 palabras/minuto).
5. Se ordenan por fecha descendente.
6. En producción se filtran los `draft: true`, salvo
   `SHOW_DEMO_POSTS=true`.
7. Se genera `/blog/<slug>/index.html` con la plantilla `post.html`.
8. Se generan el índice, el RSS y las entradas del sitemap.

## 7. Proyectos

`content/projects.json` es un array de objetos:

```json
{
  "slug": "mi-proyecto",
  "name": "Mi proyecto",
  "description": "Qué hace.",
  "stack": ["Python"],
  "repo": "https://github.com/usuario/repo",
  "draft": false
}
```

`renderProjects()` genera tarjetas con enlace a GitHub. Si no hay proyectos
visibles, muestra un estado vacío con enlace al perfil. `draft: true` solo se
incluye en desarrollo o con `SHOW_DEMO_PROJECTS=true`.

No hay páginas de detalle de proyecto. La fuente de verdad es el repositorio.

## 8. SEO técnico

Cada página recibe:

- `<title>` y `meta description`.
- canonical absoluto.
- Open Graph y Twitter Card.
- `application/ld+json` con `Person`, `WebSite`, `Blog`, `BlogPosting`,
  `BreadcrumbList` o `WebPage` según corresponda.
- En posts: `article:published_time`, `article:modified_time`,
  `article:author`, `article:section` y un `article:tag` por etiqueta.
- `lang="es-CO"`.

El sitemap incluye las páginas estáticas y los posts. El RSS incluye los posts
visibles. `robots.txt` apunta al sitemap. `site.webmanifest` declara nombre,
colores e iconos, y `/.well-known/security.txt` da un canal de contacto para
reportes de seguridad.

## 9. CSS

- `assets/css/tailwind-input.css` importa las capas de Tailwind.
- `tailwind.config.js` define colores y fuentes, y escanea páginas, partials,
  plantillas, posts Markdown y JS.
- `npm run css` compila a `assets/css/tailwind.css` con `--minify`.
- `assets/css/custom.css` contiene fuentes, foco, skip link, paneles, prosa,
  scrollbar y `prefers-reduced-motion`.

El orden de carga en `head.html` es Tailwind y luego custom, para que las
personalizaciones ganen.

## 10. JavaScript

`assets/js/main.js` es un IIFE con cuatro responsabilidades:

1. Abrir/cerrar el menú móvil con `aria-expanded` y cierre con `Escape`.
2. Actualizar el año del footer.
3. Marcar el enlace activo con `aria-current="page"`.
4. Actualizar la barra de progreso de lectura con `requestAnimationFrame`.

Todo el contenido es visible sin JS. El script se carga con `defer`.

`assets/js/analytics.js` inicializa GA4 después del evento `load`, dentro de
`requestIdleCallback` cuando está disponible. Así la analítica no compite con el
render inicial. Se separó del HTML para cumplir la CSP sin `unsafe-inline`; el
script de Google se inyecta desde el mismo archivo y el origen ya está permitido
en `script-src`.

## 11. Despliegue

`vercel.json` define:

- `buildCommand: npm run build`.
- `outputDirectory: dist`.
- `cleanUrls` y `trailingSlash`.
- Redirect 301 de `/servicios` y `/servicios/:path*` a `/`.
- Headers de caché para fuentes, imágenes, CSS y JS.
- Headers de seguridad: CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, COOP, CORP y
  `X-Permitted-Cross-Domain-Policies`.
- `X-Robots-Tag` no; el `noindex` va en el HTML del 404.
- `/.well-known/security.txt` se genera con `{{CONTACT_EMAIL}}` y `{{SITE_URL}}`.

## 12. Decisiones

Las decisiones importantes están en [`adr/`](adr/). Si cambias la arquitectura,
añade un ADR antes o junto con el cambio.
