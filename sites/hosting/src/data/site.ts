/* ============================================================
   Alpacode Hosting — the facts, the navigation, the links.
   The company facts are the house's (shared/data/business.ts); this
   site adds its own name and where it leads. Links into the house go
   through `house()`, so its analytics know where the visitor came from.
   ============================================================ */
import { business } from "@shared/data/business";
import { COMPARTMENTS, doorTo } from "@shared/data/compartments";

export { business };

export const HOSTING = COMPARTMENTS.hosting;
export const HOUSE = COMPARTMENTS.house;

export const NAV = [
  { href: "/#piano", label: "Cosa comprende" },
  { href: "/#trasloco", label: "Trasloco" },
  { href: "/#domande", label: "Domande" },
] as const;

/** A page of the house (alpacode.it), tagged with where the door is. */
export const house = (path: string, where: string): string => doorTo("house", path, { site: "hosting", where });

/** A page of the studio (the sites made for a trade), tagged the same way. */
export const studio = (path: string, where: string): string => doorTo("studio", path, { site: "hosting", where });

/** WhatsApp, a way to write among the others (never the main button). */
export const wa = (text = "Ciao Alpacode, vorrei informazioni sull'hosting."): string =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

/** The booking link (cal.com), inlined at build. */
export const CAL = (import.meta.env.PUBLIC_CALCOM_LINK as string | undefined) || "https://cal.eu/alpacode/30min";
