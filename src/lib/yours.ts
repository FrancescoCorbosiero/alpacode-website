/* ============================================================
   What the visitor does with «Come e perché» (components/home/
   Pitch.astro, YourSite.astro): the name they write, the trade they
   pick, the three steps, the handle between the dated site and the new
   one. It works without the engine (reduced motion: the same states,
   with no movement between them). Whatever they touch stops the run the
   block does on its own (engine/effects/yours.ts, `ys:taken`).
   The name stays in the page: it goes only into the notes of the
   booking, if they open it.
   ============================================================ */
import type { YoursTrade } from "../data/yours";

export type Step = "search" | "site" | "clients";
type Trade = YoursTrade & { href: string };

/** Where the handle rests: the new site's words whole, the dated one beside
 *  (a phone's words are wider). */
export const rest = (): number => (matchMedia("(max-width: 700px)").matches ? 76 : 64);

/** The handle's place, in percent of the picture that is the new site. */
export function cut(root: HTMLElement, at: number): void {
  root.style.setProperty("--cut", `${at}%`);
  const range = root.querySelector<HTMLInputElement>("[data-ys-cut]");
  if (range) range.value = String(at);
}

export function go(root: HTMLElement, step: Step): void {
  root.dataset.step = step;
  root.querySelectorAll<HTMLElement>("[data-ys-go]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ysGo === step)));
  const range = root.querySelector<HTMLInputElement>("[data-ys-cut]");
  if (range) range.disabled = step !== "site";
}

const address = (name: string): string =>
  (name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "") || "sito") + ".it";

function wire(root: HTMLElement): void {
  if (root.dataset.wired) return;
  root.dataset.wired = "1";
  const trades = JSON.parse(root.dataset.trades ?? "[]") as Trade[];
  const input = root.querySelector<HTMLInputElement>("[data-ys-name]");
  const range = root.querySelector<HTMLInputElement>("[data-ys-cut]");
  const book = root.querySelector<HTMLElement>("[data-cal-config]");
  const base = book?.dataset.calConfig ?? "{}";
  const say = (key: string, text: string): void => root.querySelectorAll(`[data-ys="${key}"]`).forEach((el) => (el.textContent = text));
  const taken = (): void => void root.dispatchEvent(new CustomEvent("ys:taken"));

  const name = (): void => {
    const own = input?.value.trim() ?? "";
    const shown = own || root.dataset.name || "";
    say("name", shown);
    say("url", address(shown));
    say("initial", shown.charAt(0).toUpperCase());
    if (book) book.dataset.calConfig = own ? JSON.stringify({ ...JSON.parse(base), notes: own }) : base;
  };
  const trade = (slug: string): void => {
    const t = trades.find((x) => x.slug === slug);
    if (!t) return;
    root.dataset.trade = slug;
    (["query", "kicker", "title", "sub", "act", "from", "ask", "link"] as const).forEach((k) => say(k, t[k]));
    root.querySelector<HTMLAnchorElement>("[data-ys-link]")!.href = t.href;
    root.querySelectorAll<HTMLElement>("[data-ys-trade]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ysTrade === slug)));
  };

  root.querySelectorAll<HTMLElement>("[data-ys-go]").forEach((b) =>
    b.addEventListener("click", () => {
      taken();
      const step = b.dataset.ysGo as Step;
      if (step === "site") cut(root, rest());
      go(root, step);
    }),
  );
  root.querySelectorAll<HTMLElement>("[data-ys-trade]").forEach((b) =>
    b.addEventListener("click", () => {
      taken();
      trade(b.dataset.ysTrade!);
    }),
  );
  input?.addEventListener("focus", () => {
    taken();
    // The name lands on the finished site, unless they're on Google's page.
    if (root.dataset.step === "site") go(root, "clients");
  });
  input?.addEventListener("input", name);
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") input.blur();
  });
  range?.addEventListener("input", () => {
    taken();
    root.setAttribute("data-dragging", "");
    root.style.setProperty("--cut", `${range.value}%`);
  });
  const drop = (): void => root.removeAttribute("data-dragging");
  range?.addEventListener("change", drop);
  range?.addEventListener("pointerdown", taken);
  go(root, root.dataset.step as Step);
  name(); // a name the browser kept on reload
}

const init = (): void => document.querySelectorAll<HTMLElement>("[data-yours]").forEach(wire);
document.addEventListener("astro:page-load", init);
