/* ============================================================
   online — the home's hosting band: the panel goes online. Its
   address bar locks, then the plan's lines slide into place like
   server units and their lights come on one by one, the status last.
   «Corpi rigidi, luce fluida» (docs/motion-direction.md): the units
   stop dead, the light glows on.
   Markup: data-scene="online" on the panel (.hb-panel); inside,
   .hb-lock, .hb-unit (each with its .hb-led) and .hb-status.
   The CSS is the end state (every light on, styles/engine.css): under
   reduced motion the engine builds nothing and that's what stays. The
   motion layout switches on [data-scene-live], set here. Once, as the
   panel enters; below the fold only.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";

gsap.registerPlugin(ScrollTrigger);

export const hook = '[data-scene="online"]';

const STEP = 0.11; // s between two units

export function init(kit: Kit): void {
  kit.query(hook).forEach((panel) => {
    if (inFirstView(panel)) return;
    const units = [...panel.querySelectorAll<HTMLElement>(".hb-unit")];
    const lock = panel.querySelector<HTMLElement>(".hb-lock");
    const status = panel.querySelector<HTMLElement>(".hb-status");
    if (!units.length) return;
    panel.setAttribute("data-scene-live", "");
    kit.cleanup(() => {
      panel.removeAttribute("data-scene-live");
      [lock, status, ...units].forEach((el) => el?.classList.remove("is-on"));
    });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
    if (lock) tl.call(() => lock.classList.add("is-on"), [], 0.1);
    units.forEach((u, i) => {
      const at = 0.3 + i * STEP;
      tl.fromTo(u, { x: 56, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 }, at);
      tl.call(() => u.classList.add("is-on"), [], at + 0.32);
    });
    if (status) tl.call(() => status.classList.add("is-on"), [], 0.3 + units.length * STEP + 0.35);
    tl.progress(0);

    ScrollTrigger.create({ trigger: panel, start: "top 78%", once: true, onEnter: () => tl.play() });
  });
}
