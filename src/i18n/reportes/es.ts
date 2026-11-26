import type { TranslationWithSlideTuples } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Sistema de Reportes para Talleres Mecánicos | Taller Alpha",
      description: "Software de reportes para talleres mecánicos y automotrices: mide productividad, rentabilidad, ventas, cobros e inventario en un solo lugar.",
      keywords: "sistema de reportes para talleres mecánicos, software de reportes para talleres, reportes para taller automotriz, kpis para talleres, reportes de productividad para talleres, rentabilidad por orden, taller alpha reportes",
      ogImageAlt: "Sistema de reportes para talleres mecánicos con Taller Alpha",
      breadcrumb: "Sistema de Reportes para Talleres Mecánicos",
      schemaSubcategory: "Software de reportes para talleres mecánicos y automotrices",
      features: [
        "Reportes por técnico",
        "Rentabilidad por orden",
        "Indicadores de ventas",
        "Análisis de inventario",
        "Seguimiento de cobros",
        "KPIs para talleres"
      ]
    },
    hero: {
      imageAlt: "Software de reportes para talleres mecánicos y automotrices",
      kicker: "Software de Reportes para Talleres",
      titlePrefix: "Software de",
      titleAccent: "Reportes para Talleres",
      mobileDescription: "Mide productividad, ventas, órdenes y rentabilidad con reportes claros para decidir más rápido dentro del taller.",
      description: "Usa un software de reportes para talleres mecánicos y automotrices que te ayude a entender productividad por técnico, movimientos de inventario, ventas, cobros y rentabilidad desde una sola plataforma.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Reportes por técnico",
        "Rentabilidad por orden",
        "KPIs del taller"
      ]
    },
    software: {
      titlePrefix: "Software de",
      titleAccent: "Reportes",
      description: "Usa software de reportes para talleres mecánicos y automotrices que te ayude a medir productividad, entender la rentabilidad real del negocio y documentar mejor cada servicio.",
      sliderAria: "Software de reportes para talleres con desempeño por técnico, análisis detallado y reportes PDF",
      dotsAria: "Navegación del software de reportes",
      slides: [
        {
          alt: "Software de reportes para talleres con productividad por técnico, órdenes y rentabilidad",
          badge: "Desempeño del equipo",
          eyebrow: "Software de reportes para talleres",
          titleHtml: "Detecta qué técnicos <span class=\"rep-highlight\">sí impulsan el taller</span>",
          text: "Consulta productividad, órdenes atendidas y aporte económico por técnico para entender con más claridad qué áreas generan mejor desempeño dentro del taller."
        },
        {
          alt: "Reporte detallado por técnico con tiempos, órdenes y tareas dentro del taller automotriz",
          badge: "Análisis detallado",
          eyebrow: "Control de productividad",
          titleHtml: "Analiza cada orden con <span class=\"rep-highlight\">más profundidad</span>",
          text: "Revisa tiempos, tareas y participación del equipo en cada orden para tomar decisiones más precisas sobre carga de trabajo, eficiencia y rentabilidad."
        },
        {
          alt: "Reporte pdf para clientes con servicios realizados y repuestos instalados en talleres mecánicos",
          badge: "Reporte en PDF",
          eyebrow: "Respaldo para el cliente",
          titleHtml: "Entrega reportes con <span class=\"rep-highlight\">más respaldo profesional</span>",
          text: "Genera reportes PDF con servicios realizados y repuestos instalados para respaldar el cobro, documentar mejor el trabajo y elevar la confianza del cliente."
        }
      ]
    },
    invoicing: {
      titlePrefix: "Facturación y",
      titleAccent: "Documentos",
      description: "Relaciona comprobantes, gastos y cálculos tributarios con los reportes del taller para tener una lectura más clara del negocio.",
      sliderAria: "Facturación y documentos para reportes de talleres",
      dotsAria: "Navegación de facturación y documentos",
      slides: [
        {
          alt: "Reporte de facturas electrónicas para talleres con seguimiento de comprobantes y documentos emitidos",
          badge: "Comprobantes",
          eyebrow: "Facturación y reportes",
          titleHtml: "Controla documentos <span class=\"repfac-highlight\">sin perder trazabilidad</span>",
          text: "Monitorea facturas, notas de crédito y estados de comprobantes para respaldar mejor tus cierres y detectar incidencias a tiempo."
        },
        {
          alt: "Recepción de documentos electrónicos de proveedores para análisis administrativo del taller",
          badge: "Recepción de gastos",
          eyebrow: "Compras y administración",
          titleHtml: "Analiza compras con <span class=\"repfac-highlight\">más contexto</span>",
          text: "Relaciona documentos de proveedores con el análisis del taller para entender mejor gastos, compras y comportamiento financiero."
        },
        {
          alt: "Reenvío de facturas por correo o WhatsApp para servicio al cliente en talleres",
          badge: "Reenvío rápido",
          eyebrow: "Atención al cliente",
          titleHtml: "Recupera comprobantes <span class=\"repfac-highlight\">en segundos</span>",
          text: "Encuentra y reenvía facturas de forma rápida para responder al cliente con más orden y mejorar el respaldo documental."
        },
        {
          alt: "Cálculo de prorrata de iva para reportes contables y tributarios del taller",
          badge: "Prorrata de IVA",
          eyebrow: "Cálculo tributario",
          titleHtml: "Ordena tus cierres con <span class=\"repfac-highlight\">más precisión</span>",
          text: "Automatiza cálculos tributarios para generar reportes más confiables y reducir trabajo manual en la parte administrativa."
        }
      ]
    },
    inventory: {
      titlePrefix: "Inventario y",
      titleAccent: "Reportes",
      description: "Convierte movimientos, productos, mermas y existencias en reportes más claros para entender mejor el comportamiento del inventario.",
      sliderAria: "Inventario y reportes para talleres con catálogo, productos, mermas e importación por excel",
      dotsAria: "Navegación de inventario y reportes",
      slides: [
        {
          alt: "Catálogo de inventario para analizar repuestos y existencias en talleres",
          badge: "Catálogo web",
          eyebrow: "Lectura de inventario",
          titleHtml: "Entiende tu stock con <span class=\"invw-highlight\">más claridad</span>",
          text: "Consulta existencias, categorías y movimiento de productos para alimentar reportes más útiles sobre disponibilidad y rotación."
        },
        {
          alt: "Registro de productos para mejorar reportes de inventario en talleres",
          badge: "Registro rápido",
          eyebrow: "Base de datos limpia",
          titleHtml: "Mejora reportes desde el <span class=\"invw-highlight\">origen del dato</span>",
          text: "Mantén precios, ubicaciones y productos bien estructurados para que los reportes del inventario sean más confiables."
        },
        {
          alt: "Control de mermas y productos dañados para reportes de inventario automotriz",
          badge: "Control de mermas",
          eyebrow: "Pérdidas y ajustes",
          titleHtml: "Detecta mermas y <span class=\"invw-highlight\">daños</span>",
          text: "Registra incidencias y descontarlas del stock para analizar pérdidas, diferencias y comportamiento real del inventario."
        },
        {
          alt: "Importación por excel para ordenar productos y datos del inventario del taller",
          badge: "Importación masiva",
          eyebrow: "Migración de datos",
          titleHtml: "Carga datos mejor y <span class=\"invw-highlight\">reporta mejor</span>",
          text: "Importa existencias y precios en bloque para acelerar la operación y consolidar información útil para tus reportes."
        }
      ]
    },
    pos: {
      titlePrefix: "Punto de Venta y",
      titleAccent: "Reportes",
      sliderAria: "Punto de venta para talleres conectado con reportes comerciales y cobros",
      dotsAria: "Navegación del punto de venta y reportes",
      slides: [
        {
          alt: "Punto de venta para talleres con reportes de cobros, ventas y cierres de caja",
          badge: "Cobros y ventas",
          eyebrow: "Punto de venta para reportes",
          titleHtml: "Convierte ventas en <span class=\"pos-highlight\">datos más claros</span>",
          text: "Registra cobros, repuestos y servicios desde el punto de venta para alimentar reportes más útiles sobre ventas, tickets y cierre diario."
        },
        {
          alt: "Punto de venta en computadora y tablet para analizar ventas del taller",
          badge: "Caja y mostrador",
          eyebrow: "Lectura comercial",
          titleHtml: "Mide el desempeño de <span class=\"pos-highlight\">caja y mostrador</span>",
          text: "Usa el punto de venta desde computadora o tablet y analiza mejor qué se cobra, cómo se vende y dónde se generan más ingresos."
        },
        {
          alt: "Cobro móvil con métricas de ventas y abonos para talleres automotrices",
          badge: "Web y móvil",
          eyebrow: "Seguimiento comercial",
          titleHtml: "Sigue ventas y abonos <span class=\"pos-highlight\">desde cualquier dispositivo</span>",
          text: "Mantén continuidad entre cobros, abonos y reportes para consultar el comportamiento comercial del taller desde web o móvil."
        },
        {
          badge: "Cierre del servicio",
          eyebrow: "Indicadores comerciales",
          titleHtml: "Cierra órdenes con <span class=\"pos-highlight\">más trazabilidad</span>",
          text: "Finaliza ventas y registra movimientos con un flujo que facilita entender ingresos, métodos de pago y desempeño del punto de venta."
        }
      ]
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App de Reportes",
      description: "Descarga la app de Taller Alpha en App Store o Google Play, o accede desde navegador para consultar reportes, cobros, inventario y operación del taller desde cualquier dispositivo.",
      sliderAria: "Opciones para descargar o acceder a Taller Alpha para reportes",
      dotsAria: "Navegación de descarga de app para reportes",
      browsersAria: "Navegadores compatibles para reportes en Taller Alpha",
      browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
      recommendPrefix: "Recomendamos",
      recommendSuffix: "para una experiencia más estable.",
      appleAvailability: "Disponible para iPhone y iPad",
      appleAria: "Descargar Taller Alpha en App Store",
      androidAvailability: "Disponible para teléfonos Android",
      androidAria: "Descargar Taller Alpha en Google Play",
      slides: [
        {
          alt: "App de Taller Alpha en App Store para revisar reportes y rendimiento del taller desde iPhone",
          badge: "App Store",
          eyebrow: "Reportes en iPhone",
          titleHtml: "Consulta métricas <span class=\"download-highlight\">desde App Store</span>",
          text: "Usa la app de Taller Alpha en iPhone para revisar reportes, cobros, órdenes y datos clave del taller desde cualquier lugar."
        },
        {
          alt: "App de Taller Alpha en Google Play para revisar reportes y operación del taller desde Android",
          badge: "Google Play",
          eyebrow: "Reportes en Android",
          titleHtml: "Sigue tu taller <span class=\"download-highlight\">desde Android</span>",
          text: "Accede a reportes, indicadores y consultas del taller desde Android para mantener visibilidad operativa sin depender de una sola estación."
        },
        {
          alt: "Acceso web de Taller Alpha para visualizar reportes, ventas e inventario desde computadora",
          badge: "Acceso web",
          eyebrow: "Reportes desde navegador",
          titleHtml: "Trabaja también <span class=\"download-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para consultar reportes, ventas, inventario y desempeño del taller con una experiencia fluida en escritorio."
        }
      ]
    }
  } as const;

export type ReportesCopy = TranslationWithSlideTuples<"pos", typeof es>;

export default es;
