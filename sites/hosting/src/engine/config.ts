/* ============================================================
   Alpacode Hosting's half of the core: its own selectors. The core
   (shared/engine/core) and the shared effects are the engine; this
   file and registry.ts are the site's settings.
   ============================================================ */

export const config = {
  /** The page header: `.scrolled` past 8px, `.is-hidden` while reading downwards. */
  header: "[data-header]",
  /** While this matches, the header stays shown (the open mobile menu). */
  navOpen: "[data-nav][open]",
  /** Panes that keep native scrolling under the pointer. */
  scrollPanes: "[aria-modal='true']",
  /** What the CSS intro moves on first paint: effects leave it alone. */
  intro: "[data-intro], [data-hero]",
  /** The site's own selectors for a hook. */
  selectors: {
    "[data-reveal]": [".hs-head", ".hs-qa details"],
  } as Record<string, string[]>,
};
