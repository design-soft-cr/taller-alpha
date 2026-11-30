import { defineMiddleware } from "astro:middleware";
import { markets, type MarketSlug } from "./i18n/markets";
import { findPublishedRegionByPath } from "./i18n/regions";
import { regionalizeHtml } from "./utils/regionalize";

export const onRequest = defineMiddleware(async (context, next) => {
  const region = findPublishedRegionByPath(context.url.pathname);
  const response = await next();
  if (!region || !response.headers.get("content-type")?.includes("text/html")) return response;
  const slug = region.slug as MarketSlug;
  const html = regionalizeHtml(await response.text(), { ...markets[slug], name: region.name, currency: region.currency });
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
