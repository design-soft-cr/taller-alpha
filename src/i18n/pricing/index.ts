import type { Dictionary, Locale } from "../index";
import es, { type PricingCopy, type PricingPlanId } from "./es";
import en from "./en";

const dictionaries: Dictionary<PricingCopy> = { es, en };

export const getPricingCopy = (locale: Locale): PricingCopy => dictionaries[locale];

export type { PricingCopy, PricingPlanId };
