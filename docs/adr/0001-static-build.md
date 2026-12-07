# 0001 — Build estático en Node a `dist/`

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

El sitio era un conjunto de HTML duplicados a mano, sin `package.json` ni build
reproducible. Vercel publicaba la raíz y los scripts de PowerShell reescribían
nav y footer con regex, lo que producía HTML desbalanceado.

## Decisión

Un único script de Node (`scripts/build.mjs`) genera el sitio completo en
`dist/`, y Vercel publica esa carpeta. El CSS se compila con Tailwind CLI.

## Consecuencias

**Mejora**

- Un solo comando produce el sitio.
- No se edita HTML generado.
- Los partials eliminan la duplicación.
- El build falla ante errores en lugar de publicar placeholders.
- Funciona igual en local y en Vercel.

**Empeora**

- Requiere Node y npm en local.
- Hay un paso de build antes de previsualizar.
- `dist/` no se versiona.

**Pendiente**

- Añadir validación de HTML con una herramienta externa si el sitio crece.

## Alternativas consideradas

- **Editar HTML a mano:** ya existía y producía errores.
- **Astro/Eleventy/Next:** más potencia, pero más dependencias y más superficie
  de mantenimiento para un sitio de una persona.
- **Jekyll:** requiere Ruby y no aporta ventajas aquí.
