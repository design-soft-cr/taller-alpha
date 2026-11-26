import type { Dictionary, Locale } from "../index";
import es, { type HomeCopy, type HomeSectionKey } from "./es";
import en from "./en";

const dictionaries: Dictionary<HomeCopy> = { es, en };

/** Copy completo de la Home en el idioma indicado. */
export const getHomeCopy = (locale: Locale): HomeCopy => dictionaries[locale];

/**
 * Copy de una sección concreta de la Home.
 * Siempre devuelve un valor: no hay `undefined` que obligue a poner un
 * fallback en español dentro del componente.
 */
export const getHomeSection = <Key extends HomeSectionKey>(
  locale: Locale,
  key: Key
): HomeCopy["sections"][Key] => dictionaries[locale].sections[key];

export type { HomeCopy, HomeSectionKey };
