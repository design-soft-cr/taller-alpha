## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Estándar de desarrollo

La guía de trabajo es el kit de `.claude 3/` (reglas en `.claude 3/rules/`, agentes en
`.claude 3/agents/`, comandos en `.claude 3/commands/`). Como la carpeta no se llama `.claude/`,
sus hooks, permisos, comandos y agentes **no se cargan solos**: leer la regla que aplique antes
de tocar código. Donde el kit diga `.claude/`, leer `.claude 3/`. Las excepciones de abajo
tienen prioridad.

## Perfil del proyecto

| Clave | Valor |
|---|---|
| Nombre del sistema | Taller Alpha (sitio web) |
| Tipo de proyecto | `landing` (sitio multipágina con blog) |
| Idioma(s) del contenido | `es` (principal, en la raíz), `en` (bajo `/en/`) |
| Rama base / de integración | `master` (única rama local, sin remoto configurado) |
| Prefijo de tickets | (sin definir) |
| Versión del kit | (sin definir: la carpeta no trae `VERSION`) |
| Telemetría del kit | `no` |

### Landing / sitio

| Clave | Valor |
|---|---|
| Ruta landing | `.` |
| URL pública (`site`) | `https://talleralpha.com` |
| Puerto landing local | `4321` |
| Salida | `static` |
| Scroll suave | nativo (Lenis no está en las dependencias; hay código que usa `window.__lenis` si existe) |
| Palabras clave objetivo | por página; en el layout: «software de gestión para talleres» |
| Tipo de negocio (JSON-LD) | `Organization` (ver `src/layouts/MainLayout.astro`) |

- **Marca:** fuente base Poppins; tokens y estilos en `src/styles/`. Paleta y tono: sin documentar.
- **Datos del negocio para SEO:** los de `MainLayout.astro` y `public/llms.txt`. No inventar otros.

### Deploy
- Destino: por confirmar (`functions/api/contact.js` y Turnstile sugieren Cloudflare Pages).
- Pipeline: no hay archivo de CI en el repo.

### Integraciones externas
- Formulario de contacto (`functions/api/contact.js`) protegido con Cloudflare Turnstile.
- Google Analytics y Google Ads (carga diferida en `MainLayout.astro`).
- PayPal (checkout) y URL de registro configurable.
- Variables en `.env` (no leer ni copiar sus valores).

## Dominio
Software de gestión para talleres y negocios automotrices en Latinoamérica: recepción de
vehículos, órdenes de trabajo, inventario, facturación, cobros, reportes y CRM.

## Excepciones al estándar
- Gestor de paquetes: `pnpm` (no `npm`).
- Layout principal: `src/layouts/MainLayout.astro`, que resuelve el SEO (en lugar de
  `BaseLayout.astro` + `<Seo />`).
- Estructura propia: secciones en `src/components/<tema>/`, textos en `src/i18n/`, scripts en
  `src/utils/` (no en `src/scripts/efectos/`). Seguirla; no reorganizar sin pedirlo.

## Deuda técnica conocida
Detectada en una revisión parcial:
- Varias dependencias usan `^` (el estándar pide versiones exactas).
- `pnpm build` no ejecuta `astro check`.
- Fuente Poppins en TTF con `font-display: block` (el estándar pide `swap`).

## Flujo con Codex

Claude es el orquestador; Codex programa. Binario (no está en el PATH):
`/Applications/Codex.app/Contents/Resources/codex`.

1. Claude entiende el pedido, planifica y lee la regla del kit que aplique. Los comandos de
   `.claude 3/commands/` se siguen cuando el usuario los nombra, respetando sus aprobaciones.
2. Antes de que Codex edite, revisar `git status` para distinguir sus cambios de los previos. Si
   hay trabajo sin commit en los archivos a tocar, avisar y proponer un respaldo.
3. Claude delega con un encargo completo (objetivo, archivos, reglas, criterio de éxito):
   `codex exec -s workspace-write -C <raíz del proyecto> "<encargo>"`.
   Nunca usar `danger-full-access` ni `--dangerously-bypass-*`.
4. El encargo siempre indica: responder en español; no leer `.env`; no instalar paquetes; no
   hacer commit, push ni merge; tocar solo el alcance pedido.
5. Claude revisa el diff, corre `pnpm build` y, si la tarea lo justifica, usa agentes de
   revisión (efectos, SEO, rendimiento, QA). Las correcciones vuelven a Codex.
6. Claude reporta el resultado real. Cambios triviales los puede hacer Claude directamente.
   Si Codex falla o no está disponible, avisar antes de programar sin él.
