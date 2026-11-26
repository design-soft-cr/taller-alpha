import commonEs from "@i18n/common/es";

/**
 * ESTRUCTURA de la navegación: qué enlaces hay y en qué orden.
 *
 * Las etiquetas visibles NO están aquí: viven en `@i18n/common` indexadas por
 * `href` (enlaces) o por `id` (menús y grupos). Así el árbol de navegación se
 * mantiene en un solo sitio y traducirlo no implica duplicar la estructura.
 */

/**
 * Sólo se admiten hrefs que tengan etiqueta en `common/es.ts`. Añadir un
 * enlace sin traducirlo es un error de compilación, no un hueco en blanco.
 */
export type NavHref = keyof (typeof commonEs)["nav"]["links"];

export interface NavigationLink {
  href: NavHref;
}

export interface NavigationGroup {
  id: NavigationGroupId;
  links: NavigationLink[];
}

export type NavigationMenuId = "modules" | "solutions";
export type NavigationGroupId =
  | "operation"
  | "salesControl"
  | "management"
  | "vehicles"
  | "specialized"
  | "partsSales";

export interface NavigationMenu {
  id: NavigationMenuId;
  promoHref: string;
  promoImage: "modules" | "solutions";
  groups: NavigationGroup[];
}

export const primaryLinks: NavigationLink[] = [
  { href: "/blog/" },
  { href: "/precios/" },
  { href: "/ayuda/" },
  { href: "/contacto/" }
];

export const demoUrl = "https://demo.talleralpha.com/";
export const whatsappNumber = "50664387319";

/** Mensajes por defecto (español). Las páginas traducidas usan `@i18n/common`. */
export const whatsappMessage = commonEs.actions.salesMessage;
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
export const demoWhatsappMessage = commonEs.actions.demoMessage;
export const demoWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(demoWhatsappMessage)}`;

export const youtubePlaylistUrl =
  "https://youtube.com/playlist?list=PLRWZ0MKyqGrfxIxt7mQSwg9XbjKEDns14&si=E5AodR_dP4t4zHs6";

export const navbarMenus: NavigationMenu[] = [
  {
    id: "modules",
    promoHref: "/",
    promoImage: "modules",
    groups: [
      {
        id: "operation",
        links: [
          { href: "/software-enderezado-pintura/" },
          { href: "/software-para-recepcion-vehicular/" },
          { href: "/modulo-kanban-para-talleres/" },
          { href: "/taller-alpha-ia/" }
        ]
      },
      {
        id: "salesControl",
        links: [
          { href: "/facturacion-electronica-para-talleres/" },
          { href: "/punto-venta-talleres-mecanicos/" },
          { href: "/sistema-de-inventario-para-talleres/" },
          { href: "/sistema-de-reportes-para-talleres-mecanicos/" }
        ]
      },
      {
        id: "management",
        links: [
          { href: "/software-gestion-taller/" },
          { href: "/crm-para-talleres/" },
          { href: "/software-contable-para-talleres/" },
          { href: "/sistema-de-recursos-humanos-para-talleres/" },
          { href: "/control-de-asistencia/" }
        ]
      }
    ]
  },
  {
    id: "solutions",
    promoHref: "/precios/",
    promoImage: "solutions",
    groups: [
      {
        id: "vehicles",
        links: [
          { href: "/sistema-para-talleres-de-motos/" },
          { href: "/software-taller-camiones/" },
          { href: "/concesionarios/" },
          { href: "/software-para-talleres-mecanicos/" },
          { href: "/software-para-talleres-de-reparacion/" }
        ]
      },
      {
        id: "specialized",
        links: [
          { href: "/software-taller-llantas/" },
          { href: "/sistema-y-app-para-lubricentros/" },
          { href: "/auto-lavado/" }
        ]
      },
      {
        id: "partsSales",
        links: [
          { href: "/tienda-en-linea/" },
          { href: "/tienda-de-repuestos/" },
          { href: "/franquicias/" }
        ]
      }
    ]
  }
];
