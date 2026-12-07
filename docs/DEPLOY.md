# Despliegue

## 1. Entornos

| Entorno    | URL                            | Rama         |
| ---------- | ------------------------------ | ------------ |
| Producción | <https://ingefonsi.vercel.app> | `main`       |
| Preview    | URL automática de Vercel       | Cualquier PR |

No hay staging separado. Los previews de Vercel cumplen ese papel.

## 2. Requisitos

- Node.js 20 o superior. `.nvmrc` fija `22`.
- npm 10 o superior.
- Acceso al proyecto de Vercel.
- Opcional: GitHub CLI para revisar despliegues.

## 3. Build local

```bash
npm ci
npm run check
npm run build
npm run preview
```

`dist/` es la única carpeta que se publica. Está ignorada por git.

## 4. Configuración de Vercel

En **Project Settings**:

| Opción           | Valor                                      |
| ---------------- | ------------------------------------------ |
| Framework Preset | Other                                      |
| Build Command    | `npm run build` (también en `vercel.json`) |
| Output Directory | `dist`                                     |
| Install Command  | `npm ci`                                   |
| Node Version     | 22.x                                       |

Variables de entorno (todas públicas):

| Variable             | Valor                               |
| -------------------- | ----------------------------------- |
| `SITE_URL`           | `https://ingefonsi.vercel.app`      |
| `CONTACT_EMAIL`      | `oscar@ingefonsi.com`               |
| `GITHUB_URL`         | `https://github.com/ingefonsitech`  |
| `LINKEDIN_URL`       | `https://linkedin.com/in/ingefonsi` |
| `SHOW_DEMO_PROJECTS` | `false`                             |
| `SHOW_DEMO_POSTS`    | `false`                             |

Si no se definen, el build usa esos mismos valores por defecto. No hay secretos.

## 5. Flujo de publicación

1. Crear rama: `git switch -c contenido/mi-post`.
2. Escribir el post con `npm run new`.
3. Cambiar `draft` a `false`.
4. Ejecutar `npm run check`.
5. Commit y push.
6. Abrir PR.
7. Revisar el preview de Vercel.
8. Merge a `main`.
9. Vercel despliega producción.
10. Ejecutar `npm run smoke`.

## 6. Headers y caché

`vercel.json` define:

- Fuentes e imágenes: `public, max-age=31536000, immutable`.
- CSS y JS: `public, max-age=3600, must-revalidate`.
- HTML: sin caché explícita; Vercel aplica su política.
- Seguridad: CSP, HSTS, `nosniff`, `DENY`, `Referrer-Policy`,
  `Permissions-Policy`, COOP, CORP y `X-Permitted-Cross-Domain-Policies`.
- `/.well-known/security.txt` se sirve como archivo estático.

Si cambias un asset con el mismo nombre, los clientes pueden ver la versión
vieja por la caché inmutable. Para fuentes e imágenes, cambia el nombre
(`og-v2.png`) o invalida la caché en Vercel.

## 7. Redirects

| Origen         | Destino | Código |
| -------------- | ------- | ------ |
| `/servicios`   | `/`     | 301    |
| `/servicios/*` | `/`     | 301    |
| `/index.html`  | `/`     | 301    |

Los redirects viven en `vercel.json` y se prueban con `npm run smoke`.

## 8. Dominio

Hoy se usa `ingefonsi.vercel.app`. Si se conecta un dominio propio:

1. Añadirlo en Vercel → Domains.
2. Configurar DNS (A o CNAME según Vercel).
3. Cambiar `SITE_URL` en Vercel.
4. Actualizar `robots.txt` si el sitemap cambia de host.
5. Actualizar canonical, OG y JSON-LD (se generan con `SITE_URL`).
6. Añadir un redirect 301 del dominio viejo al nuevo.
7. Reenviar el sitemap en Search Console.

## 9. Reversión

### Revertir un despliegue

1. Vercel → Deployments.
2. Elegir el despliegue anterior sano.
3. **Promote to Production**.

### Revertir un cambio de código

```bash
git revert <commit>
git push origin main
```

No se edita `dist/`. La reversión se hace en la fuente y se reconstruye.

### Si el build falla

1. Leer el log de Vercel.
2. Reproducir en local con `npm ci && npm run check`.
3. Corregir.
4. Si el fallo es de una dependencia, fijar la versión y actualizar
   `package-lock.json`.

## 10. Verificación posterior

```bash
npm run smoke
```

Comprueba estado, contenido mínimo, RSS, sitemap, robots, manifest,
`security.txt`, CV, 404 y redirect.

Además:

- [ ] Abrir la home en incógnito.
- [ ] Revisar la consola.
- [ ] Revisar GA4 en tiempo real.
- [ ] Comprobar el post nuevo.
- [ ] Comprobar que el proyecto dummie no aparece.
- [ ] Comprobar que `/servicios/` redirige.
- [ ] Abrir `/.well-known/security.txt` y revisar que `Expires` sigue vigente.

## 11. Analítica

GA4 se carga desde `assets/js/analytics.js`, que se ejecuta con `defer` y
espera al evento `load` para inyectar `gtag/js` dentro de `requestIdleCallback`.
Así no compite con el render inicial. El script solo se declara una vez en
`head.html`:

```html
<script src="/assets/js/analytics.js" defer></script>
```

La CSP permite `googletagmanager.com`, `google-analytics.com`,
`region1.google-analytics.com` y `analytics.google.com`. Si GA4 cambia de
endpoints, actualiza `connect-src`. Si agregas otro script externo, añade su
origen a `script-src` y documenta por qué.

## 12. Costos y límites

- Vercel Hobby es suficiente para un sitio estático personal.
- No hay funciones serverless, base de datos ni almacenamiento.
- El build es rápido (< 30 s) y no consume recursos en runtime.
- GA4 es gratuito dentro de los límites estándar.
