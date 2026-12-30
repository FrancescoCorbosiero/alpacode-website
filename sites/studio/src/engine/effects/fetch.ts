/* ============================================================
   fetch — the dog runs across the field and what it reaches jumps home,
   on a pinned stage.
   Markup: data-scene="fetch" on a tall wrapper (--len), on the stage
   (stage.ts); the pieces [data-ft-item], in their place in the site,
   each with its loose face [data-ft-was]; the runner [data-ft-dog],
   whose svg parts [data-leg="a|b"], [data-tail], [data-ear] turn on
   data-o ("x y" in the svg); the reasons are the beats
   (components/trade/Fetch.astro).
   The pieces' own place in the layout is the end; where they lie on the
   field is measured from it (centre()), so a refresh mid-scene stays
   right. A piece's x runs even while its y eases: it flies in an arc.
   Without motion: the site complete, the dog standing.
   ============================================================ */
import { gsap } from "gsap";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { beats, centre, scrubbed } from "@shared/engine/effects/stage";

export const hook = '[data-scene="fetch"]';

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const TALL = "(min-height: 560px)"; // a screen tall enough to pin the field
const LIE = [0.2, 0.42, 0.64, 0.86]; // where the pieces lie, shares of the stage's width
const TILT = [-8, 6, -5, 9]; // degrees they lie at
const RUN = [0.04, 0.9]; // the share of the scene the run takes
const FLY = 0.13; // and a piece's jump
const STRIDES = 16; // swings of the legs in a run
const AT = [0.36, 0.66]; // where the reasons hand over

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    if (skipIntro(root) || inFirstView(root)) return;
    const stage = root.querySelector<HTMLElement>("[data-scene-stage]");
    const dog = root.querySelector<HTMLElement>("[data-ft-dog]");
    const ground = root.querySelector<HTMLElement>(".fx-ft-ground");
    const items = gsap.utils.toArray<HTMLElement>("[data-ft-item]", root);
    if (!stage || !dog || !ground || !items.length) return;

    kit.media.add(TALL, () => {
      const tl = scrubbed(kit, root);
      beats(tl, root, AT);
      const [from, to] = RUN;
      const span = to - from;
      // On a phone they're smaller, and every other one lies on the one before.
      const small = (): boolean => stage.clientWidth < 720;
      const size = (): number => (small() ? 0.66 : 0.86);
      const heap = (i: number, h: number): number => (small() && i % 2 ? h * size() * 0.72 : 0);
      // From off the left edge to off the right one.
      const start = (): number => -dog.offsetLeft - dog.offsetWidth;
      const end = (): number => stage.clientWidth - dog.offsetLeft;
      tl.fromTo(dog, { x: start }, { x: end, duration: span }, from);

      const swing = (sel: string, a: number, b: number, n: number): void => {
        dog.querySelectorAll<SVGElement>(sel).forEach((part) => {
          tl.fromTo(part, { rotation: a, svgOrigin: part.dataset.o }, { rotation: b, svgOrigin: part.dataset.o, duration: span / n, repeat: n - 1, yoyo: true, ease: "sine.inOut" }, from);
        });
      };
      swing('[data-leg="a"]', -32, 32, STRIDES);
      swing('[data-leg="b"]', 32, -32, STRIDES);
      swing("[data-tail]", -14, 20, STRIDES * 2);
      swing("[data-ear]", 4, 34, STRIDES);
      const svg = dog.querySelector("svg");
      if (svg) tl.fromTo(svg, { y: 0 }, { y: -12, duration: span / STRIDES / 2, repeat: STRIDES * 2 - 1, yoyo: true, ease: "sine.out" }, from);

      items.forEach((item, i) => {
        const lie = LIE[i % LIE.length];
        const was = item.querySelector<HTMLElement>("[data-ft-was]");
        // The moment the dog's nose is at its near side.
        const near = lie * stage.clientWidth - (item.offsetWidth * size()) / 2;
        const reach = from + span * (Math.max(near, 0) / (stage.clientWidth + dog.offsetWidth));
        tl.fromTo(item, { x: () => lie * stage.clientWidth - centre(item, stage).x }, { x: 0, duration: FLY, ease: "none" }, reach)
          .fromTo(
            item,
            { y: () => ground.offsetTop + 10 - (item.offsetHeight * size()) / 2 - heap(i, item.offsetHeight) - centre(item, stage).y, rotation: TILT[i % TILT.length], scale: size },
            { y: 0, rotation: 0, scale: 1, duration: FLY, ease: "back.out(1.5)" },
            reach,
          );
        if (was) tl.fromTo(was, { autoAlpha: 1 }, { autoAlpha: 0, duration: FLY * 0.02 }, reach + FLY * 0.5);
      });
      tl.set({}, {}, 1); // its times are shares of the scene
    });
  });
}
