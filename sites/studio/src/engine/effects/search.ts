/* ============================================================
   search — a search is made and answered: the query types itself, the
   usual results come up, then the reader's own drops in with a thud.
   Markup: data-search on the figure, with [data-search-q] (the query),
   [data-search-item] (the usual results) and [data-search-you]
   (components/Search.astro). Below the fold only, once, as it enters.
   Everything keeps its place in the layout, so nothing reflows; when
   it's done the stylesheet has it back (clearProps). Without motion:
   the finished page, as it's written.
   Sources: H src/lib/landing/scenes.ts, "found" (the house's old
   /offerta pages), rewritten for the studio.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";

gsap.registerPlugin(ScrollTrigger);

export const hook = "[data-search]";

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const PACE = 0.045; // s a letter of the query takes
const DROP = -64; // px yours falls from
const START = "top 72%"; // where the search counts as entering

export function init(kit: Kit): void {
  kit.query(hook).forEach((el) => {
    if (skipIntro(el) || inFirstView(el)) return;
    const q = el.querySelector<HTMLElement>("[data-search-q]");
    const items = el.querySelectorAll<HTMLElement>("[data-search-item]");
    const you = el.querySelector<HTMLElement>("[data-search-you]");
    if (!q || !you) return;
    const n = (q.textContent ?? "").trim().length || 1;
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: START, once: true } });
    tl.fromTo(q, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: n * PACE, ease: `steps(${n})`, clearProps: "clipPath" })
      .fromTo(items, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12, ease: "power2.out", clearProps: "opacity,visibility,transform" }, "+=0.15")
      .fromTo(
        you,
        { autoAlpha: 0, y: DROP, rotation: -4 },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.6, ease: "bounce.out", clearProps: "opacity,visibility,transform" },
        "+=0.2",
      );
  });
}
