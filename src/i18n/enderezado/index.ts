import type { Dictionary, Locale } from "../index";
import es, { type EnderezadoCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<EnderezadoCopy> = { es, en };

export const getEnderezadoCopy = (locale: Locale): EnderezadoCopy => dictionaries[locale];
export type { EnderezadoCopy };
