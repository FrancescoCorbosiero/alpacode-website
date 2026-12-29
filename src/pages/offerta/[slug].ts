/* The old campaign pages: each trade has its page on Alpacode Studio now
   (shared/data/trades.ts). The query goes along, so an ad that still
   points here keeps its utm and its click id. On demand, because a
   prerendered redirect would lose it. */
import type { APIRoute } from "astro";
import { COMPARTMENTS } from "@shared/data/compartments";
import { isTrade, tradePath } from "@shared/data/trades";

export const prerender = false;

export const GET: APIRoute = ({ params, url, rewrite }) => {
  const { slug } = params;
  if (!isTrade(slug)) return rewrite("/404");
  const to = new URL(tradePath(slug), COMPARTMENTS.studio.origin);
  to.search = url.search;
  return new Response(null, { status: 301, headers: { Location: to.href } });
};
