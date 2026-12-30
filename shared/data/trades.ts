/* ============================================================
   The trades with a page of their own, one on each site, each with its
   copy and its SEO: on the house, /offerta/<slug>/, the bespoke site
   (src/data/campaigns.ts, IT and EN); on Alpacode Studio, /per/<slug>/,
   the ready-made one, a yearly service (sites/studio/src/data/trades.ts).
   ============================================================ */
export const TRADES = [
  { slug: "coach-consulenti", label: { it: "Coach, consulenti e formatori", en: "Coaches, consultants & trainers" } },
  { slug: "liberi-professionisti", label: { it: "Liberi professionisti", en: "Licensed professionals" } },
  { slug: "educatori-cinofili", label: { it: "Educatori e addestratori cinofili", en: "Dog trainers & educators" } },
  { slug: "olistica-yoga", label: { it: "Yoga, olistica e benessere", en: "Yoga, holistic & wellness" } },
] as const;

export type TradeSlug = (typeof TRADES)[number]["slug"];

/** The page on the studio, as doorTo takes it. */
export const tradePath = (slug: TradeSlug): string => `/per/${slug}/`;
