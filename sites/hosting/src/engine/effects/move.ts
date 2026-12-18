/* ============================================================
   move — the move to Alpacode Hosting: the site (its domain on a
   block) travels along the line from the old hosting to the new one
   with the scroll, and each step lights up as it passes; the new end
   comes on at the end.
   Markup: data-move on the section's stage; inside, .hs-move-line
   (with .hs-move-fill and .hs-move-pack), .hs-move-end.is-new and the
   steps [data-step]. Lights are a CSS variable, --on (0 off, 1 on):
   the CSS default is 1, the end state, which is what reduced motion
   (nothing built) shows. Scrubbed, not pinned: fromTo throughout.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";

gsap.registerPlugin(ScrollTrigger);

export const hook = "[data-move]";

export function init(kit: Kit): void {
  kit.query(hook).forEach((stage) => {
    if (inFirstView(stage)) return;
    const line = stage.querySelector<HTMLElement>(".hs-move-line");
    const fill = stage.querySelector<HTMLElement>(".hs-move-fill");
    const pack = stage.querySelector<HTMLElement>(".hs-move-pack");
    const end = stage.querySelector<HTMLElement>(".hs-move-end.is-new");
    const steps = [...stage.querySelectorAll<HTMLElement>("[data-step]")];
    if (!line || !pack) return;
    stage.setAttribute("data-scene-live", "");
    kit.cleanup(() => stage.removeAttribute("data-scene-live"));

    const travel = () => Math.max(0, line.clientWidth - pack.offsetWidth);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: stage,
        start: "top 75%",
        end: "bottom 50%",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    tl.fromTo(pack, { x: 0 }, { x: travel, duration: 1 }, 0);
    if (fill) tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
    steps.forEach((s, i) => {
      tl.fromTo(s, { "--on": 0 }, { "--on": 1, duration: 0.16 }, 0.08 + (i * 0.84) / steps.length);
    });
    if (end) tl.fromTo(end, { "--on": 0 }, { "--on": 1, duration: 0.1 }, 0.9);
  });
}
