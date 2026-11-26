import type { Translation } from "../index";

const es = {
  seo: {
    title: "Software de Enderezado y Pintura para Talleres de Colisión | Taller Alpha",
    description: "Software de enderezado y pintura para talleres de colisión, chapa y pintura y negocios automotrices que necesitan cotizar daños, administrar precios, controlar el avance de la reparación y facturar desde una sola plataforma.",
    keywords: "software de enderezado y pintura, software para taller de colisión, software para chapa y pintura, sistema para taller de enderezado, software automotriz para colisión, software de cotización para enderezado y pintura, gestión de precios para talleres, taller alpha enderezado y pintura",
    ogImageAlt: "Software de enderezado y pintura para talleres de colisión con Taller Alpha",
    breadcrumbs: [{ name: "Inicio", item: "/" }, { name: "Software de Enderezado y Pintura", item: "/software-enderezado-pintura/" }],
    canonical: "/software-enderezado-pintura/",
    schemaName: "Software de Enderezado y Pintura Taller Alpha",
    schemaCategory: "Software para talleres de colisión, chapa y pintura",
    schemaUrl: "https://talleralpha.com/software-enderezado-pintura/",
    pricingUrl: "https://talleralpha.com/precios/",
    features: ["Marcación visual de daños", "Cotización de enderezado y pintura", "Seguimiento por etapas", "Tablero Kanban para talleres", "Facturación integrada", "Gestión de precios y servicios por zona"],
    schemaDescription: "Software de enderezado y pintura para talleres de colisión que ayuda a cotizar daños, administrar precios, controlar el avance de la reparación y facturar desde una sola plataforma."
  },
  hero: {
    titlePrefix: "Software de", titleAccent: "Enderezado y Pintura", titleSuffix: "",
    alt: "Software de enderezado y pintura para talleres de colisión",
    mobile: "Elimina cuellos de botella. Documenta daños, controla avances en Kanban y factura desde una sola plataforma para entregar más rápido.",
    desktop: "Optimiza el flujo de trabajo de tu taller de colisión. Documenta recepciones con marcación de daños interactiva, identifica cuellos de botella en tiempo real con un tablero Kanban y asegura tu liquidez con facturación integrada.",
    demo: "Probar Demo Gratis",
    sales: "Contactar Ventas",
    pos: "Punto de venta integrado",
    kanban: "Módulo Kanban",
    damage: "Marcación de Daños"
  },
  workflow: {
    eyebrow: "Flujo de reparación",
    title: "Organiza cada reparación",
    accent: "sin perder el seguimiento",
    description: "Asigna técnicos, revisa el avance y mantén al equipo alineado desde la cotización hasta la entrega."
  },
  admin: {
    eyebrow: "Software de cotización y gestión de precios",
    title: "Cotiza",
    accent: "Enderezado y Pintura",
    description: "Configura servicios y precios por zona, selecciona piezas desde recepción y asigna mecánicos para generar órdenes más claras y rentables en segundos.",
    points: ["Configura precios y servicios por zona con mayor orden.", "Selecciona piezas y conecta la recepción con la orden operativa.", "Asigna mecánicos y protege mejor la rentabilidad del trabajo."]
  },
  inventory: {
    prefix: "Inventario para", accent: "Enderezado y Pintura",
    aria: "Inventario para talleres de enderezado y pintura con control de repuestos, materiales y stock",
    dots: "Navegación del inventario para enderezado y pintura",
    slides: [
      { alt: "Inventario móvil para revisar materiales, repuestos y consumibles de enderezado y pintura desde cualquier punto del taller", badge: "Inventario móvil", eyebrow: "Consulta en tiempo real", titleHtml: "Revisa materiales <span class=\"inv-highlight\">desde cualquier área</span>", text: "Consulta pintura, repuestos, consumibles y existencias clave desde recepción, bodega o zona de trabajo para responder rápido sin frenar una reparación." },
      { alt: "Software de inventario para talleres de enderezado y pintura con control de repuestos, materiales y movimientos", badge: "Control de materiales", eyebrow: "Inventario para enderezado y pintura", titleHtml: "Evita faltantes con <span class=\"inv-highlight\">control real del inventario</span>", text: "Mantén orden sobre repuestos, pintura, insumos y materiales de trabajo para que cada orden de colisión avance con mejor control y menos improvisación." },
      { alt: "Sistema con stock exacto y alertas de reposición para talleres de chapa y pintura", badge: "Stock y alertas", eyebrow: "Control operativo", titleHtml: "Detecta faltantes <span class=\"inv-highlight\">antes de atrasar la entrega</span>", text: "Recibe una lectura más clara del stock para reponer a tiempo materiales críticos y evitar retrasos por falta de pintura, piezas o insumos." },
      { alt: "Toma física de inventario para materiales y repuestos de talleres de enderezado y pintura", badge: "Toma física", eyebrow: "Conteo y ajuste", titleHtml: "Actualiza existencias <span class=\"inv-highlight\">con más precisión</span>", text: "Realiza tomas físicas y ajusta diferencias para mantener una operación más confiable en materiales, repuestos y suministros del taller." }
    ]
  },
  billing: {
    prefix: "Facturación para", accent: "Enderezado y Pintura",
    aria: "Facturación para talleres de enderezado y pintura con control de cobro y comprobantes",
    dots: "Navegación de facturación para enderezado y pintura",
    slides: [
      { alt: "Facturación electrónica para talleres de enderezado y pintura con cobro claro de servicios y materiales", badge: "Facturación electrónica", eyebrow: "Cobro más ordenado", titleHtml: "Factura reparaciones con <span class=\"fac-highlight\">menos errores</span>", text: "Convierte la cotización de enderezado y pintura en un cobro más claro para cliente o aseguradora, con mejor orden administrativo y menos pasos manuales." },
      { alt: "Cobros y abonos para trabajos de colisión en taller automotriz", badge: "Abonos y saldos", eyebrow: "Control de caja", titleHtml: "Controla abonos, saldos y <span class=\"fac-highlight\">métodos de pago</span>", text: "Registra anticipos, cobros parciales y saldos pendientes de órdenes de colisión para mantener una caja más ordenada y una entrega más segura." },
      { alt: "Comprobantes y documentación de facturación para talleres de chapa y pintura", badge: "Comprobantes claros", eyebrow: "Respaldo administrativo", titleHtml: "Entrega comprobantes <span class=\"fac-highlight\">más claros y profesionales</span>", text: "Documenta mejor lo facturado en materiales, mano de obra y servicios de pintura para respaldar cada trabajo con una presentación más profesional." }
    ]
  },
  pos: {
    prefix: "Punto de Venta para", accent: "Enderezado y Pintura",
    aria: "Punto de venta para talleres de enderezado y pintura con cobros, caja y facturación rápida",
    dots: "Navegación del punto de venta para enderezado y pintura",
    slides: [
      { alt: "Punto de venta para talleres de enderezado y pintura con cobros rápidos y control de caja", badge: "Punto de venta", eyebrow: "Cobro para talleres de colisión", titleHtml: "Cobros rápidos y <span class=\"pos-highlight\">caja más ordenada</span>", text: "Cobra materiales, mano de obra, servicios de pintura y abonos desde una sola pantalla pensada para el ritmo real del taller." },
      { alt: "Punto de venta para enderezado y pintura en computadora y tablet", badge: "Web y tablet", eyebrow: "Flexibilidad operativa", titleHtml: "Vende desde <span class=\"pos-highlight\">recepción, caja o mostrador</span>", text: "Atiende mejor en recepción o entrega de vehículo usando computadora o tablet para cobrar sin depender de una sola estación de trabajo." },
      { alt: "Sistema de punto de venta móvil para cobrar trabajos de colisión y pintura", badge: "Web y móvil", eyebrow: "Cobro desde cualquier lugar", titleHtml: "Factura y cobra <span class=\"pos-highlight\">sin frenar la operación</span>", text: "Accede al punto de venta desde web o móvil para cobrar servicios, repuestos, abonos y trabajos terminados con más agilidad." },
      { alt: "", badge: "Proceso de cobro", eyebrow: "Facturación en segundos", titleHtml: "Completa ventas en <span class=\"pos-highlight\">menos tiempo</span>", text: "Selecciona servicios o materiales, registra el método de pago y finaliza el cobro para acelerar entregas y darle más fluidez a la caja." }
    ]
  },
  reports: {
    prefix: "Reportes para", accent: "Enderezado y Pintura",
    description: "Mide productividad, tiempos, servicios realizados y rentabilidad para tomar decisiones más claras dentro del taller de colisión.",
    aria: "Reportes para talleres de enderezado y pintura con productividad, detalle técnico y respaldo al cliente",
    dots: "Navegación de reportes para enderezado y pintura",
    slides: [
      { alt: "Reportes para talleres de enderezado y pintura con productividad, órdenes y rentabilidad por técnico", badge: "Desempeño del equipo", eyebrow: "Reportes para talleres de colisión", titleHtml: "Detecta qué trabajos <span class=\"rep-highlight\">sí dejan margen</span>", text: "Consulta el desempeño del equipo en órdenes de enderezado y pintura para entender productividad, tiempos y aporte económico de cada técnico." },
      { alt: "Reporte detallado por técnico para trabajos de chapa y pintura", badge: "Análisis detallado", eyebrow: "Control de productividad", titleHtml: "Analiza cada reparación <span class=\"rep-highlight\">con más detalle</span>", text: "Revisa en qué órdenes participó cada técnico, cuánto tiempo invirtió y qué tareas o materiales estuvieron involucrados en cada reparación." },
      { alt: "Reportes PDF para respaldar trabajos de enderezado y pintura realizados en el taller", badge: "Reporte en PDF", eyebrow: "Transparencia para el cliente", titleHtml: "Documenta servicios <span class=\"rep-highlight\">con más confianza</span>", text: "Genera reportes y respaldos para explicar mejor el trabajo realizado, justificar el cobro y elevar la percepción profesional del taller." }
    ]
  },
  download: {
    itemLabel: "Ver opción de acceso",
    titlePrefix: "Descarga la App para", titleAccent: "Enderezado y Pintura",
    description: "Accede a Taller Alpha desde iPhone, Android o navegador web para documentar daños, seguir reparaciones de carrocería y pintura, revisar cotizaciones y gestionar tu taller desde cualquier dispositivo.",
    sliderLabel: "Opciones para acceder a Taller Alpha en talleres de enderezado y pintura",
    cards: [
      { badge: "App Store", eyebrow: "Enderezado y pintura en iPhone", title: "Gestiona reparaciones <span class=\"enderezado-download-highlight\">desde App Store</span>", text: "Consulta fotos del vehículo, marcación de daños, órdenes, cotizaciones y datos del cliente desde iPhone o iPad.", alt: "App de Taller Alpha para iPhone en talleres de enderezado y pintura" },
      { badge: "Google Play", eyebrow: "Enderezado y pintura en Android", title: "Da seguimiento a cada trabajo <span class=\"enderezado-download-highlight\">desde Android</span>", text: "Revisa etapas, responsables, repuestos, aprobaciones y avances sin depender de una única computadora.", alt: "App de Taller Alpha para Android en talleres de enderezado y pintura" },
      { badge: "Plataforma web", eyebrow: "Acceso desde navegador", title: "Controla tu taller <span class=\"enderezado-download-highlight\">desde la web</span>", text: "Coordina cotizaciones, órdenes, inventario, facturación y reportes desde computadora, laptop o tablet.", alt: "Plataforma web de Taller Alpha para talleres de enderezado y pintura" }
    ],
    appleAvailability: "Disponible para iPhone y iPad", androidAvailability: "Disponible para teléfonos Android", webAction: "Abrir plataforma web", dots: "Navegación de acceso a la app para enderezado y pintura"
  }
} as const;

export type EnderezadoCopy = Translation<typeof es>;
export default es;
