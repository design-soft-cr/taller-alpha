import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Punto de Venta para Talleres Mecánicos | Taller Alpha",
      description: "Software de punto de venta para talleres mecánicos y automotrices que ayuda a cobrar servicios, repuestos y abonos con más rapidez, control comercial y conexión con facturación, inventario y reportes.",
      keywords: "punto de venta para talleres mecánicos, software pos para talleres, caja para taller automotriz, cobro de servicios y repuestos, sistema de ventas para talleres, taller alpha punto de venta",
      ogImageAlt: "Punto de venta para talleres mecánicos con Taller Alpha",
      breadcrumb: "Punto de Venta para Talleres Mecánicos",
      schemaSubcategory: "Software de punto de venta para talleres mecánicos y automotrices",
      features: [
        "Cobro de servicios y repuestos",
        "Punto de venta web y móvil",
        "Abonos y métodos de pago",
        "Facturación electrónica conectada",
        "Inventario vinculado al cobro",
        "Reportes comerciales y operativos"
      ]
    },
    hero: {
      imageAlt: "Punto de venta para talleres mecánicos con cobros, facturación y control comercial",
      kicker: "Punto de Venta para Talleres Mecánicos",
      titlePrefix: "Software de",
      titleAccent: "Punto de Venta para Talleres",
      mobileDescription: "Cobra servicios y repuestos con más rapidez, mejor orden y facturación conectada desde una sola plataforma.",
      description: "Usa un software de punto de venta para talleres mecánicos y automotrices que te ayude a cobrar servicios, repuestos y abonos con mayor rapidez, emitir comprobantes o facturas y mantener mejor control comercial desde caja, mostrador o recepción.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Cobro de servicios",
        "Repuestos y abonos",
        "Caja más ordenada"
      ]
    },
    pos: {
      titlePrefix: "Software de",
      titleAccent: "Punto de Venta para Talleres Mecánicos",
      slides: [
        {
          alt: "Punto de venta para talleres mecánicos con cobro de servicios y repuestos desde una sola plataforma",
          badge: "Cobro centralizado",
          eyebrow: "Punto de venta para talleres",
          titleHtml: "Cobra servicios y repuestos con <span class=\"pos-highlight\">más fluidez</span>",
          text: "Registra ventas, mano de obra, repuestos y pagos desde una misma pantalla para acelerar el cobro y mantener el proceso comercial del taller mejor ordenado."
        },
        {
          alt: "Punto de venta para taller en computadora y tablet para mostrador, caja y recepción",
          badge: "Caja y mostrador",
          eyebrow: "Cobros más fluidos",
          titleHtml: "Vende desde <span class=\"pos-highlight\">recepción, caja o mostrador</span>",
          text: "Usa computadora o tablet para atender mejor al cliente, consultar saldos, aplicar métodos de pago y cerrar cobros sin frenar la operación."
        },
        {
          alt: "Sistema de punto de venta web y móvil para talleres mecánicos y automotrices",
          badge: "Web y móvil",
          eyebrow: "Cobro desde cualquier lugar",
          titleHtml: "Factura y cobra <span class=\"pos-highlight\">sin depender de una sola estación</span>",
          text: "Accede desde web o móvil para cobrar servicios, repuestos y abonos con continuidad entre recepción, administración y caja."
        },
        {
          badge: "Cierre rápido",
          eyebrow: "Proceso de venta",
          titleHtml: "Completa cada venta con <span class=\"pos-highlight\">más rapidez y control</span>",
          text: "Selecciona productos o servicios, aplica el método de pago y finaliza el cobro en segundos para que la salida del vehículo no se vuelva un cuello de botella."
        }
      ]
    },
    invoicing: {
      titlePrefix: "Facturación Electrónica",
      titleAccent: "Conectada al Punto de Venta",
      slides: [
        {
          alt: "Seguimiento de facturas electrónicas para talleres con punto de venta integrado",
          badge: "Control de comprobantes",
          eyebrow: "Facturación electrónica",
          titleHtml: "Sigue cada factura con <span class=\"fe-highlight\">más claridad</span>",
          text: "Monitorea estados, documentos emitidos y notas de crédito para que el cobro desde punto de venta termine con trazabilidad más completa."
        },
        {
          alt: "Recepción de documentos electrónicos de proveedores para talleres con control administrativo",
          badge: "Compras y gastos",
          eyebrow: "Orden tributario",
          titleHtml: "Recibe gastos y compras <span class=\"fe-highlight\">sin perder orden</span>",
          text: "Controla facturas de proveedores y mantén mejor alineado el punto de venta con compras, inventario y administración del taller."
        },
        {
          alt: "Reenvío rápido de facturas electrónicas por correo o WhatsApp para clientes de talleres",
          badge: "Atención al cliente",
          eyebrow: "Reenvío de documentos",
          titleHtml: "Reenvía comprobantes con <span class=\"fe-highlight\">menos fricción</span>",
          text: "Encuentra documentos emitidos y compártelos por correo o WhatsApp para responder más rápido después del cobro y mejorar la experiencia del cliente."
        },
        {
          alt: "Cálculo automático de prorrata de IVA para talleres con facturación electrónica",
          badge: "Soporte contable",
          eyebrow: "Cálculos automáticos",
          titleHtml: "Automatiza la parte <span class=\"fe-highlight\">tributaria del cobro</span>",
          text: "Reduce trabajo manual con cálculos más precisos que respaldan mejor los cierres administrativos derivados del punto de venta del taller."
        }
      ]
    },
    inventory: {
      titlePrefix: "Software de",
      titleAccent: "Inventario para Punto de Venta",
      slides: [
        {
          alt: "Inventario móvil para talleres que cobran repuestos y productos desde punto de venta",
          badge: "Consulta móvil",
          eyebrow: "Inventario en tiempo real",
          titleHtml: "Consulta productos <span class=\"inv-highlight\">antes de cobrar</span>",
          text: "Revisa existencias y datos clave desde el celular para responder con rapidez cuando el cliente está listo para comprar o retirar su vehículo."
        },
        {
          alt: "Software de inventario para talleres conectado al punto de venta y control de repuestos",
          badge: "Stock para ventas",
          eyebrow: "Inventario conectado a caja",
          titleHtml: "Cobra con <span class=\"inv-highlight\">stock más confiable</span>",
          text: "Consulta disponibilidad, costos y movimientos desde una sola vista para que el punto de venta trabaje con datos más claros al momento del cobro."
        },
        {
          alt: "Alertas de stock para talleres con punto de venta e inventario sincronizado",
          badge: "Alertas y reposición",
          eyebrow: "Prevención operativa",
          titleHtml: "Evita ventas con <span class=\"inv-highlight\">existencias desactualizadas</span>",
          text: "Detecta faltantes y existencias críticas antes de prometer repuestos o productos que podrían retrasar una entrega o afectar el margen."
        },
        {
          alt: "Toma física de inventario para talleres con mayor precisión entre repuestos y ventas",
          badge: "Conteo exacto",
          eyebrow: "Bodega más ordenada",
          titleHtml: "Mantén inventario y ventas <span class=\"inv-highlight\">alineados</span>",
          text: "Actualiza existencias con mayor precisión para que el punto de venta, la facturación y la reposición se apoyen en una base más confiable."
        }
      ]
    },
    reports: {
      titlePrefix: "Software de",
      titleAccent: "Reportes para Punto de Venta",
      slides: [
        {
          alt: "Reportes de ventas y cobros para talleres con punto de venta integrado",
          badge: "Visión comercial",
          eyebrow: "Reportes de punto de venta",
          titleHtml: "Mide ventas y cobros con <span class=\"rep-highlight\">más contexto</span>",
          text: "Analiza desempeño del equipo, flujo de cobro y resultado comercial para entender mejor cómo está rindiendo el punto de venta del taller."
        },
        {
          alt: "Análisis detallado de órdenes, ventas y tiempos en Taller Alpha",
          badge: "Análisis detallado",
          eyebrow: "Decisiones más claras",
          titleHtml: "Profundiza cada cierre con <span class=\"rep-highlight\">mejor trazabilidad</span>",
          text: "Revisa servicios vendidos, tiempos y participación operativa para detectar oportunidades de mejora dentro del proceso comercial y administrativo."
        },
        {
          alt: "Reporte PDF de servicios, repuestos y respaldo documental para clientes de talleres",
          badge: "Respaldo para cliente",
          eyebrow: "Documentación profesional",
          titleHtml: "Entrega reportes con <span class=\"rep-highlight\">más confianza</span>",
          text: "Genera reportes PDF con servicios y repuestos para respaldar el cobro, elevar la percepción profesional del taller y documentar mejor cada entrega."
        }
      ]
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App para Punto de Venta",
      slides: [
        {
          alt: "App de Taller Alpha en iPhone para cobrar, revisar órdenes y atender clientes del taller",
          badge: "App Store",
          eyebrow: "Punto de venta en iPhone",
          titleHtml: "Lleva tu caja <span class=\"download-highlight\">en App Store</span>",
          text: "Consulta cobros, órdenes y datos del cliente desde iPhone para mantener continuidad entre recepción, mostrador y administración."
        },
        {
          alt: "Aplicación de Taller Alpha en Android para cobros, ventas y operación del taller",
          badge: "Google Play",
          eyebrow: "Punto de venta en Android",
          titleHtml: "Gestiona ventas <span class=\"download-highlight\">desde Android</span>",
          text: "Usa Android para revisar saldos, dar seguimiento a cobros y mantener visible la información clave del punto de venta desde cualquier lugar."
        },
        {
          alt: "Acceso web de Taller Alpha para gestionar punto de venta, inventario y reportes desde computadora",
          badge: "Acceso web",
          eyebrow: "Trabajo en escritorio",
          titleHtml: "Opera también <span class=\"download-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para trabajar caja, ventas, inventario y reportes con una experiencia completa en escritorio."
        }
      ]
    }
  } as const;

export type PuntoVentaCopy = Translation<typeof es>;

export default es;
