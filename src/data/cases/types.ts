/* ============================================================
   A case study: the long story of a project's page (/lavori/<id>/).
   One file per project (src/data/cases/<id>.ts), registered in
   index.ts under its work entry's id; CaseStory.astro lays it out. A
   project without one keeps the short case of its entry.
   The story is short; the page is about the strong point and what makes
   the site convert. What goes in: what the client's site shows, and
   what the owner says changed. `counts` are things counted on the site
   itself; a result (orders, hours, clients) goes in only when the owner
   gave it. This repo is public: no client's private data, ever.
   ============================================================ */
import type { ImageMetadata } from "astro";
import type { Lang } from "../../i18n/types";

export type L10n = Record<Lang, string>;

export interface CaseShot {
  src: ImageMetadata;
  alt: L10n;
  /** The address in the frame, when it isn't the project's main site. */
  host?: string;
}

/** The client's site recorded live, a few seconds without sound:
 *  public/media/cases/<name>.mp4 (1200×750) and its poster, .webp. */
export interface CaseClip {
  name: string;
  alt: L10n;
  host?: string;
}

/** The client's own colours on the stage and the arrival, and what runs
 *  the journey's line (styles/cases.css, `.cst--<theme>`). */
export type CaseTheme = "car" | "pallet" | "float" | "sheet" | "brush" | "box";

export interface CaseStoryData {
  theme: CaseTheme;
  /** The statement the page opens on: the visitor's problem, in a breath. */
  opening: L10n;
  /** Where it started and what's there now, in two or three lines. */
  before: { title: L10n; text: L10n };
  /** The heart of the page: the site's strong point (the owner names it),
   *  the site at work in a short clip, and what makes it convert: each
   *  thing built, and what it's for. `gain` is the reason it's there,
   *  never a measure nobody took. */
  strength: { title: L10n; text: L10n; clip: CaseClip; points: { name: L10n; what: L10n; gain: L10n }[] };
  /** The pinned scene: the client's customer, stop by stop (phone screens). */
  journey: {
    title: L10n;
    lede: L10n;
    stops: { name: L10n; title: L10n; text: L10n; shot: CaseShot }[];
  };
  /** The same page for different visitors: three phones side by side. */
  trio?: { title: L10n; text: L10n; searches: string[]; shots: (CaseShot & { label: string })[] };
  /** Pieces worth a closer look (desktop screens). */
  details: ({ title: L10n; text: L10n } & ({ shot: CaseShot; clip?: never } | { clip: CaseClip; shot?: never }))[];
  counts: { n: number; label: L10n }[];
  /** The data sheet under the counts: how it's built. */
  specs: { k: L10n; v: L10n }[];
  /** `from` only when the owner said what was there before. */
  after: { from?: L10n; to: L10n; text: L10n };
  /** What it means for the reader, with the service page it leads to. */
  lesson: { title: L10n; text: L10n; link: L10n; href: string };
}
