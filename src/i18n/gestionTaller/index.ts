import type { Dictionary, Locale } from "../index";
import es, { type GestionTallerCopy } from "./es";
import en from "./en";
const dictionaries: Dictionary<GestionTallerCopy> = { es, en };
export const getGestionTallerCopy = (locale: Locale): GestionTallerCopy => dictionaries[locale];
export type { GestionTallerCopy };
