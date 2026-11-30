import type { Translation } from "../index";
const es={profile:{business:"Taller de Motos",subject:"moto",plural:"motos",description:"Gestiona recepción, órdenes, técnicos, repuestos, facturación, clientes y reportes para tu taller de motos.",features:["Recepción de motos","Órdenes y facturación","Inventario y reportes"]}} as const;
export type TalleresMotoCopy=Translation<typeof es>; export default es;

export const motosFaqs = [
  { question: "¿Qué es un sistema para talleres de motos?", answer: "Es un programa que reúne la recepción de motos, las órdenes de trabajo, los repuestos, la facturación y los clientes en una plataforma para organizar el taller." },
  { question: "¿Cómo se registran las motos al recibirlas?", answer: "La recepción permite registrar el cliente, los datos y el estado de la moto, junto con servicios, fotos y firma del cliente para generar la orden." },
  { question: "¿Orden de servicio, de reparación y de trabajo son lo mismo?", answer: "Sí. Orden de servicio y orden de reparación son nombres que también se usan para la orden de trabajo, donde se registran los servicios, repuestos y mano de obra." },
  { question: "¿Puedo comunicar el avance al cliente por WhatsApp?", answer: "Sí. Puedes compartir la orden por WhatsApp o correo y notificar avances del servicio por ambos canales; el seguimiento está incluido en todos los planes." },
  { question: "¿El sistema controla repuestos e inventario?", answer: "Sí. Permite consultar existencias de repuestos desde el celular y recibir alertas de stock crítico para planificar la reposición." },
  { question: "¿El programa emite factura electrónica?", answer: "Sí. Taller Alpha emite factura electrónica en Costa Rica, México, Colombia, Panamá, Guatemala y Chile; para otros países, consulta la disponibilidad en la demo." },
  { question: "¿Cuánto cuesta Taller Alpha?", answer: "Básico cuesta US$50 al mes o US$500 al año para 1 usuario; PRO, US$70 al mes o US$700 al año para 5 usuarios; y Premium, US$99 al mes o US$990 al año con usuarios ilimitados. Enterprise se ofrece con cotización. Los precios incluyen impuestos." },
  { question: "¿Puedo usar el sistema desde el teléfono?", answer: "Sí. Puedes acceder desde la app de Taller Alpha para iPhone o Android y consultar información del taller desde el teléfono." }
] as const;
