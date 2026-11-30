import type { Translation, TranslationTuple } from "../index";

/**
 * Todos los textos de la Home en español.
 *
 * Antes este copy vivía disperso: el inglés en `i18n/home-sections.ts` y el
 * español incrustado dentro de cada componente como valor por defecto
 * (`localizedCopy?.x ?? "texto"`). Eso hacía que una clave inglesa faltante
 * mostrara español en producción sin avisar.
 *
 * Aquí sólo hay TEXTO. Las imágenes, vídeos, `href` y clases de maquetación
 * siguen en el componente y se combinan por índice con `slides`.
 */
const es = {
  seo: {
    title: "Software para Taller Automotriz en Costa Rica | Taller Alpha",
    description:
      "Software para taller automotriz en Costa Rica: recepción, órdenes de trabajo, inventario, facturación 4.4, IA y WhatsApp en una sola plataforma.",
    keywords:
      "software para taller automotriz en Costa Rica, software para taller automotriz, sistema para taller automotriz, programa para taller automotriz, gestión de taller automotriz, Taller Alpha, facturación electrónica 4.4 para talleres",
    ogImageAlt: "Software para taller automotriz en Costa Rica de Taller Alpha"
  },

  hero: {
    ariaLabel: "Software para Taller Automotriz",
    title: "Software para",
    accent: "Taller Automotriz",
    mobileDescription:
      "Gestiona tu taller automotriz con IA, órdenes, inventario, facturación y cobros en un solo sistema.",
    description:
      "Taller Alpha es un software para taller automotriz que centraliza órdenes de trabajo, recepción vehicular, clientes, inventario, facturación, cobros y reportes. Usa IA para documentar diagnósticos y cotizaciones, y controla la operación desde web, iOS y Android.",
    showcase: {
      keyword: "Software para Taller Automotriz en Costa Rica",
      statement: "Tú diriges el taller. Taller Alpha lo impulsa con IA.",
      description:
        "Taller Alpha es un software para taller automotriz que conecta órdenes de trabajo, clientes, inventario de repuestos, facturación electrónica 4.4 y cobros. Usa IA para diagnósticos y cotizaciones, y comunica avances por WhatsApp.",
      cta: "Pruébalo gratis",
      advisor: "Hablar con un asesor",
      advisorAria: "Hablar con un asesor de Taller Alpha por WhatsApp",
      note: "Planes desde US$50 al mes. Implementación y capacitación incluidas."
    },
    socialProof: {
      lead: "Más de",
      workshops: "5.000 talleres",
      countries: "Latinoamérica",
      mobileSuffix: "confían en Taller Alpha",
      suffix: "ya trabajan con Taller Alpha",
      ariaLabel: "Talleres que trabajan con Taller Alpha"
    },
    slides: [
      ["Módulo de IA", "¿Aún haces <span class=\"ta-title-accent font-extrabold\">diagnósticos a mano</span>?", "Dicta tus observaciones y crea reportes técnicos estructurados para el cliente mediante una <span class=\"ta-title-accent font-extrabold\">recepción inteligente con IA</span>."],
      ["Recepción vehicular", "¿<span class=\"ta-title-accent font-extrabold\">Papeles perdidos</span> al recibir un auto?", "Agiliza el ingreso digital y mantén cada oportunidad en movimiento desde cualquier dispositivo."],
      ["Tablero Kanban", "¿<span class=\"ta-title-accent font-extrabold\">Retrasos imprevistos</span> en las reparaciones?", "Detecta cuellos de botella con alertas contextualizadas y una vista clara del trabajo de cada técnico."],
      ["Inventario", "¿<span class=\"ta-title-accent font-extrabold\">Faltan piezas</span> justo cuando las necesitas?", "Mantén organizado el stock con un expediente digital conectado a repuestos y movimientos."],
      ["Diagnóstico", "¿Fallas que solo ocurren <span class=\"ta-title-accent font-extrabold\">en movimiento</span>?", "Documenta pruebas de campo desde el móvil con la evidencia necesaria para diagnósticos complejos."],
      ["Notificaciones", "¿<span class=\"ta-title-accent font-extrabold\">Pierdes detalles</span> de las reparaciones?", "Mantente al día con actualizaciones importantes desde un centro de alertas integrado."],
      ["Evidencia fotográfica", "¿Reclamos por <span class=\"ta-title-accent font-extrabold\">daños previos</span>?", "Registra el estado del vehículo y el resultado final con evidencia fotográfica clara."]
    ],
    alts: [
      "Asistente Alpha IA para software de taller automotriz",
      "Recepción vehicular digital en Taller Alpha",
      "Tablero Kanban para controlar el taller automotriz",
      "Inventario de repuestos para taller automotriz",
      "Prueba de campo y diagnóstico en Taller Alpha",
      "Centro de notificaciones de Taller Alpha",
      "Evidencia fotográfica antes y después en Taller Alpha"
    ],
    sliderLabel: "Vistas y módulos de Taller Alpha",
    imageLabel: "Ver imagen",
    pause: "Pausar carrusel",
    play: "Reproducir carrusel"
  },

  summary: {
    eyebrow: "Una sola plataforma",
    title: "Una plataforma para toda la",
    accent: "operación automotriz",
    description:
      "Taller Alpha conecta las áreas clave del negocio para que cada vehículo avance con información clara desde su ingreso hasta el cobro y la entrega.",
    managementPrefix:
      "Si necesitas una vista enfocada en productividad, técnicos, costos e indicadores, revisa el",
    managementLink: "software de gestión para talleres",
    capabilitiesLabel: "Capacidades principales de Taller Alpha",
    capabilities: [
      ["Recepción vehicular", "registra clientes, vehículos, observaciones y evidencia al ingreso."],
      ["Órdenes y Kanban", "organiza cada trabajo, responsable y estado del servicio."],
      ["Inventario", "controla existencias, movimientos y repuestos usados por orden."],
      ["Facturación y cobro", "emite comprobantes y registra pagos sin salir del flujo."],
      ["Punto de venta", "cobra servicios y repuestos desde recepción o mostrador."],
      ["Reportes", "consulta productividad, órdenes e indicadores para tomar decisiones."],
      ["Inteligencia artificial", "apoya diagnósticos, reportes técnicos y cotizaciones."],
      ["Operación móvil", "accede al taller desde web, iOS y Android."]
    ]
  },

  cta: {
    eyebrow: "Una plataforma para tu operación",
    title: "Conoce Taller Alpha aplicado a tu negocio automotriz",
    description:
      "Revisa cómo conectar las áreas y procesos que utiliza actualmente tu taller, lubricentro, concesionario u otra operación automotriz.",
    demo: "Solicitar demostración",
    demoLabel: "Solicitar una demostración de Taller Alpha por WhatsApp",
    video: "Ver cómo funciona",
    pricing: "Ver planes y precios"
  },

  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Preguntas frecuentes",
    description:
      "Respuestas rápidas sobre citas, vehículos, técnicos, repuestos, ventas y reportes en Taller Alpha.",
    items: [
      ["¿Por qué elegir Taller Alpha para tu taller automotriz?", "Taller Alpha reúne recepción vehicular, órdenes de trabajo, inventario de repuestos, facturación y cobros en una plataforma. Además, integra herramientas de IA y un agente para WhatsApp, con acceso desde la web y la app móvil para mantener conectado al equipo."],
      ["¿Qué hace el agente de IA para talleres por WhatsApp?", "El agente de IA conectado a Taller Alpha responde consultas, agenda citas y da seguimiento a clientes por WhatsApp con información del taller, como órdenes, disponibilidad y repuestos."],
      ["¿Qué incluye el software para taller automotriz de Taller Alpha?", "Taller Alpha integra recepción vehicular, órdenes de trabajo, inventario de repuestos, facturación electrónica 4.4, punto de venta y reportes. También permite consultar la operación desde la web y la app móvil."],
      ["¿Taller Alpha usa inteligencia artificial para diagnósticos y cotizaciones?", "Sí. El Asistente Alpha IA analiza observaciones del técnico, datos del vehículo y la hoja de trabajo para apoyar servicios, productos y cotizaciones. También permite dictado de voz a texto para agilizar diagnósticos y notas técnicas."],
      ["¿El software permite administrar citas y recepción vehicular?", "Sí. Incluye agenda de citas, filtros, notificaciones, enlaces de agenda en línea, reagendamiento, recepción vehicular digital, escaneo de placa y órdenes con evidencias."],
      ["¿Qué módulos administrativos incluye Taller Alpha?", "Incluye facturación electrónica 4.4, ventas, punto de venta, inventario, cuentas por cobrar, reportes, dashboard y CRM. Contabilidad, recursos humanos, tienda en línea y marcadas son módulos aparte: se contratan con costo extra en Básico, PRO y Premium, y vienen incluidos en Enterprise."],
      ["¿Taller Alpha funciona para talleres con operación móvil o varias áreas?", "Sí. Incluye app móvil, accesos por rol, permisos configurables, notificaciones y herramientas para coordinar diferentes áreas del taller."],
      ["¿Taller Alpha sirve para talleres de enderezado y pintura?", "Sí. Taller Alpha ayuda a cotizar daños y organizar reparaciones de enderezado y pintura, también conocidas como chapistería y pintura en algunos países, junto con las órdenes, el inventario y la facturación del taller."],
      ["¿Taller Alpha incluye facturación electrónica 4.4 para talleres en Costa Rica?", "Sí. Taller Alpha incluye facturación electrónica con la versión 4.4 de los comprobantes electrónicos que se usa en Costa Rica ante el Ministerio de Hacienda, dentro de la misma plataforma que reúne órdenes de trabajo, inventario y cobros."],
      ["¿Para qué sirven los códigos CABYS en el inventario del taller?", "El Catálogo de Bienes y Servicios (CABYS) clasifica los productos y servicios que se incluyen en los comprobantes electrónicos. En Taller Alpha puedes asignar el código CABYS a los productos del inventario. También puedes relacionar las líneas de los XML de facturas de proveedores con tus productos para actualizar existencias."],
      ["¿Cuánto cuesta Taller Alpha y qué planes tiene?", "Taller Alpha ofrece Básico por US$50/mes o US$500/año (1 usuario), PRO por US$70/mes o US$700/año (5 usuarios), Premium por US$99/mes o US$990/año (usuarios ilimitados) y Enterprise con cotización (usuarios ilimitados). Los impuestos están incluidos."],
      ["¿Con qué herramientas se integra Taller Alpha?", "Taller Alpha se integra con WhatsApp mediante un agente de IA para consultas, citas y seguimiento. En Premium ofrece ruteo con apoyo de integraciones como Waze y Google Maps y carga automática de facturas XML. En Costa Rica, la recepción de XML de proveedores conecta un correo por IMAP y actualiza inventario. Puedes acceder por web y app iOS/Android; para otras integraciones, consulta con un asesor."]
    ]
  },

  cases: {
    kicker: "Hecho para tu operación",
    titlePrefix: "Un sistema para",
    titleAccent: "distintos talleres automotrices",
    description:
      "Una plataforma que se adapta a la forma en que recibe, organiza, vende y controla tu taller.",
    cards: [
      { badge: "Recepción vehicular", title: "Taller multimarca", text: "Registra clientes y vehículos con un flujo claro para distintos servicios y marcas.", alt: "Recepción vehicular digital de Taller Alpha" },
      { badge: "Flujo de trabajo", title: "Servicio rápido", text: "Coordina órdenes y responsables sin perder visibilidad.", alt: "Tablero Kanban para coordinar servicios del taller" },
      { badge: "Bodega", title: "Repuestos", alt: "Inventario de repuestos en Taller Alpha" },
      { badge: "Control", title: "Sucursales", alt: "Dashboard de gestión para talleres automotrices" }
    ],
    solutionsKicker: "Soluciones especializadas",
    solutionsTitle: "Encuentra la solución para tu negocio automotriz",
    solutionsText:
      "Selecciona tu tipo de operación para conocer las herramientas y procesos disponibles.",
    solutionFor: "Solución para",
    navAria: "Soluciones por tipo de negocio automotriz",
    businesses: [
      "Talleres mecánicos",
      "Talleres de motos",
      "Lubricentros",
      "Autolavados",
      "Talleres de llantas",
      "Carrocería y pintura",
      "Concesionarios",
      "Talleres de camiones",
      "Tiendas de repuestos"
    ]
  },

  clients: {
    kicker: "Software para talleres automotrices",
    titlePrefix: "Talleres que ya",
    titleAccent: "operan con Taller Alpha",
    mobileDescription:
      "Software para talleres automotrices que centraliza órdenes, clientes, inventario, facturación y reportes.",
    description:
      "Taller Alpha es un software para taller automotriz usado por negocios que buscan centralizar órdenes de trabajo, recepción vehicular, clientes, inventario, facturación y reportes desde una sola plataforma profesional.",
    overviewAlt: "Logos de talleres automotrices que confían en el software Taller Alpha",
    clientsAria: "Clientes de Taller Alpha",
    reachAria: "Cobertura y alcance de Taller Alpha",
    metrics: [
      { unit: "Países", label: "con presencia de Taller Alpha en el sector automotriz" },
      { unit: "Talleres", label: "usando el software para ordenar procesos y mejorar control" },
      { unit: "Vehículos", label: "gestionados con historial, trazabilidad y seguimiento" },
      { unit: "Órdenes", label: "procesadas cada año dentro de la plataforma" }
    ]
  },

  download: {
    appleAvailability: "Disponible para iPhone y iPad",
    appleAria: "Descargar Taller Alpha en App Store",
    androidAvailability: "Disponible para teléfonos Android",
    androidAria: "Descargar Taller Alpha en Google Play",
    browsersAria: "Navegadores compatibles para Taller Alpha",
    browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
    recommendPrefix: "Recomendamos",
    recommendSuffix: "para una experiencia más estable."
  },

  /** Etiquetas cortas reutilizadas por varias secciones de la Home. */
  shared: {
    exploreModule: "Conocer Módulo",
    viewSolution: "Ver solución"
  },

  /**
   * Secciones con carrusel. `slides` se combina por índice con el array de
   * assets del componente, así que el ORDEN importa: si reordenas una slide
   * aquí, hazlo también en el componente.
   */
  sections: {
    flujoOperativo: {
      homeTitlePrefix: "Órdenes de trabajo",
      homeTitleAccent: "para tu taller",
      homeDescription: "Con el software para taller automotriz de Taller Alpha registra diagnósticos, prepara cotizaciones, asigna técnicos y solicita repuestos desde cada orden de trabajo",
      titlePrefix: "Automatiza el",
      titleAccent: "Flujo Operativo de tu Taller",
      sliderAriaLabel: "Flujo operativo automatizado de Taller Alpha",
      dotsAriaLabel: "Navegación del flujo operativo",
      slides: [
        { alt: "Diagnóstico de orden estructurado", badge: "Diagnóstico estructurado", eyebrow: "Nuevas funciones", titleHtml: "Registro de orden <span class=\"flow-highlight\">profesional</span>", text: "Registra los problemas reportados de manera estructurada en segundos. Optimiza la comunicación técnica entre el equipo y el cliente." },
        { alt: "Diagnóstico por voz en el taller", badge: "Diagnóstico por voz", eyebrow: "Eficiencia en el taller", titleHtml: "Dicta tus observaciones, <span class=\"flow-highlight\">el sistema redacta</span>", text: "Olvídate de teclear con las manos sucias. Solo habla y nuestra herramienta transcribirá todo el diagnóstico técnico por ti rápidamente." },
        { alt: "Presupuesto y cotización de orden", badge: "Presupuestos rápidos", eyebrow: "Cotización inteligente", titleHtml: "Genera presupuestos <span class=\"flow-highlight\">al instante</span>", text: "Convierte el diagnóstico en una cotización detallada con repuestos y mano de obra de forma rápida y precisa para la aprobación del cliente." },
        { alt: "Selección de Asistente Alpha IA para talleres", badge: "Asistente Alpha IA", eyebrow: "Ventas en piloto automático", titleHtml: "Conoce al <span class=\"flow-highlight\">Asistente Alpha IA</span>", text: "Activa la inteligencia artificial para analizar el diagnóstico. El asistente interpretará las fallas reportadas y preparará recomendaciones exactas." },
        { alt: "Generación de combos de repuestos con inteligencia artificial", badge: "Análisis en progreso", eyebrow: "Inteligencia artificial", titleHtml: "Procesando datos <span class=\"flow-highlight\">en tiempo real</span>", text: "El Asistente Alpha IA toma el diagnóstico del técnico y escanea todo tu inventario en milisegundos buscando la coincidencia perfecta de soluciones." },
        { alt: "Sugerencias precisas de productos y combos", badge: "Generación de combos", eyebrow: "Ventas inteligentes", titleHtml: "Sugerencias precisas de <span class=\"flow-highlight\">productos y combos</span>", text: "Basado en el diagnóstico, la IA te presenta el paquete ideal de repuestos y mano de obra listo para vender al cliente con un solo clic." },
        { alt: "Terminar orden y control de calidad", badge: "Finalización de trabajo", eyebrow: "Preparación para entrega", titleHtml: "Termina la orden y <span class=\"flow-highlight\">verifica detalles</span>", text: "Asegúrate de que todo esté reparado y correctamente registrado antes de enviar el vehículo a la prueba de campo final." },
        { alt: "Pruebas de campo y revisión en Taller Alpha", badge: "Control de calidad", eyebrow: "Inspección final", titleHtml: "Pruebas de campo y <span class=\"flow-highlight\">revisión</span>", text: "Evalúa el trabajo del técnico tras la reparación. Aprueba el estado del vehículo o devuélvelo al flujo para corregir detalles pendientes." },
        { alt: "Ajuste de flujo de trabajo en Taller Alpha", badge: "Configuración avanzada", eyebrow: "Control total del taller", titleHtml: "Elige tu <span class=\"flow-highlight\">flujo de trabajo</span>", text: "Adapta el sistema a tu taller. Elige entre un flujo básico o avanzado y configura permisos detallados para que administradores y técnicos vean solo lo que necesitan." },
        { alt: "Asignación de responsables por paso", badge: "Asignar responsables", eyebrow: "Delegación de tareas", titleHtml: "Asigna <span class=\"flow-highlight\">responsables</span> por paso", text: "Define quién se encarga de cada etapa del proceso. Delega tareas específicas a técnicos y responsables de forma clara y organizada." },
        { alt: "Solicitud de repuestos al almacén interno", badge: "Solicitud a almacén", eyebrow: "Gestión de inventario", titleHtml: "Solicita <span class=\"flow-highlight\">repuestos</span> al almacén", text: "Agiliza el flujo de trabajo. Genera solicitudes internas de piezas directamente desde la orden para que el equipo de bodega las prepare." },
        { alt: "Orden de compra con proveedor", badge: "Órdenes de compra", eyebrow: "Abastecimiento", titleHtml: "Genera <span class=\"flow-highlight\">órdenes de compra</span>", text: "¿Falta stock? Crea órdenes de compra precisas para tus proveedores especificando cantidades y costos sin salir del flujo de la reparación." },
        { alt: "Configuración de notificaciones", badge: "Notificaciones personalizadas", eyebrow: "Centro de avisos", titleHtml: "Configura <span class=\"flow-highlight\">alertas específicas</span>", text: "Decide quién recibe qué aviso. Activa o desactiva alertas directamente en la app de Taller Alpha para ti y tu equipo, manteniendo la comunicación relevante." },
        { alt: "Recibir notificaciones por app", badge: "Alertas en la app", eyebrow: "Comunicación efectiva", titleHtml: "Recibe notificaciones en <span class=\"flow-highlight\">tiempo real</span>", text: "Mantén a tu equipo y clientes informados automáticamente. Envía actualizaciones sobre el estado de la reparación directamente a través de la app de Taller Alpha." }
      ]
    },

    personalizaFlujo: {
      titlePrefix: "Personaliza tu",
      titleAccent: "Flujo de Trabajo",
      sliderAriaLabel: "Personalización del flujo de trabajo de Taller Alpha",
      dotsAriaLabel: "Navegación de personalización del flujo",
      slides: [
        { alt: "Opciones de configuración en recepción vehicular", badge: "Paso 1: Acceso a configuración", eyebrow: "Ajustes del sistema", titleHtml: "Opciones de <span class=\"config-highlight\">configuración</span>", text: "Acceso directo a la personalización. Elige entre configurar el flujo de trabajo para habilitar la edición en cada etapa del tablero o administrar los permisos de gestión de taller para definir accesos y roles." },
        { alt: "Configuración de flujo de trabajo avanzado", badge: "Paso 2: Modo avanzado", eyebrow: "Flujo de trabajo", titleHtml: "Personaliza cada <span class=\"config-highlight\">etapa</span>", text: "Tu taller, tus reglas. Visualiza y edita cada paso de la reparación en el tablero. Adapta etapas como recepción, diagnóstico, presupuesto y aprobaciones a la realidad de tu negocio." },
        { alt: "Gestión de permisos por rol en cada etapa", badge: "Paso 3: Permisos de rol", eyebrow: "Control de acceso", titleHtml: "Permisos por <span class=\"config-highlight\">etapa</span>", text: "Mantén el control de tu información. Al seleccionar una etapa, define exactamente quién puede actuar en ella. Asigna permisos específicos a administradores, técnicos o vendedores según su rol." },
        { alt: "Administración de notificaciones automáticas", badge: "Paso 4: Alertas automáticas", eyebrow: "Centro de avisos", titleHtml: "Administración de <span class=\"config-highlight\">notificaciones</span>", text: "Automatiza tu comunicación. Configura qué alertas se disparan al iniciar o finalizar una etapa, define tolerancias de tiempo y elige los roles que recibirán el aviso." },
        { alt: "Permisos de gestión de taller", badge: "Paso 5: Gestión del taller", eyebrow: "Control global", titleHtml: "Permisos de <span class=\"config-highlight\">gestión del taller</span>", text: "Accesos detallados por módulo. Administra quién puede ver o editar áreas clave como administración general, órdenes de trabajo, recepción e inventario, asignando privilegios exactos a cada rol." },
        { alt: "Recepción de notificaciones en tiempo real", badge: "Paso 6: Notificaciones en app", eyebrow: "En acción", titleHtml: "Recibe alertas en <span class=\"config-highlight\">tiempo real</span>", text: "El resultado de tu configuración. Cada vez que el vehículo cambie de estado o se asigne una tarea, tu equipo recibirá alertas automáticas al instante directamente en la plataforma." }
      ]
    },

    recepcionVehicular: {
      titlePrefix: "Software de",
      titleAccent: "Recepción Vehicular",
      sliderAriaLabel: "Flujo de recepción vehicular de Taller Alpha",
      dotsAriaLabel: "Navegación de recepción vehicular",
      liveExampleLabel: "Ver Ejemplo en Vivo",
      slides: [
        { alt: "Selección y creación de clientes en el software de taller", badge: "Recepción vehicular", eyebrow: "Gestión de clientes", titleHtml: "Selección y creación de <span class=\"recv-highlight\">clientes</span>", text: "Encuentra rápidamente a tu base de datos o registra nuevos usuarios en segundos para un proceso de recepción automatizada y sin demoras." },
        { alt: "Clasificación del tipo de vehículo al recibirlo en taller", badge: "Tipo de vehículo", eyebrow: "Categorización automotriz", titleHtml: "Clasificación del <span class=\"recv-highlight\">vehículo</span>", text: "Define rápidamente si ingresa un sedán, SUV, motocicleta o vehículo pesado para adaptar todo el flujo de inspección visual correspondiente." },
        { alt: "Detalles técnicos y estado inicial del vehículo", badge: "Datos técnicos", eyebrow: "Ficha técnica del auto", titleHtml: "Detalles y estado <span class=\"recv-highlight\">inicial</span>", text: "Registra la placa, marca, kilometraje exacto, niveles de combustible y temperatura para mantener un control total al ingreso del taller." },
        { alt: "Asignación de servicios y repuestos automotrices", badge: "Servicios y repuestos", eyebrow: "Presupuestos claros", titleHtml: "Asignación de <span class=\"recv-highlight\">servicios</span>", text: "Añade mantenimientos preventivos, reparaciones mecánicas o productos específicos directamente a la orden de trabajo para el cliente." },
        { alt: "Servicios de enderezado y pintura de vehículos", badge: "Carrocería", eyebrow: "Detalles de carrocería", titleHtml: "Enderezado y <span class=\"recv-highlight\">pintura</span>", text: "Selecciona visualmente las piezas exactas a trabajar y define las correcciones de pintura necesarias para la restauración del vehículo." },
        { alt: "Registro de abonos y anticipos en sistema de taller", badge: "Pagos anticipados", eyebrow: "Control financiero", titleHtml: "Registro de <span class=\"recv-highlight\">abonos</span>", text: "Ingresa los anticipos o pagos iniciales del cliente y descuéntalos de manera automática del costo final de la reparación." },
        { alt: "Inspección detallada de partes del vehículo en el ingreso", badge: "Check-in interactivo", eyebrow: "Check-in interactivo", titleHtml: "Inspección de <span class=\"recv-highlight\">partes</span>", text: "Marca el estado de luces, llantas, espejos y accesorios al momento de la entrega para respaldarte y evitar reclamos futuros." },
        { alt: "Fotos de respaldo antes y después de los trabajos en taller", badge: "Evidencia visual", eyebrow: "Respaldo fotográfico", titleHtml: "Evidencia visual <span class=\"recv-highlight\">antes y después</span>", text: "Documenta con fotografías el estado de recepción y el resultado final del vehículo para garantizar la confianza total del cliente." },
        { alt: "Marcación visual de daños y golpes en diagrama 360", badge: "Mapeo de daños", eyebrow: "Diagrama 360°", titleHtml: "Marcación visual de <span class=\"recv-highlight\">golpes</span>", text: "Señala raspones, abolladuras o daños previos directamente sobre el modelo del vehículo para una precisión absoluta en la recepción." },
        { alt: "Firma digital para autorización de recepción en taller automotriz", badge: "Autorización", eyebrow: "Validación final", titleHtml: "Firma <span class=\"recv-highlight\">digital</span>", text: "Permite que el cliente apruebe la orden y los términos de ingreso firmando directamente desde la pantalla para un cierre digital completo." },
        { alt: "Envío de orden de recepción por WhatsApp", badge: "Envío por WhatsApp", eyebrow: "Comunicación directa", titleHtml: "Envío de orden por <span class=\"recv-highlight\">WhatsApp</span>", text: "Comparte instantáneamente el comprobante de recepción y el enlace de seguimiento directamente al WhatsApp del cliente con un solo toque." },
        { alt: "Seguimiento en línea del estado del vehículo", badge: "Módulo de seguimiento online", eyebrow: "Módulo de seguimiento online", titleHtml: "El cliente revisa su auto, <span class=\"recv-highlight\">tú te enfocas en reparar</span>", text: "El cliente ve el estado de su vehículo en tiempo real desde su celular. Sin llamadas molestas. Más autos atendidos, más ingresos." }
      ]
    },

    inventario: {
      homeTitlePrefix: "Inventario",
      homeTitleAccent: "de repuestos",
      homeDescription: "Controla las existencias y movimientos de tu taller automotriz con un sistema de inventario conectado a las compras y ventas",
      titlePrefix: "Software de",
      titleAccent: "Inventario",
      sliderAriaLabel: "Software de inventario y control de repuestos de Taller Alpha",
      dotsAriaLabel: "Navegación del módulo de inventario",
      slides: [
        { alt: "Inventario desde el celular para revisar productos, existencias y datos clave desde bodega o mostrador", badge: "Inventario desde el celular", eyebrow: "Consulta móvil", titleHtml: "Revisa productos <span class=\"inv-highlight\">desde cualquier lugar</span>", text: "Accede a información clave del inventario cuando estás en bodega, en mostrador o fuera del negocio para responder rápido y trabajar con datos actualizados." },
        { alt: "Inventario para talleres con control de repuestos y movimientos", badge: "Control de repuestos", eyebrow: "Software de inventario para talleres", titleHtml: "Evita faltantes con <span class=\"inv-highlight\">control real de inventario</span>", text: "Consulta existencias, costos, movimientos y disponibilidad de repuestos desde una sola vista para mantener el taller ordenado, rentable y listo para vender." },
        { alt: "Inventario con existencias y alertas de reposición para talleres", badge: "Stock y alertas", eyebrow: "Control operativo", titleHtml: "Stock exacto y <span class=\"inv-highlight\">alertas de reposición</span>", text: "Detecta productos con baja rotación, faltantes o existencias críticas antes de que afecten una reparación, una venta o la entrega de un vehículo." },
        { alt: "Toma física de inventario con escaneo de código de barras para actualizar existencias en el taller", badge: "Toma física", eyebrow: "Conteo y escaneo", titleHtml: "Escanea códigos y <span class=\"inv-highlight\">actualiza existencias</span>", text: "Realiza toma física con escaneo de códigos de barras, reduce errores manuales y sincroniza el conteo del inventario del taller con mayor precisión." }
      ]
    },

    puntoVenta: {
      titlePrefix: "Software de",
      titleAccent: "Punto de Venta",
      sliderAriaLabel: "Software de punto de venta para talleres y control de cobros en Taller Alpha",
      dotsAriaLabel: "Navegación del punto de venta",
      slides: [
        { alt: "Software de punto de venta para talleres automotrices con cobros, facturación y control de caja", badge: "Punto de venta", eyebrow: "Software de cobro para talleres", titleHtml: "Cobros rápidos y <span class=\"pos-highlight\">facturación sin errores</span>", text: "Registra ventas de repuestos y servicios, cobra con agilidad y emite comprobantes o facturas desde una misma pantalla diseñada para el ritmo del taller." },
        { alt: "Punto de venta para taller en computadora y tablet para cobros más ágiles en recepción y mostrador", badge: "Web y tablet", eyebrow: "Flexibilidad operativa", titleHtml: "Vende desde <span class=\"pos-highlight\">computadora o tablet</span>", text: "Atiende mejor en recepción, mostrador o caja con una experiencia fluida para cobrar, revisar saldos, aplicar métodos de pago y cerrar ventas con rapidez." },
        { alt: "Sistema de punto de venta web y móvil para facturar servicios, repuestos y cobros desde cualquier lugar del negocio", badge: "Web y móvil", eyebrow: "Cobro desde cualquier lugar", titleHtml: "Factura y cobra <span class=\"pos-highlight\">donde estés</span>", text: "Accede al software de punto de venta desde web o móvil para facturar repuestos, servicios, abonos y ventas rápidas sin depender de una sola estación." },
        { alt: "Proceso de compra y facturación en el punto de venta de Taller Alpha", badge: "Proceso de compra", eyebrow: "Facturación en segundos", titleHtml: "Completa ventas en <span class=\"pos-highlight\">tiempo récord</span>", text: "Selecciona productos o servicios, aplica el método de pago y finaliza la venta en segundos para reducir filas, mejorar la experiencia del cliente y acelerar el flujo de caja." }
      ]
    },

    gestionaTaller: {
      titlePrefix: "Gestiona tu Taller desde",
      titleAccent: "un solo Software",
      sliderAriaLabel: "Módulos para gestionar el taller desde un solo software",
      dotsAriaLabel: "Navegación de módulos del taller",
      slides: [
        { alt: "Software de enderezado y pintura para talleres de colisión con control visual de daños y seguimiento operativo", badge: "Enderezado y pintura", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software de <span class=\"modulos-highlight\">enderezado y pintura</span>", text: "Cotiza daños con más claridad, organiza reparaciones por etapa y mantén mejor control sobre responsables, avance y facturación dentro del taller." },
        { alt: "Seguimiento en línea del estado del vehículo para clientes de talleres automotrices", badge: "Seguimiento en línea", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Módulo de <span class=\"modulos-highlight\">seguimiento en línea</span>", text: "Permite que el cliente consulte el avance de su vehículo sin depender de llamadas constantes y mantén la comunicación del taller mucho más ordenada." },
        { alt: "Software de inventario para talleres con control de repuestos, escaneo y toma física", badge: "Inventario", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software de <span class=\"modulos-highlight\">inventario</span>", text: "Controla repuestos, existencias, movimientos y toma física desde un solo sistema para evitar pérdidas, faltantes y errores en la operación diaria." },
        { alt: "Software CRM automotriz para seguimiento de clientes, cotizaciones y oportunidades en talleres", badge: "CRM automotriz", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software <span class=\"modulos-highlight\">CRM automotriz</span>", text: "Da seguimiento a cotizaciones, mejora la relación con tus clientes y crea un flujo más constante de oportunidades comerciales para el taller." },
        { alt: "Software de recursos humanos para talleres con expedientes, vacaciones, permisos y gestión del personal", badge: "Recursos humanos", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software de <span class=\"modulos-highlight\">recursos humanos</span>", text: "Centraliza expedientes, vacaciones, permisos y datos del equipo para ordenar la gestión administrativa del personal sin usar hojas dispersas." },
        { alt: "Control de asistencia para talleres con registro de horarios y productividad del equipo", badge: "Control de asistencia", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Módulo de <span class=\"modulos-highlight\">control de asistencia</span>", text: "Registra entradas, salidas y horas trabajadas para medir mejor la puntualidad, la productividad y el rendimiento operativo de tu equipo." },
        { alt: "Software contable para talleres con cuentas por cobrar, gastos, ingresos y control financiero", badge: "Contabilidad", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software <span class=\"modulos-highlight\">contable</span>", text: "Lleva cuentas por cobrar, gastos, ingresos y movimientos clave del negocio para entender mejor la salud financiera de tu taller." },
        { alt: "Software de tienda en línea para vender repuestos y servicios automotrices por internet", badge: "Tienda en línea", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software de <span class=\"modulos-highlight\">tienda en línea</span>", text: "Abre una nueva fuente de ingresos publicando repuestos o servicios en internet y permite que tus clientes compren sin depender del horario del local." },
        { alt: "Reportes y KPIs para talleres automotrices con indicadores de ventas, rentabilidad y desempeño", badge: "Reportes y KPIs", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Módulo de <span class=\"modulos-highlight\">reportes y KPIs</span>", text: "Consulta ventas, márgenes, productividad y rentabilidad con datos claros para tomar decisiones más inteligentes dentro del taller." },
        { alt: "Software de punto de venta para talleres con cobros rápidos, créditos y cierre de caja", badge: "Punto de venta", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Software de <span class=\"modulos-highlight\">punto de venta</span>", text: "Cobra servicios y repuestos con mayor rapidez, controla créditos y mantén el flujo de caja del taller mucho más ordenado." },
        { alt: "Facturación electrónica para talleres automotrices con comprobantes rápidos y orden fiscal", badge: "Facturación electrónica", eyebrow: "Ecosistema Taller Alpha", titleHtml: "Módulo de <span class=\"modulos-highlight\">facturación electrónica</span>", text: "Emite comprobantes y facturas más rápido, con un proceso mejor organizado para mantener el control administrativo y fiscal del taller." }
      ]
    },

    crm: {
      titlePrefix: "Software",
      titleAccent: "CRM para Talleres",
      sliderAriaLabel: "Software CRM automotriz y seguimiento de clientes de Taller Alpha",
      dotsAriaLabel: "Navegación del módulo CRM",
      slides: [
        { alt: "Software CRM para talleres con embudo de ventas, seguimiento de cotizaciones y control de oportunidades comerciales", badge: "Embudo de ventas", eyebrow: "Software CRM para talleres", titleHtml: "Da seguimiento y <span class=\"crm-highlight\">convierte más cotizaciones</span>", text: "Organiza prospectos, clientes y oportunidades en un embudo visual para responder a tiempo, evitar olvidos y vender más servicios automotrices desde un solo lugar.", ctaLabel: "Contactar Ventas" },
        { alt: "CRM automotriz con historial de clientes, vehículos y recordatorios de mantenimiento para fidelizar más", badge: "Fidelización", eyebrow: "Base de clientes e historial", titleHtml: "Recupera clientes con <span class=\"crm-highlight\">recordatorios automáticos</span>", text: "Consulta el historial de vehículos, programa avisos de servicio y mantén una relación más constante con cada cliente para generar ingresos recurrentes en el taller." }
      ]
    },

    contabilidad: {
      titlePrefix: "Módulo de",
      titleAccent: "Contabilidad",
      sliderAriaLabel: "Software contable y control financiero para talleres de Taller Alpha",
      dotsAriaLabel: "Navegación del módulo de contabilidad",
      slides: [
        { alt: "Software contable para talleres con dashboard financiero, ingresos, gastos y cuentas por cobrar en tiempo real", badge: "Software contable", eyebrow: "Control financiero del taller", titleHtml: "Consulta tu <span class=\"acc-highlight\">salud financiera en tiempo real</span>", text: "Visualiza ingresos, gastos, cuentas por cobrar y movimientos clave desde un solo dashboard para tomar decisiones más claras en tu taller automotriz." },
        { alt: "Balanza de comprobación para talleres con revisión de saldos, movimientos contables y exportación de reportes", badge: "Balance y cuadre", eyebrow: "Estados financieros", titleHtml: "Verifica saldos con <span class=\"acc-highlight\">balanza de comprobación</span>", text: "Revisa si tus movimientos están balanceados, detecta diferencias con más rapidez y exporta reportes contables para mantener el orden financiero del negocio." },
        { alt: "Catálogo de cuentas contables para talleres con organización de cuentas, parámetros y control operativo", badge: "Catálogo contable", eyebrow: "Gestión de cuentas", titleHtml: "Organiza tu <span class=\"acc-highlight\">catálogo de cuentas</span>", text: "Mantén una estructura contable más limpia para clasificar movimientos, definir parámetros y sostener una operación financiera mejor organizada." },
        { alt: "Centros de costo para talleres con asignación de gastos, control por área y análisis operativo", badge: "Centros de costo", eyebrow: "Control operativo", titleHtml: "Asigna gastos por <span class=\"acc-highlight\">centro de costo</span>", text: "Distribuye costos por áreas o unidades del negocio para entender mejor la rentabilidad de cada operación y tener más control sobre tus recursos." },
        { alt: "Administración de periodos contables para talleres con control de meses fiscales y cierres ordenados", badge: "Periodo contable", eyebrow: "Gestión fiscal", titleHtml: "Controla cierres con <span class=\"acc-highlight\">periodos contables ordenados</span>", text: "Gestiona ejercicios y meses fiscales con un proceso más seguro para evitar errores de cierre y mantener la contabilidad del taller al día." },
        { alt: "Tipos de diario contable para talleres con clasificación de asientos y organización de registros financieros", badge: "Tipos de diario", eyebrow: "Clasificación contable", titleHtml: "Clasifica asientos con <span class=\"acc-highlight\">tipos de diario</span>", text: "Ordena mejor los registros contables del taller y facilita el análisis posterior con una clasificación más clara de cada asiento financiero." }
      ]
    },

    rrhh: {
      titlePrefix: "Módulo de",
      titleAccent: "Recursos Humanos",
      sliderAriaLabel: "Módulo de recursos humanos y planilla para talleres de Taller Alpha",
      dotsAriaLabel: "Navegación del módulo de recursos humanos",
      slides: [
        { alt: "Software de recursos humanos para talleres con expedientes, vacaciones y control del personal", badge: "Recursos humanos", eyebrow: "Software de RRHH para talleres", titleHtml: "Ordena tu equipo con <span class=\"rrhh-highlight\">gestión de personal digital</span>", text: "Centraliza expedientes, vacaciones, permisos y datos laborales en un solo sistema para que tu taller gestione mejor al equipo y reduzca procesos manuales." },
        { alt: "Módulo de planilla para talleres con cálculo de salarios, deducciones y comisiones", badge: "Planilla y nómina", eyebrow: "Gestión de pagos", titleHtml: "Automatiza salarios, deducciones y <span class=\"rrhh-highlight\">comisiones</span>", text: "Calcula planilla con mayor claridad, mantén el control de pagos del personal y reduce errores al momento de procesar salarios en tu operación." },
        { alt: "Reporte detallado de planilla para talleres con historial de pagos y movimientos de nómina", badge: "Reporte de planilla", eyebrow: "Historial de nómina", titleHtml: "Consulta tu <span class=\"rrhh-highlight\">historial de planilla</span>", text: "Revisa pagos, deducciones y movimientos de nómina desde reportes claros para tener trazabilidad y respaldo de cada periodo de pago." },
        { alt: "Reporte de ausencias y permisos para talleres con control de faltas, tardanzas y asistencia", badge: "Ausencias y permisos", eyebrow: "Control del personal", titleHtml: "Registra faltas, tardanzas y <span class=\"rrhh-highlight\">permisos</span>", text: "Lleva un historial más ordenado de ausencias y llegadas tardías para tomar decisiones justas y mejorar la administración del equipo." },
        { alt: "Cálculo de liquidación para empleados de talleres con finiquitos y prestaciones", badge: "Liquidaciones", eyebrow: "Cálculos laborales", titleHtml: "Genera finiquitos con <span class=\"rrhh-highlight\">cálculos más precisos</span>", text: "Procesa liquidaciones, cesantía, aguinaldo y otros cálculos laborales con más orden para disminuir errores y mantener un historial transparente." },
        { alt: "Gestión de préstamos y adelantos para empleados de talleres con rebajos automáticos en planilla", badge: "Préstamos y adelantos", eyebrow: "Control interno", titleHtml: "Administra adelantos con <span class=\"rrhh-highlight\">descuentos automáticos</span>", text: "Controla vales, préstamos y adelantos al personal con seguimiento de cuotas para evitar confusiones y cobros perdidos en planilla." },
        { alt: "App de recursos humanos para talleres con consulta móvil de recibos, horas y solicitudes", badge: "RRHH móvil", eyebrow: "Acceso desde el celular", titleHtml: "Tu equipo consulta su información <span class=\"rrhh-highlight\">desde el celular</span>", text: "Permite que tus colaboradores revisen recibos, horas y solicitudes desde su teléfono para agilizar la comunicación con recursos humanos." },
        { alt: "Control de vacaciones para talleres con saldo disponible, solicitudes y calendario del equipo", badge: "Vacaciones", eyebrow: "Descansos del personal", titleHtml: "Gestiona vacaciones con <span class=\"rrhh-highlight\">mejor planificación</span>", text: "Aprueba solicitudes, controla saldos disponibles y mantén la operación del taller mejor organizada sin perder visibilidad del equipo." },
        { alt: "Reporte de préstamos para empleados con cuotas pendientes y saldos actualizados", badge: "Reporte de préstamos", eyebrow: "Seguimiento financiero", titleHtml: "Monitorea cuotas y <span class=\"rrhh-highlight\">saldos pendientes</span>", text: "Consulta el estado de cuenta de cada colaborador y lleva un seguimiento más claro de deducciones relacionadas con adelantos o préstamos." },
        { alt: "Comprobante de pago digital para talleres con envío de recibos por WhatsApp", badge: "Comprobante digital", eyebrow: "Entrega de recibos", titleHtml: "Envía recibos de pago <span class=\"rrhh-highlight\">sin papel</span>", text: "Genera comprobantes digitales y compártelos con tu equipo de manera más rápida para reducir procesos manuales y mejorar la comunicación interna." }
      ]
    },

    controlAsistencia: {
      titlePrefix: "Modulo de",
      titleAccent: "Control de Asistencia",
      description:
        "Controla marcadas, entradas, salidas, horas extras y asistencia del personal del taller con reconocimiento facial, historial detallado y datos listos para recursos humanos.",
      sliderAriaLabel: "Modulo de control de asistencia y marcadas para talleres de Taller Alpha",
      dotsAriaLabel: "Navegacion del modulo de control de asistencia",
      slides: [
        { alt: "App de control facial para registrar asistencia y marcadas del personal del taller", badge: "Control facial", eyebrow: "Asistencia biometrica", titleHtml: "Registra asistencia con <span class=\"asistencia-highlight\">reconocimiento facial</span>", text: "Permite que tecnicos, asesores y personal administrativo marquen entrada y salida desde celular, tablet o punto fijo con una experiencia rapida para el taller." },
        { alt: "Marcaciones con Face ID anti fraude para control de asistencia en talleres", badge: "Face ID", eyebrow: "Seguridad operativa", titleHtml: "Evita marcadas de terceros con <span class=\"asistencia-highlight\">validacion anti fraude</span>", text: "Refuerza el control horario con validacion biometrica para confirmar que cada colaborador registre su propia asistencia, sin tarjetas prestadas ni marcaciones manuales." },
        { alt: "Confirmacion visual de empleado identificado en software de marcadas para talleres", badge: "Empleado identificado", eyebrow: "Registro en tiempo real", titleHtml: "Confirma cada marcada con el <span class=\"asistencia-highlight\">empleado identificado</span>", text: "Cada registro queda asociado al colaborador correcto para que recursos humanos tenga trazabilidad clara de entradas, salidas, pausas y jornadas trabajadas." },
        { alt: "Portal del colaborador para consultar marcadas, permisos y datos de recursos humanos", badge: "Portal colaborador", eyebrow: "Autogestion del equipo", titleHtml: "Da acceso al personal desde el <span class=\"asistencia-highlight\">portal del colaborador</span>", text: "Tus colaboradores pueden consultar sus marcadas, revisar solicitudes y mantenerse informados desde la app, reduciendo consultas repetitivas al area administrativa." },
        { alt: "Historial de asistencia y marcadas para talleres automotrices con detalle por colaborador", badge: "Historial de asistencia", eyebrow: "Seguimiento del tiempo", titleHtml: "Consulta el historial completo de <span class=\"asistencia-highlight\">marcadas del taller</span>", text: "Revisa entradas, salidas, ausencias y registros por persona para respaldar planilla, tomar decisiones con datos y mantener orden en cada periodo." },
        { alt: "Calculo de horas extras en control de asistencia para talleres automotrices", badge: "Horas extras", eyebrow: "Calculo automatizado", titleHtml: "Calcula horas extras con <span class=\"asistencia-highlight\">mas precision</span>", text: "Identifica tiempo adicional trabajado, revisa diferencias y evita errores antes de llevar la informacion al proceso de planilla o nomina." },
        { alt: "Administracion de asistencia, ausencias y permisos para personal de talleres", badge: "Administracion", eyebrow: "Gestion de horarios", titleHtml: "Administra asistencia, permisos y <span class=\"asistencia-highlight\">marcadas irregulares</span>", text: "Visualiza, justifica y corrige registros desde un panel centralizado para que la administracion del taller trabaje con informacion limpia." },
        { alt: "Tablero de asistencia para controlar entradas, salidas y personal activo del taller", badge: "Tablero de asistencia", eyebrow: "Vista general", titleHtml: "Visualiza el estado del equipo en un <span class=\"asistencia-highlight\">tablero de asistencia</span>", text: "Consulta quien esta activo, quien falta y que registros requieren revision para tomar decisiones rapidas durante la operacion diaria del taller." },
        { alt: "Cierre de horas y asistencia para enviar informacion de marcadas a planilla", badge: "Cierre de asistencia", eyebrow: "Integracion con planilla", titleHtml: "Cierra periodos y prepara horas para <span class=\"asistencia-highlight\">planilla</span>", text: "Consolida horas trabajadas, extras, ausencias y permisos para reducir trabajo manual al cerrar periodos de asistencia." }
      ]
    },

    tiendaLinea: {
      titlePrefix: "Software de",
      titleAccent: "Tienda en Línea",
      description:
        "Publica repuestos y servicios con una tienda en línea para talleres automotrices, sincronizada con tu operación para vender más, responder más rápido y mejorar la experiencia de compra en web, móvil y tablet.",
      sliderAriaLabel:
        "Software de tienda en línea para talleres con catálogo, inventario sincronizado y experiencia móvil",
      dotsAriaLabel: "Navegación de tienda en línea",
      slides: [
        { alt: "Software de tienda en línea para talleres automotrices con catálogo digital de repuestos y servicios", badge: "Tienda en línea", eyebrow: "Venta digital para talleres", titleHtml: "Vende repuestos y servicios <span class=\"store-highlight\">aunque tu taller esté cerrado</span>", text: "Convierte tu inventario en una tienda en línea para talleres y mantén ventas 24/7 con un catálogo claro, profesional y listo para recibir pedidos en cualquier momento." },
        { alt: "Tienda en línea conectada con inventario, precios y pagos para talleres automotrices", badge: "Inventario sincronizado", eyebrow: "Operación conectada", titleHtml: "Stock, precios y pedidos <span class=\"store-highlight\">siempre alineados</span>", text: "Sincroniza repuestos, existencias y ventas desde una sola operación para reducir errores manuales, evitar sobreventas y acelerar la atención comercial del taller." },
        { alt: "Tienda en línea móvil para talleres con compra de repuestos desde celular", badge: "Experiencia móvil", eyebrow: "Compra desde el celular", titleHtml: "Tu catálogo listo para <span class=\"store-highlight\">clientes que compran desde móvil</span>", text: "Facilita la compra desde smartphones con una experiencia pensada para consultar productos, agregar repuestos al carrito y completar pedidos sin fricción." },
        { alt: "Catálogo web para talleres optimizado para escritorio y tablet con mejor experiencia de compra", badge: "Tablet y escritorio", eyebrow: "Experiencia multidispositivo", titleHtml: "Una tienda online profesional para <span class=\"store-highlight\">pantallas grandes y equipos de venta</span>", text: "Muestra tu catálogo con una navegación más cómoda en tablet y escritorio para asesores, recepcionistas y clientes que comparan repuestos con más detalle." }
      ]
    },

    enderezadoPintura: {
      titlePrefix: "Software de",
      titleAccent: "Enderezado y Pintura",
      sliderAriaLabel:
        "Software de enderezado y pintura para talleres con cotización visual y gestión de reparaciones",
      dotsAriaLabel: "Navegación de enderezado y pintura",
      slides: [
        { alt: "Software de enderezado y pintura con selección visual de daños, piezas y aseguradora", badge: "Gráfico interactivo", eyebrow: "Módulo de enderezado y pintura", titleHtml: "Cotiza daños con <span class=\"ep-highlight\">más precisión y menos fugas</span>", text: "Selecciona piezas afectadas sobre el molde del vehículo, define trabajos de pintura y registra aseguradora o cliente para generar cotizaciones más claras, exactas y rentables." },
        { alt: "Gestión de reparaciones de enderezado y pintura con asignación de técnicos", badge: "Gestión de reparaciones", eyebrow: "Control operativo", titleHtml: "Asigna técnicos y protege la <span class=\"ep-highlight\">rentabilidad del proceso</span>", text: "Organiza trabajos de enderezado y pintura con un flujo más visual, asigna responsables y da seguimiento desde web o móvil para evitar atrasos, retrabajos y pérdidas de dinero." }
      ]
    },

    descargaApp: {
      titlePrefix: "Descarga la",
      titleAccent: "App Taller Alpha",
      description:
        "Descarga la app para taller automotriz en App Store o Google Play, o accede desde la web para gestionar órdenes de trabajo, clientes e inventario desde cualquier dispositivo.",
      sliderAriaLabel: "Opciones para descargar o acceder a Taller Alpha",
      dotsAriaLabel: "Navegación de descarga de app",
      slides: [
        { alt: "Descarga la app Taller Alpha en App Store para gestionar el taller desde iPhone", badge: "App Store", eyebrow: "App para iPhone", titleHtml: "Descarga Taller Alpha <span class=\"download-highlight\">en App Store</span>", text: "Instala la app de Taller Alpha en iPhone para consultar órdenes, revisar clientes, seguir procesos y mantener la operación del taller al alcance de tu mano." },
        { alt: "Descarga la app Taller Alpha en Google Play para talleres", badge: "Google Play", eyebrow: "App para Android", titleHtml: "Lleva tu operación <span class=\"download-highlight\">en Android</span>", text: "Usa la app móvil de Taller Alpha en Android para dar seguimiento al taller, responder más rápido y consultar información clave desde cualquier lugar." },
        { alt: "Acceso web de Taller Alpha desde navegador para gestionar talleres desde computadora", badge: "Acceso web", eyebrow: "Compatible con navegador", titleHtml: "Trabaja también <span class=\"download-highlight\">desde la web</span>", text: "Accede a Taller Alpha desde tu computadora para administrar órdenes, inventario, clientes, cobros y reportes con una experiencia fluida en navegadores modernos." }
      ]
    },

    reportes: {
      homeTitlePrefix: "Reportes",
      homeTitleAccent: "de tu taller",
      homeDescription: "Consulta órdenes, horas y repuestos por técnico con los reportes de Taller Alpha, el software para gestionar tu taller automotriz",
      titlePrefix: "Software de",
      titleAccent: "Reportes",
      description:
        "Usa software de reportes para talleres automotrices que te ayude a medir desempeño, entender la productividad real del equipo y documentar mejor el trabajo realizado para clientes.",
      sliderAriaLabel:
        "Software de reportes para talleres con desempeño por técnico, análisis detallado y reportes PDF",
      dotsAriaLabel: "Navegación de reportes",
      slides: [
        { alt: "Software de reportes para talleres con desempeño general por técnico, órdenes y rentabilidad", badge: "Desempeño del equipo", eyebrow: "Software de reportes para talleres", titleHtml: "Descubre qué técnicos <span class=\"rep-highlight\">impulsan la rentabilidad</span>", text: "Consulta un reporte general por técnico para medir órdenes atendidas, horas trabajadas y aporte económico, y toma decisiones más claras sobre productividad dentro del taller." },
        { alt: "Reporte por técnico con órdenes, repuestos y tiempos invertidos", badge: "Análisis detallado", eyebrow: "Control de productividad", titleHtml: "Analiza cada trabajo con <span class=\"rep-highlight\">más profundidad</span>", text: "Profundiza en el rendimiento individual revisando en qué órdenes participó cada técnico, cuánto tiempo invirtió y qué repuestos o tareas estuvieron involucrados." },
        { alt: "Reporte PDF de servicios realizados y repuestos instalados para clientes del taller", badge: "Reporte en PDF", eyebrow: "Transparencia para el cliente", titleHtml: "Entrega servicios documentados <span class=\"rep-highlight\">con más confianza</span>", text: "Genera reportes PDF con servicios realizados y repuestos instalados para respaldar el cobro, explicar el trabajo ejecutado y mejorar la percepción profesional del taller." }
      ]
    },

    dashboard: {
      titlePrefix: "Software con",
      titleAccent: "Dashboard",
      description:
        "Usa un dashboard para talleres automotrices que te ayude a supervisar órdenes, productividad, finanzas y agenda desde una vista clara para tomar decisiones más rápidas y mejor informadas.",
      sliderAriaLabel:
        "Dashboard para talleres con vista general, flujo operativo, rendimiento técnico, finanzas y citas",
      dotsAriaLabel: "Navegación de dashboard",
      slides: [
        { alt: "Dashboard principal para talleres con métricas generales y vista rápida de operación", badge: "Vista general", eyebrow: "Dashboard para talleres", titleHtml: "Visualiza la operación desde un <span class=\"dash-highlight\">solo panel</span>", text: "Consulta desde una sola pantalla las métricas clave del taller, el estado general de la operación y los indicadores que te ayudan a reaccionar más rápido cada día." },
        { alt: "Dashboard de órdenes y flujo operativo para talleres automotrices", badge: "Flujo operativo", eyebrow: "Control de órdenes", titleHtml: "Sigue reparaciones con <span class=\"dash-highlight\">más claridad operativa</span>", text: "Controla recepción, diagnóstico, reparación, control de calidad y órdenes listas para facturar desde un dashboard pensado para el ritmo real del taller." },
        { alt: "Dashboard de técnicos con carga de trabajo, rendimiento y productividad individual", badge: "Rendimiento técnico", eyebrow: "Productividad del equipo", titleHtml: "Detecta desempeño y carga de trabajo <span class=\"dash-highlight\">por técnico</span>", text: "Analiza asignaciones, horas y avance del equipo para distribuir mejor el trabajo, detectar cuellos de botella y mejorar la productividad del taller." },
        { alt: "Dashboard financiero para talleres con ingresos, cuentas por cobrar y visión del negocio", badge: "Métricas financieras", eyebrow: "Salud del negocio", titleHtml: "Entiende ingresos y cobros con <span class=\"dash-highlight\">más contexto financiero</span>", text: "Consulta ingresos, cuentas por cobrar, cotizaciones activas y señales financieras del negocio para tomar decisiones con más control sobre la rentabilidad." },
        { alt: "Dashboard de citas y agenda para talleres con control diario de vehículos y atención", badge: "Agenda y citas", eyebrow: "Planificación diaria", titleHtml: "Organiza la agenda del taller <span class=\"dash-highlight\">sin perder el ritmo</span>", text: "Administra citas confirmadas, pendientes y vehículos en proceso con una vista clara para planificar mejor el día y reducir desorden operativo." }
      ]
    }
  }
} as const;

/** Forma que debe cumplir cualquier traducción de la Home. */
export type HomeCopy = Translation<typeof es> & {
  readonly cases: { readonly cards: TranslationTuple<typeof es.cases.cards> };
  readonly sections: {
    readonly crm: { readonly slides: TranslationTuple<typeof es.sections.crm.slides> };
  };
};

/** Claves de sección disponibles en la Home. */
export type HomeSectionKey = keyof typeof es.sections;

export const mechanicSoftwareLink = {
  intro: "Para ver cómo se aplica a las reparaciones del día a día, explora el",
  label: "software para taller mecánico"
};

export const homeSolutionLinks = [
  { label: "Recepción vehicular digital", href: "/software-para-recepcion-vehicular/" },
  { label: "Tablero Kanban para talleres", href: "/modulo-kanban-para-talleres/" },
  { label: "Inteligencia artificial para talleres", href: "/taller-alpha-ia/" },
  { label: "Inventario de repuestos", href: "/sistema-de-inventario-para-talleres/" },
  { label: "Facturación electrónica 4.4", href: "/facturacion-electronica-para-talleres/" },
  { label: "Punto de venta", href: "/punto-venta-talleres-mecanicos/" },
  { label: "CRM para talleres", href: "/crm-para-talleres/" },
  { label: "Reportes del taller", href: "/sistema-de-reportes-para-talleres-mecanicos/" },
  { label: "Talleres de motos", href: "/sistema-para-talleres-de-motos/" },
  { label: "Enderezado y pintura", href: "/software-enderezado-pintura/" },
  { label: "Lubricentros", href: "/sistema-y-app-para-lubricentros/" },
  { label: "Precios", href: "/precios/" }
] as const;

export default es;
