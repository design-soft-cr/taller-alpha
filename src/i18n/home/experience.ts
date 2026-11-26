import type { Locale } from "../index";

const experience = {
  es: {
    chapters: [
      ["Pasos 1 y 2 de 11", "Busca la placa y aparece el cliente.", "Si el vehículo ya visitó tu taller automotriz, consulta su historial y su dueño. Si es nuevo, regístralo al recibirlo.", "Escribe tu nombre y tu placa en la tablet"],
      ["Paso 3 de 11", "Registra cómo llegó, al detalle.", "Kilometraje, combustible, temperatura, batería y el próximo cambio de aceite recomendado, en una sola pantalla.", "Cambia el nivel de combustible"],
      ["Pasos 4 y 6 de 11", "Cotiza con tu inventario real.", "Agrega repuestos y servicios a la orden de trabajo con existencias y precios al día, y registra el abono del cliente.", "Toca un repuesto para agregarlo"],
      ["Pasos 5 y 7 de 11", "Inspecciona cada parte.", "Retrovisores, llantas, radio, triángulos. Marca si está bien, regular, mal o necesita atención.", "Cambia el estado de una parte"],
      ["Paso 8 de 11", "Fotos de antes y después.", "La evidencia queda unida a la orden y a cada servicio, para respaldar el trabajo de principio a fin.", ""],
      ["Paso 9 de 11", "Dibuja los daños sobre el auto.", "Encierra golpes y rayones en las cuatro vistas del vehículo y agrega una nota. Sale impreso en la orden.", "Dibuja con el dedo o el mouse"],
      ["Paso 10 de 11", "Dicta. La IA hace el resto.", "Habla y Alpha IA redacta las observaciones y te sugiere servicios y repuestos de tu inventario.", "Agrega una sugerencia de la IA"],
      ["Paso 11 de 11", "El cliente firma y listo.", "Aprueba la orden en la pantalla. Un toque en Generar y la orden queda creada con todo lo que registraste.", "Firma con el dedo o el mouse"],
      ["Orden 1048 generada", "Escanea y mira lo que recibe tu cliente.", "La orden le llega por WhatsApp con un enlace para seguir su auto en tiempo real. ", "Hiciste esta recepción en", "menos de un minuto"]
    ],
    receptionIntro: "La recepción es solo el comienzo",
    agentTitle: "Agente de IA para talleres",
    agentAccent: "por WhatsApp",
    agentDescription: "Un agente conectado a tu taller automotriz responde, agenda y da seguimiento a cada cliente desde WhatsApp.",
    agentLabel: "Qué hace el agente",
    agentTabs: ["Atiende clientes", "Agenda citas", "Automatiza", "Colaboradores", "Aprende y propone"],
    agentActivity: ["Consultando la orden", "Revisando inventario", "Agendando la cita", "Revisando la agenda", "Reservando la visita", "Enviando recordatorio", "Agendando desde el aviso", "Calculando ventas del día", "Generando estado de cuenta", "Creando tarea automática", "Analizando la agenda del mes", "Creando tarea al equipo"]
  },
  en: {
    chapters: [
      ["Steps 1 and 2 of 11", "Find the customer by license plate.", "If the vehicle has visited your shop before, check its owner and history. If it is new, register it during check-in.", "Enter your name and license plate on the tablet"],
      ["Step 3 of 11", "Record the vehicle's condition.", "Mileage, fuel, temperature, battery, and the recommended next oil change, all on one screen.", "Change the fuel level"],
      ["Steps 4 and 6 of 11", "Build estimates with your actual inventory.", "Add parts and services to the repair order using current stock and prices, and record the customer's deposit.", "Tap a part to add it"],
      ["Steps 5 and 7 of 11", "Inspect every part.", "Mirrors, tires, radio, and warning triangles. Mark each item as good, fair, bad, or needing attention.", "Change the condition of a part"],
      ["Step 8 of 11", "Before-and-after photos.", "Photos stay attached to the repair order and each service, documenting the work from start to finish.", ""],
      ["Step 9 of 11", "Mark damage on the vehicle.", "Highlight dents and scratches on four vehicle views and add a note. They appear on the printed order.", "Draw with your finger or mouse"],
      ["Step 10 of 11", "Dictate. AI helps with the rest.", "Speak your observations and Alpha AI drafts the notes and suggests services and parts from your inventory.", "Add an AI suggestion"],
      ["Step 11 of 11", "The customer signs, and you're done.", "The customer approves the order on screen. Tap Generate to create it with all the details you recorded.", "Sign with your finger or mouse"],
      ["Order 1048 created", "Scan and see what your customer receives.", "The customer receives the order by WhatsApp with a link to follow their vehicle in real time. ", "You completed this check-in in", "less than a minute"]
    ],
    receptionIntro: "Vehicle check-in is just the beginning",
    agentTitle: "AI agent for auto repair shops",
    agentAccent: "on WhatsApp",
    agentDescription: "An agent connected to Taller Alpha responds, schedules appointments, and follows up with customers on WhatsApp.",
    agentLabel: "What the agent does",
    agentTabs: ["Assist customers", "Book appointments", "Automate", "Team members", "Learn and suggest"],
    agentActivity: ["Checking the repair order", "Checking inventory", "Booking the appointment", "Checking the schedule", "Booking the visit", "Sending a reminder", "Booking from the reminder", "Calculating today's sales", "Preparing an account statement", "Creating an automated task", "Analyzing this month's schedule", "Creating a team task"]
  }
} satisfies Record<Locale, { chapters: string[][]; receptionIntro: string; agentTitle: string; agentAccent: string; agentDescription: string; agentLabel: string; agentTabs: string[]; agentActivity: string[] }>;

export const getHomeExperience = (locale: Locale) => experience[locale];
