/* ============================================================
   list — a card like all the others leaves the list and becomes a site.
   Markup: data-scene="list" on the stage (stage.ts); the list
   [data-list] of nine cards [data-list-card] behind the site
   [data-ft-site], which has the list's proportions, so at a third of its
   size it is one of them; over the site the card's face [data-ft-was];
   its rows [data-list-row] and the stamp [data-list-stamp]
   (components/trade/Scene.astro).
   The site grows out of its card (measured from layout), its rows come
   in, the stamp lands with the second reason, the last row (the
   request) with the third. Without motion: the site, complete, in front
   of the list.
   ============================================================ */
import { gsap } from "gsap";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { beats, centre, scrubbed } from "@shared/engine/effects/stage";

export const hook = '[data-scene="list"]';

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const TALL = "(min-height: 560px)";
const AT = [0.42, 0.7]; // where the reasons hand over
const YOU = 5; // which of the nine is yours
const LEAVE = [0.1, 0.16]; // when it leaves the list, and how long it takes

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    if (skipIntro(root) || inFirstView(root)) return;
    const site = root.querySelector<HTMLElement>("[data-ft-site]");
    const was = root.querySelector<HTMLElement>("[data-ft-was]");
    const stamp = root.querySelector<HTMLElement>("[data-list-stamp]");
    const cards = gsap.utils.toArray<HTMLElement>("[data-list-card]", root);
    const rows = gsap.utils.toArray<HTMLElement>("[data-list-row]", root);
    const you = cards[YOU];
    const box = site?.parentElement;
    if (!site || !was || !you || !box) return;
    kit.media.add(TALL, () => {
      const tl = scrubbed(kit, root);
      beats(tl, root, AT);
      const [at, long] = LEAVE;
      const from = {
        x: () => centre(you, box).x - centre(site, box).x,
        y: () => centre(you, box).y - centre(site, box).y,
        scale: () => you.offsetWidth / site.offsetWidth,
      };
      tl.fromTo(site, { ...from, rotation: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: long, ease: "back.inOut(1.1)" }, at)
        .fromTo(was, { autoAlpha: 1 }, { autoAlpha: 0, duration: long * 0.1 }, at + long * 0.45)
        .fromTo(cards.filter((c) => c !== you), { opacity: 1 }, { opacity: 0.45, duration: long }, at)
        .set(you, { autoAlpha: 0 }, 0);
      const last = rows.pop();
      tl.fromTo(rows, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.05, stagger: 0.03, ease: "power2.out" }, at + long * 0.9);
      if (stamp) tl.fromTo(stamp, { autoAlpha: 0, scale: 2.6, rotation: 10 }, { autoAlpha: 1, scale: 1, rotation: -8, duration: 0.05, ease: "power3.in" }, AT[0] + 0.05);
      if (last) tl.fromTo(last, { autoAlpha: 0, y: -60 }, { autoAlpha: 1, y: 0, duration: 0.09, ease: "bounce.out" }, AT[1] + 0.05);
      tl.set({}, {}, 1); // its times are shares of the scene
    });
  });
}
