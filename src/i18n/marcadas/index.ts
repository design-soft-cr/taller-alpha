import type { Dictionary, Locale } from "../index";
import es, { type MarcadasCopy } from "./es";
import en from "./en";
const dictionaries: Dictionary<MarcadasCopy> = { es, en };
export const getMarcadasCopy = (locale: Locale): MarcadasCopy => dictionaries[locale];
export type { MarcadasCopy };
