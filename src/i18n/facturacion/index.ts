import type { Dictionary, Locale } from "../index";
import es, { type FacturacionCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<FacturacionCopy> = { es, en };

export const getFacturacionCopy = (locale: Locale): FacturacionCopy => dictionaries[locale];

export type { FacturacionCopy };
