/* ============================================================
   Delivering what was bought. Stripe takes the payment and sends no
   file: when its webhook confirms a sale, the buyer gets an email with
   a link per file (Offer.files in data/products.ts).

   The files are paid for and this repo is public, so they live on the
   server only, in PRODUCT_FILES (default ./data; in Docker the
   studio-data volume, next to the orders):
     docker compose cp guida-sito-vetrina.pdf alpacode-studio:/app/data/
   A link is signed for its order and its file with the webhook's
   secret and doesn't expire (the guide is the buyer's, "per sempre");
   changing that secret retires the links already sent.
   ============================================================ */
import { createHmac, timingSafeEqual } from "node:crypto";
import { stat } from "node:fs/promises";
import { resolve } from "node:path";
import { business } from "@shared/data/business";
import { readEnv } from "@shared/server/env";
import type { Mail } from "@shared/server/mail";
import { COURSE, GUIDE_OFFERS, type ProductFile } from "../../data/products";

export interface Deliverable {
  id: string;
  price: number | null;
  files: ProductFile[];
}

const DELIVERABLES: Deliverable[] = [
  ...GUIDE_OFFERS,
  { id: "ai-al-lavoro", price: COURSE.price, files: COURSE.files },
];

/** What a sale delivers. The offer travels in the payment link's address
 *  (Buy.astro), where a buyer can change it: the price paid must cover
 *  it. Null: nothing to deliver, or something to look at by hand. */
export function deliverable(offer: string, cents: number, currency: string): Deliverable | null {
  const d = DELIVERABLES.find((x) => x.id === offer);
  if (!d || !d.files.length || d.price === null) return null;
  return currency.toLowerCase() === "eur" && cents >= Math.round(d.price * 100) ? d : null;
}

const fileOf = (name: string): ProductFile | undefined => DELIVERABLES.flatMap((d) => d.files).find((f) => f.file === name);

/** Where a file for sale is on the disk; null when it isn't for sale
 *  (a name from the address is never used as a path). */
export function pathOf(name: string): string | null {
  const f = fileOf(name);
  return f ? resolve(readEnv("PRODUCT_FILES") ?? "./data", f.file) : null;
}

export async function missing(d: Deliverable): Promise<string[]> {
  const found = await Promise.all(
    d.files.map((f) =>
      stat(pathOf(f.file) as string).then(
        (s) => s.isFile(),
        () => false,
      ),
    ),
  );
  return d.files.filter((_, i) => !found[i]).map((f) => f.file);
}

const sign = (order: string, file: string): string | null => {
  const secret = readEnv("STRIPE_WEBHOOK_SECRET");
  return secret ? createHmac("sha256", secret).update(`download|${order}|${file}`, "utf8").digest("hex") : null;
};

export function validLink(order: string, file: string, given: string): boolean {
  const expected = sign(order, file);
  if (!expected || !order) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export interface FileLink {
  label: string;
  url: string;
}

export const linksFor = (origin: string, order: string, d: Deliverable): FileLink[] =>
  d.files.map((f) => ({
    label: f.label,
    url: `${origin}/api/scarica?${new URLSearchParams({ o: order, f: f.file, s: sign(order, f.file) ?? "" })}`,
  }));

/* ---------- The email ---------- */

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

const DISPLAY = "'Archivo Black','Arial Black',Arial,Helvetica,sans-serif";
const TEXT = "Manrope,'Helvetica Neue',Helvetica,Arial,sans-serif";
const [PAGE, CARD, INK, MUTE, VOLT, DARK] = ["#0B0E14", "#141922", "#F0F3F9", "#A9B1C1", "#D4FF3A", "#0B0E14"];

interface DeliveryInput {
  to: string;
  name: string;
  product: string;
  links: FileLink[];
  origin: string;
  /** The buyer ticked the terms of sale at the payment. */
  terms: boolean;
  /** For the link to the withdrawal page. */
  order: string;
}

/** The buyer's email, in the studio's look (as shared/server/reply.ts). */
export function deliveryMail(d: DeliveryInput): Mail {
  const first = d.name.trim().split(/\s+/)[0] ?? "";
  const box = readEnv("CONTACT_TO_EMAIL") ?? business.email;
  const subject = `È tuo: ${d.product}`;
  const hello = `${first ? `Ciao ${first}, g` : "G"}razie per l'acquisto. ${d.links.length > 1 ? "Ecco i tuoi file: si aprono" : "Ecco il tuo file: si apre"} su telefono e computer.`;
  const keep = "Conserva questa email: il link resta tuo, puoi scaricare di nuovo quando ti serve.";
  const help = `Qualcosa non va, o ti serve la fattura? Rispondi a questa email, o scrivi a ${box}.`;
  const termsUrl = `${d.origin}/condizioni-di-vendita/`;
  const terms = d.terms
    ? "Al pagamento hai accettato le condizioni di vendita, compresa la consegna immediata: una volta iniziato il download il diritto di recesso non si applica più."
    : "Valgono le condizioni di vendita.";
  const outUrl = `${d.origin}/recesso/?${new URLSearchParams({ ordine: d.order })}`;
  const legal = `Alpacode Studio è un marchio di ${business.name} · ${business.locations} · P.IVA ${business.vat}`;

  const buttons = d.links
    .map(
      (l) =>
        `<p style="margin:0 0 12px"><a href="${esc(l.url)}" style="display:inline-block;padding:14px 22px;background:${VOLT};color:${DARK};border-radius:999px;font:700 15px/1.2 ${TEXT};text-decoration:none">Scarica ${esc(l.label)} &rarr;</a></p>`,
    )
    .join("\n");

  const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${PAGE};-webkit-text-size-adjust:100%">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAGE}">
<tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:${CARD};border-radius:18px">
<tr><td style="padding:28px 32px 0"><p style="margin:0;font:400 20px/1 ${DISPLAY};letter-spacing:-.02em;color:${INK}">ALPACODE STUDIO</p></td></tr>
<tr><td style="padding:28px 32px 0"><h1 style="margin:0;font:400 34px/1.15 ${DISPLAY};letter-spacing:-.02em;color:${INK}">GRAZIE.<br><span style="background:${VOLT};color:${DARK};padding:0 .12em;border-radius:6px">È TUO.</span></h1></td></tr>
<tr><td style="padding:18px 32px 0">
<p style="margin:0 0 8px;font:700 16px/1.5 ${TEXT};color:${INK}">${esc(d.product)}</p>
<p style="margin:0;font:400 16px/1.6 ${TEXT};color:${INK}">${esc(hello)}</p></td></tr>
<tr><td style="padding:22px 32px 0">
${buttons}</td></tr>
<tr><td style="padding:10px 32px 30px">
<p style="margin:0 0 12px;font:400 15px/1.6 ${TEXT};color:${MUTE}">${esc(keep)}</p>
<p style="margin:0;font:400 15px/1.6 ${TEXT};color:${MUTE}">${esc(help)}</p></td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px">
<tr><td style="padding:18px 32px 0;font:400 12px/1.6 ${TEXT};color:${MUTE}">
${esc(terms)} <a href="${esc(termsUrl)}" style="color:${MUTE}">Condizioni di vendita</a> · <a href="${esc(outUrl)}" style="color:${MUTE}">Recedere dal contratto qui</a><br>
${esc(legal)}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    "Grazie. È tuo.",
    "",
    d.product,
    hello,
    "",
    ...d.links.map((l) => `Scarica ${l.label}: ${l.url}`),
    "",
    keep,
    help,
    "",
    "—",
    `${terms} ${termsUrl}`,
    `Recedere dal contratto qui: ${outUrl}`,
    legal,
  ].join("\n");

  return { tag: "delivery", to: d.to, replyTo: box, fromName: "Alpacode Studio", subject, text, html };
}
