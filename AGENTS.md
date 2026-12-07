# AGENTS.md

Instrucciones para agentes de IA y para cualquier persona que modifique este
repositorio. Si eres un agente, lee esto antes de tocar código.

## 1. Contexto en una frase

Sitio personal y blog de **Oscar Ochoa (Inge Fonsi)**, ingeniero mecatrónico en
Bogotá. No vende servicios. Publica notas y enlaza proyectos de GitHub.

La visión completa está en [`docs/CONTEXT.md`](docs/CONTEXT.md).

## 2. Reglas que no se negocian

1. **Nada comercial.** No agregues páginas de servicios, precios, paquetes,
   formularios de contacto, pop-ups, chatbots ni CTAs de venta.
2. **No edites `dist/`.** Es salida generada. Se reconstruye con `npm run build`.
3. **No dupliques HTML.** La cabecera, la navegación y el footer viven en
   `_partials/`. Las páginas empiezan con un bloque `<!--PAGE {...} -->`.
4. **El contenido debe verse sin JavaScript.** El JS solo mejora la experiencia.
5. **Sin CDNs en tiempo de ejecución.** Fuentes, CSS y JS se sirven localmente.
   La única excepción es Google Analytics 4.
6. **No inventes datos personales.** Si falta un dato, déjalo como pendiente en
   `docs/TODO.md`; no lo rellenes con placeholders publicados.
7. **No rompas URLs.** `/about/`, `/blog/`, `/proyectos/` y el CV deben seguir
   funcionando. `/servicios/*` redirige a `/` con 301.
8. **Todo cambio debe pasar `npm run check`.** Si el cambio toca despliegue,
   ejecuta además `npm run smoke` contra el sitio publicado.
9. **Español de Colombia** para el contenido público. Código y comentarios
   técnicos pueden estar en inglés o español, pero sé consistente con el archivo.
10. **Commits pequeños y descriptivos.** Un cambio lógico por commit.

## 3. Mapa del repositorio

```
.
├── _partials/            # head, nav y footer compartidos
├── about/                # página Sobre mí (fuente)
├── assets/
│   ├── css/              # tailwind-input.css, tailwind.css generado, custom.css
│   ├── doc/              # CV en PDF
│   ├── fonts/            # fuentes woff2 locales
│   ├── img/              # favicon, OG y recursos
│   └── js/               # main.js y analytics.js
├── blog/
│   ├── posts/            # Markdown publicado
│   ├── drafts/           # Markdown en borrador (no se publica)
│   └── _templates/       # plantillas del índice y del post
├── content/projects.json # datos de proyectos
├── docs/                 # documentación del arnés
├── reports/              # informes Lighthouse históricos
├── scripts/              # build, check, serve, smoke, new-post
├── index.html            # fuente de la home
├── 404.html              # fuente de la página 404
├── proyectos/index.html  # fuente del listado de proyectos
├── privacidad/index.html # fuente de privacidad
├── .well-known/          # security.txt (RFC 9116)
├── site.webmanifest      # manifest e iconos
├── vercel.json           # build, redirects, headers y CSP
└── package.json
```

## 4. Flujo de trabajo

```bash
npm install          # una vez
npm run dev          # desarrollo en http://localhost:4173
npm run check        # antes de terminar
npm run check:prod   # verifica que los borradores no se publiquen
npm run smoke        # opcional, contra el sitio desplegado
```

Para publicar un post:

```bash
npm run new -- "Título del post"
# editar blog/posts/<fecha>-<slug>.md
# cambiar draft: true a draft: false
npm run build
npm run check
```

Para añadir un proyecto, edita `content/projects.json` y ejecuta el build. El
esquema está en [`docs/CONTENT.md`](docs/CONTENT.md).

## 5. Cómo funciona el build

`scripts/build.mjs`:

1. Carga `.env` y `.env.local` (sin sobreescribir variables del sistema).
2. Lee `blog/posts/*.md` con `gray-matter` y renderiza con `marked`.
3. Lee `content/projects.json`.
4. Reemplaza `{{TOKENS}}` en partials y páginas.
5. Genera páginas, blog, `sitemap.xml` y `blog/feed.xml` en `dist/`.
6. Copia `assets/`, `robots.txt`, `favicon.ico` y la verificación de Google.

Detalles en [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## 6. Tokens disponibles

| Token               | Origen                                      |
| ------------------- | ------------------------------------------- |
| `{{SITE_URL}}`      | `SITE_URL`                                  |
| `{{CONTACT_EMAIL}}` | `CONTACT_EMAIL` (también en `security.txt`) |
| `{{GITHUB_URL}}`    | `GITHUB_URL`                                |
| `{{LINKEDIN_URL}}`  | `LINKEDIN_URL`                              |
| `{{CV_URL}}`        | Constante del build                         |
| `{{YEAR}}`          | Año del build                               |
| `{{LATEST_POSTS}}`  | Últimos 3 posts visibles                    |
| `{{PROJECTS}}`      | Listado de proyectos                        |
| `{{POSTS}}`         | Listado completo del blog                   |

El build falla si queda un token `{{...}}` sin reemplazar.

## 7. Frontmatter de un post

```yaml
---
title: 'Título'
date: 2026-12-07
description: 'Resumen de una o dos frases.'
tags: [ingenieria, ia]
draft: false
---
```

- `title` y `date` son obligatorios.
- `description` es obligatoria en la práctica: se usa en el índice, el RSS y las
  metaetiquetas.
- `slug` es opcional. Si no existe, se deriva del nombre del archivo quitando
  `YYYY-MM-DD-`.
- `draft: true` oculta el post en producción. En local sí se ve.
- Las fechas se interpretan como UTC para evitar saltos de día.

## 8. Calidad mínima

Antes de dar por terminado un cambio:

- [ ] `npm run check` pasa sin errores (incluye `html-validate`).
- [ ] No hay enlaces internos rotos.
- [ ] Cada página tiene un solo `<h1>`, `title`, `description`, canonical, OG y
      JSON-LD.
- [ ] El HTML está balanceado.
- [ ] No hay `{{TOKENS}}`, `__PLACEHOLDERS__` ni `TODO` en `dist/`.
- [ ] No aparecen `wa.me`, `h-captcha`, `api/contact` ni `/servicios/`.
- [ ] `site.webmanifest`, iconos y `/.well-known/security.txt` están presentes.
- [ ] Funciona sin JavaScript.
- [ ] Funciona con teclado y con `prefers-reduced-motion`.
- [ ] El contenido nuevo está en español y sin faltas evidentes.

Checklist ampliada: [`docs/QUALITY.md`](docs/QUALITY.md).

## 9. Seguridad

- No hay backend ni formularios. No agregues endpoints sin una decisión ADR.
- No pongas secretos en el repositorio. `.env*` está ignorado salvo
  `.env.example`.
- La CSP vive en `vercel.json`. Si agregas un script o un origen externo,
  actualízala y documenta por qué.
- No uses `innerHTML` con datos no confiables.

Ver [`docs/SECURITY.md`](docs/SECURITY.md).

## 10. SEO

- Cada página tiene canonical absoluto y OG.
- El sitemap y el RSS se generan; no los edites a mano.
- Los posts usan `BlogPosting` y `BreadcrumbList`.
- No agregues palabras clave artificiales ni textos ocultos.
- La estrategia está en [`docs/seo/strategy.md`](docs/seo/strategy.md).

## 11. Definition of Done

Un cambio está terminado cuando:

1. El código y el contenido están en la fuente correcta, no en `dist/`.
2. `npm run check` pasa.
3. La documentación afectada está actualizada.
4. `CHANGELOG.md` tiene una entrada si el cambio es visible para el usuario.
5. El cambio se puede revertir con git sin tocar archivos generados.

## 12. Qué hacer si algo no está claro

- Si falta un dato personal, no lo inventes: anótalo en `docs/TODO.md`.
- Si hay que tomar una decisión de arquitectura, crea un ADR en `docs/adr/`.
- Si el cambio afecta la visión del sitio, vuelve a `docs/CONTEXT.md` antes de
  escribir código.
