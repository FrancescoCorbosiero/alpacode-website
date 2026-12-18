/* ============================================================
   rack — the plan's lines slide into a rack like server units and
   their lights come on, one by one; the fee lands last.
   Markup: data-rack on the rack; inside, .hs-unit (each with its
   .hs-led) and .hs-rack-total. A rigid body (the unit stops dead, no
   bounce) and a fluid light (the LED glows on): «corpi rigidi, luce
   fluida» (docs/motion-direction.md). Plays once, as the rack enters.
   The CSS is the end state (every light on): under reduced motion the
   engine builds nothing and that's what stays. The motion layout
   switches on [data-scene-live], set here.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";

gsap.registerPlugin(ScrollTrigger);

export const hook = "[data-rack]";

export function init(kit: Kit): void {
  kit.query(hook).forEach((rack) => {
    if (inFirstView(rack)) return;
    const units = [...rack.querySelectorAll<HTMLElement>(".hs-unit")];
    const total = rack.querySelector<HTMLElement>(".hs-rack-total");
    const scan = rack.querySelector<HTMLElement>(".hs-rack-scan");
    if (!units.length) return;
    rack.setAttribute("data-scene-live", "");
    kit.cleanup(() => {
      rack.removeAttribute("data-scene-live");
      units.forEach((u) => u.classList.remove("is-on"));
    });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "power4.out" },
    });
    units.forEach((u, i) => {
      const at = i * 0.13;
      tl.fromTo(u, { x: 72, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 }, at);
      tl.call(() => u.classList.add("is-on"), [], at + 0.36);
    });
    if (scan) {
      tl.fromTo(scan, { yPercent: 0, opacity: 1 }, { yPercent: 100, opacity: 0, duration: units.length * 0.13 + 0.4, ease: "none" }, 0);
    }
    if (total) tl.fromTo(total, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, units.length * 0.13 + 0.15);
    tl.progress(0); // the start state, before the rack is reached

    ScrollTrigger.create({
      trigger: rack,
      start: "top 78%",
      once: true,
      onEnter: () => tl.play(),
    });
  });
}
