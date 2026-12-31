/* ============================================================
   pane — a pane of glass catches the light: as it enters, a band of
   light crosses it once and the lettering etched on it is traced,
   then filled.
   Markup: data-pane on the pane (it clips its light: position
   relative, overflow hidden, in the site's CSS); the band is its
   [data-pane-glint] child (.pane-glint, pane.css); lettering to trace
   is SVG <text data-pane-trace> inside it (stroke and fill in the
   site's CSS).
   Below the fold only, once, as it enters: the band sweeps from the
   left edge to past the right; each lettering's outline is drawn
   (stroke-dash, all its glyphs at once), then its fill comes up.
   Reduced motion, no script: the lettering is drawn and filled, the
   band waits off the pane (pane.css).
   Sources: new (the house's facade: the panes of /chi-siamo and
   /contatti).
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";

gsap.registerPlugin(ScrollTrigger);

export const hook = "[data-pane]";

/* ---------- Settings: the site's voice ---------- */
const START = "top 80%"; // where a pane counts as entering
const SWEEP = 1.3; // s the band of light takes to cross
const TRACE = 1.4; // s the lettering's outline takes
const DASH = 1600; // user units: longer than any glyph's outline
const FILL = 0.6; // s the fill takes once traced

export function init(kit: Kit): void {
  kit.query(hook).forEach((pane) => {
    if (skipIntro(pane) || inFirstView(pane)) return;
    const glint = pane.querySelector<HTMLElement>("[data-pane-glint]");
    const traces = gsap.utils.toArray<SVGTextElement>(pane.querySelectorAll("[data-pane-trace]"));
    const tl = gsap.timeline({ paused: true });
    if (glint) tl.fromTo(glint, { xPercent: -100 }, { xPercent: 100, duration: SWEEP, ease: "power2.inOut" }, 0.15);
    traces.forEach((text) => {
      const fill = getComputedStyle(text).fillOpacity;
      gsap.set(text, { strokeDasharray: `${DASH} ${DASH}`, strokeDashoffset: DASH, fillOpacity: 0 });
      tl.to(text, { strokeDashoffset: 0, duration: TRACE, ease: "power2.inOut" }, 0).to(
        text,
        { fillOpacity: fill || 1, duration: FILL, ease: "power1.out", clearProps: "strokeDasharray,strokeDashoffset,fillOpacity" },
        TRACE - 0.2,
      );
    });
    ScrollTrigger.create({ trigger: pane, start: START, once: true, onEnter: () => void tl.play() });
  });
}
