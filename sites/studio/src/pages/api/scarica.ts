import type { APIRoute } from "astro";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname } from "node:path";
import { Readable } from "node:stream";
import { business } from "@shared/data/business";
import { pathOf, validLink } from "../../lib/server/delivery";

/* A file someone bought: the link in the buyer's email
   (lib/server/delivery.ts), signed for its order.
     GET /api/scarica?o=<order>&f=<file>&s=<signature> */
export const prerender = false;

const TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".epub": "application/epub+zip",
  ".zip": "application/zip",
};
const PRIVATE = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

const say = (text: string, status: number): Response =>
  new Response(`${text} Scrivi a ${business.email}: lo sistemiamo.`, {
    status,
    headers: { ...PRIVATE, "Content-Type": "text/plain; charset=utf-8" },
  });

export const GET: APIRoute = async ({ url }) => {
  const q = (k: string): string => url.searchParams.get(k) ?? "";
  const name = q("f");
  const path = pathOf(name);
  if (!path || !validLink(q("o"), name, q("s"))) return say("Questo link non è valido: forse è stato copiato a metà.", 403);
  const info = await stat(path).catch(() => null);
  if (!info?.isFile()) {
    console.error(`[delivery] ${name} is not in PRODUCT_FILES: a buyer can't download it`);
    return say("Il file non è disponibile in questo momento.", 503);
  }
  return new Response(Readable.toWeb(createReadStream(path)) as unknown as ReadableStream, {
    headers: {
      ...PRIVATE,
      "Content-Type": TYPES[extname(name).toLowerCase()] ?? "application/octet-stream",
      "Content-Length": String(info.size),
      "Content-Disposition": `attachment; filename="${name}"`,
    },
  });
};
