# 0006 — GA4 externa y CSP estricta

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

El sitio usaba GA4 con un bloque inline de `gtag`. Una CSP estricta bloquearía
ese script inline o obligaría a usar `'unsafe-inline'`, que debilita la
política.

## Decisión

Mantener GA4, mover la inicialización a `assets/js/analytics.js` y definir una
CSP que permita solo los orígenes necesarios. Añadir `/privacidad/`.

## Consecuencias

**Mejora**

- La CSP no necesita `'unsafe-inline'` para scripts.
- La analítica queda aislada y es fácil de eliminar.
- La privacidad se explica en una página propia.

**Empeora**

- Hay una dependencia externa y una petición adicional.
- Si GA4 cambia de endpoints, hay que actualizar la CSP.

**Pendiente**

- Evaluar una alternativa sin cookies si la privacidad se vuelve prioritaria.
- Revisar el consentimiento si se añade publicidad o newsletter.

## Alternativas consideradas

- **Sin analítica:** la opción más privada, pero se pierde la señal de qué se
  lee.
- **Plausible/Fathom:** buenos productos, pero de pago.
- **Script inline con `'unsafe-inline'`:** debilita la CSP.
- **Proxy propio:** añade infraestructura y un endpoint.
