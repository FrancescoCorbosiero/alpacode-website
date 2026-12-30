/* ============================================================
   agenda — the messages to find an hour, then the hours booked.
   Markup: data-scene="agenda" on the stage (stage.ts); the hours
   [data-ft-item], in their place in the agenda, each with the message it
   was [data-ft-was]; the site [data-ft-site]; the clients' stories
   [data-ag-story] (components/trade/Scene.astro).
   The messages pile up as a chat over the empty agenda, left and right
   in turn; then each one turns into its hour. The hours' place in the
   layout is the end; the chat is measured from it (centre()). Without
   motion: the agenda, booked.
   ============================================================ */
import { gsap } from "gsap";
import { inFirstView, skipIntro } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { beats, centre, scrubbed } from "@shared/engine/effects/stage";

export const hook = '[data-scene="agenda"]';

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const TALL = "(min-height: 560px)";
const AT = [0.36, 0.72]; // where the reasons hand over
const CHAT = [0.02, 0.09]; // the first message, and between two
const BOOK = [0.4, 0.07]; // the first hour booked, and between two

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    if (skipIntro(root) || inFirstView(root)) return;
    const site = root.querySelector<HTMLElement>("[data-ft-site]");
    const story = root.querySelector<HTMLElement>("[data-ag-story]");
    const items = gsap.utils.toArray<HTMLElement>("[data-ft-item]", root);
    if (!site || !items.length) return;
    kit.media.add(TALL, () => {
      const tl = scrubbed(kit, root);
      beats(tl, root, AT);
      items.forEach((item, i) => {
        const was = item.querySelector<HTMLElement>("[data-ft-was]");
        if (!was) return;
        const x = () => site.clientWidth * (i % 2 ? 0.66 : 0.34) - centre(item, site).x;
        const y = () => (site.clientHeight * (i + 0.7)) / (items.length + 0.4) - centre(item, site).y;
        const [say, book] = [CHAT[0] + CHAT[1] * i, BOOK[0] + BOOK[1] * i];
        tl.fromTo(item, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.05, ease: "back.out(1.8)" }, say)
          .fromTo(item, { x, y, rotation: i % 2 ? 2 : -2 }, { x: 0, y: 0, rotation: 0, duration: 0.1, ease: "back.inOut(1.2)" }, book)
          .fromTo(was, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.005 }, book + 0.05);
      });
      if (story) tl.fromTo(story, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: "back.out(1.4)" }, AT[1]);
      tl.set({}, {}, 1); // its times are shares of the scene
    });
  });
}
