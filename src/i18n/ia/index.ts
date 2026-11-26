import type { Dictionary, Locale } from "../index";
import es, { type IaCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<IaCopy> = { es, en };

export const getIaCopy = (locale: Locale): IaCopy => dictionaries[locale];

export type { IaCopy };
