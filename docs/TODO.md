# TODO

> Última revisión: 2026-12-07.
> Prioridad: **P0** bloquea publicación, **P1** siguiente iteración,
> **P2** mejora, **P3** idea.

## Hecho en la migración

- [x] Eliminar páginas de servicios y redirigir `/servicios/*` a `/`.
- [x] Eliminar formulario, API de contacto, hCaptcha y WhatsApp.
- [x] Reescribir home, about y proyectos con enfoque personal.
- [x] Crear blog en Markdown con índice, post, RSS y sitemap.
- [x] Añadir proyecto dummie en `content/projects.json`.
- [x] Crear `/privacidad/`.
- [x] Sustituir GSAP/Alpine/Lucide por JS vanilla.
- [x] Documentar el arnés en `docs/` y `AGENTS.md`.
- [x] Añadir `npm run check`, `npm run smoke`, CI y Prettier.
- [x] Añadir `html-validate` a `npm run check`.
- [x] Añadir `site.webmanifest`, iconos cuadrados y `security.txt`.
- [x] Archivar documentación antigua en `docs/archive/`.

## P0 — Antes de anunciar el sitio

- [ ] Configurar `CONTACT_EMAIL`, `GITHUB_URL` y `LINKEDIN_URL` en Vercel
      (aunque el build tiene valores por defecto).
- [ ] Confirmar que `https://ingefonsi.vercel.app/servicios/` responde 301 a `/`.
- [ ] Ejecutar `npm run smoke` contra producción.
- [ ] Revisar la home y `/about/` en móvil real.
- [ ] Verificar que el CV abre y no está bloqueado por headers.
- [ ] Revisar que el proyecto dummie **no** aparece en producción.
- [ ] Comprobar el post de bienvenida en producción.
- [ ] Enviar el sitemap a Google Search Console y Bing Webmaster Tools.
- [ ] Revisar que GA4 recibe eventos sin errores de CSP.

## P1 — Contenido y proyectos

- [ ] Reemplazar `proyecto-demo` por proyectos reales a medida que existan.
- [ ] Escribir al menos tres posts técnicos con ejemplos concretos.
- [ ] Añadir imágenes propias a los posts (con `alt` descriptivo).
- [ ] Revisar el CV 2026 y actualizarlo si cambia la experiencia.
- [ ] Añadir una página de “Ahora” si el blog crece.
- [ ] Definir si los tags del blog tendrán páginas propias.

## P2 — Calidad y mantenimiento

- [x] Ejecutar Lighthouse y guardar el JSON en `reports/lighthouse/`.
- [x] Revisar accesibilidad con Lighthouse.
- [x] Añadir validación de HTML con `html-validate`.
- [x] Configurar Dependabot para actualizar dependencias.
- [ ] Renovar `/.well-known/security.txt` antes de que expire en diciembre de 2027.
- [ ] Añadir `og:image` específica por post (hoy se usa la global).
- [ ] Evaluar `sizes`/`srcset` si se añaden imágenes grandes.
- [ ] Revisar la CSP cuando cambie GA4 o se añada un servicio.
- [ ] Evaluar un modo de consentimiento de GA4 si llega tráfico de la Unión
      Europea.
- [ ] Documentar el proceso de reversión con una práctica real.
- [ ] Añadir una prueba de regresión visual (captura de home y proyectos).

## P3 — Ideas

- [ ] Página de “Usos” (herramientas, hardware, software).
- [ ] Página de “Lecturas” o notas de libros.
- [ ] Búsqueda estática en el blog.
- [ ] Newsletter solo si hay demanda real y un proveedor sin tracking.
- [ ] Versión en inglés de algunos posts.
- [ ] Dominio propio, si se decide dejar `ingefonsi.vercel.app`.

## Deuda técnica conocida

- El CSS `tailwind.css` se genera y se versiona; hay que ejecutar
  `npm run css` después de cambiar clases.
- `custom.css` conserva `@font-face` de Fira Code 400; si se usa otro peso,
  añadir el archivo o eliminar la referencia.
- El proyecto dummie tiene una URL de GitHub de ejemplo
  (`github.com/ingefonsitech/proyecto-demo`). No se publica, pero conviene
  reemplazarlo.
- No hay pruebas de regresión visual.
- `security.txt` tiene fecha de expiración y hay que renovarlo a mano.
- No hay un dominio con correo propio verificado; el correo es el que exista en
  el buzón de Oscar.

## Cómo añadir una tarea

1. Añádela en la sección correcta con una casilla.
2. Si es una decisión, crea un ADR.
3. Si bloquea el despliegue, márcala como P0.
4. Si se completa, déjala marcada; no borres el historial.
