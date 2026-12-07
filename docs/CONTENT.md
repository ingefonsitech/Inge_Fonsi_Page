# Contenido

Cómo escribir y publicar en el blog.

## 1. Tono

- Español de Colombia, directo, sin grandilocuencia.
- Primera persona: “hice”, “aprendí”, “me equivoqué”.
- Explicar el problema antes de la solución.
- Ejemplos concretos antes que afirmaciones generales.
- Nada de jerga de marketing: “sinergia”, “solución integral”, “potencia tu negocio”.

## 2. Crear un post

```bash
npm run new -- "Título del post"
```

Genera `blog/posts/YYYY-MM-DD-slug.md` con `draft: true`. Después:

1. Escribe la descripción: se usa en el índice, el RSS y las redes.
2. Escribe el cuerpo en Markdown.
3. Cambia `draft: true` a `draft: false`.
4. Ejecuta `npm run check`.
5. Haz commit y push. Vercel publica solo.

También puedes crear el archivo a mano con el nombre `YYYY-MM-DD-slug.md`.

## 3. Frontmatter

```yaml
---
title: 'Cómo automatizar un informe semanal'
date: 2026-12-10
description: 'Un script de Python, un cron y menos horas perdidas.'
draft: false
---
```

| Campo         | Obligatorio | Reglas                                      |
| ------------- | ----------- | ------------------------------------------- |
| `title`       | Sí          | Claro y específico, sin clickbait           |
| `date`        | Sí          | `YYYY-MM-DD`; se interpreta en UTC          |
| `description` | Sí          | Una o dos frases; se usa en RSS y metadatos |
| `draft`       | No          | `true` oculta el post en producción         |
| `slug`        | No          | Si falta, se deriva del nombre del archivo  |

No se usan etiquetas: el blog no tiene filtros ni categorías.

### Reglas de slug

- Minúsculas, sin acentos, separado por guiones.
- Sin la fecha dentro del slug; la fecha va en el nombre del archivo.
- No cambiarlo después de publicar. Si es imprescindible, agrega un redirect en
  `vercel.json`.

## 4. Estructura de un post

```markdown
---
title: 'Cómo automatizar un informe semanal'
date: 2026-12-10
description: 'Un script de Python, un cron y menos horas perdidas.'
draft: false
---

Una introducción de dos o tres párrafos que explique el problema.

## Contexto

Qué intentaba resolver y por qué.

## La solución

El enfoque, con código si aplica.

## Lo que salió mal

Los errores también son contenido.

## Qué haría distinto

Cierre honesto, sin moraleja de LinkedIn.
```

Buenas prácticas:

- El `<h1>` lo pone la plantilla; en el cuerpo empieza en `##`.
- Párrafos de 2 a 5 líneas.
- Bloques de código con el lenguaje declarado.
- Enlaces con texto descriptivo, no “haz clic aquí”.
- Imágenes con `alt` real.

## 5. Imágenes

- Guárdalas en `assets/img/blog/` (créala si no existe).
- Formatos: `.webp` o `.png` optimizado.
- Nombres en minúsculas y con guiones: `informe-semanal.webp`.
- Ancho recomendado: 1200 px.
- No subas capturas con datos personales o credenciales.

## 6. Revisión antes de publicar

- [ ] El título dice de qué trata.
- [ ] La descripción se entiende sola.
- [ ] Los enlaces funcionan.
- [ ] No hay faltas evidentes.
- [ ] No hay datos sensibles.
- [ ] `draft` está en `false`.
- [ ] `npm run check` pasa.

## 7. Mantenimiento

- Corregir un post publicado está bien.
- Si un post queda obsoleto, agrega una nota al inicio en vez de borrarlo.
- Si un enlace externo muere, reemplázalo o quita la referencia.
- Los borradores viven en `blog/posts/` con `draft: true`.

## 8. Lo que no se publica

- Datos personales de terceros sin permiso.
- Credenciales, tokens o rutas internas.
- Capturas de clientes o sistemas privados.
- Textos generados por IA sin revisión.
- Promesas de resultados, precios o servicios.
