import type { Dictionary, Locale } from "../index";
import es, { type CommonCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<CommonCopy> = { es, en };

export const getCommonCopy = (locale: Locale): CommonCopy => dictionaries[locale];

export type { CommonCopy };
