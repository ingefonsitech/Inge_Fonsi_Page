# PRS — Tablero de tareas

Este archivo es el backlog y el tablero del sitio. Sirve para que una persona o
un agente sepa qué hay pendiente, qué está en proceso y qué ya se terminó.

- Flujo completo: [`WORKFLOW.md`](WORKFLOW.md).
- Reglas del proyecto: [`../AGENTS.md`](../AGENTS.md).

## Estados

| Estado       | Significado                                          |
| ------------ | ---------------------------------------------------- |
| `Pendiente`  | Definida, sin empezar                                |
| `En proceso` | Alguien está trabajando en ella                      |
| `En revisión`| Implementada, pendiente de revisión o despliegue     |
| `Hecho`      | Probada, fusionada y publicada                       |
| `Bloqueado`  | Necesita una decisión, un dato o un acceso externo   |

## Tablero

| ID     | Tarea                                              | Estado      | Prioridad | Responsable | Fecha      |
| ------ | -------------------------------------------------- | ----------- | --------- | ----------- | ---------- |
| PR-000 | Simplificar el proyecto y documentar el flujo       | Hecho       | Alta      | Oscar       | 2026-12-07 |
| PR-001 | Añadir enlaces a proyectos reales de GitHub         | Pendiente   | Media     | —           | —          |
| PR-002 | Revisar y actualizar los textos de `/about/`        | Pendiente   | Baja      | —           | —          |
| PR-003 | Decidir si se mantiene Google Analytics 4           | Pendiente   | Baja      | —           | —          |
| PR-004 | Configurar el dominio propio en Vercel              | Pendiente   | Media     | —           | —          |
| PR-005 | Añadir imagen Open Graph por post                   | Pendiente   | Baja      | —           | —          |

## Detalle de las tareas pendientes

### PR-001 — Añadir enlaces a proyectos reales

- **Qué:** reemplazar el estado vacío de `/proyectos/` por tarjetas con enlaces
  a repositorios reales.
- **Dónde:** `proyectos/index.html`.
- **Cómo probar:** `npm run check`, abrir `/proyectos/` y verificar que cada
  enlace abra un repositorio de GitHub.
- **Criterio de hecho:** hay al menos un proyecto real visible y ningún enlace
  roto.

### PR-002 — Revisar los textos de `/about/`

- **Qué:** confirmar trayectoria, fechas y descripción antes de difundir el
  sitio.
- **Dónde:** `about/index.html`.
- **Cómo probar:** lectura completa y `npm run check`.
- **Criterio de hecho:** no hay datos inventados ni fechas contradictorias.

### PR-003 — Decidir si se mantiene GA4

- **Qué:** evaluar si se conserva Google Analytics 4 o se elimina para dejar el
  sitio sin terceros.
- **Dónde:** `_partials/head.html`, `assets/js/analytics.js`, `vercel.json` y
  `privacidad/index.html`.
- **Cómo probar:** consola sin errores, CSP sin orígenes sobrantes y
  `npm run check`.
- **Criterio de hecho:** la decisión está aplicada y documentada en este
  archivo.

### PR-004 — Configurar el dominio propio

- **Qué:** apuntar el dominio a Vercel y actualizar `SITE_URL` en
  `scripts/build.mjs`.
- **Dónde:** Vercel, `scripts/build.mjs` y `robots.txt`.
- **Cómo probar:** `npm run check`, `npm run smoke` y revisar canonical,
  sitemap y RSS con el dominio nuevo.
- **Criterio de hecho:** el sitio responde en el dominio propio con HTTPS y las
  URLs absolutas lo usan.

### PR-005 — Imagen Open Graph por post

- **Qué:** permitir un campo `image` en el frontmatter que sobrescriba la imagen
  OG general.
- **Dónde:** `scripts/build.mjs`, `docs/CONTENT.md` y `tests/`.
- **Cómo probar:** crear un post de prueba con `image`, ejecutar `npm run check`
  y verificar `og:image` en el HTML generado.
- **Criterio de hecho:** el post usa su imagen y los demás siguen usando
  `assets/img/og.png`.

## Plantilla para una tarea nueva

```markdown
| PR-006 | Título corto | Pendiente | Media | — | — |
```

Y debajo, si hace falta contexto:

```markdown
### PR-006 — Título corto

- **Qué:** una frase con el resultado esperado.
- **Dónde:** archivos que se van a tocar.
- **Cómo probar:** comandos y revisión manual.
- **Criterio de hecho:** cómo sabemos que terminó.
```

## Reglas

- Un ID nuevo por tarea.
- Una rama por tarea.
- Actualiza el estado al empezar y al terminar.
- Ninguna tarea pasa a `Hecho` sin `npm run check` en verde.
- Si una tarea requiere una decisión que no puedes tomar, márcala `Bloqueado`
  y explica qué falta.
- No borres tareas terminadas: déjalas en `Hecho` como historial.
