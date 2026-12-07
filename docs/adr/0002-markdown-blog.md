# 0002 — Blog en Markdown con build automático

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

Oscar quiere escribir sin fricción. El blog anterior era un índice duplicado a
mano y un HTML vacío. Publicar requería editar varias páginas.

## Decisión

Los posts viven en `blog/posts/*.md` con frontmatter YAML. El build los
convierte a HTML, genera el índice, el RSS y las entradas del sitemap.

## Consecuencias

**Mejora**

- Escribir es crear un archivo y cambiar `draft` a `false`.
- El contenido está en texto plano, versionable y portable.
- Se generan metadatos, JSON-LD y RSS sin trabajo manual.
- El blog se puede reconstruir en cualquier momento.

**Empeora**

- No hay editor visual.
- Los errores de frontmatter rompen el build (a propósito).
- Las imágenes se gestionan a mano.

**Pendiente**

- Imagen OG por post.
- Páginas de tags si hay suficiente contenido.

## Alternativas consideradas

- **CMS headless (Sanity, Contentful):** dependencia externa y costo para un
  blog personal.
- **Editar HTML:** ya se probó y no escala.
- **Notion como CMS:** acoplamiento y problemas de SEO.
