// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const excludedFromSitemap = new Set([
  '/sistema-de-facturacion-para-talleres-mecanicos/',
  '/sistema-de-facturacion-para-talleres-mecanicos',
  '/software-para-talleres-automotrices/',
  '/software-para-talleres-automotrices',
  '/404/',
  '/blackfriday/',
  '/checkout/',
  '/checkout',
  '/gracias/',
  '/navidad/',
  '/oferta/',
  '/prueba/',
  '/en/404/',
  '/en/blackfriday/',
  '/en/checkout/',
  '/en/checkout',
  '/en/christmas/',
  '/en/offer/',
  '/en/thanks/'
]);

// Solo lo que usa el redireccionamiento: `vite` no es una dependencia directa.
/**
 * @typedef {{ url?: string, method?: string }} HttpRequest
 * @typedef {{ writeHead: (status: number, headers: Record<string, string>) => unknown, end: () => unknown }} HttpResponse
 * @typedef {{ middlewares: { use: (handler: (req: HttpRequest, res: HttpResponse, next: () => void) => void) => unknown } }} HttpServer
 */

/**
 * Desarrollo y vista previa: `/mx` redirige a `/mx/` con 301. En producción lo
 * hace el servidor web al resolver la carpeta.
 */
function trailingSlashRedirect() {
  /** @param {HttpRequest} req @param {HttpResponse} res @param {() => void} next */
  const redirect = (req, res, next) => {
    const [pathname, query] = (req.url ?? '/').split('?');
    const isPage = (req.method === 'GET' || req.method === 'HEAD')
      && !pathname.endsWith('/')
      && !pathname.startsWith('//')
      && !/^\/(?:@|_|node_modules\/|src\/|api\/)/.test(pathname)
      && !pathname.slice(pathname.lastIndexOf('/') + 1).includes('.');
    if (!isPage) return next();
    res.writeHead(301, { Location: `${pathname}/${query ? `?${query}` : ''}` });
    res.end();
  };
  return {
    name: 'ta-trailing-slash',
    /** @param {HttpServer} server */
    configureServer(server) { server.middlewares.use(redirect); },
    /** @param {HttpServer} server */
    configurePreviewServer(server) { server.middlewares.use(redirect); }
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://talleralpha.com',
  i18n: {
    locales: [
      { path: 'es-cr', codes: ['es', 'es-CR'] },
      { path: 'en', codes: ['en', 'en-US'] }
    ],
    defaultLocale: 'es-cr',
    routing: {
      prefixDefaultLocale: false
    }
  },
  redirects: {
    '/software-para-talleres-automotrices/': { status: 301, destination: '/software-para-talleres-mecanicos/' },
    '/sistema-para-taller-de-motos': '/sistema-para-talleres-de-motos/',
    '/taller-enderezado-pintura': '/software-enderezado-pintura/',
    '/sistema-de-ordenes-digitales-para-talleres': '/'
  },
  vite: {
    plugins: [tailwindcss(), trailingSlashRedirect()]
  },

  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.has(new URL(page).pathname),
      chunks: {
        regiones: (item) => /^\/(?:en|mx|co|pa|gt|cl|pe|ar|ec|sv)?\/?$/.test(new URL(item.url).pathname) ? item : undefined,
        blog: (item) => /^\/(?:en\/)?blog(?:\/|$)/.test(new URL(item.url).pathname) ? item : undefined
      }
    })
  ]
});
