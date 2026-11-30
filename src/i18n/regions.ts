import { markets, type MarketSlug } from "./markets";
import es from "./home/es";
import en from "./home/en";
import type { HomeCopy } from "./home/es";

type CountrySlug = "mx" | "co" | "pa" | "gt" | "cl" | "pe" | "ar" | "es" | "ec" | "sv" | "hn" | "do" | "ni";
type Currency = "CRC" | "MXN" | "COP" | "PAB" | "GTQ" | "CLP" | "PEN" | "ARS" | "EUR" | "USD" | "HNL" | "DOP" | "NIO";

interface HomeContent {
  seo: Pick<HomeCopy["seo"], "title" | "description" | "keywords">;
  hero: { h1: string; description: string };
  faq: HomeCopy["faq"];
  openGraph: { image: string; imageAlt: string };
  terminology: { licensePlate: string; parts: string };
  demo: { currency: Currency; licensePlate: string };
  integrations: readonly string[];
  features: readonly string[];
  showErpModules: boolean;
  /** Recepción de XML de proveedores: sección y función propias de Costa Rica. */
  showXmlReception: boolean;
}

interface Market {
  name: string;
  currency: Currency;
}

type Unverified = { status: "sin validar" };
type Validated = { status: "validada"; details: string };
type RegionalMarket = Market & {
  slug: CountrySlug;
  hreflang: `es-${Uppercase<CountrySlug>}`;
  eInvoicing: Unverified;
};
type DraftMarket = RegionalMarket & { published: false } & Partial<HomeContent>;
type PublishedRegion = Omit<RegionalMarket, "eInvoicing"> & HomeContent & { published: true; eInvoicing: Validated };
type CostaRica = Market & HomeContent & {
  published: true;
  slug: "";
  hreflang: "es-CR";
  eInvoicing: Validated;
};
type EnglishHome = Market & HomeContent & {
  published: true;
  slug: "en";
  hreflang: "en-US";
  eInvoicing: Unverified;
};

export type PublishedHome = CostaRica | PublishedRegion | EnglishHome;

const sharedDemo = { currency: "CRC", licensePlate: "BTR-482" } as const;
const ogImage = "/og/ThumnailTA.png";

export const costaRica = {
  slug: "",
  hreflang: "es-CR",
  name: "Costa Rica",
  published: true,
  currency: "CRC",
  seo: es.seo,
  hero: { h1: es.hero.showcase.keyword, description: es.hero.showcase.description },
  faq: es.faq,
  terminology: { licensePlate: "placa", parts: "repuestos" },
  demo: sharedDemo,
  integrations: ["WhatsApp", "Recepción de facturas XML de proveedores"],
  features: [
    "Facturación electrónica 4.4",
    "Asignación de códigos CABYS a productos del inventario",
    "Recepción vehicular digital",
    "Enderezado y pintura",
    "Tablero Kanban para talleres",
    "Inventario de repuestos",
    "Punto de venta para talleres",
    "Tienda en línea para talleres",
    "App móvil para talleres",
    "Reportes por técnico y por vehículo",
    "Dashboard para talleres",
    "CRM para talleres",
    "Contabilidad y reportes",
    "Control de asistencia y marcadas para talleres",
    "Asistente Alpha IA para diagnósticos y cotizaciones",
    "Dictado de voz a texto",
    "Agenda de citas con abonos, notificaciones y reagendamiento",
    "Escaneo de placa para recepción vehicular y citas",
    "Órdenes de trabajo con evidencias, productos, servicios y estados del vehículo",
    "Abonos masivos a cuentas por cobrar",
    "Ruteo y planificación de viajes",
    "Roles, permisos y accesos directos por área",
    "Reconocimiento facial para inicio de sesión y marcadas",
    "Soporte para español, inglés, portugués y chino"
  ],
  showErpModules: true,
  showXmlReception: true,
  eInvoicing: { status: "validada", details: "Facturación electrónica 4.4 y recepción de XML de Hacienda." },
  openGraph: { image: ogImage, imageAlt: es.seo.ogImageAlt }
} satisfies CostaRica;

export const englishHome = {
  slug: "en",
  hreflang: "en-US",
  name: "English",
  published: true,
  currency: "USD",
  seo: en.seo,
  hero: { h1: en.hero.showcase.keyword, description: en.hero.showcase.description },
  faq: en.faq,
  terminology: { licensePlate: "license plate", parts: "parts" },
  demo: sharedDemo,
  integrations: ["WhatsApp"],
  features: [
    "Digital vehicle check-in", "Collision and body shop workflow", "Kanban board for repair shops",
    "Parts inventory", "Automotive point of sale", "Online store", "Mobile app",
    "Technician and vehicle reports", "Repair shop dashboard", "Automotive CRM", "Accounting",
    "Time and attendance", "Alpha AI Assistant", "Voice-to-text notes", "Appointment scheduling",
    "License plate scanning", "Repair orders with evidence, parts, services, and vehicle status",
    "Roles and permissions"
  ],
  showErpModules: false,
  showXmlReception: false,
  eInvoicing: { status: "sin validar" },
  openGraph: { image: ogImage, imageAlt: en.seo.ogImageAlt }
} satisfies EnglishHome;

function draft(slug: CountrySlug, name: string, currency: Currency): DraftMarket {
  return {
    slug, name, currency, published: false,
    hreflang: `es-${slug.toUpperCase() as Uppercase<CountrySlug>}`,
    eInvoicing: { status: "sin validar" }
  };
}

function publish(slug: MarketSlug, name: string, currency: Currency): PublishedRegion {
  const content = markets[slug];
  return {
    slug, name, currency, published: true,
    hreflang: `es-${slug.toUpperCase() as Uppercase<CountrySlug>}`,
    seo: content.seo, hero: content.hero, faq: content.faq,
    terminology: content.terminology,
    demo: { currency, licensePlate: content.demo.licensePlate },
    integrations: ["WhatsApp"],
    features: ["Facturación electrónica", ...costaRica.features.filter(feature => !/4\.4|CABYS|XML/i.test(feature))
      // «Marcadas» es un término de Costa Rica.
      .map(feature => feature.replace("Control de asistencia y marcadas", "Control de asistencia").replace("y marcadas", "y asistencia"))],
    showErpModules: true,
    showXmlReception: false,
    eInvoicing: { status: "validada", details: "Emisión de factura electrónica confirmada por el titular; sin versión ni certificación declaradas." },
    openGraph: { image: ogImage, imageAlt: `Software para taller automotriz en ${name} de Taller Alpha` }
  };
}

// Un borrador no hereda datos comerciales ni contenido de Costa Rica.
export const regions: readonly (CostaRica | PublishedRegion | DraftMarket)[] = [
  costaRica,
  publish("mx", "México", "MXN"),
  publish("co", "Colombia", "COP"),
  publish("pa", "Panamá", "PAB"),
  publish("gt", "Guatemala", "GTQ"),
  publish("cl", "Chile", "CLP"),
  publish("pe", "Perú", "PEN"),
  publish("ar", "Argentina", "ARS"),
  draft("es", "España", "EUR"),
  publish("ec", "Ecuador", "USD"),
  publish("sv", "El Salvador", "USD"),
  draft("hn", "Honduras", "HNL"),
  draft("do", "República Dominicana", "DOP"),
  draft("ni", "Nicaragua", "NIO")
];

export const publishedRegions = regions.filter((region) => region.published);
export const homePath = (home: PublishedHome) => home.slug ? `/${home.slug}/` : "/";
/** Resuelve únicamente las HOME regionales publicadas, con o sin barra final. */
export const findPublishedRegionByPath = (path: string) => publishedRegions.find(
  (region) => region.slug && (path === `/${region.slug}` || path === `/${region.slug}/`)
);
export const publishedHomes = [...publishedRegions, englishHome];
export const homeAlternates = [
  ...publishedHomes.map((home) => ({ hrefLang: home.hreflang, href: homePath(home) })),
  { hrefLang: "x-default", href: homePath(costaRica) }
];
