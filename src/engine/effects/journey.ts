/* ============================================================
   journey — a case study's ride: the client's customer goes from stop
   to stop on a pinned stage, each stop a phone screen, a car running
   the line below with its headlight on.
   Markup: data-scene="journey" on a tall wrapper (--len in screens),
   built on the stage (stage.ts); inside, the stops [data-journey-stop],
   each with its text [data-journey-text] and its phone
   [data-journey-screen]; the line [data-journey-line] with a
   [data-journey-node] per stop, evenly spaced.
   One timeline scrubbed over the wrapper, a unit per stop: the car
   drives to the next stop as the next screen slides up over the last
   and the texts hand over, then it waits there while it's read (--ride,
   0 → 1, on the wrapper: the CSS moves the car, the fill and the light
   from it). A node the car has reached is .is-reached; the stop on
   stage is .is-active. Laid out (no script, reduced motion) the stops
   stand side by side, each with its phone, and the line is hidden.
   Sources: new, for /lavori/<id>/ (CaseStory.astro).
   ============================================================ */
import { gsap } from "gsap";
import type { Kit } from "@shared/engine/core/kit";
import { scrubbed } from "@shared/engine/effects/stage";

export const hook = '[data-scene="journey"]';

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const DRIVE = 0.42; // share of a stop's scroll the car takes to reach the next
const SHIFT = 36; // px the texts travel as they hand over

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    const stops = gsap.utils.toArray<HTMLElement>("[data-journey-stop]", root);
    const nodes = gsap.utils.toArray<HTMLElement>("[data-journey-node]", root);
    const n = stops.length;
    if (n < 2) return;
    const part = (el: HTMLElement | undefined, sel: string) => el?.querySelector<HTMLElement>(sel) ?? null;
    const ride = { at: 0 };

    const show = (): void => {
      root.style.setProperty("--ride", ride.at.toFixed(4));
      const at = ride.at * (n - 1);
      stops.forEach((s, i) => s.classList.toggle("is-active", i === Math.round(at)));
      nodes.forEach((node, i) => node.classList.toggle("is-reached", at >= i - 0.02));
    };
    kit.cleanup(() => {
      root.style.removeProperty("--ride");
      stops.forEach((s) => s.classList.remove("is-active"));
      nodes.forEach((node) => node.classList.remove("is-reached"));
    });

    const tl = scrubbed(kit, root);
    tl.eventCallback("onUpdate", show);
    for (let k = 1; k < n; k++) {
      const t = k - DRIVE;
      const [prev, next] = [stops[k - 1], stops[k]];
      tl.fromTo(ride, { at: (k - 1) / (n - 1) }, { at: k / (n - 1), duration: DRIVE, ease: "power2.inOut", immediateRender: false }, t)
        .fromTo(
          part(prev, "[data-journey-text]"),
          { opacity: 1, y: 0 },
          { opacity: 0, y: -SHIFT, duration: 0.14, ease: "power1.in", immediateRender: false },
          t,
        )
        .fromTo(part(next, "[data-journey-text]"), { opacity: 0, y: SHIFT }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, t + 0.2)
        .fromTo(
          part(next, "[data-journey-screen] img"),
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: DRIVE - 0.08, ease: "power2.inOut" },
          t + 0.04,
        );
    }
    tl.set({}, {}, n);
    show();
  });
}
