# Decisiones de arquitectura (ADR)

Registro de decisiones importantes. Formato: contexto, decisión, consecuencias.
Una decisión nueva se añade como `NNNN-titulo.md`; no se reescribe la historia.

| ADR                                  | Título                                    | Estado   |
| ------------------------------------ | ----------------------------------------- | -------- |
| [0001](0001-static-build.md)         | Build estático en Node a `dist/`          | Aceptado |
| [0002](0002-markdown-blog.md)        | Blog en Markdown con build automático     | Aceptado |
| [0003](0003-projects-as-links.md)    | Proyectos como datos + enlaces a GitHub   | Aceptado |
| [0004](0004-remove-services.md)      | Eliminar servicios, formulario y WhatsApp | Aceptado |
| [0005](0005-no-cdn-no-frameworks.md) | Sin CDNs ni frameworks de cliente         | Aceptado |
| [0006](0006-analytics-and-csp.md)    | GA4 externa y CSP estricta                | Aceptado |

## Plantilla

```markdown
# NNNN — Título

- **Fecha:** YYYY-MM-DD
- **Estado:** Propuesto | Aceptado | Reemplazado por NNNN
- **Decisores:** Oscar Ochoa

## Contexto

Qué problema había que resolver y qué restricciones existían.

## Decisión

Qué se decidió, en una frase.

## Consecuencias

Qué mejora, qué empeora y qué queda pendiente.

## Alternativas consideradas

- Opción A: por qué no.
- Opción B: por qué no.
```
