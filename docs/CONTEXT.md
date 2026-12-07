# Contexto del proyecto

> Última actualización: 2026-12-07
> Estado: migración completada a sitio personal + blog.

## 1. Visión

Este sitio es el **cuaderno público** de Oscar Ochoa. Existe para tres cosas:

1. **Escribir.** Publicar notas sobre ingeniería, automatización, software e
   inteligencia artificial sin la presión de un calendario editorial.
2. **Construir identidad.** Que quien busque a Oscar Ochoa o a Inge Fonsi
   encuentre una persona real, con trayectoria y criterio, no una landing de
   ventas.
3. **Dejar rastro.** Guardar en un lugar propio lo que aprende y lo que
   construye, sin depender del algoritmo de una red social.

La frase que resume el proyecto: **“hablar y ya”**. Sin embudo, sin lead
magnets, sin promesas de resultados.

## 2. Quién es la persona

- **Nombre completo:** Oscar Alfonso Ochoa Caballero.
- **Alias público:** Inge Fonsi. Se conserva porque ya forma parte de su
  identidad digital y del dominio.
- **Perfil:** ingeniero mecatrónico, Bogotá, Colombia.
- **Experiencia:** más de una década entre automatización industrial, soporte de
  sistemas críticos, SCADA, servidores, redes, desarrollo web, datos e IA.
- **Intereses actuales:** proyectos propios, automatización, aplicaciones
  reales de inteligencia artificial, escribir.
- **Idiomas:** español nativo, inglés técnico.

## 3. Audiencia

- Personas que llegan desde GitHub, LinkedIn o una búsqueda sobre un problema
  técnico concreto.
- Colegas de ingeniería y gente curiosa que quiere leer una experiencia real.
- Reclutadores o clientes potenciales que quieren entender el perfil sin leer
  una hoja de vida primero.
- El propio Oscar, que quiere un archivo de sus ideas.

No hay una audiencia “de compradores”. No hay segmentación comercial.

## 4. Qué es y qué no es

| Es                               | No es                             |
| -------------------------------- | --------------------------------- |
| Un sitio personal                | Una agencia                       |
| Un blog con Markdown             | Un portal de noticias             |
| Un índice de proyectos en GitHub | Un portafolio de casos de estudio |
| Una biografía profesional        | Un currículum interactivo         |
| Un punto de contacto por correo  | Un formulario de ventas           |
| Un experimento de claridad       | Un producto de marketing          |

## 5. Alcance funcional

### Páginas

| Ruta             | Propósito                          | Estado    |
| ---------------- | ---------------------------------- | --------- |
| `/`              | Presentación y últimos posts       | Publicada |
| `/about/`        | Biografía, trayectoria, stack y CV | Publicada |
| `/blog/`         | Índice de artículos                | Publicada |
| `/blog/<slug>/`  | Artículo                           | Publicada |
| `/proyectos/`    | Enlaces a repositorios             | Publicada |
| `/privacidad/`   | Analítica y datos                  | Publicada |
| `/404.html`      | Error                              | Publicada |
| `/blog/feed.xml` | RSS                                | Generada  |
| `/sitemap.xml`   | Sitemap                            | Generado  |

### Contacto

- Correo: `oscar@ingefonsi.com`.
- GitHub: <https://github.com/ingefonsitech>.
- LinkedIn: <https://linkedin.com/in/ingefonsi>.
- No hay formulario, API, WhatsApp ni chatbot.

### Contenido

- Blog en Markdown con frontmatter.
- Proyectos en `content/projects.json`.
- CV en PDF en `assets/doc/CV_Oscar_Ochoa_2026.pdf`.
- Un proyecto dummie (`proyecto-demo`) marcado como `draft` para probar el
  renderizado.

## 6. Principios de diseño

1. **Contenido primero.** El HTML se entiende sin CSS y sin JavaScript.
2. **Oscuro, técnico, sobrio.** Fondo casi negro, cian y naranja como acentos,
   tipografía condensada y monoespaciada.
3. **Sin ruido.** Una idea por pantalla, sin carruseles, sin pop-ups, sin
   animaciones que oculten texto.
4. **Rápido por defecto.** Sin frameworks de cliente, sin CDNs, sin fuentes
   remotas.
5. **Accesible.** Un solo `h1` por página, foco visible, navegación por teclado,
   `prefers-reduced-motion`.
6. **Honesto.** Si algo no está listo, se dice. El estado vacío de proyectos es
   explícito.

## 7. Hechos técnicos

- Dominio de producción: `https://ingefonsi.vercel.app`.
- Hosting: Vercel, salida estática desde `dist/`.
- Build: Node.js 20+ y npm.
- CSS: Tailwind 3 compilado + `custom.css`.
- Blog: `gray-matter` + `marked`.
- Analítica: Google Analytics 4 `G-MV7L3WXM8X`, cargada desde
  `assets/js/analytics.js`.
- Sin backend. Sin base de datos. Sin secretos.
- Repositorio: `Inge_Fonsi_Page`.

## 8. Lo que quedó atrás

La versión anterior era una web de consultoría con:

- Páginas de servicios (`/servicios/...`).
- Formulario de contacto con hCaptcha y API de Resend.
- Botón flotante de WhatsApp.
- GSAP, Alpine y Lucide desde CDN.
- Estrategia SEO orientada a captar clientes en Bogotá.
- Scripts de PowerShell que reescribían el nav y el footer con regex.

Ese contenido se retiró o se archivó en `docs/archive/`. Las URLs de servicios
redirigen a `/` con 301 para no dejar enlaces rotos.

## 9. Cómo se mide el éxito

No hay métricas de conversión. Los indicadores útiles son:

- El sitio carga rápido y sin errores.
- Se puede publicar un post en menos de cinco minutos.
- Los enlaces a GitHub y al CV funcionan.
- La gente que escribe por correo lo hace por interés real, no por un embudo.
- Oscar siente que el sitio lo representa.

## 10. Restricciones

- No inventar datos biográficos, cargos, fechas ni logros.
- No publicar el CV en otro formato que no sea el PDF existente.
- No agregar dependencias de cliente sin justificar el costo.
- No romper las URLs públicas actuales.
- No convertir el blog en un catálogo de servicios disfrazado.
- Mantener el alias Inge Fonsi visible.

## 11. Documentos relacionados

- [`PLAN.md`](PLAN.md): cómo se hizo la migración.
- [`ARCHITECTURE.md`](ARCHITECTURE.md): cómo funciona el build.
- [`CONTENT.md`](CONTENT.md): cómo se escribe.
- [`QUALITY.md`](QUALITY.md): qué significa “terminado”.
- [`DEPLOY.md`](DEPLOY.md): cómo se publica.
- [`SECURITY.md`](SECURITY.md): qué riesgos existen.
- [`TODO.md`](TODO.md): qué falta.
- [`adr/`](adr/): decisiones.
- [`seo/strategy.md`](seo/strategy.md): estrategia de visibilidad.
