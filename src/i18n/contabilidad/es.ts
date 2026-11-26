import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Software Contable para Talleres | Taller Alpha",
      description: "Software contable para talleres mecánicos y automotrices que ayuda a controlar ingresos, gastos, cuentas por cobrar, balances y movimientos financieros desde una sola plataforma.",
      keywords: "software contable para talleres, contabilidad para taller mecánico, software contable automotriz, cuentas por cobrar para talleres, control financiero para talleres, taller alpha contabilidad",
      ogImageAlt: "Software contable para talleres con Taller Alpha",
      breadcrumb: "Software Contable para Talleres",
      schemaSubcategory: "Software contable para talleres mecánicos y automotrices",
      features: [
        "Dashboard financiero",
        "Cuentas por cobrar",
        "Balance de comprobación",
        "Catálogo de cuentas",
        "Centros de costo",
        "Periodos contables"
      ]
    },
    hero: {
      imageAlt: "Software contable para talleres mecánicos y automotrices",
      titlePrefix: "Software",
      titleAccent: "Contable para Talleres",
      mobileDescription: "Controla ingresos, gastos, cuentas por cobrar y salud financiera del taller desde una sola plataforma.",
      description: "Usa un software contable para talleres mecánicos y automotrices que te ayude a controlar ingresos, gastos, cuentas por cobrar, balances y movimientos clave para tomar decisiones financieras más claras.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Ingresos y gastos",
        "Cuentas por cobrar",
        "Control financiero"
      ]
    },
    problems: {
      aria: "Problemas que resuelve el control contable conectado",
      imageAlt: "Dashboard de contabilidad de Taller Alpha para consultar ingresos, gastos y cuentas por cobrar",
      titlePrefix: "Contabilidad del taller",
      titleAccent: "sin información dispersa",
      description: "Cuando ingresos, gastos, cobros y movimientos se revisan por separado, es más difícil entender la salud financiera del negocio y decidir con claridad.",
      cards: [
        {
          title: "Menos búsquedas manuales",
          text: "Consulta la información financiera desde un mismo contexto."
        },
        {
          title: "Más visibilidad",
          text: "Revisa ingresos, gastos y cuentas por cobrar sin perder la relación entre los datos."
        },
        {
          title: "Una sola vista financiera",
          text: "Para revisar los datos que importan antes de decidir."
        }
      ]
    },
    entries: {
      aria: "Vistas de gestión contable",
      titlePrefix: "Asientos y",
      titleAccent: "contabilización",
      description: "Revisa el registro contable del taller y atiende documentos pendientes sin separar el movimiento de su contexto.",
      cards: [
        {
          title: "Asientos contables",
          subtitle: "Revisa el estado y el origen de cada registro.",
          text: "Consulta asientos ingresados, aprobados, pendientes o anulados con número, fecha, concepto, estado, módulo y documento relacionado.",
          alt: "Asientos contables de Taller Alpha con número, fecha, concepto, estado, módulo y documento"
        },
        {
          title: "Documentos pendientes",
          subtitle: "Identifica qué movimiento requiere atención.",
          text: "Revisa y contabiliza movimientos de ventas, compras, gastos y otros módulos por fecha, cliente o proveedor, monto, tipo y motivo pendiente.",
          alt: "Contabilización de documentos de Taller Alpha con movimientos pendientes de ventas, compras y gastos"
        }
      ]
    },
    reports: {
      titlePrefix: "Decide con",
      titleAccent: "información clara",
      description: "Cada reporte contable mantiene los datos relevantes a la vista para entender mejor la situación financiera del taller.",
      items: [
        {
          title: "Libro mayor",
          text: "Cuentas, débitos, créditos y saldo final. Revisa además cada movimiento por cuenta contable.",
          alt: "Reporte de libro mayor con cuentas, débitos, créditos y saldo final"
        },
        {
          title: "Balanza de comprobación",
          text: "Estado de cuadre, calidad de saldos, variación del período y cuentas con mayor saldo.",
          alt: "Balanza de comprobación con estado de cuadre y análisis de saldos"
        },
        {
          title: "Estado de resultados",
          text: "Ingresos, egresos, utilidad, evolución mensual y composición de gastos operativos.",
          alt: "Estado de resultados con ingresos, egresos y utilidad del período"
        },
        {
          title: "Situación financiera",
          text: "Liquidez, endeudamiento, solvencia y balance entre activos, pasivos y patrimonio.",
          alt: "Estado de situación financiera con liquidez, endeudamiento y patrimonio"
        }
      ]
    },
    assets: {
      titlePrefix: "Controla tus",
      titleAccent: "activos fijos",
      description: "Organiza los tipos de activos y revisa su valor, depreciación y evolución desde una misma vista contable.",
      cards: [
        {
          title: "Tipos de activos",
          subtitle: "Define cada categoría",
          text: "Administra el nombre y las cuentas asociadas al activo, al gasto de depreciación y a la depreciación acumulada.",
          alt: "Administración de tipos de activos con nombre y cuentas contables relacionadas"
        },
        {
          title: "Activos fijos",
          subtitle: "Consulta su estado y valor",
          text: "Revisa valor bruto, depreciación acumulada, valor neto, próximos movimientos y el detalle de cada activo.",
          alt: "Resumen de activos fijos con valor bruto, depreciación acumulada, valor neto y evolución"
        }
      ]
    },
    cta: {
      titlePrefix: "Controla la",
      titleAccent: "contabilidad del taller"
    }
  } as const;

export type ContabilidadCopy = Translation<typeof es>;

export default es;
