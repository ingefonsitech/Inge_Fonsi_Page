# 0005 — Sin CDNs ni frameworks de cliente

- **Fecha:** 2026-12-07
- **Estado:** Aceptado

## Contexto

El sitio cargaba GSAP, ScrollTrigger, Alpine y Lucide desde CDN. El hero
dependía de GSAP: si el CDN fallaba, el texto quedaba oculto. Había código
muerto y selectores que ya no existían.

## Decisión

Eliminar esas dependencias. Usar JavaScript vanilla para el menú móvil, el año,
el enlace activo y el progreso de lectura. Las fuentes, el CSS y el JS se sirven
localmente. La única excepción externa es GA4.

## Consecuencias

**Mejora**

- El contenido se ve sin JS y sin red externa.
- Menos peticiones, menos peso, menos fallos.
- La CSP es más estricta.
- El código es legible y mantenible.

**Empeora**

- Las animaciones son más simples.
- Cualquier interacción nueva se escribe a mano.

**Pendiente**

- Si se necesita una animación compleja, evaluar si aporta valor real.

## Alternativas consideradas

- **Mantener GSAP con `defer` y fallback:** sigue siendo una dependencia
  externa para un efecto decorativo.
- **Alpine para el menú:** una docena de líneas de JS cubre el caso.
- **Lucide:** los iconos necesarios son SVG inline de tres líneas.
