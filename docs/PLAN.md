# Plan de migración

> Estado: **completado** el 2026-12-07.
> Este documento conserva el razonamiento y las fases. Para el estado vivo, ver
> [`TODO.md`](TODO.md).

## 1. Punto de partida

El repositorio era una web estática de consultoría:

- Home con hero animado, propuesta de servicios, formulario y CTA de WhatsApp.
- Cuatro páginas de servicios y una de workshops.
- Blog vacío con un índice duplicado a mano.
- Proyectos hardcodeados con casos de estudio.
- GSAP, Alpine y Lucide cargados desde CDN.
- Scripts de PowerShell para reescribir nav/footer con regex.
- Documentación dispersa en `CONTEXT.md`, `TODO.md`,
  `implementation_plan.md`, `blog/seo_strategy.md` y `doc/`.

Problemas principales:

1. El mensaje comercial ya no representa a Oscar.
2. El HTML estaba desbalanceado por los scripts de regex.
3. El hero dependía de GSAP: si el CDN fallaba, el texto quedaba invisible.
4. Había un formulario sin validación ni rate limit en el servidor.
5. No existía un build reproducible ni un `package.json`.
6. El blog no tenía flujo de publicación real.

## 2. Objetivo

Convertir el repositorio en un sitio personal con blog, mantenible por una sola
persona, sin backend y sin dependencias de cliente, con un arnés de
documentación y validaciones.

## 3. Decisiones tomadas

| Tema             | Decisión                                   | ADR                                      |
| ---------------- | ------------------------------------------ | ---------------------------------------- |
| Autoría del blog | Markdown + build automático                | [0002](adr/0002-markdown-blog.md)        |
| Arquitectura     | Build en Node a `dist/`                    | [0001](adr/0001-static-build.md)         |
| Servicios        | Eliminar y redirigir a `/`                 | [0004](adr/0004-remove-services.md)      |
| Proyectos        | JSON + enlaces a GitHub                    | [0003](adr/0003-projects-as-links.md)    |
| Frontend         | HTML + Tailwind + JS vanilla               | [0005](adr/0005-no-cdn-no-frameworks.md) |
| Estilo           | Oscuro, sobrio, sin animaciones de entrada | —                                        |
| Contacto         | Correo y redes, sin formulario             | [0004](adr/0004-remove-services.md)      |
| Analítica        | GA4 externa, CSP estricta                  | [0006](adr/0006-analytics-and-csp.md)    |

## 4. Fases

### Fase 0 — Auditoría

- Leer el repositorio completo y el sitio publicado.
- Detectar HTML desbalanceado, enlaces roto, mojibake y dependencias muertas.
- Confirmar herramientas disponibles.
- Documentar hallazgos.

### Fase 1 — Arnés

- `package.json`, `.nvmrc`, `.editorconfig`, `.gitattributes`, `.gitignore`.
- `AGENTS.md`, `README.md`, `LICENSE`, `CHANGELOG.md`.
- `docs/` con contexto, plan, arquitectura, contenido, calidad, despliegue,
  seguridad, ADRs y SEO.
- `scripts/` con build, check, serve, smoke y new-post.
- CI en GitHub Actions.
- `reports/` para informes históricos.

### Fase 2 — Build

- Partials de `head`, `nav` y `footer`.
- Páginas fuente con bloque `<!--PAGE {...} -->`.
- Render de Markdown con `gray-matter` y `marked`.
- Generación de sitemap, RSS, canonical, OG y JSON-LD.
- Render de proyectos desde JSON con estado vacío.
- Copia de assets y archivos estáticos.

### Fase 3 — Contenido

- Reescribir la home como presentación personal.
- Reescribir `/about/` sin CTA comercial.
- Reescribir `/proyectos/` como enlaces a GitHub.
- Crear `/privacidad/`.
- Crear `blog/posts/2026-12-07-por-que-este-sitio-existe.md`.
- Añadir `content/projects.json` con `proyecto-demo`.

### Fase 4 — Limpieza

- Borrar `/servicios/` y redirigir con 301.
- Borrar `api/contact.js`, `_template.html` y los scripts de PowerShell.
- Borrar iconos de servicios y capturas pesadas.
- Quitar GSAP, Alpine, Lucide y WhatsApp.
- Archivar documentación antigua en `docs/archive/`.

### Fase 5 — Verificación

- [x] `npm run check` en verde, con `html-validate` incluido.
- [x] Revisión manual de enlaces, teclado y modo sin JS.
- [x] Lighthouse local y registro en `reports/`.
- [x] `site.webmanifest`, iconos y `/.well-known/security.txt`.
- [ ] `npm run smoke` contra producción después del despliegue.

## 5. Riesgos y mitigaciones

| Riesgo                             | Mitigación                                       |
| ---------------------------------- | ------------------------------------------------ |
| Perder URLs indexadas de servicios | Redirect 301 a `/` en `vercel.json`              |
| Romper el CV                       | Mantener la ruta y verificarla en `check.mjs`    |
| Perder contenido histórico         | Archivar en `docs/archive/`, no borrar sin copia |
| Que el build dependa de Vercel     | `npm run build` funciona en local                |
| Que el blog no se publique         | `npm run new` + frontmatter + check              |
| Que GA4 rompa la CSP               | Origen permitido y script externo                |
| Que el proyecto dummie se publique | `draft: true` y filtro en producción             |

## 6. Criterios de aceptación

- [x] No existe ninguna página de servicios ni CTA de venta.
- [x] No hay formulario, API, WhatsApp ni hCaptcha.
- [x] El sitio se genera con un solo comando.
- [x] El blog se alimenta de Markdown.
- [x] Los proyectos se alimentan de JSON y enlazan a GitHub.
- [x] El proyecto dummie existe y está documentado.
- [x] El CV sigue disponible.
- [x] Hay sitemap, RSS, canonical, OG y JSON-LD.
- [x] Hay documentación y validaciones.
- [x] Hay manifest, iconos y `security.txt`.
- [x] `/servicios/*` redirige a `/`.

## 7. Post-migración

Lo que queda vivo está en [`TODO.md`](TODO.md): proyectos reales, más posts,
revisión de contenido, dominio propio si algún día lo hay, y mantenimiento de
dependencias.
