# Estrategia SEO

> Enfoque: sitio personal y blog. No hay objetivos de captación de clientes.
> Documento histórico de la etapa comercial: `docs/archive/legacy/seo_strategy.md`.

## 1. Objetivo

Que las personas encuentren a Oscar Ochoa y sus notas cuando buscan:

- Su nombre o su alias (Inge Fonsi).
- Problemas técnicos concretos que ha resuelto.
- Experiencias sobre automatización, software e IA en Colombia.

El éxito no se mide en leads. Se mide en que el contenido correcto llegue a la
persona correcta y en que el sitio sea citable.

## 2. Principios

1. **Entidad antes que palabras clave.** Google debe entender quién es Oscar y
   qué es este sitio.
2. **Contenido útil antes que volumen.** Un post bueno vale más que diez
   genéricos.
3. **Intención de búsqueda.** Cada post responde una pregunta real.
4. **Honestidad.** No hay reseñas inventadas, ni cifras infladas, ni “el mejor
   de Bogotá”.
5. **Estructura técnica limpia.** URLs estables, canonical, sitemap, RSS y datos
   estructurados.

## 3. Entidad

### Datos estructurados

- `Person` con nombre, alias, cargo, ubicación, email y perfiles.
- `WebSite` con el sitio y su idioma.
- `Blog` y `BlogPosting` para el contenido.
- `BreadcrumbList` en los posts.
- `WebPage` en páginas informativas.
- `CollectionPage` en proyectos.

### Consistencia

- Mismo nombre y alias en GitHub, LinkedIn, CV y sitio.
- Mismo correo en todos los lugares.
- Enlaces `rel="me"` a los perfiles.
- Bio breve idéntica en las redes.

## 4. Arquitectura de información

```
/                         Presentación
/about/                   Biografía y trayectoria
/blog/                    Índice
/blog/<slug>/             Artículos
/proyectos/               Enlaces a GitHub
/privacidad/              Datos
```

No hay silos de servicios. No hay páginas de categorías mientras no haya
suficiente contenido. Los tags se muestran como texto, no como páginas, para
evitar contenido pobre.

## 5. Contenido

### Tipos de post

| Tipo              | Ejemplo                                            | Intención     |
| ----------------- | -------------------------------------------------- | ------------- |
| Problema resuelto | “Cómo automaticé un informe semanal”               | Informacional |
| Aprendizaje       | “Lo que entendí al migrar de WordPress a estático” | Informacional |
| Opinión técnica   | “La IA no reemplaza el criterio de ingeniería”     | Informacional |
| Experimento       | “Probé RAG con documentos propios”                 | Informacional |
| Nota corta        | “Un comando que uso todos los días”                | Informacional |

### Reglas

- Un tema por post.
- Título específico, sin clickbait.
- Primer párrafo con la respuesta o el contexto.
- Ejemplos reales, con código o capturas.
- Enlaces a fuentes primarias.
- Fecha visible.
- Descripción única.

### Frecuencia

Sin calendario. Publicar cuando haya algo que decir. Es mejor un post cada dos
meses que un blog abandonado con diez borradores.

## 6. On-page

- `title` de 50–60 caracteres.
- `description` de 120–160 caracteres.
- Un `h1` por página.
- `h2` y `h3` descriptivos.
- URL corta y estable.
- Texto de enlace descriptivo.
- Imágenes con `alt`.
- Sin relleno de palabras clave.

## 7. Técnico

- HTML estático y rápido.
- CSS crítico en un solo archivo.
- Sin JS bloqueante.
- Canonical absoluto.
- Sitemap y RSS.
- `robots.txt` con sitemap.
- 301 de URLs retiradas.
- 404 correcto.
- HSTS y HTTPS.
- Datos estructurados válidos.
- Open Graph y Twitter Card.

Ver [`checklist.md`](checklist.md).

## 8. Distribución

- Publicar el enlace en LinkedIn y GitHub cuando aporte.
- Incluir el post en el RSS.
- Enlazar posts relacionados entre sí cuando exista relación real.
- Compartir en comunidades técnicas solo si la nota responde a una discusión.
- No comprar enlaces ni participar en esquemas de intercambio.

## 9. Medición

- Google Search Console: impresiones, clics, consultas, cobertura.
- GA4: páginas vistas, tiempo de lectura, fuente.
- RSS: suscriptores si el proveedor lo permite.
- Comentarios por correo: señal cualitativa.

No se persiguen métricas de vanidad. Si un post no tiene tráfico pero sirve
como referencia personal, cumple su función.

## 10. Lo que no se hace

- Palabras clave ocultas.
- Texto generado en masa.
- Páginas puerta.
- Enlaces pagados.
- Reseñas falsas.
- Copiar contenido de otros.
- Cambiar URLs sin redirect.
- Publicar datos personales de terceros.
- Prometer resultados.

## 11. Revisión trimestral

- [ ] Revisar consultas en Search Console.
- [ ] Detectar páginas con impresiones y sin clics.
- [ ] Actualizar posts obsoletos.
- [ ] Revisar enlaces externos.
- [ ] Revisar Core Web Vitals.
- [ ] Revisar que el sitemap no tenga errores.
- [ ] Revisar que el proyecto dummie no esté indexado.
- [ ] Añadir un post si hay algo que decir.

## 12. Histórico

La estrategia anterior buscaba posicionar servicios de SEO y GEO en Bogotá. Ese
documento se conserva en
[`docs/archive/legacy/seo_strategy.md`](../archive/legacy/seo_strategy.md) para
contexto. No aplica al sitio actual.
