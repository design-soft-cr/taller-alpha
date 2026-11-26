/**
 * Núcleo de i18n: idiomas, rutas y tipos.
 *
 * Este módulo NO contiene textos. Los textos viven en un namespace por página
 * (`@i18n/common`, `@i18n/home`, `@i18n/pricing`, ...) para que cada página
 * importe sólo su diccionario y no arrastre el copy de todo el sitio.
 */

/* ------------------------------------------------------------------ *
 * Idiomas
 * ------------------------------------------------------------------ */

export const supportedLocales = ["es", "en"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "es";

export const localeMetadata: Record<Locale, { htmlLang: string; href: string; label: string }> = {
  es: { htmlLang: "es-CR", href: "/", label: "Español" },
  en: { htmlLang: "en-US", href: "/en/", label: "English" }
};

const isLocale = (value: string | undefined): value is Locale =>
  supportedLocales.includes(value as Locale);

/**
 * Normaliza `Astro.currentLocale` a un idioma soportado.
 * Cualquier valor desconocido cae al idioma por defecto.
 */
export const getLocale = (locale: string | undefined): Locale =>
  isLocale(locale) ? locale : defaultLocale;

export const getAlternateLocale = (locale: Locale): Locale => (locale === "es" ? "en" : "es");

/* ------------------------------------------------------------------ *
 * Tipos de los diccionarios
 * ------------------------------------------------------------------ */

/**
 * Copia la FORMA de `T` (claves, anidamiento, arrays) pero libera los valores:
 * donde el español tiene el literal "Inicio", otro idioma puede poner cualquier
 * texto. Es lo que obliga a que `en.ts` tenga exactamente las mismas claves que
 * `es.ts`: si falta una, el build falla en vez de mostrar español en la web en
 * inglés sin avisar.
 *
 * Los arrays quedan `readonly` para que tanto un diccionario escrito con
 * `as const` como uno escrito normal sean asignables.
 */
export type Translation<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer Item)[]
        ? readonly Translation<Item>[]
        : T extends object
          ? { readonly [Key in keyof T]: Translation<T[Key]> }
          : T;

/** Traduce un arreglo de posiciones fijas y conserva el tipo de cada posición. */
export type TranslationTuple<T extends readonly unknown[]> = {
  readonly [Index in keyof T]: Translation<T[Index]>;
};

export type TranslationWithSlideTuples<
  Section extends string,
  T extends Record<Section, { readonly slides: readonly unknown[] }>
> = Translation<T> & {
  readonly [Key in Section]: { readonly slides: TranslationTuple<T[Key]["slides"]> };
};

/** Diccionario de un namespace para todos los idiomas soportados. */
export type Dictionary<Copy> = Record<Locale, Copy>;

/* ------------------------------------------------------------------ *
 * Rutas equivalentes entre idiomas
 * ------------------------------------------------------------------ */

/**
 * Registro ÚNICO de rutas equivalentes. Es la fuente de verdad para:
 *  - los enlaces de idioma del Navbar y Footer
 *  - los enlaces traducidos del Navbar y del Footer
 *  - el `canonical` y las etiquetas `hreflang` que emite MainLayout
 *
 * Para traducir una página nueva basta con añadir una fila aquí.
 *
 * OJO: las rutas equivalentes NO tienen por qué ser traducciones literales.
 * `/software-enderezado-pintura/` y `/en/auto-body-shop-software/` usan
 * keywords distintas a propósito; lo que declara esta tabla es que son la
 * misma página para audiencias distintas, que es justo lo que hreflang espera.
 */
export const localizedRoutes = [
  { es: "/", en: "/en/" },
  { es: "/precios/", en: "/en/pricing/" },
  { es: "/contacto/", en: "/en/contact/" },
  { es: "/ayuda/", en: "/en/help/" },
  { es: "/blog/", en: "/en/blog/" },
  { es: "/checkout/", en: "/en/checkout/" },
  { es: "/software-enderezado-pintura/", en: "/en/auto-body-shop-software/" },
  { es: "/software-para-recepcion-vehicular/", en: "/en/vehicle-check-in-software/" },
  { es: "/taller-alpha-ia/", en: "/en/ai-for-auto-repair-shops/" },
  { es: "/modulo-kanban-para-talleres/", en: "/en/kanban-board-for-auto-shops/" },
  { es: "/facturacion-electronica-para-talleres/", en: "/en/invoicing-software-for-auto-shops/" },
  { es: "/punto-venta-talleres-mecanicos/", en: "/en/point-of-sale-for-auto-shops/" },
  { es: "/sistema-de-inventario-para-talleres/", en: "/en/parts-inventory-software/" },
  { es: "/sistema-de-reportes-para-talleres-mecanicos/", en: "/en/auto-shop-reporting-software/" },
  { es: "/software-contable-para-talleres/", en: "/en/accounting-software-for-auto-shops/" },
  { es: "/software-gestion-taller/", en: "/en/auto-shop-management-software/" },
  { es: "/crm-para-talleres/", en: "/en/crm-software-for-auto-shops/" },
  { es: "/sistema-de-recursos-humanos-para-talleres/", en: "/en/human-resources-software-for-auto-shops/" },
  { es: "/control-de-asistencia/", en: "/en/time-and-attendance-software-for-auto-shops/" },
  { es: "/sistema-para-talleres-de-motos/", en: "/en/motorcycle-shop-software/" },
  { es: "/software-taller-camiones/", en: "/en/truck-repair-shop-software/" },
  { es: "/concesionarios/", en: "/en/dealership-management-software/" },
  { es: "/software-para-talleres-mecanicos/", en: "/en/auto-repair-shop-software/" },
  { es: "/software-para-talleres-de-reparacion/", en: "/en/automotive-repair-management-software/" },
  { es: "/software-taller-llantas/", en: "/en/tire-shop-software/" },
  { es: "/sistema-y-app-para-lubricentros/", en: "/en/oil-change-shop-software/" },
  { es: "/auto-lavado/", en: "/en/car-wash-management-software/" },
  { es: "/tienda-en-linea/", en: "/en/online-auto-parts-store/" },
  { es: "/tienda-de-repuestos/", en: "/en/auto-parts-store-software/" },
  { es: "/franquicias/", en: "/en/auto-parts-franchise-software/" },
  { es: "/oferta/", en: "/en/offer/" },
  { es: "/navidad/", en: "/en/christmas/" },
  { es: "/blackfriday/", en: "/en/blackfriday/" },
  { es: "/gracias/", en: "/en/thanks/" },
  { es: "/404/", en: "/en/404/" }
] as const satisfies readonly Record<Locale, string>[];

/** Normaliza a la forma canónica con barra final: "/precios" -> "/precios/". */
export const normalizePathname = (pathname: string): string =>
  pathname === "/" ? pathname : `${pathname.replace(/\/+$/, "")}/`;

/**
 * Ruta equivalente en `locale`, o `null` si la página todavía no está
 * traducida (quien llama decide el fallback).
 */
export const getLocalizedPath = (pathname: string, locale: Locale): string | null => {
  const normalized = normalizePathname(pathname);
  const match = localizedRoutes.find((route) =>
    (Object.values(route) as string[]).includes(normalized)
  );

  return match?.[locale] ?? null;
};

/**
 * Traduce un href de navegación conservándolo intacto cuando no hay
 * equivalente. Pensado para mapear menús completos sin encadenar ternarios.
 */
export const translatePath = (href: string, locale: Locale): string =>
  href.startsWith("/") ? getLocalizedPath(href, locale) ?? href : href;

/* ------------------------------------------------------------------ *
 * Señales de idioma para SEO
 * ------------------------------------------------------------------ */

/**
 * URL canónica de la página actual EN SU PROPIO IDIOMA.
 *
 * Cada versión debe apuntarse a sí misma. Si la página en inglés declara como
 * canónica la URL española, Google entiende "ignórame, indexa la otra" y la
 * traducción no llega a posicionar.
 */
export const getCanonicalPath = (pathname: string, locale: Locale): string =>
  getLocalizedPath(pathname, locale) ?? normalizePathname(pathname);

/**
 * Etiquetas hreflang RECÍPROCAS de una ruta.
 *
 * Google sólo tiene en cuenta un par de hreflang si las dos páginas se señalan
 * mutuamente; por eso ambas versiones emiten la lista completa. Devuelve `[]`
 * cuando la página aún no está traducida, para no declarar alternativas que no
 * existen.
 */
export const getAlternates = (
  pathname: string
): Array<{ hrefLang: string; href: string }> => {
  const spanish = getLocalizedPath(pathname, "es");
  const english = getLocalizedPath(pathname, "en");

  if (!spanish || !english) return [];

  return [
    { hrefLang: localeMetadata.es.htmlLang, href: spanish },
    { hrefLang: localeMetadata.en.htmlLang, href: english },
    { hrefLang: "x-default", href: spanish }
  ];
};
