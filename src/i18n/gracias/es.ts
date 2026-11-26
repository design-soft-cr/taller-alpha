import type { Translation } from "../index";

const es = {
  seo: { title: "Gracias por tu compra | Taller Alpha", description: "Tu pago en Taller Alpha fue recibido correctamente. Continúa con la activación, revisa el curso y descarga la app para empezar a operar.", keywords: "gracias Taller Alpha, activación Taller Alpha, compra Taller Alpha, descargar app Taller Alpha, curso Taller Alpha" },
  salesMessage: "Hola, vengo de la página de gracias de Taller Alpha y quiero continuar con mi activación.",
  supportMessage: "Hola, necesito ayuda con la activación de mi cuenta en Taller Alpha.",
  title: "¡Gracias por tu compra!",
  subtitle: "Recibimos correctamente tu pago en Taller Alpha. Ahora puedes continuar con la activación, revisar el curso de implementación y descargar la app para empezar con más rapidez.",
  step1: "Paso 1", activateTitle: "Activa tu licencia", activateText: "Completa el registro final de tu licencia o escríbenos por WhatsApp si deseas confirmar datos, compartir comprobantes adicionales o acelerar la activación.", register: "Registrar mi licencia", continueWhatsapp: "Continuar por WhatsApp",
  download: "Descarga la app", appStoreAlt: "Descargar Taller Alpha en App Store", googlePlayAlt: "Descargar Taller Alpha en Google Play",
  step2: "Paso 2", learnTitle: "Aprende a usar el sistema", learnText: "Mientras terminamos la activación, puedes avanzar con el curso completo de Taller Alpha para conocer el flujo operativo, la configuración inicial y las funciones principales.", course: "Ver curso en YouTube",
  help: "Ayuda rápida",
  faqs: [
    { title: "¿Cuánto tarda la activación?", text: "Normalmente se completa dentro del horario de atención una vez validamos correctamente la compra y los datos del negocio." },
    { title: "¿Necesitas soporte?", text: "Si ocupas ayuda con acceso, activación o configuración inicial, puedes escribirle al equipo de soporte técnico." },
    { title: "¿Cuál es el siguiente paso?", text: "Después del registro de licencia recibirás las indicaciones para ingresar, configurar tu cuenta y empezar a operar con Taller Alpha." }
  ],
  support: "Contactar soporte"
} as const;

export type GraciasCopy = Translation<typeof es>;
export default es;
