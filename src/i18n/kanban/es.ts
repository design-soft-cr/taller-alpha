import type { Translation } from "../index";

/** Textos de la página en español. Define la forma que debe cumplir el inglés. */
const es = {
    seo: {
      title: "Tablero Kanban para Talleres | Taller Alpha",
      metaTitle: "Tablero Kanban para Talleres Automotrices | Taller Alpha",
      description: "Software Kanban para talleres automotrices y de colisión que ayuda a controlar reparaciones en tiempo real, asignar tareas, detectar cuellos de botella y asegurar entregas a tiempo con un tablero visual personalizable.",
      keywords: "tablero kanban para talleres, software kanban para talleres automotrices, sistema kanban para taller mecánico, tablero de trabajo para taller de colisión, control de reparaciones en tiempo real, taller alpha kanban",
      ogImageAlt: "Tablero Kanban para talleres automotrices con Taller Alpha",
      breadcrumb: "Módulo Kanban para Talleres",
      schemaSubcategory: "Software Kanban para talleres automotrices y talleres de colisión",
      schemaDescription: "Software Kanban para talleres automotrices y de colisión que ayuda a visualizar reparaciones en tiempo real, asignar tareas, detectar cuellos de botella y mejorar entregas con un tablero personalizable.",
      features: [
        "Tablero Kanban para talleres",
        "Etapas personalizadas por reparación",
        "Semáforos y alertas por tiempo",
        "Asignación de tareas por técnico",
        "Control visual del avance",
        "Reportes por etapa y productividad"
      ]
    },
    hero: {
      imageAlt: "Tablero Kanban para talleres automotrices y talleres de colisión con control visual de reparaciones",
      titlePrefix: "Tablero Kanban para",
      titleAccent: "Talleres",
      mobileDescription: "Controla reparaciones en tiempo real, asigna tareas y evita entregas atrasadas con un tablero Kanban visual para tu taller.",
      description: "Usa un software Kanban para talleres automotrices y de colisión que te ayude a visualizar el progreso exacto de cada reparación, asignar tareas por etapa, detectar cuellos de botella al instante y asegurar entregas a tiempo con más control operativo.",
      demoButton: "Probar Demo Gratis",
      salesButton: "Contactar Ventas",
      badges: [
        "Control en tiempo real",
        "Etapas personalizadas",
        "Entregas a tiempo"
      ]
    },
    video: {
      kicker: "Software Kanban para Talleres Automotrices",
      titlePrefix: "Tablero Kanban",
      titleAccent: "Personalizable",
      description: "Organiza el flujo operativo de tu taller con un tablero Kanban personalizable para talleres automotrices y de colisión. Configura columnas, tiempos por etapa y alertas visuales para controlar cada reparación con más claridad.",
      bullets: [
        "Crea columnas personalizadas según el proceso real de tu taller.",
        "Configura tiempos por etapa y usa semáforos para detectar atrasos.",
        "Controla visualmente qué información mostrar en cada tarjeta de trabajo."
      ]
    },
    board: {
      titlePrefix: "Tablero Kanban para",
      titleAccent: "Talleres",
      sliderAria: "Tablero Kanban para talleres con columnas personalizadas, permisos y alertas",
      dotsAria: "Navegación del tablero Kanban",
      slides: [
        {
          alt: "Configuración del tablero Kanban para talleres con acceso a columnas, permisos y flujo de trabajo",
          badge: "Paso 1: Configuración",
          eyebrow: "Ajustes del tablero",
          titleHtml: "Accede a la <span class=\"config-highlight\">configuración Kanban</span>",
          text: "Entra al panel de configuración para personalizar tu tablero Kanban, administrar permisos del taller y adaptar la operación visual a la realidad de tu negocio."
        },
        {
          alt: "Configuración de columnas y etapas del tablero Kanban para talleres automotrices",
          badge: "Paso 2: Etapas",
          eyebrow: "Flujo de trabajo",
          titleHtml: "Personaliza cada <span class=\"config-highlight\">etapa del proceso</span>",
          text: "Crea columnas personalizadas, define estados como recepción, diagnóstico, espera, reparación o entregado, y adapta el flujo Kanban a tu operación real."
        },
        {
          alt: "Permisos por rol en el tablero Kanban para controlar quién mueve, edita o visualiza órdenes",
          badge: "Paso 3: Roles",
          eyebrow: "Control de acceso",
          titleHtml: "Permisos por <span class=\"config-highlight\">rol y etapa</span>",
          text: "Controla quién puede mover órdenes, editar tarjetas o ver información clave en cada columna del tablero Kanban según el rol del usuario."
        },
        {
          alt: "Configuración de alertas y tiempos del tablero Kanban para talleres con seguimiento visual",
          badge: "Paso 4: Alertas",
          eyebrow: "Semáforos y avisos",
          titleHtml: "Automatiza <span class=\"config-highlight\">alertas por tiempo</span>",
          text: "Configura semáforos, tolerancias y notificaciones automáticas para detectar atrasos, cuellos de botella y etapas que requieren atención inmediata."
        },
        {
          alt: "Permisos globales de gestión para módulos conectados al tablero Kanban del taller",
          badge: "Paso 5: Gestión",
          eyebrow: "Control global",
          titleHtml: "Conecta el Kanban con <span class=\"config-highlight\">todo el taller</span>",
          text: "Relaciona el tablero Kanban con órdenes, recepción vehicular, inventario y administración general para centralizar mejor el control del taller."
        },
        {
          alt: "Notificaciones en tiempo real del tablero Kanban para talleres automotrices",
          badge: "Paso 6: Tiempo real",
          eyebrow: "Seguimiento operativo",
          titleHtml: "Recibe cambios en <span class=\"config-highlight\">tiempo real</span>",
          text: "Mantén al equipo informado cuando una reparación avance, se atrase o cambie de responsable, para mejorar coordinación y cumplir entregas con mayor orden."
        }
      ]
    },
    pos: {
      titlePrefix: "Punto de Venta para",
      titleAccent: "Tablero Kanban",
      sliderAria: "Punto de venta para talleres conectado con tablero Kanban, cobros y facturación",
      dotsAria: "Navegación del punto de venta conectado a tablero Kanban",
      slides: [
        {
          alt: "Punto de venta para talleres conectado con el tablero Kanban para cobrar servicios, repuestos y órdenes desde un solo flujo",
          badge: "Kanban y cobro",
          eyebrow: "Punto de venta para talleres",
          titleHtml: "Convierte cada etapa en <span class=\"pos-highlight\">cobros más ordenados</span>",
          text: "Conecta el tablero Kanban con el punto de venta para cobrar servicios y repuestos con más claridad cuando la reparación avance hacia entrega o facturación."
        },
        {
          alt: "Punto de venta en computadora y tablet para talleres que usan Kanban y necesitan cerrar órdenes con agilidad",
          badge: "Mostrador y caja",
          eyebrow: "Cierre operativo",
          titleHtml: "Pasa del Kanban al <span class=\"pos-highlight\">cierre administrativo</span>",
          text: "Usa computadora o tablet para convertir tarjetas del tablero en ventas, abonos o facturas con un flujo más limpio entre operación y caja."
        },
        {
          alt: "Facturación móvil para talleres que trabajan con tablero Kanban, servicios y repuestos",
          badge: "Web y móvil",
          eyebrow: "Facturación flexible",
          titleHtml: "Facturación y abonos <span class=\"pos-highlight\">desde donde trabajes</span>",
          text: "Cobra avances, servicios o repuestos desde web o móvil para que el equipo mantenga continuidad entre el tablero Kanban y el cierre del trabajo."
        },
        {
          badge: "Cierre del servicio",
          eyebrow: "Facturación en segundos",
          titleHtml: "Cierra órdenes con <span class=\"pos-highlight\">más control y velocidad</span>",
          text: "Finaliza ventas en segundos, aplica métodos de pago y emite comprobantes cuando la orden esté lista para entregar sin perder trazabilidad del flujo Kanban."
        }
      ]
    },
    inventory: {
      titlePrefix: "Inventario para",
      titleAccent: "Tablero Kanban",
      sliderAria: "Inventario para talleres conectado con tablero Kanban y control de repuestos",
      dotsAria: "Navegación del inventario conectado a tablero Kanban",
      slides: [
        {
          alt: "Inventario móvil para talleres que necesitan coordinar repuestos por etapa dentro del tablero Kanban",
          badge: "Consulta móvil",
          eyebrow: "Inventario para Kanban",
          titleHtml: "Consulta repuestos <span class=\"inv-highlight\">según el estado del trabajo</span>",
          text: "Revisa existencias y productos desde el celular para responder rápido cuando una orden avance en el tablero Kanban y necesite repuestos o validación de stock."
        },
        {
          alt: "Software de inventario para talleres automotrices conectado con tablero Kanban y control de repuestos",
          badge: "Control de repuestos",
          eyebrow: "Inventario conectado al flujo",
          titleHtml: "Evita faltantes con <span class=\"inv-highlight\">inventario conectado a cada etapa</span>",
          text: "Mantén el control de repuestos, costos y disponibilidad para que el tablero Kanban refleje mejor qué trabajos pueden avanzar y cuáles requieren atención."
        },
        {
          alt: "Alertas de stock para talleres que usan Kanban y necesitan continuidad en reparaciones y entregas",
          badge: "Stock y alertas",
          eyebrow: "Continuidad operativa",
          titleHtml: "Detecta cuellos de botella <span class=\"inv-highlight\">por falta de stock</span>",
          text: "Visualiza faltantes y existencias críticas antes de que una columna del Kanban se estanque por ausencia de repuestos o demoras en preparación."
        },
        {
          alt: "Toma física de inventario con escaneo para talleres que necesitan más precisión en el flujo Kanban",
          badge: "Toma física",
          eyebrow: "Conteo y precisión",
          titleHtml: "Actualiza existencias <span class=\"inv-highlight\">con más precisión</span>",
          text: "Realiza toma física con escaneo de códigos y alinea inventario con el tablero Kanban para que cada reparación se mueva con información más confiable."
        }
      ]
    },
    reports: {
      titlePrefix: "Reportes para",
      titleAccent: "Tablero Kanban",
      description: "Usa reportes para tablero Kanban en talleres mecánicos y automotrices que te ayuden a medir productividad, tiempos por etapa y cumplimiento de entregas con más precisión.",
      sliderAria: "Reportes para tablero Kanban con desempeño del equipo, análisis por etapa y reportes PDF",
      dotsAria: "Navegación de reportes del tablero Kanban",
      slides: [
        {
          alt: "Reportes para tablero Kanban en talleres con medición de productividad, tiempos y desempeño del equipo",
          badge: "Desempeño del equipo",
          eyebrow: "Reportes para Kanban",
          titleHtml: "Descubre qué etapas <span class=\"rep-highlight\">frenan la productividad</span>",
          text: "Analiza órdenes, tiempos por etapa y desempeño del equipo para entender dónde se generan atrasos y cómo mejorar el flujo del tablero Kanban."
        },
        {
          alt: "Análisis detallado de órdenes y tiempos por etapa en tablero Kanban para talleres automotrices",
          badge: "Análisis detallado",
          eyebrow: "Control por etapa",
          titleHtml: "Analiza cada orden con <span class=\"rep-highlight\">más profundidad</span>",
          text: "Revisa con detalle cuánto tiempo pasó una reparación en cada columna, qué tareas se hicieron y cómo intervino cada técnico dentro del tablero Kanban."
        },
        {
          alt: "Reporte PDF para talleres con flujo documentado desde el tablero Kanban hasta la entrega del vehículo",
          badge: "Reporte en PDF",
          eyebrow: "Transparencia para el cliente",
          titleHtml: "Entrega reportes con <span class=\"rep-highlight\">más claridad y respaldo</span>",
          text: "Genera reportes PDF con servicios, repuestos y avance documentado para respaldar el trabajo realizado desde el tablero Kanban hasta la entrega final."
        }
      ]
    },
    download: {
      titlePrefix: "Descarga la",
      titleAccent: "App para Tablero Kanban",
      description: "Descarga la app de Taller Alpha en App Store o Google Play, o accede desde navegador web para gestionar el tablero Kanban, órdenes, técnicos e inventario desde cualquier dispositivo.",
      sliderAria: "Opciones para descargar o acceder a Taller Alpha para tablero Kanban",
      dotsAria: "Navegación de descarga de app para tablero Kanban",
      browsersAria: "Navegadores compatibles para tablero Kanban en Taller Alpha",
      browsersNote: "Compatible con Chrome, Edge, Firefox y Safari.",
      recommendPrefix: "Recomendamos",
      recommendSuffix: "para una experiencia más estable.",
      appleAvailability: "Disponible para iPhone y iPad",
      appleAria: "Descargar Taller Alpha en App Store",
      androidAvailability: "Disponible para teléfonos Android",
      androidAria: "Descargar Taller Alpha en Google Play",
      slides: [
        {
          alt: "App de Taller Alpha en App Store para seguir el tablero Kanban del taller desde iPhone",
          badge: "App Store",
          eyebrow: "Kanban en iPhone",
          titleHtml: "Lleva el tablero <span class=\"download-highlight\">en App Store</span>",
          text: "Usa la app de Taller Alpha en iPhone para revisar columnas, órdenes, técnicos y avances del tablero Kanban desde cualquier lugar."
        },
        {
          alt: "App de Taller Alpha en Google Play para dar seguimiento al tablero Kanban y la operación del taller desde Android",
          badge: "Google Play",
          eyebrow: "Kanban en Android",
          titleHtml: "Controla etapas <span class=\"download-highlight\">desde Android</span>",
          text: "Accede al tablero Kanban desde Android para dar seguimiento a reparaciones, responsables y tiempos sin depender de una sola computadora."
        },
        {
          alt: "Acceso web de Taller Alpha para gestionar tablero Kanban, órdenes, inventario y clientes desde computadora",
          badge: "Acceso web",
          eyebrow: "Kanban desde navegador",
          titleHtml: "Trabaja también <span class=\"download-highlight\">desde la web</span>",
          text: "Ingresa desde navegador para administrar el tablero Kanban, mover órdenes, revisar inventario, cobrar servicios y controlar la operación del taller."
        }
      ]
    }
  } as const;

export type KanbanCopy = Translation<typeof es>;

export default es;
