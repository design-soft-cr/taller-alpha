import type { CommonCopy } from "./es";

/**
 * Traducción inglesa del namespace `common`.
 *
 * El tipo `CommonCopy` viene del diccionario español: si falta una clave o
 * sobra, `astro check` falla. Antes, una clave ausente devolvía español
 * silenciosamente en producción.
 */
const en: CommonCopy = {
  language: {
    footerAction: "English · United States",
    close: "Close",
    selectorLabel: "Choose your language",
    loading: "Switching to Spanish"
  },

  whatsapp: {
    message:
      "Hi, I found Taller Alpha through your website and would like more information about the software.",
    ariaLabel: "Contact Taller Alpha on WhatsApp",
    analyticsLabel: "Floating WhatsApp button"
  },

  actions: {
    demo: "Free Demo",
    demoAria: "Open the Taller Alpha free demo",
    sales: "Contact Sales",
    salesAria: "Contact Taller Alpha sales on WhatsApp",
    contact: "Contact",
    requestDemo: "Request a demo",
    requestDemoAria: "Request a Taller Alpha demo on WhatsApp",
    salesMessage:
      "Hi, I found Taller Alpha through your website and would like more information about the software.",
    demoMessage:
      "Hi, I found Taller Alpha through your auto repair shop software page and would like to request a demo."
  },

  nav: {
    navAria: "Main navigation",
    homeAria: "Go to Taller Alpha home",
    subtitle: "Auto repair shop software",
    home: "Home",
    openMenu: "Open main menu",
    closeMenu: "Close main menu",

    menus: {
      modules: {
        label: "Modules",
        promoTitle: "All-in-one auto repair shop software",
        promoDescription:
          "Vehicle check-in, Kanban, invoicing, inventory, reports, and more in a single system."
      },
      solutions: {
        label: "Solutions",
        promoTitle: "Solutions for repair shops and auto parts stores",
        promoDescription:
          "Auto repair shops, motorcycle shops, quick-lube centers, car washes, dealerships, and more."
      }
    },

    groups: {
      operation: "Operations",
      salesControl: "Sales & Control",
      management: "Management",
      vehicles: "Cars & Motorcycles",
      specialized: "Specialized Shops",
      partsSales: "Sales & Parts"
    },

    links: {
      "/blog/": "Blog",
      "/precios/": "Pricing",
      "/ayuda/": "Help",
      "/contacto/": "Contact",
      "/software-enderezado-pintura/": "Collision & Body Shop",
      "/software-para-recepcion-vehicular/": "Vehicle Check-In",
      "/modulo-kanban-para-talleres/": "Kanban Board",
      "/taller-alpha-ia/": "Artificial Intelligence",
      "/facturacion-electronica-para-talleres/": "Invoicing System",
      "/punto-venta-talleres-mecanicos/": "Point of Sale",
      "/sistema-de-inventario-para-talleres/": "Inventory System",
      "/sistema-de-reportes-para-talleres-mecanicos/": "Reporting System",
      "/software-gestion-taller/": "Shop Management Software",
      "/crm-para-talleres/": "CRM for Auto Shops",
      "/software-contable-para-talleres/": "Accounting Software",
      "/sistema-de-recursos-humanos-para-talleres/": "HR Software",
      "/control-de-asistencia/": "Time & Attendance",
      "/sistema-para-talleres-de-motos/": "Motorcycle Shop Software",
      "/software-taller-camiones/": "Truck Repair Shop Software",
      "/concesionarios/": "Dealership Software",
      "/software-para-talleres-mecanicos/": "Auto Repair Shop Software",
      "/software-para-talleres-de-reparacion/": "Repair Shop Software",
      "/software-taller-llantas/": "Tire Shop Software",
      "/sistema-y-app-para-lubricentros/": "Oil Change Shop Software & App",
      "/auto-lavado/": "Car Wash Software",
      "/tienda-en-linea/": "Online Store",
      "/tienda-de-repuestos/": "Auto Parts Store",
      "/franquicias/": "Auto Parts Franchises"
    }
  },

  footer: {
    homeAria: "Go to Taller Alpha home",
    logoAlt: "Taller Alpha logo",
    product: "Auto repair shop software",
    description:
      "Taller Alpha helps repair shops organize vehicle check-in, inventory, invoicing, Kanban workflows, and reporting in one system.",
    navigation: "Navigation",
    solutions: "Solutions",
    access: "Access",
    download: "Download the App",
    appTitle: "Take Taller Alpha with you",
    appDescription:
      "Manage your repair shop from the web or your smartphone, with everything synced in real time.",
    googlePlayAlt: "Get it on Google Play",
    appStoreAlt: "Download on the App Store",
    rights: "All rights reserved.",
    developedBy: "Developed by",
    management: "Management software for repair shops.",

    links: {
      "/": "Home",
      "/blog/": "Blog",
      "/precios/": "Pricing",
      "/ayuda/": "Help",
      "/contacto/": "Contact",
      "/software-para-talleres-mecanicos/": "Auto Repair Shop Software",
      "/software-enderezado-pintura/": "Collision & Body Shop",
      "/software-para-recepcion-vehicular/": "Vehicle Check-In",
      "/modulo-kanban-para-talleres/": "Kanban Board",
      "/facturacion-electronica-para-talleres/": "Invoicing System",
      "/sistema-de-inventario-para-talleres/": "Inventory System",
      "/sistema-de-reportes-para-talleres-mecanicos/": "Reporting System",
      "/software-contable-para-talleres/": "Accounting Software",
      "/sistema-de-recursos-humanos-para-talleres/": "Human Resources",
      "/sistema-para-talleres-de-motos/": "Motorcycle Shops",
      "/concesionarios/": "Dealerships",
      "/sistema-y-app-para-lubricentros/": "Oil Change Shops",
      "/auto-lavado/": "Car Wash",
      "/tienda-en-linea/": "Online Store",
      "/tienda-de-repuestos/": "Auto Parts Store",
      "/franquicias/": "Auto Parts Franchises",
      "/terminos-condiciones/": "Terms & Conditions",
      "/data-safety.html": "Delete Account",
      "/politicas-de-privacidad/": "Privacy Policy"
    }
  }
};

export default en;
