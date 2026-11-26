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
    latam: {
      eyebrow: "Gestión para talleres en Latinoamérica",
      titlePrefix: "Talleres mecánicos ",
      titleAccent: "en Latinoamérica",
      description: "Taller Alpha conecta recepción, órdenes de trabajo, inventario y facturación para talleres mecánicos en Latinoamérica.",
      featureLabel: "Funciones destacadas para",
      note: "La disponibilidad de facturación electrónica, condiciones comerciales y canales de soporte puede variar por país. El equipo de Taller Alpha confirma el alcance durante la demostración.",
      countries: [
        { flagAlt: "Bandera de México", name: "México", label: "Operación conectada", text: "Gestiona talleres mecánicos con órdenes, inventario, clientes y seguimiento desde una sola plataforma.", features: ["Órdenes", "Inventario"] },
        { flagAlt: "Bandera de Chile", name: "Chile", label: "Control del proceso", text: "Organiza el sistema de trabajo del taller con recepción, responsables, estados, repuestos y reportes conectados.", features: ["Recepción", "Estados"] },
        { flagAlt: "Bandera de Argentina", name: "Argentina", label: "Gestión centralizada", text: "Centraliza la gestión del taller, desde el ingreso del vehículo y el presupuesto hasta el cobro y el historial.", features: ["Presupuestos", "Historial"] },
        { flagAlt: "Bandera de Colombia", name: "Colombia", label: "Trazabilidad completa", text: "Controla la operación del taller mecánico con trazabilidad para vehículos, técnicos, servicios y repuestos.", features: ["Técnicos", "Repuestos"] }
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
