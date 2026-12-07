# Informes

Registro de mediciones del sitio. Los archivos son datos crudos, no se editan a
mano.

## Lighthouse

| Archivo | Fecha | URL | Nota |
| --- | --- | --- | --- |
| `lighthouse/2026-04-20.json` | 2026-04-20 | `https://ingefonsi.vercel.app/` | Versión anterior, con servicios y CDNs |
| `lighthouse/2026-12-07-local.json` | 2026-12-07 | `http://localhost:4173/` | Versión nueva, medida con Edge en local. Performance 89, Accessibility 100, Best Practices 100, SEO 100. El TBT lo aporta GA4, que se carga después del `load`. |

### Cómo generar uno nuevo

```bash
npx lighthouse https://ingefonsi.vercel.app/ \
  --output=json \
  --output-path=reports/lighthouse/YYYY-MM-DD.json \
  --chrome-flags="--headless"
```

Para móvil, añade `--preset=desktop` solo si quieres escritorio; por defecto
Lighthouse simula móvil.

### Qué revisar

- Performance.
- Accessibility.
- Best Practices.
- SEO.
- LCP, CLS e INP.
- Oportunidades y diagnósticos.

No se persigue un 100 artificial. Se persigue que el sitio sea rápido, usable y
accesible.
