/* The fee of Alpacode Hosting's plan, said on the hosting's own site
   (sites/hosting/src/data/plan.ts) and by the studio's crash course
   (the second year of the site made in it). Never on alpacode.it.
   No minimum term: the owner's decision, 29 December 2026. The price is
   the final one, and no page says anything about VAT (docs/status.md). */
export const HOSTING_FEE = { price: 24, per: "al mese", terms: "Disdici quando vuoi." } as const;
