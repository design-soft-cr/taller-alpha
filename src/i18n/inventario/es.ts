import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Sistema de Inventario para Talleres | Taller Alpha",
      description: "Software de control de inventario para talleres mecánicos y automotrices que ayuda a mantener repuestos exactos, recibir alertas de bajo stock y conectar existencias con compras, órdenes y facturación.",
      keywords: "sistema de inventario para talleres, software de inventario para taller mecánico, control de repuestos para talleres, inventario automotriz, alertas de stock para talleres, taller alpha inventario",
      ogImageAlt: "Sistema de inventario para talleres con Taller Alpha",
      breadcrumb: "Sistema de Inventario para Talleres",
      schemaSubcategory: "Software de control de inventario para talleres mecánicos y automotrices",
      features: [
        "Control de inventario para talleres",
        "Alertas de bajo stock",
        "Compras conectadas",
        "Repuestos vinculados a órdenes",
        "Inventario sincronizado con facturación",
        "Toma física y control de existencias"
      ]
    },
    hero: {
      imageAlt: "Software de control de inventario para talleres mecánicos y automotrices",
      kicker: "Software de Control de Inventario",
      titlePrefix: "Software de",
      titleAccent: "Inventario para Talleres",
      mobileDescription: "Evita repuestos perdidos y faltantes con alertas de stock y control conectado a compras, órdenes y facturación.",
      description: "Usa un software de inventario para talleres mecánicos y automotrices que te ayude a controlar repuestos, recibir alertas automáticas de bajo stock y mantener existencias sincronizadas con compras, órdenes de reparación y facturación.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Repuestos exactos",
        "Alertas de stock",
        "Compras y facturación"
      ]
    },
    software: {
      titlePrefix: "Software de",
      titleAccent: "Inventario",
      description: "Organiza repuestos, productos, mermas y cargas masivas desde un software de inventario para talleres que conecta existencias con compras, órdenes y facturación.",
      sliderAria: "Software de inventario para talleres con catálogo de repuestos, creación de productos, control de mermas e importación por Excel",
      dotsAria: "Navegación del software de inventario",
      slides: [
        {
          alt: "Catálogo web de repuestos para talleres con control de existencias, categorías y consulta en tiempo real",
          badge: "Catálogo web",
          eyebrow: "Gestión de inventario",
          titleHtml: "Catálogo de <span class=\"invw-highlight\">repuestos</span>",
          text: "Visualiza tu catálogo completo de productos, filtra por categorías y mantén un control más claro de las existencias en tiempo real dentro del taller."
        },
        {
          alt: "Registro y edición de productos para inventario de talleres con precios, ubicaciones y códigos de barra",
          badge: "Registro rápido",
          eyebrow: "Creación de productos",
          titleHtml: "Agrega o edita <span class=\"invw-highlight\">productos</span>",
          text: "Registra nuevos repuestos, define precios, ubicaciones de bodega y códigos de barra para mantener tu inventario actualizado con menos fricción."
        },
        {
          alt: "Reporte de productos dañados o mermas en inventario para talleres con ajuste de stock y trazabilidad",
          badge: "Control de mermas",
          eyebrow: "Productos dañados",
          titleHtml: "Reporte de <span class=\"invw-highlight\">mermas y daños</span>",
          text: "Registra piezas defectuosas o dañadas con su motivo para descontarlas del stock y conservar cifras más reales en tu inventario automotriz."
        },
        {
          alt: "Importación masiva de inventario por Excel para talleres con carga rápida de productos, existencias y precios",
          badge: "Importación masiva",
          eyebrow: "Migración de datos",
          titleHtml: "Sube tu inventario por <span class=\"invw-highlight\">Excel</span>",
          text: "Importa productos, existencias y precios en bloque mediante una plantilla de Excel para ahorrar tiempo y acelerar la puesta en marcha del inventario."
        }
      ]
    },
    admin: {
      titlePrefix: "Administración de",
      titleAccent: "Productos",
      description: "Configura categorías, proveedores, impuestos, precios y bodegas desde un software de inventario para talleres pensado para operar con más orden.",
      sliderAria: "Administración de productos con categorías, proveedores, cabys, iva, precios y ubicaciones",
      dotsAria: "Navegación de administración de productos",
      slides: [
        {
          alt: "Administración de categorías para organizar repuestos en inventario automotriz",
          badge: "Categorías",
          eyebrow: "Clasificación de inventario",
          titleHtml: "Organiza tu catálogo con <span class=\"adminprod-highlight\">categorías</span>",
          text: "Crea y administra categorías para ordenar mejor el inventario, agilizar búsquedas y mantener un catálogo más claro para el equipo."
        },
        {
          alt: "Administración de proveedores para compras y reabastecimiento de inventario en talleres",
          badge: "Proveedores",
          eyebrow: "Gestión de compras",
          titleHtml: "Centraliza tus <span class=\"adminprod-highlight\">proveedores</span>",
          text: "Mantén la información de proveedores actualizada para agilizar compras, seguimiento de repuestos y procesos de reabastecimiento."
        },
        {
          alt: "Asignación de códigos CABYS a productos de inventario para talleres",
          badge: "Códigos fiscales",
          eyebrow: "Cumplimiento fiscal",
          titleHtml: "Asigna códigos <span class=\"adminprod-highlight\">CABYS</span>",
          text: "Relaciona correctamente cada producto con su código CABYS para evitar errores administrativos y mejorar el orden tributario."
        },
        {
          alt: "Configuración de IVA e impuestos para productos y servicios del taller",
          badge: "Impuestos",
          eyebrow: "Configuración tributaria",
          titleHtml: "Gestiona tarifas de <span class=\"adminprod-highlight\">IVA</span>",
          text: "Configura los impuestos de productos y servicios para que el inventario y la venta trabajen con más precisión administrativa."
        },
        {
          alt: "Listas de precios para repuestos y productos de inventario en software para talleres",
          badge: "Precios",
          eyebrow: "Estrategia comercial",
          titleHtml: "Administra <span class=\"adminprod-highlight\">listas de precios</span>",
          text: "Define tarifas por perfil de cliente, tipo de producto o estrategia comercial para vender con mayor consistencia."
        },
        {
          alt: "Filtros automotrices por marca modelo y año para ubicar repuestos compatibles",
          badge: "Filtros",
          eyebrow: "Búsqueda automotriz",
          titleHtml: "Encuentra repuestos con <span class=\"adminprod-highlight\">más precisión</span>",
          text: "Configura filtros por marca, modelo y año para ubicar piezas compatibles más rápido y reducir errores en el mostrador."
        },
        {
          alt: "Contabilidad de productos conectada con inventario y ventas en talleres",
          badge: "Contabilidad",
          eyebrow: "Control financiero",
          titleHtml: "Vincula productos con <span class=\"adminprod-highlight\">contabilidad</span>",
          text: "Relaciona el catálogo con cuentas contables para ordenar mejor ingresos, costos y movimientos administrativos del inventario."
        },
        {
          alt: "Ubicaciones de bodega para saber dónde está cada repuesto del inventario",
          badge: "Bodegas",
          eyebrow: "Inventario físico",
          titleHtml: "Controla estantes y <span class=\"adminprod-highlight\">ubicaciones</span>",
          text: "Define pasillos, estantes y bodegas para saber con mayor claridad dónde está cada repuesto dentro del almacén."
        }
      ]
    },
    profile: {
      titlePrefix: "Perfil de",
      titleAccent: "Producto",
      description: "Reúne compras, ventas, devoluciones, compatibilidades y movimientos en un solo perfil para administrar cada repuesto con más orden dentro del taller.",
      sliderAria: "Perfil de producto para talleres con cardex, compras, ventas, devoluciones y movimientos de inventario",
      dotsAria: "Navegación del perfil de producto",
      slides: [
        {
          alt: "Perfil de producto con cardex e historial de movimientos para talleres automotrices",
          badge: "Cardex",
          eyebrow: "Historial de movimientos",
          titleHtml: "Control exacto con <span class=\"perfil-highlight\">cardex</span>",
          text: "Consulta cada entrada y salida del repuesto para auditar cantidades, responsables, fechas y conceptos desde un solo perfil de producto."
        },
        {
          alt: "Historial de compras del producto con costos, proveedor y evolución de precios en inventario para talleres",
          badge: "Compras",
          eyebrow: "Análisis de costos",
          titleHtml: "Revisa compras con <span class=\"perfil-highlight\">más contexto</span>",
          text: "Visualiza proveedor, factura, costos, descuentos e IVA para entender mejor cómo evoluciona el precio de compra de cada repuesto."
        },
        {
          alt: "Historial de ventas del producto con clientes, facturas y cantidades para control de inventario automotriz",
          badge: "Ventas",
          eyebrow: "Análisis comercial",
          titleHtml: "Mide salidas y ventas <span class=\"perfil-highlight\">por producto</span>",
          text: "Monitorea facturas, clientes, cantidades, descuentos y montos cobrados para identificar qué repuestos se mueven más dentro del taller."
        },
        {
          alt: "Compatibilidad de repuestos por marca, modelo y año desde el perfil del producto",
          badge: "Compatibilidad",
          eyebrow: "Autos relacionados",
          titleHtml: "Asocia repuestos con <span class=\"perfil-highlight\">vehículos compatibles</span>",
          text: "Consulta marca, modelo, estilo y rango de años para reducir errores en mostrador, devoluciones y selección de piezas."
        },
        {
          alt: "Servicios vinculados al producto para conectar inventario con órdenes de trabajo automotrices",
          badge: "Servicios",
          eyebrow: "Vinculación operativa",
          titleHtml: "Conecta repuestos con <span class=\"perfil-highlight\">servicios reales</span>",
          text: "Relaciona el producto con servicios y subservicios del taller para acelerar la operación y mantener más orden entre inventario y trabajo."
        },
        {
          alt: "Reporte de repuestos dañados y mermas desde el perfil del producto en software de inventario",
          badge: "Mermas",
          eyebrow: "Control de dañados",
          titleHtml: "Documenta daños y <span class=\"perfil-highlight\">mermas</span>",
          text: "Registra cantidad, motivo, fecha y estado de cada incidencia para tener un control más limpio del stock disponible."
        },
        {
          alt: "Registro de devoluciones por producto con factura, cliente y retorno al inventario",
          badge: "Devoluciones",
          eyebrow: "Gestión de retornos",
          titleHtml: "Administra devoluciones <span class=\"perfil-highlight\">sin perder trazabilidad</span>",
          text: "Consulta facturas, responsables, razones y retorno al inventario para mantener claridad en cada devolución de repuestos."
        },
        {
          alt: "Bitácora de cambios de costos, precios e impuestos en el perfil del producto",
          badge: "Bitácora",
          eyebrow: "Auditoría de precios",
          titleHtml: "Sigue cambios de <span class=\"perfil-highlight\">costos y precios</span>",
          text: "Monitorea ajustes en cantidades, costos, precios, descuentos e IVA con fecha y responsable para una administración más confiable."
        },
        {
          alt: "Movimientos logísticos de inventario por producto con código, fechas y cantidades",
          badge: "Inventario",
          eyebrow: "Control logístico",
          titleHtml: "Visualiza movimientos de <span class=\"perfil-highlight\">inventario</span>",
          text: "Revisa operaciones de almacén con detalle de código, fechas, cantidades, costo y precio para entender cómo se mueve cada repuesto."
        }
      ]
    },
    pos: {
      titlePrefix: "Punto de Venta para",
      titleAccent: "Inventario",
      sliderAria: "Punto de venta para talleres conectado con inventario y salida de repuestos",
      dotsAria: "Navegación del punto de venta de inventario",
      slides: [
        {
          alt: "Punto de venta para talleres conectado con inventario y cobro de repuestos",
          badge: "Cobro y salida",
          eyebrow: "Punto de venta para inventario",
          titleHtml: "Convierte repuestos en <span class=\"invpos-highlight\">ventas más ágiles</span>",
          text: "Cobra repuestos y servicios desde un punto de venta conectado al inventario para descontar existencias con más orden y rapidez."
        },
        {
          alt: "Punto de venta en computadora y tablet para vender repuestos con inventario sincronizado",
          badge: "Mostrador y caja",
          eyebrow: "Cobro más fluido",
          titleHtml: "Vende desde caja, mostrador o <span class=\"invpos-highlight\">recepción</span>",
          text: "Usa computadora o tablet para facturar repuestos, aplicar métodos de pago y mantener sincronizado el movimiento del stock."
        },
        {
          alt: "Cobro móvil de repuestos y servicios con inventario conectado para talleres",
          badge: "Web y móvil",
          eyebrow: "Cobro flexible",
          titleHtml: "Registra pagos y salidas <span class=\"invpos-highlight\">desde cualquier dispositivo</span>",
          text: "Mantén continuidad entre mostrador, inventario y administración con una experiencia de cobro disponible en web y móvil."
        },
        {
          badge: "Cierre de venta",
          eyebrow: "Inventario sincronizado",
          titleHtml: "Descuenta stock al vender con <span class=\"invpos-highlight\">más control</span>",
          text: "Finaliza cobros y registra salidas de inventario en un mismo flujo para evitar diferencias entre existencias y ventas."
        }
      ]
    },
    reports: {
      titlePrefix: "Reportes de",
      titleAccent: "Inventario",
      description: "Mide rotación, existencias, mermas y movimientos del almacén para tomar decisiones con una lectura más clara del inventario.",
      sliderAria: "Reportes de inventario con rotación, detalle operativo y reportes pdf",
      dotsAria: "Navegación de reportes de inventario",
      slides: [
        {
          alt: "Reportes de inventario para talleres con análisis de movimientos y desempeño",
          badge: "Rotación",
          eyebrow: "Análisis de inventario",
          titleHtml: "Detecta qué repuestos <span class=\"invrep-highlight\">sí se mueven</span>",
          text: "Analiza rotación, salidas y comportamiento del inventario para entender cuáles productos generan más movimiento dentro del taller."
        },
        {
          alt: "Reportes detallados de existencias compras y movimientos de inventario automotriz",
          badge: "Detalle operativo",
          eyebrow: "Control administrativo",
          titleHtml: "Revisa existencias con <span class=\"invrep-highlight\">más trazabilidad</span>",
          text: "Consulta movimientos, compras, mermas y salidas desde reportes más claros para tomar decisiones con mejor criterio operativo."
        },
        {
          alt: "Reportes pdf de inventario y repuestos para talleres automotrices",
          badge: "Reporte en PDF",
          eyebrow: "Respaldo profesional",
          titleHtml: "Genera reportes de <span class=\"invrep-highlight\">stock y control</span>",
          text: "Entrega reportes y respaldos con un formato profesional para documentar existencias, movimientos y seguimiento del inventario."
        }
      ]
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App de Inventario",
      description: "Descarga la app de Taller Alpha en App Store o Google Play, o accede desde navegador para consultar inventario, productos, ventas y reportes desde cualquier dispositivo.",
      sliderAria: "Opciones para descargar o acceder a Taller Alpha para inventario",
      dotsAria: "Navegación de descarga de app para inventario",
      browsersAria: "Navegadores compatibles para inventario en Taller Alpha",
      browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
      recommendPrefix: "Recomendamos",
      recommendSuffix: "para una experiencia más estable.",
      appleAvailability: "Disponible para iPhone y iPad",
      appleAria: "Descargar Taller Alpha en App Store",
      androidAvailability: "Disponible para teléfonos Android",
      androidAria: "Descargar Taller Alpha en Google Play",
      slides: [
        {
          alt: "App de Taller Alpha en App Store para consultar inventario y repuestos desde iPhone",
          badge: "App Store",
          eyebrow: "Inventario en iPhone",
          titleHtml: "Consulta inventario <span class=\"invdownload-highlight\">desde App Store</span>",
          text: "Usa la app de Taller Alpha en iPhone para revisar existencias, repuestos, clientes y datos clave del taller desde cualquier lugar."
        },
        {
          alt: "App de Taller Alpha en Google Play para revisar inventario y operación del taller desde Android",
          badge: "Google Play",
          eyebrow: "Inventario en Android",
          titleHtml: "Controla stock <span class=\"invdownload-highlight\">desde Android</span>",
          text: "Accede a existencias, consultas de productos y operación diaria del taller desde Android sin depender de una sola estación."
        },
        {
          alt: "Acceso web de Taller Alpha para gestionar inventario, ventas y reportes desde computadora",
          badge: "Acceso web",
          eyebrow: "Inventario desde navegador",
          titleHtml: "Trabaja también <span class=\"invdownload-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para administrar inventario, productos, ventas y reportes con una experiencia fluida en escritorio."
        }
      ]
    }
  } as const;

export type InventarioCopy = Translation<typeof es>;

export default es;
