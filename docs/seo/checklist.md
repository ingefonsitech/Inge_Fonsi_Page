# Checklist SEO

## Por página

- [ ] `title` único, 50–60 caracteres.
- [ ] `meta description` única, 120–160 caracteres.
- [ ] Un solo `h1`.
- [ ] Jerarquía `h2`/`h3` coherente.
- [ ] Canonical absoluto y correcto.
- [ ] `og:title`, `og:description`, `og:url`, `og:image`.
- [ ] `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- [ ] JSON-LD válido y adecuado al tipo de página.
- [ ] `lang="es-CO"`.
- [ ] URL corta, en minúsculas y con guiones.
- [ ] Sin `noindex` salvo 404.
- [ ] Enlaces internos con texto descriptivo.
- [ ] Imágenes con `alt` y dimensiones.
- [ ] Sin contenido duplicado.

## Blog

- [ ] Frontmatter completo (`title`, `date`, `description`, `tags`, `draft`).
- [ ] `draft: false` antes de publicar.
- [ ] Fecha en formato `YYYY-MM-DD`.
- [ ] Slug estable.
- [ ] Primer párrafo con contexto.
- [ ] Al menos un enlace interno o externo útil.
- [ ] Código con lenguaje declarado.
- [ ] `BlogPosting` con `datePublished`, `author` y `image`.
- [ ] `BreadcrumbList` correcto.
- [ ] Aparece en `/blog/`, en el RSS y en el sitemap.

## Proyectos

- [ ] `repo` apunta a un repositorio real de GitHub.
- [ ] `description` explica qué hace.
- [ ] `stack` es una lista.
- [ ] `slug` único.
- [ ] `draft` correcto.
- [ ] El proyecto dummie no aparece en producción.
- [ ] El estado vacío tiene enlace al perfil.

## Técnico

- [ ] `robots.txt` permite el sitio y apunta al sitemap.
- [ ] `sitemap.xml` incluye todas las URLs públicas.
- [ ] `sitemap.xml` no incluye `/servicios`.
- [ ] `/blog/feed.xml` es válido.
- [ ] 404 devuelve 404 y tiene contenido útil.
- [ ] 301 de `/servicios` y `/servicios/*`.
- [ ] HTTPS y HSTS.
- [ ] Sin enlaces rotos.
- [ ] Sin errores de consola.
- [ ] Sin recursos bloqueados por CSP.
- [ ] Core Web Vitals en verde.
- [ ] HTML válido y balanceado.

## Entidad

- [ ] `Person` con `name`, `alternateName`, `jobTitle`, `url`, `sameAs`.
- [ ] `WebSite` con `publisher`.
- [ ] `rel="me"` en GitHub y LinkedIn.
- [ ] Nombre y alias consistentes en todas las plataformas.
- [ ] Correo consistente.

## Después de publicar

- [ ] Abrir la URL en incógnito.
- [ ] Compartir en LinkedIn y comprobar la tarjeta.
- [ ] Enviar el sitemap en Search Console si es la primera vez.
- [ ] Solicitar indexación de la URL nueva.
- [ ] Revisar cobertura en Search Console a la semana.
- [ ] Revisar consultas a las dos semanas.
- [ ] Actualizar el post si hay errores o comentarios.

## Herramientas

- Google Search Console.
- Bing Webmaster Tools.
- Lighthouse.
- Rich Results Test.
- Schema Markup Validator.
- W3C Nu HTML Checker.
- PageSpeed Insights.
