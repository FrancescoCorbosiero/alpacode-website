/* ============================================================
   Alpacode Hosting's effects, with config.ts the site's settings for
   its engine. `effects` are built on every page; `lazy` ones are
   fetched only by pages that have their hook.
   The site's own moves, made for its pages (docs/motion-direction.md,
   «corpi rigidi, luce fluida»): rack (the plan's lines slide into a
   rack like units and their lights come on), move (the site travels
   from the old hosting to the new one, step by step). The hero's
   scene is CSS (above the fold); its address bar mirrors the domain
   you type (lib/domain.ts).
   ============================================================ */
import type { Effect, LazyEffect } from "@shared/engine/core/kit";
import * as reveal from "@shared/engine/effects/reveal";

export const effects: Effect[] = [reveal];

export const lazy: LazyEffect[] = [
  { hook: "[data-rack]", load: () => import("./effects/rack") },
  { hook: "[data-move]", load: () => import("./effects/move") },
];
