import type { APIRoute } from "astro";
import { business } from "@shared/data/business";
import { clientIp, isEmail, json, notJson, rateLimiter, readJson, str } from "@shared/server/guard";
import { appendLine, jsonlPath } from "@shared/server/jsonl";
import { sendOrQueue } from "@shared/server/outbox";
import { statement } from "../../lib/statement";

/* A consumer's withdrawal (pages/recesso.astro). It counts from the
   moment it is sent, so it is written next to the orders (ORDERS_LEDGER)
   and never dropped in silence: no honeypot here. The person gets the
   receipt the law asks for, with the statement and its date and time;
   the studio gets a notice and answers the refund. */
export const prerender = false;

const rateLimited = rateLimiter(5, 10 * 60_000);
const line = (v: unknown): string => str(v).replace(/\s+/g, " ");

export const POST: APIRoute = async (context) => {
  const { request } = context;
  const wrongType = notJson(request);
  if (wrongType) return wrongType;
  if (rateLimited(clientIp(request, () => context.clientAddress))) return json({ ok: false, error: "rate_limited" }, 429);
  const body = await readJson(request);
  if (body instanceof Response) return body;
  const v = { name: line(body.name), email: line(body.email), order: line(body.order) };
  if (!v.name || !v.order || !isEmail(v.email)) return json({ ok: false, error: "validation" }, 422);

  const now = new Date();
  const when = new Intl.DateTimeFormat("it-IT", { dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Rome" }).format(now);
  const said = statement(v);
  const saved = await appendLine(
    jsonlPath("ORDERS_LEDGER", "./data/orders.jsonl"),
    { t: now.toISOString(), provider: "site", event: "withdrawal", ...v },
    "withdrawal",
  );
  const notice = await sendOrQueue({
    tag: "withdrawal",
    subject: `RECESSO · ${v.order} · ${v.name}`,
    text: [said, "", `Ricevuto: ${when}`, "", "Se il recesso si applica, rimborsa da Stripe entro 14 giorni e avvisa il cliente."].join("\n"),
    replyTo: v.email,
  });
  if (!saved && notice === "failed") return json({ ok: false, error: "send_failed" }, 503);

  await sendOrQueue({
    tag: "withdrawal-receipt",
    to: v.email,
    replyTo: business.email,
    fromName: "Alpacode Studio",
    subject: "Abbiamo ricevuto il tuo recesso",
    text: [
      `Ciao ${v.name},`,
      "abbiamo ricevuto la tua dichiarazione di recesso:",
      "",
      `«${said}»`,
      "",
      `Trasmessa il ${when} (ora italiana).`,
      "",
      "Conserva questa email come ricevuta. Ti scriviamo per il rimborso.",
      "",
      `Alpacode Studio è un marchio di ${business.name} · P.IVA ${business.vat} · ${business.email}`,
    ].join("\n"),
  });
  return json({ ok: true, when });
};
