/* ============================================================
   The booking (Cal.com's embed), fetched only when someone books:
   at the first click on a [data-cal-link] (BookCall, the mobile menu,
   the brief), or on the page whose content is the calendar itself
   ([data-cal-inline], /prenota). No other page talks to Cal.com, as
   the cookie policy says.
   The first click opens the calendar from here; from then on Cal's own
   script listens for the clicks. If it can't be fetched (a blocker, the
   network) the click goes to the booking page on Cal.com.
   ============================================================ */
import { CAL_EMBED_JS, CAL_LINK, CAL_NAMESPACE, CAL_ORIGIN } from "./calcom";
import { track } from "./track";

interface CalApi {
  (...args: unknown[]): void;
  q: unknown[];
}
interface CalGlobal extends CalApi {
  ns: Record<string, CalApi>;
  loaded?: boolean;
}
const w = window as unknown as { Cal?: CalGlobal };

let state: "idle" | "loading" | "ready" = "idle";

/** Cal's loader snippet: calls queue until embed.js takes them over. */
function stub(): CalGlobal {
  const push = (api: CalApi, args: unknown) => void api.q.push(args);
  const cal = function () {
    // Cal's embed reads the queue as `arguments` objects.
    // eslint-disable-next-line prefer-rest-params
    const args = arguments;
    if (args[0] === "init" && typeof args[1] === "string") {
      const api = function () {
        // eslint-disable-next-line prefer-rest-params
        push(api, arguments);
      } as unknown as CalApi;
      api.q = [];
      cal.ns[args[1]] = cal.ns[args[1]] ?? api;
      push(cal.ns[args[1]]!, args);
      push(cal, ["initNamespace", args[1]]);
      return;
    }
    push(cal, args);
  } as unknown as CalGlobal;
  cal.ns = {};
  cal.q = [];
  cal.loaded = true; // the script is added here, below
  return cal;
}

/** The calendar's API, its script on the way. `lost` runs if it never comes. */
function book(lost: () => void): CalApi {
  if (state !== "idle") return w.Cal!.ns[CAL_NAMESPACE]!;
  state = "loading";
  const cal = (w.Cal = stub());
  cal("init", CAL_NAMESPACE, { origin: CAL_ORIGIN });
  const api = cal.ns[CAL_NAMESPACE]!;
  api("ui", { hideEventTypeDetails: false, layout: "month_view" });
  api("on", { action: "bookingSuccessful", callback: () => track("booking_success") });
  const s = document.createElement("script");
  s.src = CAL_EMBED_JS;
  s.onload = () => (state = "ready");
  s.onerror = () => {
    state = "idle"; // the next click tries again
    delete w.Cal;
    s.remove();
    lost();
  };
  document.head.appendChild(s);
  return api;
}

document.addEventListener(
  "click",
  (e) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cal-link]") : null;
    if (!el) return;
    track("booking_open", { journey: el.dataset.journey || "unknown" });
    if (state === "ready") return; // Cal's own listener opens it
    e.preventDefault();
    if (state === "loading") return; // already on its way
    const link = el.dataset.calLink || CAL_LINK;
    let config: unknown = {};
    try {
      config = JSON.parse(el.dataset.calConfig ?? "{}");
    } catch {
      /* the defaults do */
    }
    book(() => (location.href = `${CAL_ORIGIN}/${link}`))("modal", { calLink: link, config });
  },
  true,
);

function inline(): void {
  const el = document.querySelector<HTMLElement>("[data-cal-inline]");
  if (!el || el.dataset.calMounted) return;
  el.dataset.calMounted = "1";
  const lost = () => {
    const p = document.querySelector<HTMLElement>("[data-cal-lost]");
    if (p) p.hidden = false;
  };
  book(lost)("inline", { elementOrSelector: "#cal-inline", calLink: CAL_LINK, config: { layout: "month_view" } });
}
document.addEventListener("astro:page-load", inline);
