import type { APIRoute } from "astro";
import { createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { readEnv } from "@shared/server/env";
import { appendLine, jsonlPath } from "@shared/server/jsonl";
import { sendOrQueue } from "@shared/server/outbox";
import { isEmail, json } from "@shared/server/guard";
import { deliverable, deliveryMail, linksFor, missing } from "../../../lib/server/delivery";

/* ============================================================
   The payment providers' notifications (webhooks), one route each:
     POST /api/checkout/stripe        Stripe-Signature (t=…,v1=…),
                                      with STRIPE_WEBHOOK_SECRET
     POST /api/checkout/gumroad?key=… Gumroad's Ping has no signature:
                                      the key in the URL must match
                                      GUMROAD_WEBHOOK_KEY (and the
                                      seller GUMROAD_SELLER_ID, if set)
   A verified sale is appended to ORDERS_LEDGER (one JSON per line,
   default ./data/orders.jsonl; in Docker the studio-data volume) and
   emailed to the studio. Stripe sends the receipt but no file: the
   buyer's email with the links leaves from here
   (lib/server/delivery.ts), and the studio's notice says whether it
   did. Gumroad delivers the files itself. A provider
   without its secret answers 503, so the provider retries once it's
   configured instead of losing the event. The providers may deliver
   the same event twice: the second time it is answered ok and not
   recorded again.
   ============================================================ */
export const prerender = false;

const MAX_BODY = 1_000_000;

interface Order {
  t: string;
  provider: string;
  event: string;
  id: string;
  email: string;
  name: string;
  product: string;
  amount: string;
  test: boolean;
  /** Stripe only: what the site must deliver. */
  sale?: { offer: string; cents: number; currency: string; terms: boolean };
}

const hmacHex = (secret: string, payload: string): string => createHmac("sha256", secret).update(payload, "utf8").digest("hex");

/** Constant-time comparison of two hex strings. */
function same(a: string, b: string): boolean {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

const s = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");

type Parsed = { order: Order | null } | Response;

function stripe(request: Request, raw: string): Parsed {
  const secret = readEnv("STRIPE_WEBHOOK_SECRET");
  if (!secret) return json({ ok: false, error: "not_configured" }, 503);
  const header = request.headers.get("stripe-signature") ?? "";
  const parts = Object.fromEntries(
    header.split(",").map((kv) => {
      const i = kv.indexOf("=");
      return [kv.slice(0, i).trim(), kv.slice(i + 1).trim()];
    }),
  ) as Record<string, string>;
  const v1 = header
    .split(",")
    .filter((kv) => kv.trim().startsWith("v1="))
    .map((kv) => kv.trim().slice(3));
  const t = Number(parts.t);
  if (!t || !v1.length) return json({ ok: false, error: "bad_signature" }, 401);
  if (Math.abs(Date.now() / 1000 - t) > 300) return json({ ok: false, error: "stale" }, 401);
  const expected = hmacHex(secret, `${t}.${raw}`);
  if (!v1.some((sig) => same(expected, sig))) return json({ ok: false, error: "bad_signature" }, 401);
  const evt = JSON.parse(raw) as { id?: string; type?: string; livemode?: boolean; data?: { object?: Record<string, unknown> } };
  if (evt.type !== "checkout.session.completed" && evt.type !== "checkout.session.async_payment_succeeded") return { order: null };
  const o = evt.data?.object ?? {};
  // A bank debit completes the checkout days before the money: the sale
  // is the second event.
  if (o.payment_status === "unpaid") return { order: null };
  const customer = (o.customer_details ?? {}) as Record<string, unknown>;
  const consent = (o.consent ?? {}) as Record<string, unknown>;
  const offer = s(o.client_reference_id) || s((o.metadata as Record<string, unknown> | undefined)?.product);
  const total = typeof o.amount_total === "number" ? (o.amount_total / 100).toFixed(2) : "";
  return {
    order: {
      t: new Date().toISOString(),
      provider: "stripe",
      event: evt.type,
      id: s(o.id) || s(evt.id),
      email: s(customer.email),
      name: s(customer.name),
      product: offer || s(o.payment_link),
      amount: total ? `${total} ${s(o.currency).toUpperCase()}` : "",
      test: evt.livemode === false,
      sale: {
        offer,
        cents: typeof o.amount_subtotal === "number" ? o.amount_subtotal : 0, // before any promotion code
        currency: s(o.currency),
        terms: consent.terms_of_service === "accepted",
      },
    },
  };
}

function gumroad(request: Request, raw: string): Parsed {
  const key = readEnv("GUMROAD_WEBHOOK_KEY");
  if (!key) return json({ ok: false, error: "not_configured" }, 503);
  const given = new URL(request.url).searchParams.get("key") ?? "";
  if (!same(hmacHex(key, "gumroad"), hmacHex(given, "gumroad"))) return json({ ok: false, error: "bad_key" }, 401);
  const f = new URLSearchParams(raw);
  const seller = readEnv("GUMROAD_SELLER_ID");
  if (seller && f.get("seller_id") !== seller) return json({ ok: false, error: "bad_seller" }, 401);
  const cents = Number(f.get("price") ?? "");
  return {
    order: {
      t: new Date().toISOString(),
      provider: "gumroad",
      event: f.get("refunded") === "true" ? "refund" : "sale",
      id: f.get("sale_id") ?? "",
      email: f.get("email") ?? "",
      name: f.get("full_name") ?? "",
      product: f.get("product_name") ?? f.get("permalink") ?? "",
      amount: Number.isFinite(cents) && f.get("price") ? `${(cents / 100).toFixed(2)} ${(f.get("currency") ?? "").toUpperCase()}` : "",
      test: f.get("test") === "true",
    },
  };
}

/* The orders seen by this process: two deliveries at the same moment
   both find the ledger without the order. */
const seen = new Set<string>();
const keyOf = (o: Order): string => `${o.provider}|${o.event}|${o.id}`;

/** True when the order is already recorded (an order without an id is
 *  always taken as new). */
async function known(ledger: string | null, order: Order): Promise<boolean> {
  if (!order.id) return false;
  const key = keyOf(order);
  if (seen.has(key)) return true;
  seen.add(key);
  if (!ledger) return false;
  try {
    return (await readFile(ledger, "utf8")).split("\n").some((line) => {
      try {
        return keyOf(JSON.parse(line) as Order) === key;
      } catch {
        return false; // an empty or torn line
      }
    });
  } catch {
    return false; // no ledger yet
  }
}

const PROVIDERS: Record<string, (request: Request, raw: string) => Parsed> = { stripe, gumroad };

/** Emails the buyer their files; answers with the lines for the studio's
 *  notice: what happened, and the links to forward if it's needed. */
async function deliver(order: Order, origin: string): Promise<string[]> {
  if (!order.sale) return [];
  const { offer, cents, currency, terms } = order.sale;
  const d = deliverable(offer, cents, currency);
  if (!d) return ["Consegna: DA FARE A MANO, nessun file corrisponde a questa vendita (prodotto o importo)"];
  const links = linksFor(origin, order.id, d);
  const list = links.map((l) => `Link per il cliente, ${l.label}: ${l.url}`);
  const lost = await missing(d);
  if (lost.length) return [`Consegna: DA FARE A MANO, sul server manca ${lost.join(", ")}. Caricalo, poi manda i link qui sotto`, ...list];
  if (!isEmail(order.email)) return ["Consegna: DA FARE A MANO, manca l'email del cliente", ...list];
  const sent = await sendOrQueue(deliveryMail({ to: order.email, name: order.name, product: d.files.map((f) => f.name).join(" + "), links, origin, terms, order: order.id }));
  const how = {
    sent: "Consegna: email con i link inviata al cliente",
    queued: "Consegna: email in coda, riparte da sola",
    logged: "Consegna: email NON inviata, la posta non è configurata",
    failed: "Consegna: DA FARE A MANO, l'email al cliente non è partita",
  }[sent];
  return [how, ...list];
}

export const POST: APIRoute = async ({ params, request, site }) => {
  const handle = PROVIDERS[params.provider ?? ""];
  if (!handle) return json({ ok: false, error: "unknown_provider" }, 404);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: "payload_too_large" }, 413);
  let parsed: Parsed;
  try {
    parsed = handle(request, raw);
  } catch {
    return json({ ok: false, error: "invalid_body" }, 400);
  }
  if (parsed instanceof Response) return parsed;
  const { order } = parsed;
  if (!order) return json({ ok: true, ignored: true }); // an event the studio doesn't record

  const ledger = jsonlPath("ORDERS_LEDGER", "./data/orders.jsonl");
  if (await known(ledger, order)) return json({ ok: true, duplicate: true });
  const saved = await appendLine(ledger, order, "order");
  const delivery = await deliver(order, site?.origin ?? "https://studio.alpacode.it");
  const todo = delivery[0]?.includes("A MANO") ? "DA CONSEGNARE · " : "";
  const sent = await sendOrQueue({
    tag: "order",
    subject: `${order.test ? "[TEST] " : ""}${todo}Ordine · ${order.product || "prodotto"} · ${order.email || order.id}`,
    text: [
      `Fornitore: ${order.provider}`,
      `Evento: ${order.event}`,
      `Ordine: ${order.id}`,
      `Prodotto: ${order.product}`,
      `Importo: ${order.amount}`,
      `Cliente: ${order.name} <${order.email}>`,
      `Registrato: ${saved ? "sì" : "no (vedi i log)"}`,
      ...delivery,
    ].join("\n"),
  });
  // The order is the provider's to keep: never make it retry for a mail problem.
  if (!saved && sent === "failed") console.error(`[order] not recorded anywhere: ${JSON.stringify(order)}`);
  return json({ ok: true });
};
