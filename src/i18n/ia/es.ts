import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Inteligencia Artificial para Talleres | Taller Alpha",
      description: "IA para talleres mecánicos que convierte voz en diagnósticos, organiza hallazgos y apoya cotizaciones con datos reales de Taller Alpha.",
      breadcrumb: "Inteligencia Artificial para Talleres",
      schemaSubcategory: "IA para talleres mecánicos y automotrices",
      features: [
        "Diagnóstico inteligente",
        "Sugerencia de combos",
        "Detección de tiempos",
        "Automatización operativa",
        "Apoyo desde recepción hasta facturación"
      ]
    },
    hero: {
      imageAlt: "Inteligencia artificial para talleres con diagnóstico inteligente, automatización y apoyo operativo",
      titlePrefix: "Tu taller potenciado por",
      mobileDescription: "Automatiza diagnósticos, reduce tareas manuales y toma decisiones más rápidas con inteligencia artificial aplicada al taller.",
      description: "Usa inteligencia artificial para talleres mecánicos y automotrices que te ayude a ahorrar tiempo, reducir errores humanos y mejorar la rentabilidad desde la recepción vehicular hasta la facturación con procesos más ágiles y decisiones respaldadas por datos reales.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Hablar con Ventas",
      badges: [
        "Diagnóstico inteligente",
        "Sugerencia de combos",
        "Detección de tiempos"
      ]
    },
    video: {
      kicker: "Software de IA para talleres",
      title: "Cotiza con IA en tiempo real",
      description: "Convierte notas, observaciones del vehículo y diagnósticos en cotizaciones más claras, rápidas y listas para revisar sin depender de procesos manuales lentos.",
      badge: "IA en acción",
      caption: "Observa cómo Taller Alpha interpreta el contexto del trabajo, sugiere combos, organiza repuestos y acelera la preparación de una cotización lista para enviar o convertir en orden."
    },
    diagnostic: {
      badge: "Software de diagnóstico automotriz con IA",
      title: "Diagnostica al instante con",
      summary: "Taller Alpha interpreta notas del mecánico, observaciones del vehículo y síntomas reportados para ordenar mejor la información y acelerar el diagnóstico automotriz.",
      cardTitle: "Diagnóstico inteligente",
      cardText: "La IA transforma datos desordenados en sugerencias más claras, listas para cotizar, validar repuestos y avanzar con menos errores manuales.",
      imageAlt: "Generación de sugerencias de diagnóstico con inteligencia artificial en Taller Alpha",
      highlight: "IA"
    },
    combo: {
      badge: "Software de cotización automotriz con IA",
      title: "Cotiza combos sugeridos",
      summary: "Cuando el diagnóstico ya está claro, Taller Alpha propone repuestos y servicios relacionados para crear cotizaciones más rápidas, coherentes y fáciles de aprobar.",
      cardTitle: "Generación automática",
      cardText: "La IA toma el diagnóstico previo y arma un paquete más preciso de servicios y repuestos para agilizar la aprobación del cliente.",
      imageAlt: "Generación automática de cotizaciones y combos con inteligencia artificial en Taller Alpha",
      highlight: "al instante"
    },
    plan: {
      badge: "Software de gestión de taller con IA",
      title: "Aplica el plan de trabajo",
      summary: "Convierte la sugerencia en una orden más detallada para que el taller ejecute tareas, tiempos y repuestos con mayor claridad desde el inicio de la reparación.",
      cardTitle: "Ejecución más clara",
      cardText: "El sistema organiza tareas y repuestos para que el técnico inicie antes, con menos dudas y con una mejor trazabilidad del trabajo.",
      imageAlt: "Aplicación automática de plan de trabajo con inteligencia artificial en Taller Alpha",
      highlight: "automático"
    },
    assign: {
      badge: "Software de control de mecánicos",
      title: "Asigna la reparación",
      summary: "Después de aprobar la sugerencia, puedes delegar el trabajo al mecánico correcto y mover la orden operativa sin fricciones dentro del flujo del taller.",
      cardTitle: "Asignación rápida",
      cardText: "Selecciona al técnico ideal y envía la orden de trabajo en segundos para reducir tiempos muertos y mantener el proceso en marcha.",
      imageAlt: "Asignación de mecánicos desde una sugerencia creada con inteligencia artificial",
      highlight: "al técnico ideal"
    }
  } as const;

export type IaCopy = Translation<typeof es>;

export default es;
