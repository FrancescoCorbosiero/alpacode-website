import type { APIRoute } from "astro";
import { sendMail } from "@shared/server/mail";
import { sendOrQueue } from "@shared/server/outbox";
import { autoReply, replyAllowed } from "@shared/server/reply";
import { clientIp, isEmail, json, notJson, rateLimiter, readJson, str } from "@shared/server/guard";
import { CAL } from "../../data/site";

/* The hosting site's request form (components/RequestForm.astro). On
   demand; the rest of the site is prerendered. The same guards and
   sender as the house's /api/contact: five submissions per IP per ten
   minutes, a honeypot, the privacy consent required. Without a mail
   transport the request is logged (grep "\[hosting\]"). */
export const prerender = false;

const MAX_MESSAGE = 5_000;
const rateLimited = rateLimiter(5, 10 * 60_000);

export const POST: APIRoute = async (context) => {
  const { request } = context;
  const wrongType = notJson(request);
  if (wrongType) return wrongType;
  if (rateLimited(clientIp(request, () => context.clientAddress))) {
    console.warn("[contact] rate limited: more than 5 in 10 minutes from one address");
    return json({ ok: false, error: "rate_limited" }, 429);
  }
  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (str(body.website) !== "") {
    // A bot, or an autofill: answer ok, mail nothing, leave a trace.
    console.warn(`[contact] honeypot filled (${JSON.stringify(str(body.website, 80))}): taken for a bot, not mailed — ${str(body.name)} <${str(body.email)}>`);
    return json({ ok: true });
  }

  const name = str(body.name);
  const email = str(body.email);
  if (!name || !email || !isEmail(email)) return json({ ok: false, error: "validation" }, 422);
  if (!body.consent) return json({ ok: false, error: "consent" }, 422);

  const topic = str(body.topic) || "—";
  const domain = str(body.domain, 120);
  const lines = [
    `Nome: ${name}`,
    `Email: ${email}`,
    str(body.phone) ? `Telefono: ${str(body.phone)}` : null,
    domain ? `Dominio: ${domain}` : null,
    `Da dove partiamo: ${topic}`,
    str(body.page) ? `Pagina: ${str(body.page)}` : null,
    "Da: hosting.alpacode.it",
    "",
    str(body.message, MAX_MESSAGE) || "(nessun messaggio)",
  ].filter((l) => l !== null);

  const sent = await sendOrQueue({
    tag: "hosting",
    subject: `Hosting · ${topic}${domain ? ` · ${domain}` : ""} · ${name}`,
    text: lines.join("\n"),
    replyTo: email,
  });
  // "queued": the mail is down but the request is kept, and leaves later.
  if (sent === "failed") return json({ ok: false, error: "send_failed" }, 503);
  if (replyAllowed(email)) {
    void sendMail(
      autoReply({
        site: "hosting",
        lang: "it",
        name,
        email,
        about: domain ? `${topic} · ${domain}` : topic !== "—" ? topic : undefined,
        message: str(body.message, MAX_MESSAGE),
        book: CAL,
        origin: context.site?.origin ?? "https://hosting.alpacode.it",
      }),
    );
  }
  return json({ ok: true, delivered: sent === "sent" });
};
