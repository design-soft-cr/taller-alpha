import type { Translation } from "../index";

/**
 * Textos de la interfaz del blog: índice, buscador y cronografía del artículo.
 * El contenido de cada entrada NO está aquí: vive en `src/content/blog/es/`.
 */
const es = {
  seo: {
    title: "Blog para Talleres Automotrices | Taller Alpha",
    description:
      "Guías y recursos prácticos sobre gestión de talleres automotrices, inventario, servicio al cliente, facturación, productividad e inteligencia artificial.",
    keywords:
      "blog para talleres mecánicos, gestión de talleres automotrices, órdenes de trabajo, inventario de repuestos, software para taller mecánico",
    ogImageAlt: "Blog de Taller Alpha para talleres automotrices",
    collectionName: "Blog de Taller Alpha",
    collectionDescription:
      "Guías, ideas y recursos prácticos para administrar talleres automotrices, mejorar la operación y aprovechar la tecnología.",
    aboutName: "Gestión de talleres automotrices"
  },

  index: {
    heroTitle: "Blog de Taller Alpha",
    heroSubtitle:
      "Ideas y guías prácticas para mejorar la operación de tu taller con tecnología, datos y procesos más claros.",
    kicker: "Centro de conocimiento",
    heading: "Lo último del blog",
    postsLabel: "Publicaciones",
    countSingular: "artículo",
    countPlural: "artículos",
    searchLabel: "Buscar artículos",
    searchPlaceholder: "Busca por tema, función o pregunta",
    clearSearch: "Limpiar búsqueda",
    emptyHint: "Prueba una frase más corta o usa términos como IA, inventario o facturación.",
    emptyResults: "No encontramos artículos con esas palabras",
    breadcrumbHome: "Inicio",
    breadcrumbBlog: "Blog",
    readMore: "Leer artículo"
  },

  article: {
    tocLabel: "En esta guía",
    relatedTitle: "Guías relacionadas",
    tocAria: "Contenido del artículo",
    backToBlog: "Volver al blog",
    whatsappSupport: "Atención por WhatsApp",
    ctaTitle: "Mira Taller Alpha funcionando en tu propio flujo",
    ctaDescription: "Conversemos sobre tu operación y revisa cómo gestionar una orden real, desde la recepción hasta la facturación.",
    ctaButton: "Solicitar demostración",
    whatsappMessage:
      "Hola, vengo del blog de Taller Alpha y quiero solicitar una demostración del software.",
    publishedLabel: "Publicado",
    updatedLabel: "Actualizado"
  },

  /** Etiqueta larga de fecha; el locale de `Intl` va aparte. */
  dateLocale: "es-CR"
} as const;

export type BlogCopy = Translation<typeof es>;

export default es;
