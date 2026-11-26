import type { Dictionary, Locale } from "../index";
import es, { type KanbanCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<KanbanCopy> = { es, en };

export const getKanbanCopy = (locale: Locale): KanbanCopy => dictionaries[locale];

export type { KanbanCopy };
