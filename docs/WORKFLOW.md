# Flujo de trabajo

Guía práctica para publicar, cambiar el sitio y agregar funcionalidades.

## 1. Requisitos

- Node.js 20 o superior.
- Git.
- Cuenta de Vercel conectada al repositorio.

```bash
npm install
npm run dev
```

`npm run dev` compila CSS y HTML y sirve el sitio en <http://localhost:4173>.

> En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd` o ejecuta
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## 2. Publicar un post

1. Crea el archivo:

   ```bash
   npm run new -- "Título del post"
   ```

2. Edita `blog/posts/YYYY-MM-DD-slug.md`.
3. Completa `description` y el cuerpo.
4. Cambia `draft: true` por `draft: false`.
5. Ejecuta las pruebas y validaciones:

   ```bash
   npm run check
   ```

6. Revisa el resultado en <http://localhost:4173/blog/>.
7. Publica:

   ```bash
   git add blog/posts
   git commit -m "post: título del post"
   git push
   ```

Vercel construye y publica. No hay que tocar nada más.

## 3. Cambiar una página o el diseño

1. Edita la fuente: `index.html`, `about/`, `proyectos/`, `privacidad/`,
   `_partials/` o `assets/css/`.
2. Ejecuta `npm run dev` y revisa en el navegador.
3. Ejecuta `npm run check`.
4. Commit y push.

Nunca edites `dist/`: es salida generada.

## 4. Agregar una funcionalidad

Cada funcionalidad vive en `docs/PRS.md`. El archivo es el tablero: ahí se ve
qué está pendiente, en proceso, en revisión o hecho.

1. Abre `docs/PRS.md` y elige una tarea `Pendiente`.
2. Cambia su estado a `En proceso` y anota tu nombre y la fecha.
3. Crea una rama:

   ```bash
   git switch -c feat/nombre-corto
   ```

4. Implementa el cambio en las fuentes.
5. Agrega o ajusta pruebas unitarias en `tests/`.
6. Ejecuta:

   ```bash
   npm test
   npm run check
   ```

7. Actualiza la tarea en `docs/PRS.md`:
   - `En revisión` si falta revisar el cambio.
   - `Hecho` cuando las pruebas pasan y el cambio está publicado.
8. Commit y push:

   ```bash
   git add -A
   git commit -m "feat: descripción corta"
   git push -u origin feat/nombre-corto
   ```

9. Abre el pull request en GitHub. CI ejecuta `npm run check`.
10. Al fusionar, Vercel publica. Ejecuta `npm run smoke` contra producción.

### Estados

| Estado      | Significado                                            |
| ----------- | ------------------------------------------------------ |
| `Pendiente` | Definida, sin empezar                                  |
| `En proceso`| Alguien está trabajando en ella                        |
| `En revisión`| Implementada, pendiente de revisión o de despliegue   |
| `Hecho`     | Probada, fusionada y publicada                         |
| `Bloqueado` | Necesita una decisión, un dato o un acceso externo     |

### Cómo agregar una tarea

Copia esta plantilla al final de la tabla de `docs/PRS.md`:

```markdown
| PR-006 | Título de la tarea | Pendiente | Media | — | — |
```

Reglas:

- Un ID nuevo por tarea (`PR-006`, `PR-007`, …).
- Una rama por tarea.
- Toda tarea debe decir cómo se prueba.
- Si la tarea cambia el sitio, actualiza también `README.md` o `docs/CONTENT.md`
  cuando corresponda.

## 5. Pruebas

| Comando         | Qué hace                                                     |
| --------------- | ------------------------------------------------------------ |
| `npm test`      | Pruebas unitarias de `scripts/lib.mjs` con `node:test`       |
| `npm run check` | Pruebas + build + enlaces, SEO, HTML y borradores            |
| `npm run smoke` | Comprueba el sitio publicado (rutas, 404 y redirect 301)     |

Antes de dar una tarea por terminada, `npm run check` debe pasar sin errores.

### Qué probar según el cambio

- **Post nuevo:** `npm run check`, abrir el post y el índice, revisar el RSS.
- **Página o diseño:** teclado, móvil, modo sin JavaScript y `npm run check`.
- **Build o scripts:** `npm test` y `npm run check`.
- **Despliegue o headers:** `npm run smoke` contra producción.

## 6. Commits

Formato sugerido:

```text
post: título del post
feat: nueva funcionalidad
fix: corrección concreta
docs: documentación
chore: mantenimiento
```

Un cambio lógico por commit. No mezclar un post con un rediseño.

## 7. Si algo falla

- **`npm` no se reconoce:** agrega Node al PATH o usa `npm.cmd` en PowerShell.
- **Enlace roto en `npm run check`:** revisa que el archivo exista en `dist/` o
  que la ruta empiece con `/`.
- **Token sin reemplazar:** el build falla si queda `{{ALGO}}`; revisa
  `scripts/build.mjs` y el partial que lo usa.
- **Borrador publicado:** el build de producción oculta `draft: true`; si
  aparece, ejecuta `npm run check` y revisa el campo.
