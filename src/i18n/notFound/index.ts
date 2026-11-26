import type { Dictionary, Locale } from "../index";
import es, { type NotFoundCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<NotFoundCopy> = { es, en };
export const getNotFoundCopy = (locale: Locale): NotFoundCopy => dictionaries[locale];
