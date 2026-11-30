/**
 * Contenido propio de cada HOME regional (bloque 1).
 *
 * Reglas: el titular confirmó (2026-11-26) que el producto emite factura electrónica
 * en los 5 países; no declarar versiones, certificaciones ni proveedores autorizados.
 * No prometer funciones que no estén en el producto y no copiar el contenido de otro país. Los datos
 * de demostración (montos, placas, ciudades) son ficticios.
 */

export type MarketSlug = "mx" | "co" | "pa" | "gt" | "cl" | "pe" | "ar" | "ec" | "sv";

interface SectionCopy { titlePrefix: string; titleAccent: string; description: string }
interface MarketSections {
  agent: { title: string; accent: string; description: string };
  brands: { lead: string; workshops: string; suffix: string };
  modules: { title: string; accent: string; tail: string; bodywork: string; parts: string; estimates: string; sales: string };
  flow: SectionCopy; inventory: SectionCopy; reports: SectionCopy; download: SectionCopy;
  chapters: { plate: string; estimate: string; estimateBody: string; inspection: string };
  audience: string;
}

export interface MarketContent {
  seo: { title: string; description: string; keywords: string };
  hero: { h1: string; description: string };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: [string, string][];
  };
  sections: MarketSections;
  terminology: { licensePlate: string; parts: string };
  /** Cómo se adaptan las demostraciones que comparten componentes. */
  demo: {
    /** Prefijo de los montos que en Costa Rica van en colones. */
    moneySymbol: string;
    /** Multiplicador aproximado desde el monto ficticio en colones. */
    moneyFactor: number;
    moneyDecimals: 0 | 2;
    numberLocale: string;
    licensePlate: string;
    city: string;
    bankTransfer: string;
    taxLabel: string;
  };
  /** Pares [término usado en las demos, término local], en minúsculas. */
  vocabulary: readonly (readonly [string, string])[];
}

export const markets: Record<MarketSlug, MarketContent> = {
  mx: {
    sections: {
      agent: { title: "Agente de IA por WhatsApp", accent: "para tu taller mecánico", description: "Responde a tus clientes y agenda citas por WhatsApp con la información de las órdenes de servicio y las refacciones de tu taller." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Administra tu taller mecánico", accent: "desde un solo sistema", tail: "", bodywork: "Hojalatería y pintura", parts: "refacciones", estimates: "Cotizaciones", sales: "Facturación" },
      flow: { titlePrefix: "Órdenes de servicio", titleAccent: "de la recepción a la entrega", description: "Asigna cada orden de servicio a un técnico y sigue diagnóstico, cotización y reparación hasta entregar el auto." },
      inventory: { titlePrefix: "Inventario de refacciones", titleAccent: "para tu taller", description: "Controla existencias y costos de cada refacción y relaciónala con la orden de servicio o la venta de mostrador." },
      reports: { titlePrefix: "Reportes de ventas", titleAccent: "y productividad por técnico", description: "Revisa cuánto vendiste, qué falta por cobrar y qué trabajos hizo cada técnico en cada vehículo." },
      download: { titlePrefix: "Revisa tus órdenes de servicio", titleAccent: "desde el celular", description: "Consulta órdenes, cotizaciones y refacciones desde la web o la app para iOS y Android." },
      chapters: { plate: "Busca las placas y encuentra al cliente.", estimate: "Cotiza con tus refacciones.", estimateBody: "Agrega refacciones y mano de obra a la orden de servicio, revisa existencias y registra el anticipo del cliente.", inspection: "Revisa el estado del auto al recibirlo." },
      audience: "Talleres mecánicos, de hojalatería y pintura, y tiendas de refacciones"
    },
    seo: {
      title: "Software para Taller Mecánico en México | Taller Alpha",
      description: "Software para taller mecánico en México: órdenes de servicio, cotizaciones, refacciones, factura electrónica y WhatsApp. Pide una demostración.",
      keywords: "software para taller mecánico en México, programa para taller mecánico, sistema para taller automotriz, órdenes de servicio para taller, inventario de refacciones, software hojalatería y pintura, facturación electrónica para talleres CFDI"
    },
    hero: {
      h1: "Software para Taller Mecánico en México",
      description: "Taller Alpha conecta órdenes de servicio, cotizaciones, refacciones, cobros y factura electrónica de tu taller mecánico. Usa IA para documentar diagnósticos y comunica avances por WhatsApp."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes",
      description: "Respuestas para talleres mecánicos y automotrices que evalúan Taller Alpha en México.",
      items: [
        ["¿Qué hace un programa para taller mecánico?", "Reúne en un solo lugar la recepción del vehículo, la orden de servicio, la cotización, las refacciones utilizadas y el cobro. Así el asesor, el mecánico y caja trabajan sobre la misma información."],
        ["¿Puedo controlar el inventario de refacciones?", "Sí. Taller Alpha registra existencias, costos y movimientos de refacciones y los relaciona con las órdenes de servicio y el punto de venta."],
        ["¿Sirve para talleres de hojalatería y pintura?", "Sí. Permite cotizar daños, documentar el vehículo con fotos y seguir el avance de cada reparación en un tablero visual."],
        ["¿Taller Alpha emite CFDI en México?", "Sí. Taller Alpha emite factura electrónica (CFDI) en México desde la misma plataforma donde manejas órdenes de servicio, refacciones y cobros. Pide a un asesor los datos necesarios para activarla en tu taller."],
        ["¿Cómo se avisa al cliente sobre su vehículo?", "Taller Alpha permite comunicar avances por WhatsApp y cuenta con un agente de IA que responde consultas y agenda citas con información del taller."],
        ["¿Funciona en el celular?", "Sí. Puedes usar Taller Alpha desde la web y desde la app para iOS y Android, con accesos por rol para cada área del taller."],
        ["¿Cuánto cuesta el software?", "En México puedes elegir Básico por US$50 al mes o US$500 al año para 1 usuario; PRO por US$70 al mes o US$700 al año para 5; Premium por US$99 al mes o US$990 al año con usuarios ilimitados; y Enterprise con cotización y usuarios ilimitados."]
      ]
    },
    terminology: { licensePlate: "placas", parts: "refacciones" },
    demo: { moneySymbol: "MX$", moneyFactor: 0.035, moneyDecimals: 2, numberLocale: "es-MX", licensePlate: "PXR-48-21", city: "Guadalajara", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: [
      ["los repuestos", "las refacciones"], ["un repuesto", "una refacción"], ["el repuesto", "la refacción"],
      ["repuestos", "refacciones"], ["repuesto", "refacción"],
      ["enderezado y pintura", "hojalatería y pintura"]
    ]
  },
  co: {
    sections: {
      agent: { title: "Atención por WhatsApp con IA", accent: "para talleres y servitecas", description: "Responde consultas y agenda citas por WhatsApp con la información de las órdenes de trabajo y los repuestos." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Gestiona tu taller o serviteca", accent: "en una sola plataforma", tail: "", bodywork: "Latonería y pintura", parts: "repuestos", estimates: "Cotizaciones", sales: "Facturación" },
      flow: { titlePrefix: "Órdenes de trabajo", titleAccent: "para servicios rápidos y reparaciones", description: "Organiza cada orden por estado y responsable: identifica qué vehículo espera diagnóstico, repuestos, aprobación o entrega." },
      inventory: { titlePrefix: "Inventario de repuestos", titleAccent: "y control de bodega", description: "Registra entradas, salidas y costos en bodega y relaciona cada repuesto con una orden de trabajo o una venta." },
      reports: { titlePrefix: "Reportes de ventas,", titleAccent: "cartera y técnicos", description: "Consulta ventas, cuentas por cobrar y trabajos por técnico y vehículo sin volver a digitar la información." },
      download: { titlePrefix: "Recepción, bodega y caja", titleAccent: "conectadas en web y app", description: "Cada área consulta la operación según sus permisos, desde la web o la app para iOS y Android." },
      chapters: { plate: "Busca la placa y aparece el cliente.", estimate: "Cotiza con tus repuestos.", estimateBody: "Agrega repuestos y mano de obra a la orden de trabajo, revisa la bodega y registra el abono del cliente.", inspection: "Revisa el vehículo al ingresar." },
      audience: "Talleres automotrices, servitecas, talleres de latonería y tiendas de repuestos"
    },
    seo: {
      title: "Software para Taller Automotriz en Colombia | Taller Alpha",
      description: "Software para taller automotriz en Colombia: órdenes de trabajo, repuestos, latonería y pintura, factura electrónica y WhatsApp.",
      keywords: "software para taller automotriz en Colombia, software para talleres mecánicos, sistema para serviteca, programa para taller automotriz, órdenes de trabajo para taller, software latonería y pintura, facturación electrónica para talleres DIAN"
    },
    hero: {
      h1: "Software para Taller Automotriz en Colombia",
      description: "Taller Alpha organiza la recepción, las órdenes de trabajo, los repuestos, los cobros y la factura electrónica de talleres y servitecas. Documenta diagnósticos con IA y avisa los avances por WhatsApp."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes",
      description: "Lo que suelen consultar talleres automotrices y servitecas antes de digitalizar su operación.",
      items: [
        ["¿Cómo digitalizar un taller mecánico sin frenar la operación?", "Empieza por la recepción y la orden de trabajo: registra cliente, vehículo y evidencias. Después incorpora inventario, cobros y reportes. La implementación y la capacitación están incluidas."],
        ["¿Taller Alpha sirve para una serviteca?", "Sí. Ayuda a coordinar servicios rápidos, llantas, lubricación y lavado con órdenes, inventario, punto de venta y reportes."],
        ["¿Puedo manejar latonería y pintura?", "Sí. Puedes cotizar daños, registrar fotos en la recepción y seguir cada reparación por estados en un tablero Kanban."],
        ["¿Cómo se controlan los repuestos?", "Cada repuesto tiene existencias, costos y movimientos, y se relaciona con la orden de trabajo o la venta donde sale."],
        ["¿Incluye facturación electrónica ante la DIAN?", "Sí. Taller Alpha emite factura electrónica en Colombia y la reúne con las órdenes de trabajo, el inventario de repuestos, los cobros y la cartera. Un asesor te indica qué se necesita para activarla."],
        ["¿Pueden trabajar varias áreas al mismo tiempo?", "Sí. Hay accesos por rol y permisos configurables para recepción, técnicos, bodega, caja y administración, desde la web y la app móvil."],
        ["¿Cuál es el precio?", "Los planes son Básico: US$50 mensuales o US$500 anuales, 1 usuario; PRO: US$70 mensuales o US$700 anuales, 5 usuarios; Premium: US$99 mensuales o US$990 anuales, usuarios ilimitados; y Enterprise, con cotización y usuarios ilimitados."]
      ]
    },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "COP ", moneyFactor: 8, moneyDecimals: 0, numberLocale: "es-CO", licensePlate: "KLM-482", city: "Medellín", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: [["enderezado y pintura", "latonería y pintura"]]
  },
  pa: {
    sections: {
      agent: { title: "Citas por WhatsApp", accent: "con un agente de IA", description: "Atiende consultas y agenda citas por WhatsApp con la información de las órdenes y los repuestos del taller." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Todo tu taller de mecánica", accent: "en un mismo sistema", tail: "", bodywork: "Chapistería y pintura", parts: "repuestos", estimates: "Cotizaciones", sales: "Facturación" },
      flow: { titlePrefix: "De la cita a la entrega,", titleAccent: "cada orden a la vista", description: "Programa el ingreso, registra fotos y firma en la recepción y sigue la orden de trabajo hasta la entrega." },
      inventory: { titlePrefix: "Repuestos ligados", titleAccent: "a cada orden de trabajo", description: "Consulta existencias y movimientos antes de comprometer una fecha y relaciona cada pieza con su orden o venta." },
      reports: { titlePrefix: "Reportes del taller", titleAccent: "por técnico y vehículo", description: "Revisa ventas, cobros y trabajos realizados para repartir mejor las bahías y el área de chapistería." },
      download: { titlePrefix: "Tu equipo conectado", titleAccent: "en español, inglés y más", description: "Usa la web o la app para iOS y Android, con soporte en español, inglés, portugués y chino." },
      chapters: { plate: "Busca la placa y aparece el cliente.", estimate: "Cotiza antes de reparar.", estimateBody: "Agrega repuestos y servicios a la orden de trabajo, revisa existencias y registra el abono del cliente.", inspection: "Documenta daños al recibir el vehículo." },
      audience: "Talleres de mecánica, chapistería y pintura y tiendas de repuestos"
    },
    seo: {
      title: "Software para Talleres de Mecánica en Panamá | Taller Alpha",
      description: "Sistema para talleres de mecánica y chapistería en Panamá: citas, recepción con fotos, órdenes de trabajo, repuestos y factura electrónica.",
      keywords: "software para taller de mecánica en Panamá, sistema para talleres en Panamá, software taller automotriz, programa de chapistería y pintura, inventario de repuestos, órdenes de trabajo, factura electrónica para talleres"
    },
    hero: {
      h1: "Software para Talleres de Mecánica en Panamá",
      description: "Taller Alpha reúne citas, recepción vehicular con evidencias, órdenes de trabajo, repuestos, cobros y factura electrónica para talleres de mecánica y chapistería, desde la web y el celular."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes",
      description: "Respuestas para talleres de mecánica, chapistería y pintura que comparan opciones.",
      items: [
        ["¿Qué debe tener un sistema para un taller en Panamá?", "Como base: citas, recepción del vehículo, órdenes de trabajo, presupuestos, inventario de repuestos, cobros y reportes conectados entre sí. Compara además el soporte y la capacitación."],
        ["¿Puedo agendar citas de los clientes?", "Sí. Incluye agenda con filtros, notificaciones, enlaces de agenda en línea y reagendamiento."],
        ["¿Sirve para chapistería y pintura?", "Sí. Permite documentar daños con fotos, cotizar y seguir el avance de cada vehículo en el flujo del taller."],
        ["¿Cómo queda registrada la condición del vehículo?", "La recepción digital guarda cliente, servicios, partes, daños, fotos y firma, para consultarlos durante la reparación y en la entrega."],
        ["¿Taller Alpha emite factura electrónica en Panamá?", "Sí. Taller Alpha emite factura electrónica en Panamá desde la plataforma donde registras órdenes de trabajo, repuestos y cobros. Consulta con un asesor los requisitos para activarla ante la DGI."],
        ["¿Se puede usar en inglés?", "La plataforma ofrece soporte para español, inglés, portugués y chino, útil cuando el equipo trabaja en más de un idioma."],
        ["¿Desde cuánto cuesta?", "Puedes contratar Básico por US$50 al mes o US$500 al año para 1 usuario; PRO por US$70 al mes o US$700 al año para 5 usuarios; Premium por US$99 al mes o US$990 al año con usuarios ilimitados. Enterprise se cotiza y permite usuarios ilimitados."]
      ]
    },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "B/. ", moneyFactor: 0.002, moneyDecimals: 2, numberLocale: "es-PA", licensePlate: "AB-4821", city: "David", bankTransfer: "transferencia", taxLabel: "ITBMS" },
    vocabulary: [["enderezado y pintura", "chapistería y pintura"]]
  },
  gt: {
    sections: {
      agent: { title: "Agente de IA en WhatsApp", accent: "para tus clientes", description: "Responde consultas y agenda citas por WhatsApp con la información de las órdenes de trabajo y los repuestos." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "El control de tu taller mecánico", accent: "en un solo sistema", tail: "", bodywork: "Enderezado y pintura", parts: "repuestos", estimates: "Cotizaciones", sales: "Facturación" },
      flow: { titlePrefix: "Cada trabajo registrado,", titleAccent: "del ingreso a la entrega", description: "Anota servicios, responsables y anticipos en la orden de trabajo y consulta en qué etapa va cada vehículo." },
      inventory: { titlePrefix: "Control de repuestos", titleAccent: "con destino y costo", description: "Registra entradas y salidas y asocia cada repuesto a una orden o venta para revisar diferencias con datos." },
      reports: { titlePrefix: "Anticipos, saldos", titleAccent: "y cuentas por cobrar", description: "Consulta abonos y saldos pendientes junto con las ventas y el trabajo de cada técnico." },
      download: { titlePrefix: "Supervisa tu taller", titleAccent: "desde el teléfono", description: "Consulta órdenes, repuestos y reportes desde la web o la app para iOS y Android." },
      chapters: { plate: "Busca la placa y aparece el cliente.", estimate: "Cotiza y registra el anticipo.", estimateBody: "Agrega repuestos y servicios a la orden de trabajo, revisa existencias y anota el anticipo del cliente.", inspection: "Revisa el vehículo antes de empezar." },
      audience: "Talleres mecánicos, de enderezado y pintura y tiendas de repuestos"
    },
    seo: {
      title: "Sistema para Taller Mecánico en Guatemala | Taller Alpha",
      description: "Sistema para taller mecánico en Guatemala: controla órdenes de trabajo, repuestos, abonos, factura electrónica y reportes. Solicita una demo.",
      keywords: "sistema para taller mecánico en Guatemala, software para talleres mecánicos, programa para taller automotriz, control de repuestos, órdenes de trabajo para taller, software enderezado y pintura, factura electrónica FEL para talleres"
    },
    hero: {
      h1: "Sistema para Taller Mecánico en Guatemala",
      description: "Taller Alpha controla órdenes de trabajo, repuestos, abonos y factura electrónica de tu taller mecánico, con reportes y comunicación de avances por WhatsApp."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes",
      description: "Dudas habituales sobre órdenes, repuestos, cobros y facturación electrónica del taller.",
      items: [
        ["¿Cómo saber cuánto deja cada trabajo del taller?", "Registra en la orden los servicios y repuestos utilizados. Con esa información, los reportes ayudan a revisar ventas, costos y productividad por técnico y por vehículo."],
        ["¿Se pueden registrar anticipos y abonos?", "Sí. Puedes registrar abonos, incluso aplicarlos de forma masiva a cuentas por cobrar, y las citas admiten abonos."],
        ["¿Cómo evitar que se pierdan repuestos?", "Lleva existencias y movimientos en el inventario y relaciona cada salida con una orden de trabajo o una venta. Los permisos por rol limitan quién puede modificar la información."],
        ["¿Sirve para enderezado y pintura?", "Sí. Permite cotizar daños, adjuntar evidencias y controlar el avance de la reparación."],
        ["¿Taller Alpha permite emitir factura electrónica FEL en Guatemala?", "Sí. Taller Alpha emite factura electrónica en Guatemala (FEL) junto con las órdenes de trabajo, los repuestos y los abonos del taller. Un asesor te explica qué necesitas para activarla."],
        ["¿Puedo revisar el taller desde el teléfono?", "Sí. Hay app para iOS y Android además del acceso web, con dashboard y reportes."],
        ["¿Cuánto cuesta el sistema?", "Elige Básico, US$50 al mes o US$500 al año para 1 usuario; PRO, US$70 al mes o US$700 al año para 5 usuarios; Premium, US$99 al mes o US$990 al año con usuarios ilimitados; o Enterprise, con cotización y usuarios ilimitados."]
      ]
    },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "Q", moneyFactor: 0.015, moneyDecimals: 2, numberLocale: "es-GT", licensePlate: "P-482GTR", city: "Quetzaltenango", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: []
  },
  cl: {
    sections: {
      agent: { title: "Agente de IA por WhatsApp", accent: "para tu taller", description: "Responde consultas y agenda horas por WhatsApp con la información de las órdenes de trabajo y los repuestos." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Gestiona tu taller mecánico", accent: "en un solo software", tail: "", bodywork: "Desabolladura y pintura", parts: "repuestos", estimates: "Presupuestos", sales: "Facturación" },
      flow: { titlePrefix: "Órdenes de trabajo", titleAccent: "desde la patente a la entrega", description: "Ingresa el vehículo por su patente y sigue presupuesto, mantención o reparación en cada etapa." },
      inventory: { titlePrefix: "Stock de repuestos", titleAccent: "y neumáticos del taller", description: "Consulta existencias, costos y movimientos vinculados a cada orden de trabajo o venta." },
      reports: { titlePrefix: "Reportes por patente", titleAccent: "y por técnico", description: "Revisa los trabajos de cada vehículo y técnico, junto con las ventas y las cuentas por cobrar." },
      download: { titlePrefix: "Presupuestos y órdenes", titleAccent: "también en tu celular", description: "Consulta el avance del taller desde la web o la app para iOS y Android." },
      chapters: { plate: "Busca la patente y aparece el cliente.", estimate: "Presupuesta con tu inventario.", estimateBody: "Agrega repuestos y mano de obra a la orden de trabajo, revisa el stock y registra el abono del cliente.", inspection: "Revisa el estado del vehículo al ingresar." },
      audience: "Talleres mecánicos, de desabolladura y pintura y centros de neumáticos"
    },
    seo: {
      title: "Software para Taller Mecánico en Chile | Taller Alpha",
      description: "Software para taller mecánico en Chile: recepción por patente, presupuestos, órdenes de trabajo, repuestos y factura electrónica.",
      keywords: "software para taller mecánico en Chile, programa para taller mecánico, sistema de gestión de taller automotriz, órdenes de trabajo, historial por patente, software desabolladura y pintura, factura electrónica para talleres"
    },
    hero: {
      h1: "Software para Taller Mecánico en Chile",
      description: "Taller Alpha recibe vehículos escaneando la patente y conecta presupuestos, órdenes de trabajo, repuestos, cobros y factura electrónica. Usa IA para documentar diagnósticos y avisa avances por WhatsApp."
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes",
      description: "Respuestas sobre patente, presupuestos, órdenes de trabajo y facturación.",
      items: [
        ["¿Puedo recibir un vehículo con su patente?", "Sí. Taller Alpha permite escanear la patente en la recepción y en las citas, y consultar la información registrada del vehículo."],
        ["¿Cómo se arma un presupuesto de taller?", "Registras el diagnóstico, los servicios y los repuestos. El asistente de IA puede apoyar con las observaciones del técnico para preparar el presupuesto."],
        ["¿Qué información guarda una orden de trabajo?", "Cliente, vehículo, servicios, repuestos, evidencias, responsable y estado, para seguir el trabajo desde el ingreso hasta la entrega."],
        ["¿Sirve para desabolladura y pintura?", "Sí. Puedes registrar daños con fotos, presupuestar la reparación y controlar cada etapa en el tablero."],
        ["¿Taller Alpha emite factura electrónica en Chile?", "Sí. Taller Alpha emite factura electrónica en Chile desde el mismo sistema donde gestionas presupuestos, órdenes de trabajo y repuestos. Consulta con un asesor los requisitos para activarla ante el SII."],
        ["¿Se pueden consultar reportes por vehículo?", "Sí. Hay reportes por técnico y por vehículo, además del dashboard del taller."],
        ["¿Cuál es el valor mensual?", "Los valores son Básico: US$50 al mes o US$500 al año para 1 usuario; PRO: US$70 al mes o US$700 al año para 5; Premium: US$99 al mes o US$990 al año con usuarios ilimitados. Enterprise se cotiza y también admite usuarios ilimitados."]
      ]
    },
    terminology: { licensePlate: "patente", parts: "repuestos" },
    demo: { moneySymbol: "CLP $", moneyFactor: 1.9, moneyDecimals: 0, numberLocale: "es-CL", licensePlate: "KJPL-48", city: "Concepción", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: [
      ["placas", "patentes"], ["placa", "patente"],
      ["enderezado y pintura", "desabolladura y pintura"],
      ["las llantas", "los neumáticos"], ["una llanta", "un neumático"], ["llantas", "neumáticos"], ["llanta", "neumático"]
    ]
  },
  pe: {
    sections: {
      agent: { title: "Consultas del taller por WhatsApp", accent: "con apoyo de IA", description: "Atiende preguntas y agenda citas con información de las órdenes y los repuestos del taller." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Organiza tu taller automotriz", accent: "desde la recepción", tail: "", bodywork: "Planchado y pintura", parts: "repuestos", estimates: "Proformas", sales: "Facturación" },
      flow: { titlePrefix: "De la placa a la entrega", titleAccent: "con una orden de trabajo", description: "Registra el vehículo, los servicios y responsables; consulta el avance de cada reparación." },
      inventory: { titlePrefix: "Repuestos y mano de obra", titleAccent: "en cada proforma", description: "Consulta existencias y costos y relaciona las piezas con el trabajo o la venta correspondiente." },
      reports: { titlePrefix: "Revisa la operación", titleAccent: "por vehículo y técnico", description: "Consulta ventas, cobros y trabajos para entender el movimiento diario del taller." },
      download: { titlePrefix: "El taller en tu celular", titleAccent: "y en la web", description: "Consulta órdenes e inventario desde la web o la app para iOS y Android." },
      chapters: { plate: "Encuentra al cliente por la placa.", estimate: "Prepara la proforma con repuestos.", estimateBody: "Añade mano de obra y piezas, consulta existencias y registra el abono en la orden.", inspection: "Documenta el estado del vehículo al recibirlo." },
      audience: "Talleres automotrices, de planchado y pintura, llanterías y tiendas de repuestos"
    },
    seo: { title: "Software para Taller Automotriz en Perú | Taller Alpha", description: "Gestiona tu taller en Perú: proformas, órdenes de trabajo, repuestos y comprobantes electrónicos desde una plataforma.", keywords: "software para taller automotriz en Perú, sistema para taller mecánico, proformas, repuestos, comprobantes electrónicos SUNAT, planchado y pintura" },
    hero: { h1: "Software para Taller Automotriz en Perú", description: "Conecta la placa del vehículo con su proforma, orden de trabajo, repuestos y comprobantes electrónicos. Taller Alpha ayuda a seguir cada reparación y sus cobros." },
    faq: { eyebrow: "Preguntas frecuentes", title: "Tu taller en Perú, organizado", description: "Respuestas sobre proformas, reparaciones y comprobantes electrónicos.", items: [
      ["¿Cómo relaciono una proforma con el trabajo?", "Registra servicios, repuestos y mano de obra para seguir el trabajo mediante su orden y consultar el avance del vehículo."],
      ["¿Puedo consultar un vehículo por placa?", "Sí. La recepción permite buscar la placa y consultar los datos registrados del vehículo y su cliente."],
      ["¿Sirve para planchado y pintura?", "Sí. Permite registrar daños con fotos, preparar una cotización y seguir las etapas de la reparación."],
      ["¿Cómo controlo los repuestos?", "El inventario reúne existencias, costos y movimientos, y permite relacionar piezas con órdenes o ventas."],
      ["¿Emite comprobantes electrónicos en Perú?", "Sí. Taller Alpha emite comprobantes electrónicos en Perú para SUNAT desde la plataforma del taller."],
      ["¿Desde dónde se brinda el soporte?", "El soporte de Taller Alpha se brinda desde Costa Rica."],
      ["¿Cuáles son los planes?", "Con impuestos incluidos: Básico US$50 al mes o US$500 al año para 1 usuario; PRO US$70 al mes o US$700 al año para 5 usuarios; Premium US$99 al mes o US$990 al año con usuarios ilimitados; Enterprise se cotiza. Recursos humanos, contabilidad, tienda en línea y control de asistencia cuestan extra en los tres primeros y se incluyen en Enterprise."]
    ] },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "S/ ", moneyFactor: 0.007, moneyDecimals: 2, numberLocale: "es-PE", licensePlate: "ABC-482", city: "Villa Sol", bankTransfer: "transferencia", taxLabel: "IGV" },
    vocabulary: [["enderezado y pintura", "planchado y pintura"]]
  },
  ar: {
    sections: {
      agent: { title: "Turnos y consultas", accent: "por WhatsApp con IA", description: "Responde a clientes y agenda citas con los datos de órdenes y repuestos del taller." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "eligen Taller Alpha" },
      modules: { title: "Un sistema para tu taller mecánico", accent: "y sus distintas áreas", tail: "", bodywork: "Chapa y pintura", parts: "repuestos", estimates: "Presupuestos", sales: "Facturación" },
      flow: { titlePrefix: "Del presupuesto al trabajo", titleAccent: "siguiendo cada patente", description: "Organiza servicios y responsables en la orden y consulta el estado de cada vehículo." },
      inventory: { titlePrefix: "Repuestos disponibles", titleAccent: "para cada reparación", description: "Revisa stock y movimientos y vincula las piezas utilizadas a una orden o venta." },
      reports: { titlePrefix: "Ventas y trabajos", titleAccent: "con datos para decidir", description: "Consulta cobros, cuentas y actividad por técnico o vehículo en los reportes." },
      download: { titlePrefix: "El avance de tu taller", titleAccent: "desde la web o la app", description: "Consulta órdenes, repuestos y reportes en la web y en iOS o Android." },
      chapters: { plate: "Busca la patente para identificar el vehículo.", estimate: "Arma un presupuesto con tu stock.", estimateBody: "Suma repuestos y mano de obra, revisa disponibilidad y registra el anticipo del cliente.", inspection: "Registra el estado de ingreso del vehículo." },
      audience: "Talleres mecánicos, de chapa y pintura, gomerías y lubricentros"
    },
    seo: { title: "Sistema para Taller Mecánico en Argentina | Taller Alpha", description: "Gestiona patentes, presupuestos, repuestos y órdenes de trabajo con un sistema para talleres mecánicos en Argentina.", keywords: "sistema para taller mecánico en Argentina, software taller, patente, presupuesto, repuestos, chapa y pintura, factura electrónica ARCA" },
    hero: { h1: "Sistema para Taller Mecánico en Argentina", description: "Desde la patente hasta la entrega, reúne presupuestos, órdenes de trabajo, repuestos y cobros. Taller Alpha también emite factura electrónica para tu taller." },
    faq: { eyebrow: "Preguntas frecuentes", title: "Gestión del taller en Argentina", description: "Conoce cómo organizar presupuestos, trabajos y repuestos.", items: [
      ["¿Puedo buscar el historial por patente?", "Sí. La recepción permite identificar el vehículo por su patente y consultar la información registrada."],
      ["¿Cómo preparo un presupuesto?", "Añade servicios, mano de obra y repuestos para organizar el trabajo y consultar sus costos."],
      ["¿Sirve para chapa y pintura?", "Sí. Puedes documentar daños con fotos, presupuestar y seguir cada etapa de la reparación."],
      ["¿Puedo usarlo en una gomería o lubricentro?", "Sí. Puedes organizar servicios, existencias, ventas y órdenes de trabajo para estas actividades."],
      ["¿Emite factura electrónica en Argentina?", "Sí. Taller Alpha emite factura electrónica en Argentina para ARCA desde el sistema del taller."],
      ["¿Dónde se brinda el soporte?", "El soporte se brinda desde Costa Rica."],
      ["¿Qué precios tienen los planes?", "Con impuestos incluidos: Básico US$50 al mes o US$500 al año para 1 usuario; PRO US$70 al mes o US$700 al año para 5 usuarios; Premium US$99 al mes o US$990 al año con usuarios ilimitados; Enterprise se cotiza. Recursos humanos, contabilidad, tienda en línea y control de asistencia son extra en Básico, PRO y Premium e incluidos en Enterprise."]
    ] },
    terminology: { licensePlate: "patente", parts: "repuestos" },
    demo: { moneySymbol: "ARS $", moneyFactor: 2, moneyDecimals: 2, numberLocale: "es-AR", licensePlate: "AE 482 QZ", city: "Villa del Sol", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: [["placas", "patentes"], ["placa", "patente"], ["enderezado y pintura", "chapa y pintura"], ["cotizaciones", "presupuestos"], ["cotización", "presupuesto"], ["Llantas y Rines", "Gomas y Ruedas"], ["Taller de Llantas", "Gomería"], ["las llantas", "los neumáticos"], ["llantas", "neumáticos"], ["llanta", "neumático"], ["carros", "autos"], ["carro", "auto"]]
  },
  ec: {
    sections: {
      agent: { title: "Atención y citas", accent: "con IA por WhatsApp", description: "Responde consultas y agenda citas con la información de los trabajos y repuestos registrados." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "trabajan con Taller Alpha" },
      modules: { title: "Tu taller automotriz conectado", accent: "de principio a fin", tail: "", bodywork: "Enderezada y pintura", parts: "repuestos", estimates: "Proformas", sales: "Facturación" },
      flow: { titlePrefix: "Proformas y órdenes", titleAccent: "con seguimiento por vehículo", description: "Registra servicios y responsables y revisa el estado del trabajo desde el ingreso hasta la entrega." },
      inventory: { titlePrefix: "Controla tus repuestos", titleAccent: "junto a las órdenes", description: "Consulta costos, existencias y movimientos al preparar un trabajo o registrar una venta." },
      reports: { titlePrefix: "El movimiento del taller", titleAccent: "en reportes", description: "Revisa ventas, cuentas por cobrar y actividad por técnico y vehículo." },
      download: { titlePrefix: "Consulta tu operación", titleAccent: "en web y celular", description: "Accede a órdenes y reportes desde la web o desde la app para iOS y Android." },
      chapters: { plate: "Identifica el vehículo por su placa.", estimate: "Prepara una proforma para el cliente.", estimateBody: "Selecciona repuestos y servicios, comprueba existencias y registra el abono.", inspection: "Guarda evidencias al recibir el vehículo." },
      audience: "Talleres automotrices, de enderezada y pintura y negocios de repuestos"
    },
    seo: { title: "Software para Taller Automotriz en Ecuador | Taller Alpha", description: "Ordena proformas, repuestos, reparaciones y factura electrónica con software para talleres automotrices en Ecuador.", keywords: "software para taller automotriz en Ecuador, sistema taller mecánico, proforma, repuestos, enderezada y pintura, factura electrónica SRI" },
    hero: { h1: "Software para Taller Automotriz en Ecuador", description: "Gestiona proformas, órdenes, repuestos y cobros desde una plataforma. Taller Alpha conecta el seguimiento del vehículo con la factura electrónica del taller." },
    faq: { eyebrow: "Preguntas frecuentes", title: "Preguntas de talleres en Ecuador", description: "Detalles para gestionar el ingreso, la reparación y los cobros.", items: [
      ["¿Cómo registro una reparación?", "Crea una orden con cliente, vehículo, servicios y repuestos; después consulta su estado y responsable."],
      ["¿Puedo preparar una proforma?", "Sí. Puedes reunir servicios, mano de obra y repuestos para cotizar el trabajo del vehículo."],
      ["¿Sirve para enderezada y pintura?", "Sí. Registra daños con evidencias, prepara la cotización y sigue el avance de la reparación."],
      ["¿Cómo se relaciona el inventario con el taller?", "Los repuestos tienen existencias y movimientos que se pueden asociar con una orden o venta."],
      ["¿Taller Alpha emite factura electrónica en Ecuador?", "Sí. Taller Alpha emite factura electrónica en Ecuador para el SRI desde la plataforma."],
      ["¿Desde dónde se ofrece soporte?", "El soporte se brinda desde Costa Rica."],
      ["¿Cuánto cuestan los planes?", "Con impuestos incluidos: Básico US$50 al mes o US$500 al año para 1 usuario; PRO US$70 al mes o US$700 al año para 5 usuarios; Premium US$99 al mes o US$990 al año con usuarios ilimitados; Enterprise se cotiza. Recursos humanos, contabilidad, tienda en línea y control de asistencia son adicionales en los tres primeros y están incluidos en Enterprise."]
    ] },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "US$", moneyFactor: 0.002, moneyDecimals: 2, numberLocale: "es-EC", licensePlate: "PBA-4821", city: "Villa Andina", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: [["enderezado y pintura", "enderezada y pintura"]]
  },
  sv: {
    sections: {
      agent: { title: "WhatsApp para tu taller", accent: "con un agente de IA", description: "Atiende consultas y agenda citas usando la información de órdenes y repuestos." },
      brands: { lead: "Más de", workshops: "5.000 talleres", suffix: "confían en Taller Alpha" },
      modules: { title: "Gestiona tu taller en equipo", accent: "desde una plataforma", tail: "", bodywork: "Enderezado y pintura", parts: "repuestos", estimates: "Cotizaciones", sales: "Facturación" },
      flow: { titlePrefix: "Cada orden de trabajo", titleAccent: "desde el ingreso", description: "Documenta servicios, responsables y avance para consultar qué necesita cada vehículo." },
      inventory: { titlePrefix: "Repuestos bajo control", titleAccent: "para trabajos y ventas", description: "Registra movimientos y consulta costos y existencias antes de asignar piezas a una orden." },
      reports: { titlePrefix: "Cobros y productividad", titleAccent: "en un mismo lugar", description: "Consulta ventas, saldos y trabajos por técnico o vehículo para seguir la operación." },
      download: { titlePrefix: "Tu taller te acompaña", titleAccent: "en la web y la app", description: "Revisa órdenes, inventario y reportes desde la web o la app para iOS y Android." },
      chapters: { plate: "Localiza el vehículo por su placa.", estimate: "Cotiza piezas y servicios.", estimateBody: "Agrega repuestos y mano de obra, revisa el inventario y registra el anticipo.", inspection: "Anota daños y evidencias en la recepción." },
      audience: "Talleres mecánicos, de enderezado y pintura y comercios de repuestos"
    },
    seo: { title: "Software para Taller Mecánico en El Salvador | Taller Alpha", description: "Controla órdenes, repuestos, cobros y DTE con software para tu taller mecánico en El Salvador.", keywords: "software para taller mecánico en El Salvador, sistema taller automotriz, órdenes de trabajo, repuestos, enderezado y pintura, DTE" },
    hero: { h1: "Software para Taller Mecánico en El Salvador", description: "Organiza la recepción por placa, las cotizaciones, órdenes de trabajo y repuestos. Taller Alpha conecta los cobros del taller con la emisión de DTE." },
    faq: { eyebrow: "Preguntas frecuentes", title: "Tu taller en El Salvador", description: "Respuestas para organizar trabajos, inventario y documentos electrónicos.", items: [
      ["¿Qué datos puedo registrar al recibir un vehículo?", "Puedes registrar cliente, placa, servicios, daños, fotos y firma en la recepción digital."],
      ["¿Cómo doy seguimiento a una orden?", "Registra los servicios y responsables y consulta el estado del vehículo durante el trabajo."],
      ["¿Se puede gestionar enderezado y pintura?", "Sí. Puedes documentar daños, cotizar y seguir las etapas de reparación en el taller."],
      ["¿Cómo se controlan las piezas usadas?", "El inventario permite revisar existencias y movimientos y relacionar repuestos con una orden o venta."],
      ["¿Taller Alpha emite DTE en El Salvador?", "Sí. Taller Alpha emite documentos tributarios electrónicos (DTE) en El Salvador para el Ministerio de Hacienda."],
      ["¿Desde dónde se brinda el soporte?", "El soporte de Taller Alpha se brinda desde Costa Rica."],
      ["¿Qué planes puedo elegir?", "Con impuestos incluidos: Básico US$50 al mes o US$500 al año para 1 usuario; PRO US$70 al mes o US$700 al año para 5 usuarios; Premium US$99 al mes o US$990 al año con usuarios ilimitados; Enterprise se cotiza. Recursos humanos, contabilidad, tienda en línea y control de asistencia tienen costo extra en los tres primeros y están incluidos en Enterprise."]
    ] },
    terminology: { licensePlate: "placa", parts: "repuestos" },
    demo: { moneySymbol: "US$", moneyFactor: 0.002, moneyDecimals: 2, numberLocale: "es-SV", licensePlate: "P 482-731", city: "Villa Nueva del Sol", bankTransfer: "transferencia", taxLabel: "IVA" },
    vocabulary: []
  }
};
