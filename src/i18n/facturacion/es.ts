import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Facturación Electrónica para Talleres | Taller Alpha",
      metaTitle: "Facturación Electrónica para Talleres Mecánicos | Taller Alpha",
      description: "Software de facturación electrónica para talleres mecánicos y automotrices que ayuda a cobrar con más orden, emitir facturas válidas y controlar pagos, abonos y cierres desde una sola plataforma.",
      keywords: "facturación electrónica para talleres, sistema de facturación para taller mecánico, software de facturación para talleres automotrices, punto de venta para talleres, facturar en taller mecánico, taller alpha facturación",
      ogImageAlt: "Facturación electrónica para talleres mecánicos con Taller Alpha",
      breadcrumb: "Facturación Electrónica para Talleres",
      schemaSubcategory: "Software de facturación electrónica para talleres mecánicos y automotrices",
      schemaDescription: "Software de facturación electrónica para talleres mecánicos y automotrices que ayuda a cobrar con más orden, emitir comprobantes válidos y controlar pagos, abonos y cierres desde una sola plataforma.",
      features: [
        "Facturación electrónica para talleres",
        "Punto de venta integrado",
        "Cobro desde app móvil",
        "Control de pagos y abonos",
        "Cierre de caja",
        "Facturación web y multi-dispositivo"
      ]
    },
    hero: {
      kicker: "Facturación electrónica para talleres",
      titlePrefix: "Facturación Electrónica",
      titleAccent: "para Talleres",
      description: "Cobra con más orden, emite facturas electrónicas válidas y controla pagos, abonos y cierres desde un software para talleres que conecta operación, punto de venta y administración.",
      sliderAria: "Vistas de facturación electrónica para talleres en Taller Alpha",
      dotsAria: "Navegación del hero de facturación electrónica",
      pauseAria: "Pausar carrusel",
      slides: [
        {
          alt: "Orden del taller lista para facturación electrónica con servicios y repuestos verificados",
          badge: "Paso 1: Orden terminada",
          eyebrow: "Preparación de cobro",
          titleHtml: "Orden lista para <span class=\"fac-highlight\">facturar</span>",
          text: "Revisa servicios, repuestos y montos antes del cobro final para emitir una factura electrónica más clara y reducir errores administrativos."
        },
        {
          alt: "Punto de venta para talleres automotrices conectado con facturación electrónica y control de pagos",
          badge: "Punto de venta",
          eyebrow: "Interfaz de caja",
          titleHtml: "Procesa pagos con <span class=\"fac-highlight\">más control</span>",
          text: "Visualiza el cobro desde caja, aplica métodos de pago y genera facturas electrónicas válidas desde un flujo más ordenado para el taller."
        },
        {
          alt: "Facturación electrónica desde la app de Taller Alpha para talleres mecánicos y automotrices",
          badge: "App móvil",
          eyebrow: "Cobro inmediato",
          titleHtml: "Factura desde la <span class=\"fac-highlight\">app móvil</span>",
          text: "Cobra frente al cliente, registra pagos y emite comprobantes electrónicos desde el celular para agilizar entregas y atención en mostrador."
        },
        {
          alt: "Facturación electrónica en tablet para talleres con atención ágil al cliente",
          badge: "Multi-dispositivo",
          eyebrow: "Experiencia en mostrador",
          titleHtml: "Atiende con una gestión <span class=\"fac-highlight\">más fluida</span>",
          text: "Usa tablet o pantalla grande para explicar el cobro con más claridad, mejorar la experiencia del cliente y cerrar ventas con mayor agilidad."
        },
        {
          alt: "Software web de facturación electrónica para talleres con control de pagos, crédito y cierre de caja",
          badge: "Cierre administrativo",
          eyebrow: "Administración de pagos",
          titleHtml: "Control total de <span class=\"fac-highlight\">facturación</span>",
          text: "Administra pagos, crédito, abonos y cierre de caja desde un solo sistema de facturación electrónica para talleres mecánicos y automotrices."
        }
      ]
    },
    collision: {
      titlePrefix: "Facturación para",
      titleAccent: "Enderezado y Pintura",
      sliderAria: "Facturación para talleres de enderezado y pintura con control de cobro y comprobantes",
      dotsAria: "Navegación de facturación para enderezado y pintura",
      slides: [
        {
          alt: "Facturación electrónica para talleres de enderezado y pintura con cobro claro de servicios y materiales",
          badge: "Facturación electrónica",
          eyebrow: "Cobro más ordenado",
          titleHtml: "Factura reparaciones con <span class=\"fac-highlight\">menos errores</span>",
          text: "Convierte trabajos de enderezado y pintura en cobros más claros para cliente o aseguradora, con mejor control administrativo y menos pasos manuales."
        },
        {
          alt: "Cobros y abonos para trabajos de colisión en taller automotriz con control de caja y facturación",
          badge: "Abonos y saldos",
          eyebrow: "Control de caja",
          titleHtml: "Controla abonos, saldos y <span class=\"fac-highlight\">formas de pago</span>",
          text: "Registra anticipos, cobros parciales y saldos pendientes de órdenes de colisión para mantener una caja más ordenada y una entrega más segura."
        },
        {
          alt: "Comprobantes y documentos de facturación para talleres de enderezado y pintura con respaldo profesional",
          badge: "Comprobantes claros",
          eyebrow: "Respaldo administrativo",
          titleHtml: "Entrega comprobantes <span class=\"fac-highlight\">más claros y profesionales</span>",
          text: "Documenta materiales, mano de obra y servicios de pintura con una presentación más profesional para respaldar mejor cada trabajo facturado."
        }
      ]
    },
    tax: {
      badgePrefix: "Control Tributario",
      badgeAccent: "Automatizado",
      description: "Ordena la facturación electrónica de tu taller con seguimiento de comprobantes, recepción de documentos, reenvío de facturas y cálculos tributarios más claros.",
      sliderAria: "Control tributario automatizado con reportes de facturas, recepción de gastos, reenvío de comprobantes y prorrata de IVA",
      dotsAria: "Navegación de control tributario automatizado",
      slides: [
        {
          alt: "Reporte de facturas electrónicas para talleres con seguimiento del estado de comprobantes, notas de crédito y descargas PDF o XML",
          badge: "Reporte de facturas",
          eyebrow: "Control tributario",
          titleHtml: "Da seguimiento a tus <span class=\"fe-highlight\">facturas electrónicas</span>",
          text: "Monitorea el estado de comprobantes, notas de crédito y documentos emitidos para detectar rechazos, validar envíos y descargar PDF o XML con más rapidez."
        },
        {
          alt: "Recepción y aceptación de documentos electrónicos de proveedores para talleres con validación tributaria",
          badge: "Recepción de gastos",
          eyebrow: "Administración de compras",
          titleHtml: "Recibe y valida <span class=\"fe-highlight\">documentos de proveedores</span>",
          text: "Controla compras y gastos del taller con recepción y aceptación de facturas electrónicas de proveedores, manteniendo mejor orden tributario y administrativo."
        },
        {
          alt: "Reenvío rápido de facturas electrónicas por correo o WhatsApp para clientes de talleres mecánicos y automotrices",
          badge: "Reenvío de correos",
          eyebrow: "Atención al cliente",
          titleHtml: "Reenvía facturas con <span class=\"fe-highlight\">menos fricción</span>",
          text: "Encuentra comprobantes ya emitidos y reenvíalos por correo o WhatsApp para responder más rápido al cliente y mantener mejor trazabilidad documental."
        },
        {
          alt: "Cálculo automático de prorrata de IVA para talleres con facturación electrónica y control tributario",
          badge: "Prorrata de IVA",
          eyebrow: "Cálculos contables",
          titleHtml: "Automatiza la <span class=\"fe-highlight\">prorrata del IVA</span>",
          text: "Calcula la prorrata de IVA de forma automática para mantener mayor precisión tributaria, reducir trabajo manual y respaldar mejor tus cierres contables."
        }
      ]
    },
    inventory: {
      titlePrefix: "Inventario para",
      titleAccent: "Facturación",
      sliderAria: "Inventario para talleres conectado con facturación electrónica y control de repuestos",
      dotsAria: "Navegación del inventario conectado a facturación",
      slides: [
        {
          alt: "Inventario móvil para talleres que necesitan consultar repuestos y productos mientras facturan servicios y ventas",
          badge: "Consulta móvil",
          eyebrow: "Inventario para facturación",
          titleHtml: "Consulta repuestos <span class=\"inv-highlight\">antes de facturar</span>",
          text: "Revisa existencias, productos y datos clave desde el celular para responder rápido cuando el taller necesite vender, facturar o cerrar una orden."
        },
        {
          alt: "Software de inventario para talleres automotrices conectado con facturación electrónica y control de repuestos",
          badge: "Control de repuestos",
          eyebrow: "Inventario conectado a caja",
          titleHtml: "Facturación con <span class=\"inv-highlight\">stock más claro</span>",
          text: "Conecta inventario y facturación electrónica para cobrar repuestos, servicios y materiales con más orden y menos riesgo de errores en caja."
        },
        {
          alt: "Sistema de inventario con alertas de stock para talleres que venden y facturan repuestos con mayor control",
          badge: "Stock y alertas",
          eyebrow: "Continuidad operativa",
          titleHtml: "Evita cobros con <span class=\"inv-highlight\">existencias desactualizadas</span>",
          text: "Detecta faltantes y existencias críticas antes de facturar para proteger márgenes, evitar promesas erróneas y mejorar el flujo del taller."
        },
        {
          alt: "Toma física de inventario con escaneo para talleres que buscan más precisión entre repuestos y facturación",
          badge: "Toma física",
          eyebrow: "Conteo y precisión",
          titleHtml: "Alinea inventario y <span class=\"inv-highlight\">facturación real</span>",
          text: "Realiza toma física con escaneo de códigos para mantener repuestos, costos y documentos de cobro con una base más confiable."
        }
      ],
      dotsAria2: "Navegación del inventario conectado a facturación electrónica"
    },
    reports: {
      titlePrefix: "Reportes de",
      titleAccent: "Facturación Electrónica",
      description: "Mide ventas, comprobantes, desempeño operativo y trazabilidad documental para tener una visión más clara del cobro dentro del taller.",
      sliderAria: "Reportes de facturación electrónica con desempeño del equipo, análisis detallado y reportes PDF",
      dotsAria: "Navegación de reportes de facturación electrónica",
      slides: [
        {
          badge: "Desempeño del equipo",
          eyebrow: "Reportes de cobro",
          titleHtml: "Detecta qué cobros <span class=\"rep-highlight\">sí mejoran el negocio</span>",
          alt: "Reportes de facturación electrónica para talleres con control de ventas, desempeño y documentos emitidos",
          eyebrow2: "Reportes de facturación",
          text: "Analiza ventas, cobros, productividad y desempeño del equipo para entender cómo impacta la facturación electrónica en la rentabilidad del taller."
        },
        {
          alt: "Análisis detallado de órdenes, tiempos y documentos de facturación electrónica para talleres automotrices",
          badge: "Análisis detallado",
          eyebrow: "Control administrativo",
          titleHtml: "Analiza cada orden con <span class=\"rep-highlight\">más trazabilidad</span>",
          text: "Revisa servicios facturados, tiempos, tareas y participación del equipo para tomar decisiones más claras desde una sola vista administrativa."
        },
        {
          alt: "Reportes PDF para clientes de talleres con servicios, repuestos y comprobantes documentados",
          badge: "Reporte en PDF",
          eyebrow: "Respaldo para el cliente",
          titleHtml: "Entrega reportes con <span class=\"rep-highlight\">más respaldo profesional</span>",
          text: "Genera reportes PDF con servicios, repuestos y documentos relacionados al cobro para elevar la confianza del cliente y respaldar mejor cada factura."
        }
      ]
    },
    clients: {
      kicker: "Talleres que facturan con más orden",
      title: "Empresas que ya usan",
      description: "Taller Alpha ayuda a talleres mecánicos y automotrices a ordenar facturación, cobros, inventario, órdenes y reportes desde una sola plataforma profesional.",
      logosAlt: "Logos de empresas y talleres que confían en Taller Alpha",
      aria: "Empresas que usan Taller Alpha"
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App para Facturación",
      description: "Descarga la app de Taller Alpha en App Store o Google Play, o accede desde navegador web para gestionar facturación electrónica, cobros, órdenes e inventario desde cualquier dispositivo.",
      sliderAria: "Opciones para descargar o acceder a Taller Alpha para facturación electrónica",
      dotsAria: "Navegación de descarga de app para facturación electrónica",
      browsersAria: "Navegadores compatibles para facturación electrónica en Taller Alpha",
      browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
      recommendPrefix: "Recomendamos",
      recommendSuffix: "para una experiencia más estable.",
      appleAvailability: "Disponible para iPhone y iPad",
      appleAria: "Descargar Taller Alpha en App Store",
      androidAvailability: "Disponible para teléfonos Android",
      androidAria: "Descargar Taller Alpha en Google Play",
      slides: [
        {
          alt: "App de Taller Alpha en App Store para consultar facturación electrónica, cobros y órdenes desde iPhone",
          badge: "App Store",
          eyebrow: "Facturación en iPhone",
          titleHtml: "Lleva la facturación <span class=\"download-highlight\">en App Store</span>",
          text: "Usa la app de Taller Alpha en iPhone para revisar cobros, órdenes, clientes y datos clave del taller desde cualquier lugar."
        },
        {
          alt: "App de Taller Alpha en Google Play para dar seguimiento a facturación electrónica y operación del taller desde Android",
          badge: "Google Play",
          eyebrow: "Facturación en Android",
          titleHtml: "Gestiona cobros <span class=\"download-highlight\">desde Android</span>",
          text: "Accede a la facturación electrónica, consultas de clientes y operación diaria del taller desde Android sin depender de una sola estación."
        },
        {
          alt: "Acceso web de Taller Alpha para gestionar facturación electrónica, inventario, cobros y clientes desde computadora",
          badge: "Acceso web",
          eyebrow: "Facturación desde navegador",
          titleHtml: "Trabaja también <span class=\"download-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para administrar facturación electrónica, órdenes, inventario, cobros y reportes con una experiencia fluida en escritorio."
        }
      ]
    },
    pos: {
      titlePrefix: "Punto de Venta para",
      sliderAria: "Punto de venta para talleres conectado con facturación electrónica, cobros y comprobantes",
      dotsAria: "Navegación del punto de venta conectado a facturación electrónica",
      slides: [
        {
          alt: "Punto de venta para talleres conectado con facturación electrónica, cobros de servicios y repuestos desde una sola plataforma",
          badge: "Cobro y facturación",
          eyebrow: "Punto de venta para talleres",
          titleHtml: "Convierte órdenes en <span class=\"pos-highlight\">cobros más ágiles</span>",
          text: "Pasa de la orden de trabajo al cobro final con un punto de venta conectado a la facturación electrónica para talleres mecánicos y automotrices."
        },
        {
          alt: "Punto de venta en computadora y tablet para talleres con facturación electrónica y cierre de caja más ordenado",
          badge: "Mostrador y caja",
          eyebrow: "Cobros más fluidos",
          titleHtml: "Cobra desde <span class=\"pos-highlight\">caja, mostrador o recepción</span>",
          text: "Usa computadora o tablet para facturar, aplicar métodos de pago y cerrar ventas con una experiencia más clara para el equipo y el cliente."
        },
        {
          alt: "Facturación electrónica móvil para talleres con registro de abonos, pagos y repuestos desde web o celular",
          badge: "Web y móvil",
          eyebrow: "Facturación flexible",
          titleHtml: "Registra pagos y abonos <span class=\"pos-highlight\">desde cualquier dispositivo</span>",
          text: "Factura servicios, repuestos y abonos desde web o móvil para mantener continuidad entre operación, caja y control administrativo."
        },
        {
          badge: "Cierre del servicio",
          eyebrow: "Facturación en segundos",
          titleHtml: "Emite comprobantes con <span class=\"pos-highlight\">más velocidad y control</span>",
          text: "Finaliza cobros en segundos, aplica formas de pago y emite comprobantes o facturas electrónicas desde un flujo pensado para talleres."
        }
      ]
    }
  } as const;

export type FacturacionCopy = Translation<typeof es>;

export default es;
