import type { Dictionary, Locale } from "../index";
import es, { type CrmCopy } from "./es";
import en from "./en";
const dictionaries: Dictionary<CrmCopy> = { es, en };
export const getCrmCopy = (locale: Locale): CrmCopy => dictionaries[locale];
export type { CrmCopy };
