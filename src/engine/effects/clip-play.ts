/* ============================================================
   clip-play — a short recording plays once as it comes on screen.
   Markup: data-clip-play on the view, a muted <video controls
   preload="none"> with its poster inside, and a hidden <button> that
   plays it again.
   The effect takes the native controls away and plays the clip from its
   start the first time most of it is on screen; off screen it pauses,
   back on screen it goes on. At its end the button shows. If the browser
   refuses to play, the controls come back. Laid out (no script, reduced
   motion) the poster stands with the browser's controls.
   Sources: new, for /lavori/<id>/ (CaseClip.astro).
   ============================================================ */
import type { Kit } from "@shared/engine/core/kit";

export const hook = "[data-clip-play]";

/* ---------- Settings: the site's voice, tuned when copying ---------- */
const SEEN = 0.55; // share of the clip on screen before it starts

export function init(kit: Kit): void {
  kit.query(hook).forEach((view) => {
    const video = view.querySelector("video");
    const again = view.querySelector("button");
    if (!video || !again) return;
    let done = false;
    const play = (): void => {
      video.play().catch((e: unknown) => {
        // Paused before it could start (off screen): not a refusal.
        if ((e as DOMException).name !== "AbortError") video.controls = true;
      });
    };
    video.controls = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (done) return;
        if (e.isIntersecting) play();
        else video.pause();
      },
      { threshold: SEEN },
    );
    io.observe(video);
    kit.on(video, "ended", () => {
      done = true;
      again.hidden = false;
    });
    kit.on(again, "click", () => {
      done = false;
      again.hidden = true;
      video.currentTime = 0;
      play();
    });
    kit.cleanup(() => {
      io.disconnect();
      video.pause();
      video.controls = true;
      again.hidden = true;
    });
  });
}
