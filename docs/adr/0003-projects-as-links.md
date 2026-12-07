# 0003 — Proyectos como datos + enlaces a GitHub

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

La versión anterior mostraba proyectos con casos de estudio y lenguaje de
ventas. Oscar va a rehacer sus proyectos desde cero y no quiere mantener
páginas de detalle ni demos alojadas aquí.

## Decisión

`content/projects.json` contiene nombre, descripción, stack, URL de GitHub y un
flag `draft`. El build genera tarjetas con enlace al repositorio. No hay páginas
de detalle.

## Consecuencias

**Mejora**

- Una sola fuente de verdad.
- Añadir un proyecto es editar un array.
- No hay contenido duplicado entre el sitio y GitHub.
- El estado vacío es explícito y honesto.

**Empeora**

- No hay narrativa larga por proyecto.
- El SEO de cada proyecto depende de GitHub.

**Pendiente**

- Reemplazar el proyecto dummie por proyectos reales.
- Evaluar páginas de detalle solo si hay contenido que lo justifique.

## Alternativas consideradas

- **Páginas de caso de estudio:** mantienen el tono comercial que se quiere
  evitar.
- **Integración con la API de GitHub:** añade una llamada en runtime y una
  dependencia externa; no es necesaria para enlazar.
- **Portafolio hardcodeado:** vuelve a duplicar HTML.
