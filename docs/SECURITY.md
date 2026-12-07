# Seguridad

## 1. Modelo de amenaza

El sitio es estático. No hay autenticación, base de datos, formularios ni API.
Eso reduce la superficie de ataque a:

1. **Cadena de suministro.** Dependencias de build comprometidas.
2. **XSS en contenido.** Markdown malicioso o HTML inyectado.
3. **Configuración del hosting.** Headers, redirects y caché.
4. **Privacidad.** Analítica y datos de contacto.
5. **Phishing o suplantación.** Alguien copia el sitio o el correo.
6. **Fuga de secretos.** Variables de entorno en el repositorio.

No hay sesiones, pagos, uploads ni datos de usuarios almacenados.

## 2. Principios

- **Mínimo privilegio.** Solo las dependencias necesarias.
- **Sin backend.** Si algún día se necesita, se decide con un ADR.
- **Sin secretos en el cliente.** Todo lo que llega al navegador es público.
- **Defensa en profundidad.** CSP, headers, validaciones y revisión.
- **Contenido confiable.** Solo Oscar escribe. Si se abre a terceros, se revisa.

## 3. CSP

La política vive en `vercel.json`:

```
default-src 'self';
script-src 'self' https://www.googletagmanager.com https://www.google-analytics.com;
style-src 'self';
img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com;
font-src 'self';
connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://analytics.google.com;
frame-ancestors 'none';
base-uri 'self';
form-action 'self';
object-src 'none';
upgrade-insecure-requests
```

Reglas:

- No agregues `'unsafe-inline'` ni `'unsafe-eval'`.
- No uses scripts inline. `analytics.js` existe para evitarlo.
- Si agregas un origen, documenta por qué y actualiza esta guía.
- `frame-ancestors 'none'` equivale a `X-Frame-Options: DENY`.

## 4. Headers

| Header                              | Valor                                                  |
| ----------------------------------- | ------------------------------------------------------ |
| `Content-Security-Policy`           | Ver arriba                                             |
| `Strict-Transport-Security`         | `max-age=63072000; includeSubDomains; preload`         |
| `X-Content-Type-Options`            | `nosniff`                                              |
| `X-Frame-Options`                   | `DENY`                                                 |
| `Referrer-Policy`                   | `strict-origin-when-cross-origin`                      |
| `Permissions-Policy`                | `camera=(), microphone=(), geolocation=(), payment=()` |
| `Cross-Origin-Opener-Policy`        | `same-origin`                                          |
| `Cross-Origin-Resource-Policy`      | `same-origin`                                          |
| `X-Permitted-Cross-Domain-Policies` | `none`                                                 |

No se usa `Access-Control-Allow-Origin` porque no hay API.

## 5. Dependencias

Dependencias de producción:

- `gray-matter`: parsea frontmatter.
- `marked`: convierte Markdown a HTML.

Dependencias de desarrollo:

- `tailwindcss`: compila CSS.
- `prettier`: formatea.
- `html-validate`: valida el HTML generado.
- `caniuse-lite` y `baseline-browser-mapping`: datos de soporte de navegadores
  para Tailwind.

Prácticas:

- `npm ci` en CI y Vercel para respetar `package-lock.json`.
- `npm audit` antes de actualizar.
- Revisar cambios mayores de `marked` porque afectan el HTML generado.
- No añadir dependencias de cliente sin necesidad.
- Dependabot puede abrir PRs; revisar y ejecutar `npm run check`.

## 6. Markdown y XSS

`marked` genera HTML a partir de Markdown. El contenido es de confianza porque
solo lo escribe el autor. Aun así:

- No pegues HTML de terceros sin revisarlo.
- No publiques `<script>`, `<iframe>` ni `onerror` en un post.
- Si en el futuro se aceptan colaboraciones, añade sanitización con `dompurify`
  o similar en el build.
- Los enlaces externos abren en la misma pestaña salvo que se indique
  `target="_blank"`, en cuyo caso llevan `rel="noopener"`.

## 7. Secretos

- No hay secretos en el repositorio.
- `.env`, `.env.local` y variantes están en `.gitignore`.
- `.env.example` solo contiene valores públicos.
- Si algún día hay un token, se configura en Vercel y nunca se imprime en logs.
- Si se filtra un secreto: rotarlo, borrar el historial si es necesario y
  documentar el incidente.

## 8. Privacidad

- GA4 recoge datos agregados.
- No hay cookies publicitarias.
- No hay formularios.
- El correo se usa solo para responder.
- `/privacidad/` explica qué se recoge y cómo ejercer derechos.
- Si se añade newsletter, se necesita consentimiento y un proveedor adecuado.

## 9. Cadena de suministro

- Fijar versiones en `package.json` y `package-lock.json`.
- Revisar PRs de dependencias.
- No ejecutar scripts de `postinstall` de paquetes desconocidos.
- Mantener Node actualizado dentro de LTS.
- Usar `npm ci`, no `npm install`, en CI.

## 10. Respuesta a incidentes

1. **Detectar.** Logs de Vercel, aviso de un lector, revisión de dependencias.
2. **Contener.** Revertir el despliegue o el commit.
3. **Erradicar.** Corregir la causa en la fuente.
4. **Recuperar.** Reconstruir y verificar con `npm run check` y `npm run smoke`.
5. **Aprender.** Añadir una entrada en `CHANGELOG.md` y, si aplica, un ADR.

## 11. Reportar un problema

El canal público es `/.well-known/security.txt` (RFC 9116). Su `Contact` sale
de `CONTACT_EMAIL`, así que se cambia en un solo lugar. Si encuentras una
vulnerabilidad, escribe a `oscar@ingefonsi.com` con:

- Descripción del problema.
- Pasos para reproducirlo.
- Impacto estimado.
- Si quieres, una propuesta de solución.

No abras un issue público con detalles explotables.

## 12. Checklist de seguridad

- [ ] No hay secretos en el código.
- [ ] La CSP no usa `unsafe-inline` ni `unsafe-eval`.
- [ ] Los headers están activos en producción.
- [ ] No hay formularios ni endpoints.
- [ ] Las dependencias están actualizadas y auditadas.
- [ ] El contenido nuevo no incluye HTML peligroso.
- [ ] `/privacidad/` refleja la realidad.
- [ ] El 404 no filtra rutas internas.
- [ ] Los enlaces externos con `target="_blank"` usan `noopener`.
- [ ] `/.well-known/security.txt` existe y su `Expires` está vigente.
- [ ] `npm audit` no reporta vulnerabilidades.
