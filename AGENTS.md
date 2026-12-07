# AGENTS.md

Instrucciones para personas y agentes que modifiquen este repositorio.

## 1. Contexto

Sitio personal y blog de **Oscar Ochoa (Inge Fonsi)**, ingeniero mecatrónico en
Bogotá. El objetivo es escribir y publicar sin ruido comercial. La única tarea
recurrente debe ser **publicar un post**.

- Flujo de trabajo: [`docs/WORKFLOW.md`](docs/WORKFLOW.md)
- Tablero de tareas: [`docs/PRS.md`](docs/PRS.md)
- Cómo escribir: [`docs/CONTENT.md`](docs/CONTENT.md)

## 2. Reglas que no se negocian

1. **Nada comercial.** No agregues servicios, precios, paquetes, formularios,
   pop-ups, chatbots ni CTAs de venta.
2. **No edites `dist/`.** Es salida generada. Se reconstruye con `npm run build`.
3. **No dupliques HTML.** Cabecera, navegación y footer viven en `_partials/`.
4. **El contenido debe verse sin JavaScript.** El JS solo mejora la experiencia.
5. **Sin CDNs en tiempo de ejecución.** Fuentes, CSS y JS se sirven localmente.
   La única excepción es Google Analytics 4.
6. **No inventes datos personales.** Si falta un dato, déjalo pendiente en
   `docs/PRS.md`; no lo rellenes con placeholders publicados.
7. **No rompas URLs.** `/about/`, `/blog/`, `/proyectos/` y el CV deben seguir
   funcionando. `/servicios/*` redirige a `/` con 301.
8. **Todo cambio pasa `npm run check`.** Si toca despliegue, ejecuta además
   `npm run smoke`.
9. **Español de Colombia** para el contenido público.
10. **Commits pequeños y descriptivos.** Un cambio lógico por commit.

## 3. Mapa del repositorio

```
_partials/              head, nav y footer compartidos
about/                  página Sobre mí
blog/posts/             Markdown publicado
blog/_templates/        plantillas del índice y del post
proyectos/              enlaces a GitHub (página estática)
privacidad/             política de privacidad
assets/css/             tailwind-input.css y custom.css
assets/js/              main.js y analytics.js
assets/doc/             CV en PDF
assets/fonts/           fuentes woff2 (solo latín)
assets/img/             favicon y Open Graph
scripts/                build, check, serve, smoke, new-post y lib
tests/                  pruebas unitarias
docs/                   CONTENT, WORKFLOW y PRS
vercel.json             build, redirects, headers y CSP
```

## 4. Tokens del build

| Token               | Valor                                        |
| ------------------- | -------------------------------------------- |
| `{{SITE_URL}}`      | `https://ingefonsi.vercel.app`               |
| `{{CONTACT_EMAIL}}` | `oscar@ingefonsi.com`                        |
| `{{GITHUB_URL}}`    | `https://github.com/ingefonsitech`           |
| `{{LINKEDIN_URL}}`  | `https://linkedin.com/in/ingefonsi`          |
| `{{CV_URL}}`        | `/assets/doc/CV_Oscar_Ochoa_2026.pdf`        |
| `{{YEAR}}`          | Año del build                                |

Los valores viven en `scripts/build.mjs`. El build falla si queda un `{{...}}`
sin reemplazar.

## 5. Frontmatter de un post

```yaml
---
title: 'Título'
date: 2026-12-07
description: 'Resumen de una o dos frases.'
draft: false
---
```

`title`, `date` y `description` son obligatorios. `draft: true` oculta el post en
producción. No se usan etiquetas.

## 6. Flujo de una tarea

1. Lee `docs/PRS.md` y elige una tarea `Pendiente`.
2. Cámbiala a `En proceso`.
3. Implementa en las fuentes, no en `dist/`.
4. Agrega pruebas en `tests/` si tocas lógica del build.
5. Ejecuta `npm test` y `npm run check`.
6. Cambia el estado a `En revisión` o `Hecho`.
7. Commit pequeño y push.

## 7. Qué no reintroducir

Estas piezas se quitaron a propósito para mantener el proyecto simple:

- Pipeline de proyectos en JSON y proyecto demo.
- Variables de entorno y `.env` para datos públicos.
- Prettier y sus archivos de configuración.
- Manifest PWA, iconos de instalación y `security.txt`.
- Etiquetas (`tags`) en los posts.
- `reports/` con JSON de Lighthouse.
- Documentación duplicada o archivada.

Si una tarea necesita alguna, discútelo primero y anótalo en `docs/PRS.md`.

## 8. Definición de hecho

1. El cambio está en la fuente correcta.
2. `npm test` y `npm run check` pasan.
3. La tarea en `docs/PRS.md` está actualizada.
4. La documentación afectada está actualizada.
5. El cambio se puede revertir con git sin tocar archivos generados.
