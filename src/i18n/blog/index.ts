import type { Dictionary, Locale } from "../index";
import es, { type BlogCopy } from "./es";
import en from "./en";

const dictionaries: Dictionary<BlogCopy> = { es, en };

export const getBlogCopy = (locale: Locale): BlogCopy => dictionaries[locale];

export type { BlogCopy };
