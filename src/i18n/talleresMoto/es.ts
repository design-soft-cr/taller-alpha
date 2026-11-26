import type { Translation } from "../index";
const es={profile:{business:"Taller de Motos",subject:"moto",plural:"motos",description:"Gestiona recepción, órdenes, técnicos, repuestos, facturación, clientes y reportes para tu taller de motos.",features:["Recepción de motos","Órdenes y facturación","Inventario y reportes"]}} as const;
export type TalleresMotoCopy=Translation<typeof es>; export default es;
