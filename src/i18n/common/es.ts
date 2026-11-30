import type { Translation } from "../index";

/**
 * Textos GLOBALES: los que aparecen en varias páginas.
 * Header, footer, menú, selector de idioma, WhatsApp y botones reutilizados.
 *
 * Nada específico de una sola página vive aquí: eso va en su propio
 * namespace (`@i18n/home`, `@i18n/pricing`, ...).
 *
 * Este archivo define la ESTRUCTURA que deben cumplir los demás idiomas.
 */
const es = {
  language: {
    footerAction: "Español · Costa Rica",
    close: "Cerrar",
    selectorLabel: "Elige tu idioma",
    loading: "Cambiando a inglés"
  },

  whatsapp: {
    message: "Hola, vengo del sitio web de Taller Alpha y quiero información sobre el software.",
    ariaLabel: "Contactar a Taller Alpha por WhatsApp",
    analyticsLabel: "WhatsApp flotante"
  },

  /** Botones y llamadas a la acción que se repiten en todo el sitio. */
  actions: {
    demo: "Demo Gratis",
    demoAria: "Ir a Demo Gratis de Taller Alpha",
    sales: "Consultas",
    salesAria: "Hacer consultas por WhatsApp",
    contact: "Contacto",
    requestDemo: "Solicitar demostración",
    requestDemoAria: "Solicitar una demostración de Taller Alpha por WhatsApp",
    salesMessage: "Hola, vengo del sitio web de Taller Alpha y quiero información sobre el software.",
    demoMessage:
      "Hola, vengo de la página de software para talleres mecánicos y quiero solicitar una demostración de Taller Alpha."
  },

  nav: {
    navAria: "Principal",
    homeAria: "Ir al inicio de Taller Alpha",
    subtitle: "Software automotriz",
    home: "Inicio",
    openMenu: "Abrir menú principal",
    closeMenu: "Cerrar menú principal",

    /** Menús desplegables, identificados por su `id` en `layout/navbar.ts`. */
    menus: {
      modules: {
        label: "Módulos",
        promoTitle: "Software para taller automotriz todo en uno",
        promoDescription:
          "Recepción vehicular, Kanban, facturación, inventario, reportes y más en un solo sistema."
      },
      solutions: {
        label: "Soluciones",
        promoTitle: "Soluciones para talleres y repuesteras",
        promoDescription:
          "Talleres automotrices, motos, lubricentros, autolavados, concesionarios y más."
      }
    },

    /** Títulos de grupo dentro de cada menú, por `id`. */
    groups: {
      operation: "Operación",
      salesControl: "Ventas y Control",
      management: "Gestión",
      vehicles: "Vehículos y Motos",
      specialized: "Especializados",
      partsSales: "Ventas y Repuestos"
    },

    /**
     * Etiquetas de enlace indexadas por `href`.
     * El href es una clave estable: si cambia el texto español no se rompe
     * la traducción (a diferencia de indexar por el propio texto).
     */
    links: {
      "/blog/": "Blog",
      "/precios/": "Precios",
      "/ayuda/": "Ayuda",
      "/contacto/": "Contacto",
      "/software-enderezado-pintura/": "Enderezado y Pintura",
      "/software-para-recepcion-vehicular/": "Recepción Vehicular",
      "/modulo-kanban-para-talleres/": "Tablero Kanban",
      "/taller-alpha-ia/": "Inteligencia Artificial",
      "/facturacion-electronica-para-talleres/": "Sistema de Facturación",
      "/punto-venta-talleres-mecanicos/": "Punto de Venta",
      "/sistema-de-inventario-para-talleres/": "Sistema de Inventario",
      "/sistema-de-reportes-para-talleres-mecanicos/": "Sistema de Reportes",
      "/software-gestion-taller/": "Gestión del Taller",
      "/crm-para-talleres/": "Módulo CRM",
      "/software-contable-para-talleres/": "Software Contable",
      "/sistema-de-recursos-humanos-para-talleres/": "Recursos Humanos",
      "/control-de-asistencia/": "Control de Asistencia",
      "/sistema-para-talleres-de-motos/": "Software para Taller de Motos",
      "/software-taller-camiones/": "Software para Taller de Camiones",
      "/concesionarios/": "Software para Concesionarios",
      "/software-para-talleres-mecanicos/": "Software para Taller Mecánico",
      "/software-para-talleres-de-reparacion/": "Software para Talleres de Reparación",
      "/software-taller-llantas/": "Software para Taller de Llantas",
      "/sistema-y-app-para-lubricentros/": "Sistema y App para Lubricentros",
      "/auto-lavado/": "Software para Autolavados",
      "/tienda-en-linea/": "Tienda en Línea",
      "/tienda-de-repuestos/": "Tienda de Repuestos",
      "/franquicias/": "Franquicias de Repuestos"
    }
  },

  footer: {
    homeAria: "Ir al inicio de Taller Alpha",
    logoAlt: "Logo de Taller Alpha",
    product: "Software para taller automotriz",
    description:
      "Taller Alpha ayuda a los talleres a ordenar su operación con recepción vehicular, inventario, facturación, Kanban y reportes desde un solo sistema.",
    navigation: "Navegación",
    solutions: "Soluciones",
    access: "Acceso",
    download: "Descarga la App",
    appTitle: "Lleva Taller Alpha contigo",
    appDescription:
      "Gestiona tu taller desde la web o tu smartphone, con todo sincronizado en tiempo real.",
    googlePlayAlt: "Disponible en Google Play",
    appStoreAlt: "Descargar en App Store",
    rights: "Todos los derechos reservados.",
    developedBy: "Desarrollado por",
    management: "Software de gestión para talleres.",

    /** Etiquetas de enlace del footer, indexadas por `href`. */
    links: {
      "/": "Inicio",
      "/blog/": "Blog",
      "/precios/": "Precios",
      "/ayuda/": "Ayuda",
      "/contacto/": "Contacto",
      "/software-para-talleres-mecanicos/": "Software para Taller Mecánico",
      "/software-enderezado-pintura/": "Enderezado y Pintura",
      "/software-para-recepcion-vehicular/": "Recepción Vehicular",
      "/modulo-kanban-para-talleres/": "Tablero Kanban",
      "/facturacion-electronica-para-talleres/": "Sistema de Facturación",
      "/sistema-de-inventario-para-talleres/": "Sistema de Inventario",
      "/sistema-de-reportes-para-talleres-mecanicos/": "Sistema de Reportes",
      "/software-contable-para-talleres/": "Software Contable",
      "/sistema-de-recursos-humanos-para-talleres/": "Recursos Humanos",
      "/sistema-para-talleres-de-motos/": "Talleres de Motos",
      "/concesionarios/": "Concesionarios",
      "/sistema-y-app-para-lubricentros/": "Lubricentros",
      "/auto-lavado/": "Autolavado",
      "/tienda-en-linea/": "Tienda en Línea",
      "/tienda-de-repuestos/": "Tienda de Repuestos",
      "/franquicias/": "Franquicias de Repuestos",
      "/terminos-condiciones/": "Términos y Condiciones",
      "/data-safety.html": "Eliminar cuenta",
      "/politicas-de-privacidad/": "Políticas de Privacidad"
    }
  }
} as const;

/** Forma que debe cumplir cualquier traducción de este namespace. */
export type CommonCopy = Translation<typeof es>;

export default es;
