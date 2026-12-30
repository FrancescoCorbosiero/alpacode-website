/* ============================================================
   throw — something travels the steps with the scroll.
   Markup: data-throw on the list, with how it goes ("bounce", "climb":
   a hop up each stair, "line": straight, "wave": over one, under the
   next), a [data-throw-mark] in each step, the
   ball [data-throw-ball] in the last one, where it rests
   (components/trade/Throw.astro). Side by side it flies the dashed arcs
   between the marks (half an ellipse: x even, y circular); in a column
   it drops from one to the next. Measured from layout, below the fold only. Without
   motion: at rest on the last step.
   ============================================================ */
import { gsap } from "gsap";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { centre } from "@shared/engine/effects/stage";

export const hook = "[data-throw]";

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const HIGH = 76; // px the ball rises: the arcs' height in styles/trade.css
const HOP = 34; // px over the higher stair (climb)
const START = "top 78%";
const END = "bottom 62%";

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    const ball = root.querySelector<HTMLElement>("[data-throw-ball]");
    const marks = gsap.utils.toArray<HTMLElement>("[data-throw-mark]", root);
    const last = marks[marks.length - 1];
    if (!ball || !last || marks.length < 2 || skipIntro(root) || inFirstView(root)) return;
    const dx = (m: HTMLElement) => () => centre(m, root).x - centre(last, root).x;
    const dy = (m: HTMLElement) => () => centre(m, root).y - centre(last, root).y;
    const how = root.dataset.throw;
    const side = (): boolean => Math.abs(dx(marks[0])()) > 4; // side by side, not in a column
    const high = (i: number): number => {
      if (!side() || how === "line") return 0;
      if (how === "climb") return HOP;
      return how === "wave" && i % 2 ? -HIGH : HIGH;
    };
    const roll = how === "bounce" ? 200 : 0; // degrees a ball turns between two steps
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: START, end: END, scrub: 0.6, invalidateOnRefresh: true } });
    marks.slice(1).forEach((mark, i) => {
      const prev = marks[i];
      const first = i === 0;
      const top = () => (side() ? Math.min(dy(prev)(), dy(mark)()) : (dy(prev)() + dy(mark)()) / 2) - high(i);
      tl.fromTo(ball, { x: dx(prev), rotation: roll * i }, { x: dx(mark), rotation: roll * (i + 1), duration: 1, immediateRender: first }, i)
        .fromTo(ball, { y: dy(prev) }, { y: top, duration: 0.5, ease: "circ.out", immediateRender: first }, i)
        .fromTo(ball, { y: top }, { y: dy(mark), duration: 0.5, ease: "circ.in", immediateRender: false }, i + 0.5)
        .fromTo(mark, { "--on": 0 }, { "--on": 1, duration: 0.12, immediateRender: true }, i + 1 - 0.06);
    });
  });
}
