import type { Dictionary, Locale } from "../index";
import es, { type RecepcionCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<RecepcionCopy> = { es, en };

export const getRecepcionCopy = (locale: Locale): RecepcionCopy => dictionaries[locale];

export type { RecepcionCopy };
