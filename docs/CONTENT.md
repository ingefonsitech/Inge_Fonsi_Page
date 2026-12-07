# Contenido

Guía para escribir en el blog y mantener el resto del sitio.

## 1. Tono

- Español de Colombia, directo, sin grandilocuencia.
- Primera persona. “Hice”, “aprendí”, “me equivoqué”.
- Explicar el problema antes de la solución.
- Preferir ejemplos concretos a afirmaciones generales.
- Nada de jerga de marketing: “sinergia”, “solución integral”, “transformación
  digital”, “potencia tu negocio”.
- Si un tema es técnico, asumir que quien lee sabe programar, pero explicar el
  contexto.

## 2. Crear un post

```bash
npm run new -- "Título del post"
```

Genera `blog/posts/YYYY-MM-DD-slug.md`:

```markdown
---
title: 'Título del post'
date: 2026-12-07
description: 'Resumen de una o dos frases.'
tags: []
draft: true
---

Empieza a escribir aquí.
```

Pasos:

1. Edita el título si hace falta.
2. Escribe la descripción: se usa en el índice, el RSS, Google y las redes.
3. Escribe el cuerpo en Markdown.
4. Añade tags relevantes (minúsculas, sin espacios).
5. Cambia `draft: true` a `draft: false`.
6. Ejecuta `npm run check`.
7. Publica.

## 3. Frontmatter

| Campo         | Obligatorio       | Reglas                                          |
| ------------- | ----------------- | ----------------------------------------------- |
| `title`       | Sí                | Claro, específico, sin clickbait                |
| `date`        | Sí                | `YYYY-MM-DD`; se interpreta en UTC              |
| `description` | Sí en la práctica | 120–160 caracteres idealmente                   |
| `tags`        | No                | Array de strings en minúsculas                  |
| `draft`       | No                | `true` oculta en producción                     |
| `slug`        | No                | Si falta, se deriva del nombre del archivo      |
| `image`       | No                | Reservado para OG por post; aún no implementado |

### Reglas de slug

- Minúsculas, sin acentos, separado por guiones.
- Sin fechas dentro del slug (la fecha va en el frontmatter y en el archivo).
- Corto y descriptivo: `automatizar-informes-con-python`.
- No cambiarlo después de publicar. Si es imprescindible, añade un redirect.

## 4. Estructura de un post

````markdown
---
title: 'Cómo automatizar un informe semanal'
date: 2026-12-10
description: 'Un script de Python, un cron y menos horas perdidas.'
tags: [python, automatizacion]
draft: false
---

Una introducción de dos o tres párrafos que explique el problema.

## Contexto

Qué intentaba resolver y por qué.

## La solución

El enfoque, con código si aplica.

```python
print("hola")
```
````

## Lo que salió mal

Los errores también son contenido.

## Qué haría distinto

Cierre honesto, sin moraleja de LinkedIn.

````

Buenas prácticas:

- Un `h1` por página lo pone la plantilla; en el cuerpo empieza en `##`.
- Párrafos de 2–5 líneas.
- Bloques de código con lenguaje declarado.
- Enlaces con texto descriptivo, no “haz clic aquí”.
- Imágenes con `alt` real.
- Si citas a alguien, enlaza la fuente.

## 5. Imágenes

- Guárdalas en `assets/img/blog/` (crear si no existe).
- Formatos preferidos: `.webp` o `.png` optimizado.
- Nombres en minúsculas y guiones: `informe-semanal.webp`.
- Ancho recomendado: 1200 px.
- `alt` describe la imagen, no repite el título.
- No subas capturas con datos personales o credenciales.

## 6. Proyectos

`content/projects.json`:

```json
[
  {
    "slug": "automatizacion-informes",
    "name": "Automatización de informes",
    "description": "Script que recoge datos, genera un PDF y lo envía por correo.",
    "stack": ["Python", "Pandas", "GitHub Actions"],
    "repo": "https://github.com/ingefonsitech/automatizacion-informes",
    "draft": false
  }
]
```

Reglas:

- `repo` debe ser un repositorio de GitHub (`https://github.com/...`).
- No hay demo, caso de estudio ni página propia.
- `draft: true` solo se ve en local, en `npm run build:dev` o con
  `SHOW_DEMO_PROJECTS=true`.
- `slug` debe ser único y usar minúsculas con guiones (`mi-proyecto`).
- `stack` es una lista de tecnologías, no una descripción.
- `draft` es opcional; si existe, debe ser booleano.

### Proyecto dummie

El proyecto `proyecto-demo` existe para probar el render de tarjetas, etiquetas
y enlaces. Está en `content/projects.json` con `draft: true`, así que no se
publica en producción.

Para verlo:

```bash
npm run dev
# o
SHOW_DEMO_PROJECTS=true npm run build
```

En PowerShell:

```powershell
$env:SHOW_DEMO_PROJECTS = 'true'; npm run build
```

`npm run check:prod` falla si el proyecto dummie aparece en
`dist/proyectos/index.html`. Cuando existan proyectos reales, reemplaza la
entrada o cambia su `draft` a `false`.

## 7. Páginas estáticas

- Home: presentación + últimos posts + enlaces.
- About: biografía, trayectoria, stack y CV.
- Proyectos: listado generado.
- Privacidad: qué datos se recogen.
- 404: salida clara.

Si añades una página:

1. Crea la carpeta con `index.html`.
2. Añade el bloque `<!--PAGE {...} -->`.
3. Añade la ruta al array de `build.mjs`.
4. Añádela al sitemap si es pública.
5. Añade el enlace en nav o footer si corresponde.
6. Ejecuta `npm run check`.

## 8. Lo que no se publica

- Datos personales de terceros sin permiso.
- Credenciales, tokens o rutas internas.
- Capturas de clientes o sistemas privados.
- Textos generados por IA sin revisión.
- Promesas de resultados, precios o servicios.
- Contenido duplicado de otro sitio sin atribución.

## 9. Revisión antes de publicar

- [ ] El título dice de qué trata.
- [ ] La descripción se entiende sola.
- [ ] El primer párrafo engancha sin exagerar.
- [ ] Los enlaces funcionan.
- [ ] El código se puede copiar y ejecutar.
- [ ] No hay faltas evidentes.
- [ ] No hay datos sensibles.
- [ ] `draft` está en `false`.
- [ ] `npm run check` pasa.

## 10. Mantenimiento

- Corregir un post publicado está bien: actualiza la fecha solo si el cambio es
  sustancial.
- Si un post queda obsoleto, añade una nota al inicio en lugar de borrarlo.
- Si un enlace externo muere, reemplázalo o elimina la referencia.
- Los borradores viven en `blog/drafts/` y no se compilan.
````
