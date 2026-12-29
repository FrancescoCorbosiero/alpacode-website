import { memo, useEffect, useState, type FormEvent } from "react";
import type { Lang } from "../../i18n/types";
import FormError from "./FormError";
import { track } from "../../lib/track";

export interface PartnerFormLabels {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  profession: string;
  /** Options for the profession select; the first is the default. */
  professions: string[];
  zone: string;
  zonePlaceholder: string;
  message: string;
  messagePlaceholder: string;
  send: string;
  consent: string;
  /** Optional second required checkbox — an explicit acknowledgement the
   *  sender must tick (e.g. "this is not a job application"). */
  ack?: string;
  confirm: string;
  /** "{email}" renders as a mailto link (FormError). */
  error: string;
}

interface Props {
  lang: Lang;
  labels: PartnerFormLabels;
  /** Lead attribution — which page/program this application comes from. */
  campaign?: string;
  /** Subject line context for the notification email. */
  topic?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

// memo: lets @astrojs/react's renderer probe short-circuit (see CmdK.tsx).
function PartnerForm({ lang, labels, campaign = "partner-landing", topic = "Partnership" }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [profession, setProfession] = useState(labels.professions[0] ?? "");

  // Earlier versions persisted a ?sent=1 flag in the URL, which made shared
  // or reloaded links show a false "message sent" confirmation. Strip it.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has("sent")) {
      url.searchParams.delete("sent");
      window.history.replaceState({}, "", url);
    }
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    // The contact API has no zone field — fold it into the message body.
    const zone = (data.zone ?? "").trim();
    const message = [zone ? `${labels.zone}: ${zone}` : null, (data.message ?? "").trim() || null]
      .filter(Boolean)
      .join("\n\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          website: data.website,
          consent: data.consent,
          message,
          lang,
          // Lead routing / attribution — surfaced in the notification email.
          campaign,
          audience: data.profession,
          topic,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      track("lead_sent", { form: campaign });
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="contact-form campaign-form" onSubmit={onSubmit}>
      {/* The honeypot: bots fill it, people never see it. Not rendered at
          all (display: none), so no autofill or password manager writes in
          it: one that did would make a real lead look like a bot's. */}
      <div hidden style={{ display: "none" }} aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore />
      </div>

      <div className="field">
        <label htmlFor="pf-name">{labels.name}</label>
        <input id="pf-name" name="name" required placeholder={labels.namePlaceholder} />
      </div>
      <div className="field">
        <label htmlFor="pf-email">{labels.email}</label>
        <input id="pf-email" name="email" type="email" required placeholder={labels.emailPlaceholder} />
      </div>
      <div className="field">
        <label htmlFor="pf-profession">{labels.profession}</label>
        <select
          id="pf-profession"
          name="profession"
          required
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        >
          {labels.professions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="pf-zone">{labels.zone}</label>
        <input id="pf-zone" name="zone" placeholder={labels.zonePlaceholder} />
      </div>
      <div className="field">
        <label htmlFor="pf-phone">{labels.phone}</label>
        <input id="pf-phone" name="phone" type="tel" placeholder={labels.phonePlaceholder} />
      </div>
      <div className="field">
        <label htmlFor="pf-message">{labels.message}</label>
        <textarea id="pf-message" name="message" rows={3} placeholder={labels.messagePlaceholder} />
      </div>

      {labels.ack && (
        <div className="contact-consent contact-consent--ack">
          <input type="checkbox" required id="pf-ack" name="ack" />
          <label htmlFor="pf-ack">{labels.ack}</label>
        </div>
      )}
      <div className="contact-consent">
        <input type="checkbox" required id="pf-consent" name="consent" />
        <label htmlFor="pf-consent">{labels.consent}</label>
      </div>

      <div className="contact-submit">
        <button className="btn btn-blue" type="submit" disabled={status === "sending"}>
          {labels.send} <span className="arrow">→</span>
        </button>
        <span role="status" aria-live="polite">
          {status === "sent" && <span className="contact-confirm">{labels.confirm}</span>}
          {status === "error" && <FormError text={labels.error} />}
        </span>
      </div>
    </form>
  );
}

export default memo(PartnerForm);
