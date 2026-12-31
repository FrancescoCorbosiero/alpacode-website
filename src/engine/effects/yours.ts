/* ============================================================
   yours — the home's main block plays its pitch once: the search is
   typed, the result is clicked, the dated site opens and the new one is
   drawn across it, the first request arrives, a light crosses the
   button. Then it stays there, the visitor's to play with.
   Markup: [data-yours] (components/home/Pitch.astro) with its stage
   [data-ys-stage]; the states are the CSS's on [data-step] and --cut
   (styles/yours.css), set through lib/yours.ts; .is-typing, .is-pointing
   and .is-lit are this run's own.
   Once, as the stage enters, below the fold only; it waits while the
   stage is off screen; a touch (`ys:taken`) ends it where it stands.
   Under reduced motion the engine builds nothing: the finished picture.
   ============================================================ */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inFirstView } from "@shared/engine/core/guards";
import type { Kit } from "@shared/engine/core/kit";
import { cut, go, rest } from "../../lib/yours";

gsap.registerPlugin(ScrollTrigger);

export const hook = "[data-yours]";

export function init(kit: Kit): void {
  kit.query(hook).forEach((root) => {
    const stage = root.querySelector<HTMLElement>("[data-ys-stage]");
    if (!stage || inFirstView(stage)) return;
    const own = ["is-typing", "is-pointing", "is-lit"];
    const clear = (): void => root.classList.remove(...own);

    go(root, "search");
    cut(root, 4);
    root.classList.add("is-typing");

    const tl = gsap.timeline({ paused: true });
    tl.call(() => root.classList.remove("is-typing"), [], 0.35)
      .call(() => root.classList.add("is-pointing"), [], 1.9)
      .call(() => (root.classList.remove("is-pointing"), go(root, "site")), [], 3.1)
      .call(() => cut(root, rest()), [], 4.7)
      .call(() => go(root, "clients"), [], 7.6)
      .call(() => root.classList.add("is-lit"), [], 8.7)
      .call(clear, [], 10.2);

    const st = ScrollTrigger.create({
      trigger: stage,
      start: "top 72%",
      end: "bottom 10%",
      onToggle: (self) => {
        if (tl.progress() < 1) tl.paused(!self.isActive);
      },
    });
    const stop = (): void => {
      tl.kill();
      st.kill();
      clear();
    };
    root.addEventListener("ys:taken", stop, { once: true });
    kit.cleanup(() => {
      root.removeEventListener("ys:taken", stop);
      stop();
      if (root.isConnected) go(root, "clients");
    });
  });
}
