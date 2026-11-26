import type { Dictionary, Locale } from "../index";
import es, { type ReportesCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<ReportesCopy> = { es, en };

export const getReportesCopy = (locale: Locale): ReportesCopy => dictionaries[locale];

export type { ReportesCopy };
