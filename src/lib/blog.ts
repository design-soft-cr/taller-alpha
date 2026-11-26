import { getCollection, type CollectionEntry } from "astro:content";
import { type Locale } from "@i18n/index";

export type BlogPost = CollectionEntry<"blog">;

/** El idioma de una entrada vive en el prefijo de carpeta de su `id`. */
export const postLocale = (post: BlogPost): Locale =>
  post.id.startsWith("en/") ? "en" : "es";

/** Slug sin el prefijo de idioma: `es/mi-post` -> `mi-post`. */
export const postSlug = (post: BlogPost): string => post.id.replace(/^(es|en)\//, "");

/** URL pública de una entrada, según su idioma. */
export const postPath = (post: BlogPost): string =>
  postLocale(post) === "en" ? `/en/blog/${postSlug(post)}/` : `/blog/${postSlug(post)}/`;

/** Índice del blog en el idioma indicado. */
export const blogIndexPath = (locale: Locale): string =>
  locale === "en" ? "/en/blog/" : "/blog/";

const byRecency = (a: BlogPost, b: BlogPost) => {
  const right = (b.data.updatedDate ?? b.data.pubDate).valueOf();
  const left = (a.data.updatedDate ?? a.data.pubDate).valueOf();

  return right - left || b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id);
};

/** Entradas publicadas de un idioma, de más reciente a más antigua. */
export const getPosts = async (locale: Locale): Promise<BlogPost[]> => {
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  return posts.filter((post) => postLocale(post) === locale).sort(byRecency);
};

/**
 * Ruta de la misma entrada en el otro idioma, o `null` si aún no está
 * traducida. Se empareja por `translationKey`, no por slug: los slugs se
 * eligen por SEO en cada idioma y son distintos a propósito.
 */
export const getTranslatedPostPath = async (
  post: BlogPost,
  target: Locale
): Promise<string | null> => {
  if (postLocale(post) === target) return postPath(post);

  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const match = posts.find(
    (candidate) =>
      postLocale(candidate) === target && candidate.data.translationKey === post.data.translationKey
  );

  return match ? postPath(match) : null;
};

/**
 * Etiquetas hreflang recíprocas de una entrada. Devuelve `[]` cuando todavía
 * no existe la otra versión, para no declarar alternativas inexistentes.
 */
export const getPostAlternates = async (
  post: BlogPost
): Promise<Array<{ hrefLang: string; href: string }>> => {
  const spanish = await getTranslatedPostPath(post, "es");
  const english = await getTranslatedPostPath(post, "en");

  if (!spanish || !english) return [];

  return [
    { hrefLang: "es-CR", href: spanish },
    { hrefLang: "en-US", href: english },
    { hrefLang: "x-default", href: spanish }
  ];
};

/**
 * Los `count` artículos siguientes en un anillo ordenado por slug: así cada
 * artículo recibe exactamente `count` enlaces y ninguno queda aislado.
 */
export const getRelatedPosts = async (post: BlogPost, count = 3): Promise<BlogPost[]> => {
  const posts = (await getPosts(postLocale(post))).sort((a, b) => a.id.localeCompare(b.id));
  const start = posts.findIndex((candidate) => candidate.id === post.id);

  if (start < 0) return [];

  return Array.from(
    { length: Math.min(count, posts.length - 1) },
    (_, offset) => posts[(start + offset + 1) % posts.length]
  );
};
