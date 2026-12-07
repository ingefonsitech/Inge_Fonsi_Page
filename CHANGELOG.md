# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado usa [SemVer](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Arnés del proyecto: `AGENTS.md`, `docs/`, `scripts/`, CI y validaciones.
- Build en Node que genera `dist/` desde Markdown y partials.
- Blog con posts en Markdown, RSS, sitemap y JSON-LD.
- Proyecto dummie en `content/projects.json` para probar el renderizado, con
  guía para verlo en local y excluirlo de producción.
- Documentación de arquitectura, contenido, calidad, seguridad y despliegue.
- `site.webmanifest`, iconos cuadrados y `/.well-known/security.txt`.
- Validación de HTML con `html-validate` dentro de `npm run check`.
- Comprobaciones de JSON-LD, canonical, duplicados, mojibake, manifest,
  `security.txt` y esquema de proyectos.

### Changed

- El sitio deja de ser una oferta de servicios y pasa a ser un sitio personal
  con blog.
- La navegación se reduce a Inicio, Sobre mí, Blog y Proyectos.
- El contacto pasa a ser email y redes sociales.
- El favicon usa el icono cuadrado de 192 px.
- El contenido generado queda dentro de `<body>`; antes el layout cerraba
  `<body>` en el partial de cabeza.

### Removed

- Páginas de servicios, formulario de contacto, API de Resend, hCaptcha y
  botón flotante de WhatsApp.
- Scripts de PowerShell que reescribían nav/footer y el build basado en `sed`.
- Dependencias de CDN en tiempo de ejecución (Alpine, GSAP, Lucide).
