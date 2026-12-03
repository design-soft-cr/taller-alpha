import type { Translation } from "../index";

const es = {
  profile: { business: "Taller Mecánico", subject: "vehículo", plural: "vehículos", description: "Conecta diagnósticos, órdenes, técnicos, clientes, repuestos, facturación y reportes en una sola operación.", features: ["Órdenes digitales", "Técnicos y repuestos", "Facturación y reportes"] },
  mechanicExtras: {
    value: {
      eyebrow: "Una plataforma para el trabajo completo",
      titlePrefix: "Tu taller ",
      titleAccent: "conectado",
      description: "Taller Alpha es un sistema para taller mecánico que conecta la recepción del vehículo, las órdenes de trabajo y la administración, para dar seguimiento a cada reparación.",
      benefits: [
        { number: "01", title: "Cada orden conserva su contexto", text: "Recepción, diagnóstico, presupuesto, responsables, repuestos y cobro permanecen conectados durante todo el trabajo.", href: "/software-para-recepcion-vehicular/", linkLabel: "Explorar recepción vehicular" },
        { number: "02", title: "El equipo sabe qué debe continuar", text: "Los estados y responsables permiten seguir cada reparación sin reconstruir el proceso desde mensajes o papel.", href: "/modulo-kanban-para-talleres/", linkLabel: "Explorar tablero Kanban" },
        { number: "03", title: "La administración puede medir", text: "Inventario, facturación, productividad y reportes convierten la actividad diaria en información para decidir.", href: "/sistema-de-reportes-para-talleres-mecanicos/", linkLabel: "Explorar reportes" }
      ]
    },
    faq: {
      eyebrow: "Preguntas frecuentes", titlePrefix: "Software para ", titleAccent: "taller mecánico", description: "Respuestas sobre el sistema, sus procesos y la forma de conocer Taller Alpha antes de implementarlo.", relatedLabel: "También puede interesarte", relatedAria: "Contenido relacionado con software para talleres mecánicos", links: [{ href: "/blog/mejor-software-taller-mecanico/", label: "Cómo elegir software para un taller" }, { href: "/software-gestion-taller/", label: "Software de gestión para talleres" }]
    },
    socialProof: {
      lead: "Más de",
      workshops: "5.000 talleres",
      connector: "en",
      countries: "Latinoamérica",
      suffix: "ya trabajan con Taller Alpha",
      ariaLabel: "Talleres que ya trabajan con Taller Alpha"
    },
    cta: {
      eyebrow: "Demostración para tu operación", titlePrefix: "Conoce ", titleAccent: "Taller Alpha", description: "Revisa cómo conectar recepción, órdenes, técnicos, repuestos, facturación y reportes según el flujo de tu taller mecánico.", button: "Solicitar demostración", buttonAria: "Solicitar una demostración de Taller Alpha por WhatsApp", pricing: "Ver planes y precios"
    }
  },
} as const;

export type MecanicosCopy = Translation<typeof es>;

export const automotiveSoftwareLink = {
  intro: "Para explorar todos los módulos de la plataforma, conoce el",
  label: "software para taller automotriz"
};

export default es;
