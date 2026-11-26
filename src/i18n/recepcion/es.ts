import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Software de Recepción Vehicular para Talleres | Taller Alpha",
      description: "Software de recepción vehicular para talleres mecánicos y automotrices que ayuda a registrar clientes, partes, servicios, daños, fotos y firma digital desde una sola plataforma.",
      schemaDescription: "Software de recepción vehicular para talleres mecánicos y automotrices que ayuda a registrar clientes, partes, servicios, daños, fotos y firmas desde una sola plataforma.",
      keywords: "software de recepción vehicular, recepción vehicular para talleres, sistema de recepción para taller mecánico, software automotriz recepción vehicular, taller alpha recepción vehicular",
      ogImageAlt: "Software de recepción vehicular para talleres con Taller Alpha",
      breadcrumb: "Software de Recepción Vehicular",
      schemaName: "Software de Recepción Vehicular Taller Alpha",
      schemaSubcategory: "Software para recepción vehicular en talleres mecánicos y automotrices",
      features: [
        "Recepción digital de vehículos",
        "Registro de partes y servicios",
        "Marcación de daños",
        "Fotos y evidencia visual",
        "Firma digital",
        "Envío de orden al cliente"
      ]
    },
    hero: {
      imageAlt: "Software de recepción vehicular para talleres mecánicos y automotrices",
      titlePrefix: "Software de",
      titleAccent: "Recepción Vehicular",
      mobileDescription: "Recibe vehículos con un proceso digital más claro, registra servicios, partes, fotos y firma para reducir reclamos y trabajar con más orden desde el ingreso.",
      description: "Optimiza la recepción vehicular de tu taller con un ingreso digital más claro. Registra cliente, tipo de vehículo, partes, servicios, fotos, daños y firma desde una sola plataforma para mejorar la atención y reducir reclamos.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Evidencia Fotográfica",
        "Firmas Digitales",
        "Órdenes Rápidas"
      ]
    },
    video: {
      kicker: "Software de recepción vehicular",
      titlePrefix: "Recepción",
      titleAccent: "Vehicular para Talleres",
      description: "Digitaliza la recepción vehicular de tu taller para registrar clientes, partes, servicios, fotos y autorizaciones en un flujo más claro, rápido y profesional.",
      bullets: [
        "Registra partes, servicios y observaciones desde el ingreso.",
        "Documenta fotos y daños para reducir reclamos.",
        "Agiliza la autorización del cliente con un proceso más ordenado."
      ]
    },
    pos: {
      titlePrefix: "Punto de Venta para",
      titleAccent: "Recepción Vehicular",
      sliderAria: "Punto de venta para talleres conectado con recepción vehicular, cobros y facturación",
      dotsAria: "Navegación del punto de venta conectado a recepción vehicular",
      slides: [
        {
          alt: "Punto de venta conectado con recepción vehicular para cobrar servicios, repuestos y órdenes del taller desde una sola plataforma",
          badge: "Recepción y cobro",
          eyebrow: "Punto de venta para talleres automotrices",
          titleHtml: "Convierte la <span class=\"pos-highlight\">recepción en cobro rápido</span>",
          text: "Transforma la información capturada en recepción vehicular en ventas claras, cobros ágiles y facturación ordenada para reducir errores al momento de cerrar el servicio."
        },
        {
          alt: "Punto de venta en computadora y tablet para talleres que reciben vehículos y facturan con mayor agilidad",
          badge: "Mostrador y caja",
          eyebrow: "Cobros más fluidos",
          titleHtml: "Cobra desde <span class=\"pos-highlight\">recepción, caja o mostrador</span>",
          text: "Usa el punto de venta desde computadora o tablet para pasar de la recepción del vehículo al cobro final con un flujo más cómodo para el equipo y el cliente."
        },
        {
          alt: "Punto de venta móvil para talleres con facturación de servicios, abonos y repuestos desde cualquier área del negocio",
          badge: "Web y móvil",
          eyebrow: "Cobro flexible",
          titleHtml: "Facturación y abonos <span class=\"pos-highlight\">sin depender de una sola estación</span>",
          text: "Registra abonos, repuestos y servicios desde web o móvil para mantener continuidad entre recepción vehicular, seguimiento del trabajo y cierre administrativo."
        },
        {
          badge: "Cierre del servicio",
          eyebrow: "Facturación en segundos",
          titleHtml: "Cierra órdenes con <span class=\"pos-highlight\">más velocidad y control</span>",
          text: "Finaliza ventas en segundos, aplica métodos de pago y emite comprobantes o facturas desde un flujo pensado para talleres que necesitan cobrar mejor después de cada recepción."
        }
      ]
    },
    inventory: {
      titlePrefix: "Inventario para",
      titleAccent: "Recepción Vehicular",
      sliderAria: "Inventario para talleres conectado con recepción vehicular y control de repuestos",
      dotsAria: "Navegación del inventario conectado a recepción vehicular",
      slides: [
        {
          alt: "Inventario móvil para talleres que necesitan consultar repuestos y existencias desde recepción vehicular, bodega o mostrador",
          badge: "Consulta móvil",
          eyebrow: "Inventario para recepción vehicular",
          titleHtml: "Consulta repuestos <span class=\"inv-highlight\">desde recepción o bodega</span>",
          text: "Revisa productos, existencias y datos clave desde el celular para responder más rápido durante la recepción del vehículo o mientras coordinas repuestos con el taller."
        },
        {
          alt: "Software de inventario para talleres automotrices con control de repuestos vinculado a órdenes y recepción vehicular",
          badge: "Control de repuestos",
          eyebrow: "Inventario conectado a la operación",
          titleHtml: "Evita faltantes con <span class=\"inv-highlight\">inventario conectado a cada recepción</span>",
          text: "Mantén el control de repuestos, costos y disponibilidad para que cada recepción vehicular avance con más orden desde el diagnóstico hasta la entrega final."
        },
        {
          alt: "Sistema de inventario con alertas de reposición para talleres que reciben vehículos y necesitan disponibilidad real de repuestos",
          badge: "Stock y alertas",
          eyebrow: "Continuidad operativa",
          titleHtml: "Recibe vehículos con <span class=\"inv-highlight\">mejor visibilidad del stock</span>",
          text: "Detecta existencias críticas y faltantes antes de comprometer una reparación, una orden o una fecha de entrega dentro de la recepción vehicular del taller."
        },
        {
          alt: "Toma física de inventario con escaneo para talleres que buscan más precisión en repuestos y existencias",
          badge: "Toma física",
          eyebrow: "Conteo y precisión",
          titleHtml: "Actualiza existencias <span class=\"inv-highlight\">con menos errores manuales</span>",
          text: "Realiza toma física con escaneo de códigos para alinear inventario, repuestos y órdenes abiertas con más precisión y mejor respaldo operativo."
        }
      ]
    },
    reports: {
      titlePrefix: "Reportes para",
      titleAccent: "Recepción Vehicular",
      description: "Usa reportes para recepción vehicular en talleres mecánicos y automotrices que te ayuden a medir productividad, documentar mejor cada orden y dar más claridad al cliente.",
      sliderAria: "Reportes para recepción vehicular con desempeño del equipo, análisis detallado y reportes PDF",
      dotsAria: "Navegación de reportes de recepción vehicular",
      slides: [
        {
          alt: "Reportes para talleres con recepción vehicular que permiten medir productividad, órdenes y desempeño del equipo",
          badge: "Desempeño del equipo",
          eyebrow: "Reportes para recepción vehicular",
          titleHtml: "Mide qué recepciones <span class=\"rep-highlight\">se convierten en mejor operación</span>",
          text: "Analiza productividad, órdenes atendidas y desempeño del equipo para entender cómo impacta la recepción vehicular en la rentabilidad y el flujo real del taller."
        },
        {
          alt: "Reporte detallado de órdenes y tiempos en talleres que gestionan recepción vehicular y seguimiento operativo",
          badge: "Análisis detallado",
          eyebrow: "Control de productividad",
          titleHtml: "Analiza cada orden con <span class=\"rep-highlight\">más contexto y trazabilidad</span>",
          text: "Revisa en detalle las órdenes derivadas desde recepción, el tiempo invertido, las tareas realizadas y la participación del equipo para tomar decisiones más claras."
        },
        {
          alt: "Reporte PDF para clientes de talleres con servicios documentados desde la recepción del vehículo hasta la entrega",
          badge: "Reporte en PDF",
          eyebrow: "Transparencia para el cliente",
          titleHtml: "Entrega reportes con <span class=\"rep-highlight\">más confianza profesional</span>",
          text: "Genera reportes PDF con servicios realizados y repuestos instalados para respaldar el trabajo documentado desde la recepción vehicular hasta la entrega final."
        }
      ]
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App para Recepción Vehicular",
      description: "Descarga la app de Taller Alpha en App Store o Google Play, o accede desde navegador web para gestionar recepción vehicular, órdenes, clientes e inventario desde cualquier dispositivo.",
      sliderAria: "Opciones para descargar o acceder a Taller Alpha para recepción vehicular",
      dotsAria: "Navegación de descarga de app para recepción vehicular",
      browsersAria: "Navegadores compatibles para recepción vehicular en Taller Alpha",
      browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
      appleAvailability: "Disponible para iPhone y iPad",
      appleAria: "Descargar Taller Alpha en App Store",
      androidAvailability: "Disponible para teléfonos Android",
      androidAria: "Descargar Taller Alpha en Google Play",
      slides: [
        {
          alt: "App de Taller Alpha en App Store para consultar recepciones vehiculares, órdenes y clientes desde iPhone",
          badge: "App Store",
          eyebrow: "Recepción en iPhone",
          titleHtml: "Lleva la recepción <span class=\"download-highlight\">en App Store</span>",
          text: "Usa la app de Taller Alpha en iPhone para consultar recepciones vehiculares, revisar órdenes, confirmar datos del cliente y dar seguimiento al taller desde cualquier lugar."
        },
        {
          alt: "App de Taller Alpha en Google Play para dar seguimiento a recepción vehicular y operación del taller desde Android",
          badge: "Google Play",
          eyebrow: "Recepción en Android",
          titleHtml: "Gestiona recepciones <span class=\"download-highlight\">desde Android</span>",
          text: "Accede a la operación del taller desde Android para revisar recepciones, clientes, avances y datos clave sin depender de una sola estación de trabajo."
        },
        {
          alt: "Acceso web de Taller Alpha para gestionar recepción vehicular, órdenes, inventario y clientes desde computadora",
          badge: "Acceso web",
          eyebrow: "Recepción desde navegador",
          titleHtml: "Trabaja también <span class=\"download-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para administrar recepción vehicular, órdenes, inventario, cobros y reportes con una experiencia fluida en escritorio."
        }
      ],
      recommendPrefix: "Recomendamos",
      recommendSuffix: "para una experiencia más estable."
    }
  } as const;

export type RecepcionCopy = Translation<typeof es>;

export default es;
