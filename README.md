# Oscar Ochoa · Inge Fonsi

Sitio personal y blog de **Oscar Alfonso Ochoa Caballero**, ingeniero mecatrónico
en Bogotá. En internet se le conoce como **Inge Fonsi**.

No es una página de servicios. Es un lugar para escribir sobre ingeniería,
automatización, software e inteligencia artificial, y para enlazar lo que
construye en GitHub.

- **Sitio:** <https://ingefonsi.vercel.app>
- **Blog:** <https://ingefonsi.vercel.app/blog/>
- **CV:** [`assets/doc/CV_Oscar_Ochoa_2026.pdf`](assets/doc/CV_Oscar_Ochoa_2026.pdf)

## Rutas

| Ruta            | Contenido                                 |
| --------------- | ----------------------------------------- |
| `/`             | Presentación breve y últimos posts        |
| `/about/`       | Biografía, trayectoria y CV               |
| `/blog/`        | Índice de artículos                       |
| `/blog/<slug>/` | Artículo individual                       |
| `/proyectos/`   | Enlaces a repositorios de GitHub          |
| `/blog/feed.xml`| RSS del blog                              |
| `/sitemap.xml`  | Sitemap generado                          |
| `/privacidad/`  | Política de privacidad y analítica        |
| `/404.html`     | Página no encontrada                      |

## Stack

- HTML generado desde plantillas y partials.
- Tailwind CSS 3 compilado a un archivo estático y minificado.
- Markdown para el blog, con `gray-matter` y `marked`.
- Node.js 20+ para el build. Sin frameworks de cliente.
- JavaScript vanilla para el menú móvil, el enlace activo y el progreso de lectura.
- Vercel para despliegue estático.
- Google Analytics 4, cargado después del `load`.

## Empezar en local

```bash
npm install
npm run dev
```

`npm run dev` compila CSS y HTML y levanta el sitio en
<http://localhost:4173>. La salida se genera en `dist/`.

> En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd` o ejecuta
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Comandos

| Comando                   | Qué hace                                                  |
| ------------------------- | --------------------------------------------------------- |
| `npm run dev`             | Build de desarrollo y servidor local                      |
| `npm run build`           | Build de producción en `dist/`                            |
| `npm run preview`         | Sirve `dist/` sin reconstruir                             |
| `npm test`                | Pruebas unitarias con `node:test`                         |
| `npm run check`           | Pruebas + build + enlaces, SEO, HTML y borradores         |
| `npm run smoke`           | Comprueba el sitio desplegado                             |
| `npm run new -- "Título"` | Crea un post nuevo en `blog/posts/`                       |

## Publicar un post

```bash
npm run new -- "Mi primer experimento con RAG"
```

Se crea un archivo en `blog/posts/` con `draft: true`. Edítalo, cambia
`draft: true` por `draft: false`, ejecuta `npm run check` y haz push.

El frontmatter mínimo es:

```yaml
---
title: 'Título del post'
date: 2026-12-07
description: 'Resumen de una o dos frases.'
draft: false
---
```

Los detalles están en [`docs/CONTENT.md`](docs/CONTENT.md).

## Agregar una funcionalidad

El flujo completo está en [`docs/WORKFLOW.md`](docs/WORKFLOW.md) y el tablero de
tareas en [`docs/PRS.md`](docs/PRS.md).

Resumen:

1. Elige una tarea `Pendiente` en `docs/PRS.md` y cámbiala a `En proceso`.
2. Crea una rama: `git switch -c feat/nombre-corto`.
3. Implementa y agrega pruebas en `tests/` si aplica.
4. Ejecuta `npm test` y `npm run check`.
5. Marca la tarea `En revisión` o `Hecho`.
6. Commit, push y pull request.

## Estructura

```
_partials/          head, nav y footer compartidos
about/              página Sobre mí
blog/posts/         Markdown publicado
blog/_templates/    plantillas del índice y del post
proyectos/          enlaces a GitHub
privacidad/         política de privacidad
scripts/            build, check, serve, smoke, new-post y lib
tests/              pruebas unitarias
assets/             CSS, JS, fuentes, CV e imágenes
docs/               contenido, flujo de trabajo y tablero
```

No se edita `dist/`: se reconstruye con `npm run build`.

## Pruebas

- `npm test` prueba las funciones puras de `scripts/lib.mjs`.
- `npm run check` es la puerta completa: pruebas unitarias, build, enlaces
  internos, tokens, canonical, JSON-LD, HTML válido y borradores.
- `npm run smoke` verifica el sitio publicado, el 404 y el redirect 301 de
  `/servicios/`.

## Despliegue

Vercel ejecuta `npm run build` y publica `dist/`. La configuración está en
[`vercel.json`](vercel.json): redirects, caché, CSP y headers de seguridad.

Después de desplegar:

```bash
npm run smoke
```

## Documentación

- [`AGENTS.md`](AGENTS.md): reglas para personas y agentes.
- [`docs/WORKFLOW.md`](docs/WORKFLOW.md): publicar, cambiar y agregar funciones.
- [`docs/CONTENT.md`](docs/CONTENT.md): cómo escribir un post.
- [`docs/PRS.md`](docs/PRS.md): tareas pendientes, en proceso y hechas.

## Licencia

El código está bajo licencia MIT. El contenido editorial, el CV y las imágenes
personales no están cubiertos por esa licencia. Ver [`LICENSE`](LICENSE).
