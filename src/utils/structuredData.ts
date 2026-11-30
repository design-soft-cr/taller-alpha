type Language = "es" | "en";
type StructuredNode = Record<string, unknown>;

export const designSoftOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://designsoftcr.com/#organization",
  name: "DesignSoft",
  legalName: "Design and Software Development S.A.",
  url: "https://designsoftcr.com/",
  address: { "@type": "PostalAddress", addressLocality: "Heredia", addressCountry: "CR" }
} as const;

const plans = [
  { name: { es: "Básico", en: "Basic" }, monthly: 50, annual: 500, users: { es: "1 usuario", en: "1 user" } },
  { name: { es: "PRO", en: "PRO" }, monthly: 70, annual: 700, users: { es: "5 usuarios", en: "5 users" } },
  { name: { es: "Premium", en: "Premium" }, monthly: 99, annual: 990, users: { es: "usuarios ilimitados", en: "unlimited users" } }
] as const;

export function getPlanOffers(language: Language) {
  const url = `https://talleralpha.com${language === "en" ? "/en/pricing/" : "/precios/"}`;
  const seller = { "@id": "https://talleralpha.com/#organization" };
  const priced = plans.map((plan) => ({
    "@type": "Offer",
    name: `${language === "en" ? "Taller Alpha" : "Plan"} ${plan.name[language]}${language === "en" ? " Plan" : " Taller Alpha"}`,
    description: plan.users[language],
    price: plan.monthly,
    priceCurrency: "USD",
    priceSpecification: [
      { "@type": "UnitPriceSpecification", price: plan.monthly, priceCurrency: "USD", unitCode: "MON", valueAddedTaxIncluded: true },
      { "@type": "UnitPriceSpecification", price: plan.annual, priceCurrency: "USD", unitCode: "ANN", valueAddedTaxIncluded: true }
    ],
    url,
    seller
  }));
  const enterprise = {
    "@type": "Offer",
    name: language === "en" ? "Taller Alpha Enterprise Plan" : "Plan Enterprise Taller Alpha",
    description: language === "en" ? "Unlimited users; contact sales for a quote." : "Usuarios ilimitados; solicitar cotización.",
    url,
    seller
  };
  return { priced, enterprise };
}

export function normalizeStructuredData(nodes: StructuredNode[], canonicalUrl: string, language: string, organizationId: string): StructuredNode[] {
  return nodes.map((node) => {
    if (node["@type"] !== "SoftwareApplication") return node;
    const result: StructuredNode = {
      ...node,
      "@id": node["@id"] ?? `${canonicalUrl}#software`,
      url: node.url ?? canonicalUrl,
      mainEntityOfPage: node.mainEntityOfPage ?? { "@id": `${canonicalUrl}#webpage` },
      inLanguage: node.inLanguage ?? language,
      provider: { "@id": organizationId },
      creator: { "@id": designSoftOrganization["@id"] }
    };
    const offers = node.offers;
    if (offers && typeof offers === "object" && !Array.isArray(offers)) {
      const offer = offers as StructuredNode;
      if (offer["@type"] === "Offer" && offer.price == null && offer.priceSpecification == null && offer.lowPrice == null) {
        delete result.offers;
      }
    }
    return result;
  });
}
