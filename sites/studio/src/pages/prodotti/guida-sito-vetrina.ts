import type { APIRoute } from "astro";

/* The guide is set aside "for now" (README, "The guide, set aside"): its
   address leads to the packages. A 302, so no browser remembers it once
   the guide is back; the campaign tags in the address go along. */
export const prerender = false;

export const GET: APIRoute = ({ url, redirect }) => redirect(`/pacchetti/${url.search}`, 302);
