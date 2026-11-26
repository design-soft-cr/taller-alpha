// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const excludedFromSitemap = new Set([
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

// https://astro.build/config
export default defineConfig({
  site: 'https://talleralpha.com',
  i18n: {
    locales: [
      { path: 'es', codes: ['es', 'es-CR'] },
      { path: 'en', codes: ['en', 'en-US'] }
    ],
    defaultLocale: 'es',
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
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.has(new URL(page).pathname)
    })
  ]
});
