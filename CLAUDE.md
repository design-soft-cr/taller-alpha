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

La guía de trabajo es el kit de `.claude/` (reglas, agentes, comandos, skills y hooks), que
Claude Code carga solo. Las excepciones de abajo tienen prioridad. El 2026-11-30 se fusionaron
las antiguas `.claude/` y `.claude 3/` (respaldo en `../respaldo-claude-2026-11-30/`). En las
notas anteriores a esa fecha, `.claude 3/` equivale a `.claude/`.

- **Git:** el `push` y el `merge` los hace el usuario; Claude no los ejecuta ni los ofrece. El
  hook `guardia-comandos` bloquea además los commits directos en `master` o `main`: crear antes
  una rama de trabajo. No esquivar un bloqueo; informarlo.
- **Permisos:** no se activaron los `allow`, plugins ni servidores MCP que traía el kit; quedaron
  en `.claude/permisos-sugeridos.json` (no se carga). Solo el usuario decide activarlos.
- `.claude/` está ignorada por Git: sus cambios no quedan en el repositorio.

## Perfil del proyecto

| Clave | Valor |
|---|---|
| Nombre del sistema | Taller Alpha (sitio web) |
| Tipo de proyecto | `landing` (sitio multipágina con blog) |
| Idioma(s) del contenido | `es` (principal, en la raíz), `en` (bajo `/en/`) |
| Rama base / de integración | `master` local, vinculada a `origin/main` (repo público) |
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
- **Manual:** el usuario sube el sitio al servidor. No hay despliegue desde GitHub ni CI;
  un commit o push no publica nada. No intentar desplegar.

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

## Flujo con Codex

Claude es el orquestador; Codex programa. Usar el binario de la extensión de VS Code (la versión
más reciente; la de `Codex.app`, 0.142.5, no admite los modelos nuevos):
`~/.vscode/extensions/openai.chatgpt-*/bin/macos-aarch64/codex`.

1. Claude entiende el pedido, planifica y lee la regla del kit que aplique. Claude elige solo el
   comando de `.claude/commands/` que corresponda (el usuario no tiene que nombrarlo), dice en
   una línea cuál usa y respeta sus aprobaciones.
2. Antes de que Codex edite, revisar `git status` para distinguir sus cambios de los previos. Si
   hay trabajo sin commit en los archivos a tocar, avisar y proponer un respaldo.
3. Claude delega con un encargo completo (objetivo, archivos, reglas, criterio de éxito):
   `codex exec -s workspace-write -C <raíz del proyecto> "<encargo>"`.
   Nunca usar `danger-full-access` ni `--dangerously-bypass-*`.
4. El encargo siempre indica: responder en español; no leer `.env`; no instalar paquetes; no
   hacer commit, push ni merge; tocar solo el alcance pedido.
5. **Revisión de Claude:** lee el diff completo y lo compara con el encargo, las reglas de
   `.claude/rules/` y las prácticas actuales (skill `modern-web-guidance` y `astro-docs` cuando
   apliquen). Valida sin build ni navegador (ver «Builds y pruebas») y, si la tarea lo
   justifica, usa agentes de revisión.
6. **Aprueba o devuelve:** si no cumple, vuelve a Codex con los hallazgos concretos
   (archivo:línea, regla y resultado esperado) y se revisa otra vez. No se aprueba código que no
   cumpla ni que no se haya podido validar; lo no validado se dice.
7. Claude reporta el resultado real: quién programó, modelos usados, devoluciones y pendientes.

### Reparto del trabajo (pedido del usuario, 2026-11-30)
| Claude | Codex |
|---|---|
| Entender, planificar y repartir | Programar y corregir |
| Revisar, aprobar o devolver | Explorar el código que va a tocar |
| Validar en secuencia y reportar | Consultas MCP de GSC y Bing |
| Investigación web y redacción del informe | Búsquedas delegadas en el repo |

- **Claude programa solo si Codex de verdad no puede:** después de `terra` en `high` y de `sol`
  sin lograr un resultado aprobable. Decir qué falló antes de tomar el código.
- Excepción: cambios triviales (una línea, un texto) los puede hacer Claude directamente.
- Si Codex falla o no está disponible, avisar antes de programar sin él.

### Búsquedas con modelos baratos (ambos lados)
- **Claude:** una consulta puntual la hace directo. Las búsquedas amplias (barrer muchos
  archivos o páginas) van a un subagente con `model: haiku` (`Explore` en el repo, `web-fetch`
  para leer páginas). El usuario autoriza estos subagentes para buscar.
- **Codex:** buscar y explorar con `gpt-6-luna` en `low`, con `-s read-only`.
- El modelo barato solo recopila: lo que sostenga un cambio o una conclusión importante lo
  verifica Claude. Respeta «un solo proceso pesado a la vez».

### MCP de Codex (GSC y Bing)
- Las consultas de Google Search Console y Bing Webmaster se delegan a Codex
  (`google-search-console` y `bing-webmaster`), con `-s read-only` si no hay que editar.
- Solo consultas. Enviar sitemaps o URLs, o cambiar cualquier dato, requiere aprobación del
  usuario; indicarlo en el encargo.
- No guardar en el repo datos de esas consultas ni credenciales.

### Elección de modelo
Claude elige modelo y esfuerzo en cada encargo, sin preguntar:
`-m <modelo> -c model_reasoning_effort="<nivel>"`.

| Tarea | Modelo | Esfuerzo |
|---|---|---|
| Búsquedas y exploración (solo lectura) | `gpt-6-luna` | `low` |
| Textos y cambios mecánicos | `gpt-6-luna` (o los hace Claude) | `low` / `medium` |
| Programación, **diseño**, animaciones, correcciones y consultas MCP (**por defecto**) | `gpt-6.1-terra` | `high` |
| Solo tareas **muy difíciles** que `terra` `high` ya intentó sin lograrlo | `gpt-6.2-sol` | `medium` / `high` |
| `gpt-6.2-astra` | solo con aviso previo al usuario | |

**Regla (usuario, 2026-11-30):** se programa con `terra` en `high`, también el diseño. `sol` no se
usa por el tipo de tarea: solo si es muy difícil y `terra` en `high` ya lo intentó y no pudo;
avisar antes y decirlo en el reporte.

Pedido del usuario (2026-11-26). Encargos acotados: pocos archivos, sin leer enteros los
componentes grandes (`RecepcionXmlLaptop`, `ErpComienzo`, `Hero`: 120–235 KB) ni `dist/`.

Si un modelo ya no está disponible, revisar `~/.codex/models_cache.json` y elegir el
equivalente. Informar en el reporte cuál se usó.

## Decisiones del usuario
- `/software-para-talleres-automotrices/` fue **eliminada a propósito** (los cambios radicales
  desplomaron el SEO y no posicionaba). No volver a crearla ni proponerla.
- La imagen para compartir enlaces (Open Graph) se quiere en vista **grande**, con referencia de
  estilo en la de Shopmonkey (marca, frase corta, foto de taller y pantalla del producto).

## Recursos del equipo (Mac de 8 GB)
Un lote en paralelo (2 Codex con builds, Astro Check e imagen) congeló la Mac el 2026-11-26.
- **Un solo proceso pesado a la vez:** un Codex, un build, un `astro check` o un navegador.
- A Codex indicarle que **no** ejecute build, `astro check`, navegador ni copie el proyecto;
  Claude verifica después, en secuencia.
- No subir el límite de memoria de Node por encima de 3 GB. Cerrar servidores al terminar.
- **El servidor de desarrollo cuenta como proceso pesado** (segundo bloqueo, 2026-11-26): antes
  de Codex o Astro Check revisar el puerto 4321 y `memory_pressure`; no correr Astro Check con
  el servidor activo ni pedirle varias páginas seguidas.
- Probar aparte, con timeout y memoria limitada, toda expresión regular o bucle nuevo:
  `regionalize.ts` tenía una con retroceso exponencial (corregida).

## MCP del proyecto (`.mcp.json`, fuera de Git)
- `astro-docs` (HTTP) y `playwright` (`@playwright/mcp@0.0.85`, Chrome sin ventana, aislado).
- Context7 no está configurado.

## Estrategia SEO internacional (decidida)
- **HOME:** una variante por país (modelo de Workshop Software y TallerUp): `/` es-CR, `/mx/`,
  `/co/`, `/pa/`, `/gt/`, `/cl/`, `/pe/`, `/ar/`, `/es/`, `/ec/`, `/sv/`, `/hn/`, `/do/`, `/ni/`;
  `/en/` sigue como en-US.
- **Selector internacional:** como el de POS Restaurantes: enlaces HTML rastreables, sin
  redirección obligatoria por IP. Solo cuando haya 2 o más mercados publicados.
- **Sitemaps:** índice `sitemap-index.xml`; preparar grupos por región, módulos, soluciones,
  blog y casos de éxito (`chunks` de `@astrojs/sitemap`).
- **Landings comerciales:** regionalizar poco a poco talleres mecánicos, precios y facturación.
- **Módulos y soluciones:** compartidos por ahora. **Blog:** general, localizar poco a poco.
- **Autoridad SEO/GEO (después):** casos de éxito, herramientas gratis, comparativas,
  backlinks y cobertura comercial (referencias: Shopmonkey, Tekmetric, AutoLeap).
- No poner en sitemap, hreflang ni selector rutas que no existan. Publicar un mercado solo con
  disponibilidad comercial y contenido validados. No inventar compatibilidad fiscal.

## Arquitectura de la HOME
- Plantilla `src/components/home/HomePage.astro`; mercados en `src/i18n/regions.ts`
  (`published`); países en `src/pages/[region]/index.astro` (publicados: mx, co, pa, gt, cl).
- Contenido propio por país en `src/i18n/markets.ts`. Las demos compartidas se adaptan con
  `src/middleware.ts` + `src/utils/regionalize.ts` (solo en las rutas de país) y los scripts
  leen atributos `data-*` de `<html>`. `data-no-localize` protege el texto propio.
- La lista de rutas `(mx|co|pa|gt|cl)` está repetida en middleware, layout y Hero: al
  publicar otro país hay que actualizarlas (también en `astro.config.mjs`).
- `defaultLocale` es `es-cr`: con `es`, la ruta `/es/` daba 404 (probado `/es/` con build
  temporal). `Astro.currentLocale` sigue devolviendo `es`; el mercado sale del registro.
- H1, hero, FAQ, SEO y los textos de cada sección (`sections` en `markets.ts`) llegan por
  **props**; demos, monedas, placas y ciudades, por la capa anterior. **Sin secciones extra
  por país** (pedido del usuario): se adaptan las secciones existentes.
- Pendiente: los módulos y soluciones enlazados desde las HOME de país son compartidos y
  tienen textos y precios de Costa Rica.

## Tarea 02 SEO (HOME) — hecha el 2026-11-26, sin commit ni despliegue
- Title/H1 «Software para Taller Automotriz en Costa Rica»; 2 FAQ (4.4 y CABYS, según
  contenido del propio proyecto; sin fuente oficial de Hacienda confirmada: no poner fechas ni
  «certificado»); bloque de enlaces a módulos; `areaServed` Costa Rica.
- AEO/GEO: preguntas y respuestas claras y visibles; no hace falta marcado especial.
- Verificado: build 99 páginas; Astro Check 169 errores (los previos); `/software-para-talleres-mecanicos/`
  con igual texto y etiquetas que antes de la tarea.
- HOME antes → después: 593076 → ~593200 bytes; 6359 → 6316 elementos.
- Open Graph: el usuario decidió **dejar la imagen original** (`/og/ThumnailTA.png`). No cambiarla.
- Medir en GSC 28 días después de subir al servidor.
- Respaldo previo a la tarea: `refs/backup/antes-tarea-02`.

## Cuota de Codex (pedido del usuario, 2026-11-26)
- `gpt-6.1-terra` en `high` está bien optimizado: **no hace falta cuidar su cuota**; usarlo para
  programar. Lo que la quemaba eran `sol` y `astra`.
- Si Claude usa subagentes o hace la tarea, elegir un modelo acorde. No gastar el reinicio.

## Builds y pruebas (pedido del usuario, 2026-11-26)
- **No correr `pnpm build` ni Playwright/navegador** durante el desarrollo: solo en el punto
  previo a subir commits y cambios, y cuando el usuario lo diga.
- La validación de código sí se mantiene (revisar diff, Astro Check, scripts ligeros).

## Tarea 03 SEO — hecha el 2026-11-26 (sin commit ni despliegue)
- Astro Check 169 → 0 errores (tipos corregidos en origen; sin `ts-ignore` ni `any`).
- Poppins: de 3 TTF con `font-display: block` a `@fontsource/poppins` WOFF2 + preload 400/600.
- Iconos de navegador de `DescargaApp` como SVG externos; trazos SVG unidos en
  `ErpComienzo` y `RecepcionXmlLaptop`.
- «Facturación electrónica 4.4» en el texto bajo el H1, 2 FAQ y el enlace al módulo.
- Los 12 enlaces están al final de `#preguntas-frecuentes`; destinos existentes e indexables.
- Móvil simulado (4G lento, CPU x4, sin terceros), antes → después: LCP ~4700 → 2400 ms;
  TBT 220–363 → 97 ms (varía); fuentes 540 → 126 KB; carga total menor; HTML 593196 → 538581
  bytes (gzip 106297 → 90855); elementos HTML 6316 → 5977; en navegador 7236 → 6897 al cargar
  y 8644 → 7707 tras recorrer. CLS < 0.1; INP sin conclusión (muy variable).
- Medición: scripts temporales (no están en el repo). Respaldo: `refs/backup/antes-tarea-03`.

## Tarea 04 rendimiento — hecha el 2026-11-26 (sin commit ni despliegue)
- Se crean desde `<template>`: el menú móvil (al tocar o enfocar el botón; afecta a todas las
  páginas) y la laptop de recepción XML (al acercarse a 2000 px). Sin JS la laptop no aparece.
- Elementos al cargar la HOME: 6897 → 4742. Tras recorrerla en móvil: 7707 (igual).
- Móvil simulado, antes → después en la misma sesión: LCP 2984 → 2616 ms; TBT 246 → 142 ms
  (medianas; varían mucho entre sesiones: la base había dado LCP 2400). INP sin conclusión.
- El ERP (`[data-agm]`, ~1175 elementos) no se difirió: da la altura en móvil y con movimiento
  reducido, y contiene el título accesible.
- Skill `modern-web-guidance` usada. `skills-lock.json` revisado: sin claves ni rutas locales
  (versión 1 → 2, cambian los hashes; no se comparó el contenido de cada skill).
- Facturación 4.4: el usuario confirmó el 2026-11-26 que el producto ya la emite.
- Pendiente: LCP en el límite de 2,5 s (el elemento es el párrafo del hero) y DOM del ERP.
- Respaldo previo: `refs/backup/antes-tarea-04`.

## Tarea 04 SEO comercial — hecha el 2026-11-26 (sin build, commit ni despliegue)
- Facturación duplicada (hecho por Codex, revisado): la URL antigua apunta su canonical a
  `/facturacion-electronica-para-talleres/`, sin hreflang y fuera del sitemap. Un 301 en el
  servidor sería una señal más fuerte.
- La marca solo se agrega al título si cabe en 65 caracteres; 3 artículos usan `seoTitle`.
- 33 descripciones acortadas a 160 o menos (la 34 era la página duplicada).
- Blog: 3 «guías relacionadas» por artículo. `/talleres-automotrices/` se enlaza desde
  concesionarios y franquicias. Encabezados de privacidad y términos corregidos.
- Ojo: varios archivos usan CRLF; los scripts deben conservar los finales de línea.

## Tareas 05 y 06 — Bloque 1 internacional: hecho y revisado el 2026-11-26, sin commit
- `/mx/`, `/co/`, `/pa/`, `/gt/`, `/cl/` con Title, H1, descripción, FAQ, textos propios por
  sección, schema, selector, hreflang recíproco, sitemaps (`regiones`, `blog`) y `llms.txt`.
- Factura electrónica en los 5: el usuario confirmó el 2026-11-26 que el producto **ya la
  emite** (CFDI, DIAN, DGI, FEL, SII). No declarar versiones, certificaciones, proveedores
  autorizados ni boletas. La recepción de XML de proveedores (`showXmlReception`) sigue solo
  en Costa Rica: no está confirmada en los demás países.
- Montos, placas y ciudades de las demos son ficticios (conversión aproximada).
- Planes (nunca presentar US$50 como único): Básico US$50/mes o US$500/año (1 usuario); PRO
  US$70/700 (5); Premium US$99/990 (ilimitados); Enterprise con cotización. El usuario
  confirmó que aplican en los 5 países.
- Investigación: búsquedas desde EE. UU., sin volúmenes; la terminología local es criterio
  propio. Validar con Search Console tras publicar (el usuario envía los sitemaps).
- Verificado sin build: Astro Check 0 errores; regionalización simulada sobre el HTML previo
  de Costa Rica.
- Respaldo previo: `refs/backup/antes-tarea-05`.

## Tarea 10 — Bloque 2 internacional (2026-11-30, sin build ni commit)
- `/pe/`, `/ar/`, `/ec/` y `/sv/` programadas y publicadas en el código (aprobadas solo a nivel de
  código). La lista de países ya no se repite: `findPublishedRegionByPath` en `regions.ts`
  (en `astro.config.mjs` el chunk de sitemap sigue listando los códigos).
- Confirmado por el usuario: venta en los cinco países, mismos planes en US$ con impuestos
  incluidos, **soporte siempre desde Costa Rica**; factura electrónica ya emitida en PE (SUNAT),
  AR (ARCA), EC (SRI) y SV (DTE). **España: no confirmada** (ni Verifactu): no afirmarla.
- No publicar fechas ni porcentajes de impuestos. Terminología de PE y SV: criterio propio.
- `regionalize` reemplaza «Costa Rica» en texto sin `data-no-localize`.
- **España pendiente:** dos intentos de `terra` sin entregar; las demos compartidas, el layout y
  la navegación tienen ~93 menciones de facturación en la HOME. El usuario decidió (2026-11-30)
  dejarla pendiente: no retomarla sin que lo pida ni sin resolver facturación/Verifactu.

## Mercados pendientes (no generar ni activar; fuera de sitemaps, selector y hreflang)
- **Bloque 2:** España.
- **Bloque 3:** Honduras, República Dominicana y Nicaragua.

## Diseño y correcciones — 2026-11-26 (sin build, commit ni despliegue)
- FAQ de la HOME: un solo H2 «Preguntas frecuentes» en todas, sin kicker ni intro (pedido del
  usuario). Bloque de módulos en dos grupos, sin subrayado.
- Selector (`components/i18n/LanguageSwitcher.astro`): panel anclado estilo Alegra; **país**
  (lista con scroll y banderas) separado de **idioma**; navbar, footer y menú móvil.
- Barra final: en dev y preview, `/mx` → 301 `/mx/` (`astro.config.mjs`). Producción ya lo hace.
- Skills de diseño instaladas con su **método oficial** (pedido del usuario; ignoradas por Git
  en `.claude/` y `.agents/`): Emil Kowalski (20, `npx skills add emilkowalski/skills`), Taste
  (`design-taste-frontend`) e Impeccable (`npx impeccable install`, con motor en
  `~/.impeccable/` y **hook de diseño** en `.claude/settings.local.json` y `.codex/hooks.json`;
  en Codex lo aprueba el usuario con `/hooks`). Motion: falta que el usuario ejecute
  `npx motion-ai` (es interactivo); mientras, solo copia de texto. `skills-lock.json` cambió.
- Dos errores propios corregidos: dos `class` en el FAQ (no usar spread junto a `class`) y la
  regex exponencial de `regionalize.ts`.
- Auditoría con dev server (7 HOME): canonical, hreflang, un H1, JSON-LD, sin saltos de
  encabezado, enlaces rotos ni mercados pendientes. Astro Check 0 errores.
- Precios: el usuario confirmó el 2026-11-26 que los planes **incluyen impuestos** y son
  generales para todos los países; `/precios/` no se cambia.
- **Pendiente:** confirmar si la recepción de XML de proveedores funciona fuera de Costa Rica.
- Respaldo previo: `refs/backup/antes-tarea-07`.

## Revisión previa al commit — 2026-11-26 (autorizada por el usuario)
- Build: 104 páginas. Sitemaps `regiones` (7), `blog` (26) y `pages` (57): sin duplicados,
  pendientes ni canonicals distintas.
- Auditoría original: enlaces débiles 19 → 1 (`/talleres-automotrices/`, 2); títulos,
  descripciones y saltos de encabezado → 0.
- Navegador (Chrome sin ventana): 7 HOME sin errores ni imágenes rotas; sin textos de Costa
  Rica en ejecución en los 5 países; selector probado (teclado, Escape, clic fuera, 320 px,
  cambio de país con ClientRouter).
- Corregido en la revisión: selector ilegible en menú móvil; botón del navbar que sacaba «Demo
  Gratis» de la pantalla (ahora bandera + flecha); lista cortada; columnas de módulos.
- No revisado: texto dentro de imágenes, navegadores distintos de Chrome, dispositivos reales
  ni rendimiento de las HOME nuevas. Astro Check 0 errores.
- Antes de subir a GitHub (repo público): revisar `skills-lock.json` y los archivos nuevos.

## Facturación compartida y cierre del bloque 1 — 2026-11-26
- `/facturacion-electronica-para-talleres/`: sección «Facturación electrónica por país» y el
  control tributario (prorrata, documentos de proveedores) marcado como de Costa Rica. Mismo
  título, H1, URL, canonical y hreflang. La imagen de prorrata conserva datos de Costa Rica.
- Barra final: además del 301 de dev, `MainLayout` corrige `/mx` → `/mx/` en el navegador
  según la canonical (`astro preview` no aplica el redireccionamiento del plugin).
- Probado: `/mx` `/co` `/pa` `/gt` `/cl` → Precios (mensual, anual, atrás), móvil, demos de
  `/mx/` en escritorio y móvil, XML solo en Costa Rica, facturación a 320 px. Build 104
  páginas, Astro Check 0 errores, 90 URL en sitemaps.
- Hook de Impeccable: 9 avisos de origen desconocido sin tocar (bordes en `ErpModulos`, fuente
  Geist en `Hero`, degradado en `Navbar`, otros en `DescargaApp` y legales). Revisión aparte.
- Visto a 320 px: el botón del menú se ve estrecho (no se comprobó si es anterior).
- `dist/` quedó compilado para subir (no está en Git).


## Bloque 09.2 GEO/AEO — hecho el 2026-11-30 (sin build, commit ni despliegue)
- `src/utils/structuredData.ts`: nodo DesignSoft, planes (única fuente del schema; si cambian
  precios, actualizar también página de precios, FAQ de HOME, `markets.ts` y `llms.txt`) y
  normalización central de `SoftwareApplication` (provider, creator, `@id`, sin `Offer` vacíos).
- Footer: «Desarrollado por DesignSoft» (https://designsoftcr.com/), pedido del usuario. Las
  páginas legales siguen reemplazando el nombre de la empresa; no se tocaron.
- FAQ de `/` y `/en/`: precios e integraciones. Corregido: contabilidad, RR. HH. y tienda en
  línea son costo extra en Básico, PRO y Premium; incluidos en Enterprise.
- `llms.txt`: empresa, respuestas directas, planes, integraciones y mercados.
  `/register/llms.txt` quedó como resumen público.
- `robots.txt` sin cambios: en producción, `/`, `robots.txt`, `llms.txt` y `/precios/` dieron
  200 con user-agents simulados de IA y buscadores (no prueba bloqueos por IP).
- Verificado: Astro Check 0 errores; JSON-LD en 7 páginas con servidor local.
- Respaldo previo: `refs/backup/antes-tarea-09-2`.

## Validación final acumulada — 2026-11-30 (autorizada; sin commit ni despliegue)
- Módulos (confirmado por el usuario): RR. HH., contabilidad, tienda en línea y marcadas son
  aparte, con costo extra en Básico, PRO y Premium; Enterprise los incluye. Actualizado en
  tarjetas y tabla de precios (es/en), FAQ de `/` y `/en/` y `llms.txt`. Precio del extra: no publicado.
- Astro Check 0 errores; build 104 páginas. Sitemaps 90 URL sin duplicadas ni canonicals
  distintas. Sin recursos ni anclas rotas, hreflang recíproco, JSON-LD válido.
- Navegador (vista previa): precios es/en, 7 HOME, motos, mecánicos, calculadora y descargas.
  No probado: envío de formularios, checkout, dispositivos reales, otros navegadores ni rendimiento.
- FAQ del blog (corregido, aprobado por el usuario): `FAQPage` se genera desde la sección
  visible «Preguntas frecuentes» / «Frequently asked questions» (`src/utils/visibleFaqs.ts`,
  preguntas en `###`). 18 artículos, 88 preguntas y respuestas coinciden con la página; los 6
  sin sección no declaran `FAQPage`. El campo `faqs` del frontmatter ya no se usa.
- Menores: `/en/404/` enlaza a `/404/` (no existe como carpeta). Git guarda
  `src/assets/images/Hero/` y los imports usan `hero/`: fallaría en un sistema que distinga mayúsculas.
- `dist/` quedó compilado con estos cambios.
