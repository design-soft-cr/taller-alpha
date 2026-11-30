import type { Translation } from "../index";

/**
 * Textos de la página de precios en español.
 *
 * ⚠️ FRONTERA IMPORTANTE — aquí NO va nada comercial:
 *   - los `id` de plan (`basico`, `pro`, `premium`, `empresarial`)
 *   - los precios (US$50, US$70, ...)
 *   - los `href` de checkout y los plan IDs de PayPal
 *
 * Todo eso vive en el componente y en `src/utils/checkout.ts`, que es el
 * bundle que corre en el navegador. Separarlo así garantiza que traducir un
 * texto nunca pueda alterar un precio ni romper un enlace de pago.
 */
const es = {
  heading: {
    prefix: "Planes que se ",
    accent: "Adaptan",
    suffix: " a tu Taller"
  },

  page: {
    description:
      "Elige el plan que mejor se ajuste a las necesidades de tu taller automotriz y comienza a optimizar tu operación hoy mismo.",
    billingAria: "Seleccionar período de pago",
    monthly: "Mensual",
    annual: "Anual",
    annualSaving: "AHORRA 2 MESES",
    priceNote: "Precios en dólares estadounidenses con impuestos incluidos.",
    popular: "Más Popular",
    viewDetail: "Ver detalles",
    selectPlan: "Seleccionar",
    checkout: "Ir al checkout de",
    contactSales: "Contactar ventas para",
    mobileHeading: "Escoge tu plan",
    videoTitle: "Video del plan",
    videoSubtitle: "Conoce mejor las funcionalidades del plan seleccionado.",
    closeVideo: "Cerrar video",
    detail: "Ver detalle de"
  },

  /** Mensaje de WhatsApp del plan Enterprise (el número vive en el componente). */
  enterpriseWhatsappMessage:
    "Hola, visité su página web y me gustaría recibir más información sobre las funcionalidades y precios del sistema Taller Alpha. Gracias.",

  /** Sólo texto de cada plan. El precio y el `href` NO están aquí a propósito. */
  plans: {
    basico: {
      name: "Plan Básico",
      monthlyPeriod: "/mes",
      annualPeriod: "/año",
      users: "1 usuario",
      access: "App móvil + Sistema web",
      description: "Gestiona todo el trabajo de tus equipos en un solo lugar",
      ctaLabel: "Comenzar ahora"
    },
    pro: {
      name: "Plan PRO",
      monthlyPeriod: "/mes",
      annualPeriod: "/año",
      users: "5 usuarios",
      access: "App móvil + Sistema web",
      description: "Colabora y optimiza tu trabajo entre equipos",
      ctaLabel: "Comenzar ahora",
      videoLabel: "¿Por qué elegir Pro?"
    },
    premium: {
      name: "Plan Premium",
      monthlyPeriod: "/mes",
      annualPeriod: "/año",
      users: "Usuarios ilimitados",
      access: "App móvil + Sistema web",
      description: "Centraliza flujos de trabajo complejos a escala",
      ctaLabel: "Comenzar ahora",
      videoLabel: "¿Por qué elegir Premium?"
    },
    empresarial: {
      name: "Plan Enterprise",
      users: "Usuarios ilimitados",
      access: "App móvil + Sistema web",
      description: "Solución a medida para equipos exigentes y soporte dedicado",
      ctaLabel: "Contactar a Ventas"
    }
  },

  /**
   * `inherited: true` marca el grupo que resume el plan anterior ("Incluye
   * Plan Básico, más:"). Antes esto se detectaba con
   * `title.startsWith("Incluye")`, así que traducir el título rompía el estilo.
   */
  featureGroups: {
    basico: [
      {
        title: "Facturación y Ventas",
        items: [
          { label: "Punto de venta y facturación", tooltip: "Realiza facturas, apartados y cierres de caja de forma precisa desde un mismo flujo." },
          { label: "Facturación Electrónica", tooltip: "Genera facturación electrónica para mercados compatibles desde el mismo flujo administrativo." },
          { label: "Cotizaciones", tooltip: "Controla proformas y conviértelas en órdenes de trabajo cuando el cliente aprueba." }
        ]
      },
      {
        title: "Gestión de Taller",
        items: [
          { label: "Módulo de Gestión de Taller", tooltip: "Administra órdenes, estado del vehículo, imágenes y daños desde un expediente centralizado." },
          { label: "Control de Citas", tooltip: "Agenda, da seguimiento y convierte citas en órdenes con mejor trazabilidad." },
          { label: "Órdenes Online", tooltip: "Permite a tus clientes consultar el avance del vehículo con una experiencia más profesional." },
          { label: "Seguimiento WhatsApp + Correo", tooltip: "Notifica avances del servicio en etapas clave por WhatsApp y correo electrónico." }
        ]
      },
      {
        title: "Servicios Adicionales",
        items: [
          { label: "Módulo Lavacar", tooltip: "Agiliza la recepción y el control de vehículos en áreas de lavado." },
          { label: "Módulo de compras", tooltip: "Actualiza inventario y lleva control de cuentas por pagar desde las compras." },
          { label: "Módulo de Gastos", tooltip: "Registra gastos del negocio, tanto de contado como de crédito." },
          { label: "Módulo de Contactos", tooltip: "Centraliza proveedores, clientes y usuarios del sistema en un solo lugar." }
        ]
      },
      {
        title: "Reportes",
        items: [
          { label: "5 reportes por cada área", tooltip: "Consulta reportes clave de ventas, taller, compras, gastos y más." }
        ]
      },
      {
        title: "Módulos Adicionales (Costo Extra)",
        items: [
          { label: "Módulo de Recursos Humanos", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Contabilidad", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de tienda en línea", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Marcadas", tooltip: "Disponible como módulo adicional con costo extra." }
        ]
      }
    ],

    pro: [
      {
        title: "Incluye Plan Básico, más:",
        inherited: true,
        items: [
          { label: "Facturación OFFLINE (En aplicación móvil)", tooltip: "Permite facturar desde la app móvil incluso sin conexión a internet.", highlight: true }
        ]
      },
      {
        title: "Módulo de Bancos",
        items: [
          { label: "Módulo de Bancos", tooltip: "Registra cuentas bancarias y concilia movimientos con más orden." },
          { label: "Módulo de recordatorios de mantenimientos", tooltip: "Envía recordatorios automáticos según el historial y las necesidades del vehículo." }
        ]
      },
      {
        title: "Gestión Avanzada",
        items: [
          { label: "Despacho de órdenes", tooltip: "Controla la entrega de vehículos y el proceso de cobro al finalizar el servicio." },
          { label: "Módulo de Gestión de Taller Avanzado", tooltip: "Automatiza el flujo de órdenes y controla tiempos por etapa del taller." },
          { label: "Islas de trabajo dinámicas", tooltip: "Proyecta las órdenes activas y su estado para mejorar la coordinación del equipo." },
          { label: "Control y pago de mano de obra de mecánicos", tooltip: "Calcula y gestiona comisiones y pagos por trabajos realizados." }
        ]
      },
      {
        title: "Administración",
        items: [
          { label: "Módulo para importar cuentas por cobrar y por pagar", tooltip: "Facilita la migración desde otro sistema cargando saldos pendientes." },
          { label: "Administrador de encuestas", tooltip: "Envía encuestas de satisfacción para conocer la opinión de tus clientes." },
          { label: "Módulo de Fidelidad de clientes", tooltip: "Permite implementar beneficios y recompensas para mejorar la retención." }
        ]
      },
      {
        title: "Reportes",
        items: [
          { label: "15 reportes por cada área", tooltip: "Obtén reportes más detallados para decisiones operativas y administrativas." }
        ]
      },
      {
        title: "Módulos Adicionales (Costo Extra)",
        items: [
          { label: "Módulo de Recursos Humanos", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Contabilidad", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de tienda en línea", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Marcadas", tooltip: "Disponible como módulo adicional con costo extra." }
        ]
      }
    ],

    premium: [
      {
        title: "Incluye Plan PRO, más:",
        inherited: true,
        items: [
          { label: "Facturación masiva por Excel", tooltip: "Genera múltiples facturas desde una plantilla de Excel sin procesos manuales repetitivos.", highlight: true },
          { label: "Despacho de bodega", tooltip: "Agiliza el despacho de productos y repuestos desde bodega.", highlight: true },
          { label: "Lista de cobros", tooltip: "Gestiona cuentas por cobrar por día, semana o períodos personalizados.", highlight: true }
        ]
      },
      {
        title: "Funciones Avanzadas",
        items: [
          { label: "Diagnóstico con listas sugeridas", tooltip: "Sugiere inspecciones y servicios cuando se detectan piezas o trabajos relacionados." },
          { label: "Enderezado y pintura", tooltip: "Incluye herramientas especializadas para talleres con línea de enderezado y pintura." },
          { label: "Kanban personalizable", tooltip: "Personaliza columnas, colores, semáforos." }
        ]
      },
      {
        title: "Módulos de Compras",
        items: [
          { label: "Módulo de Compras Externas", tooltip: "Controla compras que no forman parte de la actividad principal del taller." },
          { label: "Módulo de Subsidios", tooltip: "Configura subsidios para clientes o colaboradores cuando tu operación lo requiera." },
          { label: "Módulo de Ruteo", tooltip: "Optimiza entregas o rutas con apoyo de integraciones como Waze y Google Maps." },
          { label: "Módulo de Marketing", tooltip: "Envía campañas y promociones por correo para reforzar la relación con tus clientes." }
        ]
      },
      {
        title: "Integración",
        items: [
          { label: "Carga automática de Facturas XML", tooltip: "Importa comprobantes y actualiza información de compras de forma más eficiente." }
        ]
      },
      {
        title: "Reportes",
        items: [
          { label: "Más de 30 reportes por cada área", tooltip: "Accede a una biblioteca amplia de reportes y exportaciones para análisis avanzados." }
        ]
      },
      {
        title: "Módulos Adicionales (Costo Extra)",
        items: [
          { label: "Módulo de Recursos Humanos", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Contabilidad", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de tienda en línea", tooltip: "Disponible como módulo adicional con costo extra." },
          { label: "Módulo de Marcadas", tooltip: "Disponible como módulo adicional con costo extra." }
        ]
      }
    ],

    empresarial: [
      {
        title: "Incluye Plan Premium, más:",
        inherited: true,
        items: [
          { label: "Módulo de marcadas", tooltip: "Incluye el control de marcación y asistencia para empleados." },
          { label: "Módulo de Recursos Humanos", tooltip: "Incluye gestión de personal, asistencia y procesos relacionados." },
          { label: "Módulo de Contabilidad", tooltip: "Incluye herramientas contables para un control financiero más completo." },
          { label: "Módulo de tienda en línea", tooltip: "Incluye la integración de venta online con inventario y operación." }
        ]
      }
    ]
  }
} as const;

/** Forma que debe cumplir cualquier traducción de la página de precios. */
export type PricingCopy = Translation<typeof es>;

/** Identificadores de plan: contrato compartido con checkout. No traducir. */
export type PricingPlanId = keyof typeof es.plans;

export default es;
