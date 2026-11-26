import { defineMiddleware } from "astro:middleware";
import { markets, type MarketSlug } from "./i18n/markets";
import { regions } from "./i18n/regions";
import { regionalizeHtml } from "./utils/regionalize";

export const onRequest = defineMiddleware(async (context, next) => {
  const match = context.url.pathname.match(/^\/(mx|co|pa|gt|cl)\/?$/);
  const response = await next();
  if (!match || !response.headers.get("content-type")?.includes("text/html")) return response;
  const slug = match[1] as MarketSlug;
  const region = regions.find(item => item.slug === slug);
  if (!region) return response;
  const html = regionalizeHtml(await response.text(), { ...markets[slug], name: region.name, currency: region.currency });
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
