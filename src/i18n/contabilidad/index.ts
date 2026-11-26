import type { Dictionary, Locale } from "../index";
import es, { type ContabilidadCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<ContabilidadCopy> = { es, en };

export const getContabilidadCopy = (locale: Locale): ContabilidadCopy => dictionaries[locale];

export type { ContabilidadCopy };
