/* The old campaign pages, in English: the studio speaks Italian only, so
   they land on the house's own page about websites. The query goes along
   (pages/offerta/[slug].ts). */
import type { APIRoute } from "astro";
import { isTrade } from "@shared/data/trades";
import { serviceHref } from "../../../data/service-pages";

export const prerender = false;

export const GET: APIRoute = ({ params, url, rewrite }) => {
  if (!isTrade(params.slug)) return rewrite("/404");
  return new Response(null, { status: 301, headers: { Location: serviceHref("siti-web", "en") + url.search } });
};
