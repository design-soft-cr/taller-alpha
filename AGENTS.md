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

## Contexto del proyecto

- Taller Alpha es un sitio multipágina Astro estático con blog; `https://talleralpha.com` es la URL pública. Se usa `pnpm` y el despliegue es manual: no desplegar automáticamente.
- El kit de trabajo está en `.claude 3/`: sus reglas, comandos, agentes y skills no se cargan automáticamente. Leer los archivos aplicables; cuando el kit diga `.claude/`, usar `.claude 3/` para ese kit. Respetar las excepciones documentadas en `CLAUDE.md`.
- El layout y SEO comunes están en `src/layouts/MainLayout.astro`; secciones en `src/components/`, textos en `src/i18n/` y utilidades en `src/utils/`. No reorganizar ni duplicar componentes.
- No leer ni copiar valores de `.env`, instalar paquetes, hacer commit, push o publicar sin autorización. GSC y Bing son solo de consulta; no enviar sitemaps ni solicitar indexación sin autorización.
- Conservar el diseño, animaciones, URLs y la imagen OG original `/og/ThumnailTA.png`. No recrear `/software-para-talleres-automotrices/`. Proteger el reparto SEO entre HOME y la landing de talleres mecánicos.
- La HOME `/` es Costa Rica y `/en/` permanece en inglés. La plantilla compartida está en `src/components/home/HomePage.astro`; los mercados y su estado en `src/i18n/regions.ts`; las rutas en `src/pages/[region]/index.astro`. No incluir mercados no publicados en selector, hreflang ni sitemap; validar disponibilidad y contenido antes de publicar. No inventar compatibilidad fiscal ni funciones.
- Antecedentes y decisiones completas de las tareas 02 y 03 SEO y 04 de rendimiento están en `CLAUDE.md`; conservarlos y no modificar ese archivo durante este encargo. El menú móvil se carga desde un `template` y debe mantenerse rastreable la navegación comercial en el HTML inicial.
- Tarea 04 SEO comercial, avance 2026-11-26: `/facturacion-electronica-para-talleres/` es la canónica de la página duplicada de facturación; se conserva la URL anterior, se excluye del sitemap y se actualizan referencias internas conocidas. La navegación comercial de escritorio existe en el HTML inicial. Pendiente localizar los listados originales de 19 páginas, 25 títulos y 34 descripciones, completar sus correcciones, revisar huérfanas y validar HTML y sitemap generado. La internacionalización sigue pendiente y los mercados aún no están publicados.
- Actualización posterior (Claude, 2026-11-26): Tarea 04 SEO comercial y bloque 1 internacional (mx, co, pa, gt, cl) programados; falta build y revisión antes de publicar. Bloques 2 y 3 siguen sin publicar. Detalle en `CLAUDE.md`.
- MCP del proyecto: Astro Docs y Playwright; GSC y Bing para consultas. Context7 no estaba configurado en el perfil; verificar disponibilidad antes de usarlo. No divulgar configuraciones ni credenciales.

## Codex como orquestador temporal

Esta sección se activa únicamente cuando el usuario indique «Eres el orquestador» y no altera el flujo original de Claude.

- Codex asume planificación, delegación, supervisión y validación. Al iniciar cada tarea indicar el comando del proyecto aplicado y los agentes participantes; adaptar comandos, skills y MCP existentes a las herramientas disponibles.
- Comprobar modelos, agentes y esfuerzos disponibles en la versión instalada antes de elegirlos. Usar `terra` u otro modelo compatible con esfuerzo `xhigh` para orquestación cuando la complejidad lo justifique; `terra` para programación y correcciones; modelos ligeros para exploración, documentación y tareas sencillas. Reservar modelos superiores para problemas que lo requieran y evitar consultas o delegaciones repetitivas.
- Ejecutar un solo proceso pesado a la vez. No ejecutar builds, Astro Check completo, Playwright ni pruebas pesadas hasta autorización expresa; acumular esas validaciones para una ejecución conjunta. Durante la implementación hacer solo comprobaciones ligeras.
- Seguir el orden y los bloques solicitados, registrar avances y pendientes aquí y reportar al terminar cada bloque comando, agentes y modelos, cambios, archivos y validaciones pendientes. No modificar archivos ni configuración de Claude.
