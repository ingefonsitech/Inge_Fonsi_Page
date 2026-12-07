# 0004 — Eliminar servicios, formulario y WhatsApp

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

El sitio ofrecía consultoría SEO, desarrollo web y workshops. Tenía formulario
con hCaptcha, API de Resend y botón flotante de WhatsApp. Oscar decidió dejar de
vender servicios porque la IA cambió el costo de construir software y el
mensaje ya no lo representaba.

## Decisión

Eliminar las páginas de servicios, el formulario, la API y el botón de WhatsApp.
Las URLs de `/servicios/*` redirigen a `/` con 301. El contacto queda en correo,
GitHub y LinkedIn.

## Consecuencias

**Mejora**

- El mensaje del sitio es coherente con la persona.
- Desaparece el backend y su superficie de ataque.
- No hay formularios que mantener ni spam que filtrar.
- Menos páginas y menos deuda.

**Empeora**

- Se pierde el tráfico de las páginas de servicios (mitigado con 301).
- No hay captura de leads (no es un objetivo).

**Pendiente**

- Revisar Search Console para detectar enlaces entrantes a servicios y
  actualizarlos.

## Alternativas consideradas

- **Mantener servicios en una página discreta:** sigue siendo un mensaje
  comercial.
- **Blog como embudo:** contradice la visión de “hablar y ya”.
