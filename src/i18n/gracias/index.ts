import type { Dictionary, Locale } from "../index";
import es, { type GraciasCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<GraciasCopy> = { es, en };
export const getGraciasCopy = (locale: Locale): GraciasCopy => dictionaries[locale];
