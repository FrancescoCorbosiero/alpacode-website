/* ============================================================
   bloom — the stories run out one by one; the practice opens and stays.
   Markup: data-scene="bloom" on the stage (stage.ts); the pieces
   [data-ft-item] in their place in the site, each with the story it was
   [data-ft-was] (a circle: its ring is --left, what's left of its day);
   the flower behind, its petals [data-petal] with their angle data-a
   (components/trade/Scene.astro).
   The stories stand in a circle around the empty site and their rings
   run down; before one goes out it comes home. The flower opens a petal
   at a time meanwhile. Places are measured from layout. Without motion:
   the site complete, the flower open.
   ============================================================ */
import { gsap } from "gsap";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { beats, centre, scrubbed } from "@shared/engine/effects/stage";

export const hook = '[data-scene="bloom"]';

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const TALL = "(min-height: 560px)";
const AT = [0.36, 0.68]; // where the reasons hand over
const HOME = [0.16, 0.16]; // the first story home, and between two
const FLY = 0.13; // how long one takes

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    if (skipIntro(root) || inFirstView(root)) return;
    const site = root.querySelector<HTMLElement>("[data-ft-site]");
    const items = gsap.utils.toArray<HTMLElement>("[data-ft-item]", root);
    const petals = gsap.utils.toArray<SVGElement>("[data-petal]", root);
    if (!site || !items.length) return;
    kit.media.add(TALL, () => {
      const tl = scrubbed(kit, root);
      beats(tl, root, AT);
      petals.forEach((petal) => {
        const a = Number(petal.dataset.a);
        tl.fromTo(petal, { rotation: (a > 180 ? a - 360 : a) * 0.06, scale: 0.45, svgOrigin: "0 0" }, { rotation: a > 180 ? a - 360 : a, scale: 1, svgOrigin: "0 0", duration: 0.76, ease: "sine.inOut" }, 0.06);
      });
      items.forEach((item, i) => {
        const was = item.querySelector<HTMLElement>("[data-ft-was]");
        if (!was) return;
        // Out past the site's corners, one each.
        const out = () => (site.clientWidth < 500 ? 0.17 : 0.07); // a phone has no room beside it
        const x = () => site.clientWidth * (i % 2 ? 1 - out() : out()) - centre(item, site).x;
        const y = () => site.clientHeight * (i < 2 ? 0.1 : 0.9) - centre(item, site).y;
        const home = HOME[0] + HOME[1] * i;
        tl.fromTo(item, { x, y, "--face": 0 }, { x: 0, y: 0, "--face": 0, duration: FLY, ease: "sine.inOut" }, home)
          .fromTo(was, { "--left": 1 }, { "--left": 0.06, duration: home }, 0)
          .fromTo(was, { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.7, duration: FLY * 0.35, ease: "sine.in" }, home + FLY * 0.8)
          .fromTo(item, { "--face": 0 }, { "--face": 1, duration: FLY * 0.35, immediateRender: false }, home + FLY);
      });
      tl.set({}, {}, 1); // its times are shares of the scene
    });
  });
}
