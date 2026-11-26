import type { Translation } from "../index";

const es = {
  seo: { title: "Página no encontrada | Taller Alpha", description: "La página que buscas no existe o cambió de ubicación. Regresa al inicio de Taller Alpha o visita nuestras soluciones para talleres." },
  code: "404", title: "¡Ups! Página no encontrada",
  description: "Lo sentimos, la página que estás buscando no existe o ha sido movida. Por favor, verifica la URL o regresa al inicio.",
  home: "Volver al inicio", contact: "Contactar a Taller Alpha", helpTitle: "¿Necesitas ayuda?",
  helpItems: ["Verifica que la URL esté correctamente escrita.", "Regresa a la página de inicio.", "Contacta con el soporte técnico si el problema persiste."],
  imageAlt: "Técnico de Taller Alpha mostrando la aplicación para talleres"
} as const;

export type NotFoundCopy = Translation<typeof es>;
export default es;
