/* ============================================================
   The site made for a trade: one page each on Alpacode Studio,
   studio.alpacode.it/per/<slug>/ (copy: sites/studio/src/data/trades.ts).
   Shared because the house points at them: its footer, its FAQ, and the
   redirects from the old addresses (/offerta/<slug>), which ads and
   search results still use.
   ============================================================ */
export const TRADES = [
  { slug: "coach-consulenti", label: { it: "Coach, consulenti e formatori", en: "Coaches, consultants & trainers" } },
  { slug: "liberi-professionisti", label: { it: "Liberi professionisti", en: "Licensed professionals" } },
  { slug: "educatori-cinofili", label: { it: "Educatori e addestratori cinofili", en: "Dog trainers & educators" } },
  { slug: "olistica-yoga", label: { it: "Yoga, olistica e benessere", en: "Yoga, holistic & wellness" } },
] as const;

export type TradeSlug = (typeof TRADES)[number]["slug"];

export const isTrade = (slug: string | undefined): slug is TradeSlug => TRADES.some((t) => t.slug === slug);

/** The page on the studio, as doorTo takes it. */
export const tradePath = (slug: TradeSlug): string => `/per/${slug}/`;
