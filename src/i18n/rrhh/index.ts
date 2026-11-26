import type { Dictionary, Locale } from "../index";
import es, { type RrhhCopy } from "./es";
import en from "./en";
const dictionaries: Dictionary<RrhhCopy> = { es, en };
export const getRrhhCopy = (locale: Locale): RrhhCopy => dictionaries[locale];
export type { RrhhCopy };
