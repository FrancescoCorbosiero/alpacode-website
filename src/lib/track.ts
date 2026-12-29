/* ============================================================
   The house's conversions, said once: `track("lead_sent", …)`.
   - Umami, when it runs (the visitor accepted the statistics: the
     script of Analytics.astro is inert until then);
   - the dataLayer and an `alpa:<name>` event on the document, for
     anything else that wants to listen.
   The events: contact_channel, brief_start, lead_sent, referral_link,
   booking_open, booking_success. Details are labels (which form, which
   page's campaign), never what the person wrote.
   ============================================================ */
interface TrackWindow {
  dataLayer?: unknown[];
  umami?: { track: (event: string, data?: Record<string, string>) => void };
}

export function track(name: string, detail: Record<string, string> = {}): void {
  const w = window as unknown as TrackWindow;
  try {
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event: name, ...detail });
    w.umami?.track(name, detail);
  } catch {
    /* no analytics: nothing to do */
  }
  document.dispatchEvent(new CustomEvent(`alpa:${name}`, { detail }));
  if (location.hostname === "localhost") console.debug("[track]", name, detail);
}
