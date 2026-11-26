import type { Dictionary, Locale } from "../index";
import es, { type PuntoVentaCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<PuntoVentaCopy> = { es, en };

export const getPuntoVentaCopy = (locale: Locale): PuntoVentaCopy => dictionaries[locale];

export type { PuntoVentaCopy };
