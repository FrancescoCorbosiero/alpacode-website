import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { PLACE_IDS } from "./data/places";
import { WORK_KINDS } from "./data/work-kinds";

const localized = z.object({ it: z.string(), en: z.string() });

/** Site target audiences (+ a cross-cutting "insights" section) for the Blog page tabs. */
export const AUDIENCES = ["clients", "developers", "insights"] as const;
export type Audience = (typeof AUDIENCES)[number];

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      /** Lower = newer; controls list order. */
      order: z.number(),
      /** Display date as shown in the design, e.g. "05 — 2026". */
      date: localized,
      category: localized,
      title: localized,
      descriptor: localized,
      /** Which target audience this post is written for — drives the Blog tabs. */
      audience: z.enum(AUDIENCES).default("clients"),
      /** Optional cover image (drop file in src/assets/blog/, reference it from frontmatter). */
      cover: image().optional(),
      /** Alt text for the cover image. */
      coverAlt: localized.optional(),
      /** Author display name (defaults to "Alpacode" when omitted). */
      author: z.string().optional(),
    }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    /** The order of importance (tools/work/lavori.txt sets it). */
    order: z.number(),
    /** Left out while unknown: the pages skip it. */
    year: z.string().optional(),
    sector: localized,
    title: localized,
    descriptor: localized,
    tags: z.array(z.string()),
    /** What kind of work it is: the filters of /lavori. */
    kind: z.enum(WORK_KINDS),
    /** Where the client is (src/data/places.ts): the map of "Dove operiamo".
     *  Left out while unknown: the project is not on the map. */
    place: z.enum(PLACE_IDS).optional(),
    /** The live site. Only once the client is happy to have it linked. */
    url: z.string().url().optional(),
    /** The project's other live addresses (a B2B catalogue, a portal). */
    also: z.array(z.object({ label: localized, url: z.string().url() })).optional(),
    /** Still being written (a site we couldn't read yet): not shown. */
    draft: z.boolean().default(false),
    /** Told as a case on the home, in this order. Needs `case`. */
    featured: z.number().optional(),
    /** On a phone the home crops the site's phone screen: how far down the
     *  crop starts, in % (0, the top, by default). */
    phoneCrop: z.number().min(0).max(100).optional(),
    /** The case in short: the home's scene and the head of the case page.
     *  The long story is the entry's body (Markdown), written later. */
    case: z
      .object({
        problem: localized,
        solution: localized,
        before: z.object({ v: localized, d: localized }),
        after: z.object({ v: localized, d: localized }),
      })
      .optional(),
    /** A client quote, in the client's own words: this repo is public, so
     *  it's written here only once they said it. It shows with
     *  quoteConfirmed: true. */
    quote: localized.optional(),
    quoteAttr: z.string().optional(),
    quoteConfirmed: z.boolean().default(false),
  }),
});

export const collections = { blog, work };
