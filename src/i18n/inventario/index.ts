import type { Dictionary, Locale } from "../index";
import es, { type InventarioCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<InventarioCopy> = { es, en };

export const getInventarioCopy = (locale: Locale): InventarioCopy => dictionaries[locale];

export type { InventarioCopy };
