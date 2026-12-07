# Oscar Ochoa · Inge Fonsi

Sitio personal y blog de **Oscar Alfonso Ochoa Caballero**, ingeniero mecatrónico
en Bogotá. En internet se le conoce como **Inge Fonsi**.

No es una página de servicios. Es un lugar para escribir sobre ingeniería,
automatización, software e inteligencia artificial, y para enlazar los proyectos
que va construyendo en GitHub.

- **Sitio:** <https://ingefonsi.vercel.app>
- **Blog:** <https://ingefonsi.vercel.app/blog/>
- **CV:** [`assets/doc/CV_Oscar_Ochoa_2026.pdf`](assets/doc/CV_Oscar_Ochoa_2026.pdf)

## Qué hay aquí

| Ruta                        | Contenido                                 |
| --------------------------- | ----------------------------------------- |
| `/`                         | Presentación breve y últimos posts        |
| `/about/`                   | Biografía, trayectoria, herramientas y CV |
| `/blog/`                    | Índice de artículos                       |
| `/blog/<slug>/`             | Artículo individual                       |
| `/proyectos/`               | Enlaces a repositorios de GitHub          |
| `/blog/feed.xml`            | RSS del blog                              |
| `/sitemap.xml`              | Sitemap generado                          |
| `/privacidad/`              | Política de privacidad y analítica        |
| `/site.webmanifest`         | Manifest, iconos y datos de instalación   |
| `/.well-known/security.txt` | Canal para reportar seguridad             |

## Stack

- **HTML generado** desde plantillas y partials.
- **Tailwind CSS 3** compilado a un archivo estático y minificado.
- **Markdown** para el blog, con `gray-matter` y `marked`.
- **Node.js 20+** para el build. Sin frameworks de cliente.
- **Vercel** para despliegue estático.
- **JavaScript vanilla** para el menú móvil, el año y el progreso de lectura.

## Empezar en local

```bash
# Requisitos: Node.js 20 o superior y npm
npm install
npm run dev
```

`npm run dev` compila CSS y HTML, y levanta un servidor en
<http://localhost:4173>. El sitio se genera en `dist/`.

> En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd` o ejecuta
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

### Comandos

| Comando                   | Qué hace                                                          |
| ------------------------- | ----------------------------------------------------------------- |
| `npm run dev`             | Build de desarrollo y servidor local                              |
| `npm run build`           | Build de producción en `dist/`                                    |
| `npm run preview`         | Sirve `dist/` sin reconstruir                                     |
| `npm run check`           | Build + validaciones de HTML, enlaces, SEO y contenido            |
| `npm run check:prod`      | Build de producción + verifica que los borradores no se publiquen |
| `npm run lint:html`       | Valida el HTML generado con `html-validate`                       |
| `npm run smoke`           | Comprueba el sitio desplegado                                     |
| `npm run new -- "Título"` | Crea un post nuevo en `blog/posts/`                               |
| `npm run format`          | Formatea con Prettier                                             |

## Escribir un post

```bash
npm run new -- "Mi primer experimento con RAG"
```

Se crea un archivo en `blog/posts/` con frontmatter. Edítalo, cambia
`draft: true` por `draft: false`, ejecuta `npm run build` y publica.

El frontmatter mínimo es:

```yaml
---
title: 'Título del post'
date: 2026-12-07
description: 'Resumen de una o dos frases.'
tags: [ingenieria, ia]
draft: false
---
```

Los detalles están en [`docs/CONTENT.md`](docs/CONTENT.md).

## Añadir un proyecto

Edita [`content/projects.json`](content/projects.json):

```json
{
  "slug": "mi-proyecto",
  "name": "Mi proyecto",
  "description": "Qué hace y por qué existe.",
  "stack": ["Python", "FastAPI"],
  "repo": "https://github.com/ingefonsitech/mi-proyecto",
  "draft": false
}
```

Los proyectos solo enlazan a GitHub. No hay casos de estudio ni demos alojadas
aquí. El proyecto `proyecto-demo` existe para probar el renderizado y está
marcado como `draft: true`: no se publica en producción.

Para verlo en local:

```bash
npm run dev
# o, en un build normal:
SHOW_DEMO_PROJECTS=true npm run build
```

En PowerShell:

```powershell
$env:SHOW_DEMO_PROJECTS = 'true'; npm run build
```

El build de producción (`npm run check:prod`) falla si el proyecto dummie
aparece en `/proyectos/`. Para publicar un proyecto real, cambia su `draft` a
`false` o agrega una entrada nueva con `draft: false`.

## Variables de entorno

Copia `.env.example` a `.env.local` si necesitas cambiar los valores por
defecto. En Vercel se configuran en **Project Settings → Environment Variables**.

| Variable             | Valor por defecto                   |
| -------------------- | ----------------------------------- |
| `SITE_URL`           | `https://ingefonsi.vercel.app`      |
| `CONTACT_EMAIL`      | `oscar@ingefonsi.com`               |
| `GITHUB_URL`         | `https://github.com/ingefonsitech`  |
| `LINKEDIN_URL`       | `https://linkedin.com/in/ingefonsi` |
| `SHOW_DEMO_PROJECTS` | `false`                             |
| `SHOW_DEMO_POSTS`    | `false`                             |

No hay secretos. El sitio no tiene formularios ni API.

## Despliegue

Vercel ejecuta `npm run build` y publica `dist/`. La configuración está en
[`vercel.json`](vercel.json). Los detalles y el plan de reversión están en
[`docs/DEPLOY.md`](docs/DEPLOY.md).

## Documentación

- [`AGENTS.md`](AGENTS.md): reglas para agentes de IA y colaboradores.
- [`docs/CONTEXT.md`](docs/CONTEXT.md): visión, alcance y hechos del proyecto.
- [`docs/PLAN.md`](docs/PLAN.md): plan de migración y fases.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): cómo funciona el build.
- [`docs/CONTENT.md`](docs/CONTENT.md): cómo escribir y publicar.
- [`docs/QUALITY.md`](docs/QUALITY.md): criterios de calidad y pruebas.
- [`docs/DEPLOY.md`](docs/DEPLOY.md): despliegue, caché y reversión.
- [`docs/SECURITY.md`](docs/SECURITY.md): modelo de seguridad y CSP.
- [`docs/TODO.md`](docs/TODO.md): pendientes y próximos pasos.
- [`docs/adr/`](docs/adr/): decisiones de arquitectura.
- [`docs/seo/`](docs/seo/): estrategia y checklist SEO.
- [`reports/`](reports/): informes históricos de Lighthouse.

## Licencia

El código está bajo licencia MIT. El contenido editorial, el CV y las imágenes
personales no están cubiertos por esa licencia. Ver [`LICENSE`](LICENSE).
