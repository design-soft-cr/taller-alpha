import type commonEs from "@i18n/common/es";

/**
 * ESTRUCTURA del footer. Las etiquetas visibles viven en `@i18n/common`,
 * indexadas por `href`.
 *
 * `FooterHref` se deriva del diccionario español: si añades un enlace aquí sin
 * darle etiqueta en `common/es.ts` y `common/en.ts`, el build falla en vez de
 * pintar un enlace vacío.
 */
export type FooterHref = keyof (typeof commonEs)["footer"]["links"];

export interface NavigationLink {
  href: FooterHref;
}

export interface NavigationGroup {
  id: string;
  links: NavigationLink[];
}

export const spanishIntegrationLink = { href: "/integraciones/", label: "Integraciones" } as const;

/** Enlaces legales del pie. */
export const primaryLinks: NavigationLink[] = [
  { href: "/terminos-condiciones/" },
  { href: "/data-safety.html" },
  { href: "/politicas-de-privacidad/" }
];

/**
 * Bloques de soluciones. Hoy el footer renderiza sólo los primeros cuatro
 * enlaces en la columna "Soluciones"; el resto queda listo para ampliarla.
 */
export const footerGroups: NavigationGroup[] = [
  {
    id: "operations",
    links: [
      { href: "/software-enderezado-pintura/" },
      { href: "/software-para-recepcion-vehicular/" },
      { href: "/modulo-kanban-para-talleres/" }
    ]
  },
  {
    id: "administration",
    links: [
      { href: "/facturacion-electronica-para-talleres/" },
      { href: "/sistema-de-inventario-para-talleres/" },
      { href: "/sistema-de-reportes-para-talleres-mecanicos/" },
      { href: "/software-contable-para-talleres/" },
      { href: "/sistema-de-recursos-humanos-para-talleres/" }
    ]
  },
  {
    id: "vehicles",
    links: [
      { href: "/sistema-para-talleres-de-motos/" },
      { href: "/concesionarios/" },
      { href: "/software-para-talleres-mecanicos/" }
    ]
  },
  {
    id: "specialized",
    links: [{ href: "/sistema-y-app-para-lubricentros/" }, { href: "/auto-lavado/" }]
  },
  {
    id: "partsSales",
    links: [
      { href: "/tienda-en-linea/" },
      { href: "/tienda-de-repuestos/" },
      { href: "/franquicias/" }
    ]
  }
];

/**
 * Enlaces rápidos de navegación del pie.
 *
 * La Demo y Consultas ya no están aquí: el footer las construye en su columna
 * "Acceso" a partir de `common.actions`, así que estaban duplicadas.
 */
export const footerQuickLinks: NavigationLink[] = [
  { href: "/" },
  { href: "/blog/" },
  { href: "/precios/" },
  { href: "/ayuda/" },
  { href: "/contacto/" },
  { href: "/software-para-talleres-mecanicos/" }
];
