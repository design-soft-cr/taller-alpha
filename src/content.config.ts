import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Blog bilingüe.
 *
 * El idioma se deriva de la carpeta (`es/` o `en/`), así que el `id` de una
 * entrada es `es/mi-slug` o `en/my-slug` y la URL se construye quitando ese
 * prefijo: `/blog/mi-slug/` y `/en/blog/my-slug/`.
 *
 * `translationKey` empareja las dos versiones. NO es el slug: los slugs se
 * eligen por SEO en cada idioma y no tienen por qué parecerse
 * (`cotizacion-taller-mecanico` ↔ `auto-repair-estimate-template`). Es lo que
 * permite emitir hreflang recíproco entre ambas.
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      h1: z.string().optional(),
      /** Titulo corto para buscadores cuando `title` supera 65 caracteres. */
      seoTitle: z.string().optional(),
      description: z.string(),
      excerpt: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string(),
      category: z.string(),
      readTime: z.string(),
      keywords: z.string(),
      cover: image(),
      coverAlt: z.string(),
      /** Identificador compartido entre la versión española y la inglesa. */
      translationKey: z.string(),
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string()
          })
        )
        .default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false)
    })
});

export const collections = { blog };
