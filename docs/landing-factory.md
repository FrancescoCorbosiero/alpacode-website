# Landing factory — how to mint a new landing page

Every campaign page is built on one kit — the landing kit, `.lnd`:
blueprint and paper plates, the studio's pen on the copy, scenes that
move with the scroll. There are three tracks. Pick the cheapest one that
fits. The service pages of the house are built on it too (see «A service
page» below).

| Track | When | Cost | Examples |
| --- | --- | --- | --- |
| **A — A site for a trade** | Selling the site as a yearly service to a new trade | 2 data entries + 1 card, ~15 min | studio.alpacode.it `/per/educatori-cinofili`, `/per/olistica-yoga` |
| **B — Bespoke** | A different pitch (product, program, formula) | data file + view + CSS block + 2 pages + OG card, half a day | `/social-media-manager`, `/partner`, `/per-chi-fa-siti/*` |
| **C — A studio page** | The marketing compartment: a service, a package, a product bought on the site | data entries in `sites/studio/src/data/` + 1 card, under an hour | studio.alpacode.it `/servizi`, `/pacchetti`, `/prodotti/*` |

Track B is alpacode.it, the house's voice: formal, never the
aggressive register. Tracks A and C are Alpacode Studio (the ready-made
offers moved there on 29 December 2026), its own site
(`sites/studio/`): the young register, the worry named and turned
around, products bought on the site — on its own subdomain on purpose
(`docs/marketing-map.md`).

Track B ships IT + EN, SEO meta with FAQPage + BreadcrumbList
JSON-LD, a lead form wired to `/api/contact` with per-landing
attribution, and the same motion; the house's full header and footer
(the landings are pages of the house, not a separate funnel). No new
framework code is needed.

---

## Audiences first

The marketing pages come in groups, one per kind of reader. The
registry is `src/data/audiences.ts`:

| Group | Who | Pages |
| --- | --- | --- |
| `attivita` | have a trade and want a site designed around them | `/offerta/*` |
| `professionisti` | work with clients and would bring them digital work | `/partner`, `/social-media-manager`, `/collabora-con-noi` |
| `segnalatori` | know someone who needs it | `/voucher`, `/voucher/nuova-attivita` |
| `chi-fa-siti` | build sites for clients (developers, web designers) | `/per-chi-fa-siti`, `/hosting`, `/ai` |

- **Every landing is one entry in `LANDINGS`**: slug, group, the line
  other pages use to point at it, its accent. The "other doors"
  (`Portals.astro`, via `portals([...slugs], lang)`) and the footer
  read it.
- **A new group gets an audience-first path**: a hub at its root
  (`/per-chi-fa-siti/`: the doors, a band, the shared formula) and one
  page per pitch under it. Pages that already exist keep their URLs —
  ads point at them.
- **One reader, two profiles?** Use the profile switch, not two pages:
  `ProfileSwitch.astro` + `[data-for="dev|designer"]` copy, remembered
  across the group (`alpacode_profile`), preset by `?per=designer` so an
  ad can aim at one of them (`lib/landing/profile.ts`).

## The kit

- **Styles** — `src/styles/landing.css`, imported by the views only
  (other pages don't carry it). The root is `.lnd`, each landing adds
  `.lnd--<name>` with its accent:
  - `--ac` fills, marks, the pen · `--ac-ink` the accent as text on
    paper (≥ 4.5:1) · `--ac-on` text on an accent fill · `--ac-soft`
    the highlighter band.
  - Plates: `.lnd-plate` (paper), `--print` (blueprint), `--ink`,
    `--paper-2`; `.lnd-grid-bg` (drafting grid), `.lnd-crop` (crop
    marks). Type: `.lnd-display`, `.lnd-title` (`--md`), `.lnd-sub`,
    `.lnd-lede`, `.lnd-body`, `.lnd-hand` (`--kicker`) for the margin
    notes.
  - Accents: the house's blue for every landing (on the blueprint,
    `#8fb0f5`): the landings speak as the house. The colours per door
    belong to the studio (`sites/studio/src/data/pages.ts`). The
    product pages (Hive, Pro Kit) keep their own.
- **Components** — `src/components/landing/`:
  - `Mark` (`kind`: highlight, underline, strike, circle, box) — the pen
    on a word; `Hand` (`arrow`, `kicker`) — a note in the margin;
    `Lines` — a title split on `\n`.
  - `Formula` — the three-step ladder (each tier carries the one
    below, the one that suits the reader marked by hand; a tier's
    button ticks it in the form). Copy in `data/landing/*`.
  - `Objections` (`variant`: list or chat), `LeadForm` (see below),
    `Portals`, `ProfileSwitch`.
  - The views: `OfferLanding` (Track A), `SmmLanding`, `PartnerLanding`,
    `HostingLanding`, `AiLanding`, `BuildersHub`, `ServiceLanding` (the
    service pages, with their `machines/`).
- **Scripts** — `src/lib/landing/`: `lead.ts` (the form), `formula.ts`,
  `profile.ts`, `offer.ts` (the proposal's tabs),
  `calc.ts`, `makeof.ts`, `mirror.ts`, `schema.ts`
  (`landingJsonLd({ lang, site, crumbs, faq })`), `scenes.ts`,
  `machines.ts` (the service pages' machines and pen fixes).
- **The lead form** posts `{ campaign, audience, topic, offer,
  details[] }` with the person's fields to `/api/contact`. `choices`
  become the offer; `extra` and `profile` arrive as labelled details;
  `id` sets the anchor (`#parliamone` by default; `/partner` keeps
  `#candidatura`, which its old links use). Its honeypot (`website`) is
  never rendered (`hidden`, `display: none`): kept off screen, an
  autofill could fill it, and a real lead read as a bot's. A filled honeypot
  answers ok, mails nothing and logs `[contact] honeypot filled`; past
  the limit (five sends in ten minutes from one connection) the form
  says so (`busy`) and the log says `rate limited`.

## Motion: scenes

- **Above the fold it's CSS** — `[data-intro]` with `--i`, the
  display's lines, the hero's marks. The first paint never waits on
  JavaScript.
- **Below the fold it's a scene** — `data-scene="<name>"` runs the
  function of that name in `SCENES` (`lib/landing/scenes.ts`: an effect
  of the engine, `hook` + `init(kit)`, that `src/engine/registry.ts`
  fetches only on pages with a `.lnd [data-scene]`; it is built inside
  the page's `gsap.context()` and reverted on navigation). Two kinds:
  - *Pinned*, on the engine's `stage`
    (`src/engine/effects/stage.ts`):
    `<section class="lnd-scene" data-scene="x" style="--len:3">` with a
    `<div class="lnd-stage" data-scene-stage>` inside, its text in
    `[data-scene-beats]` > `[data-scene-beat]`s and a
    `<div class="lnd-progress" data-scene-progress>` rule.
    `scrubbed(kit, root)` builds the timeline and makes the scene live
    (`[data-scene-live]`): only then does `stage.css` make it `--len`
    screens tall and stick the stage. `beats(tl, root, [...])` hands the
    text over; the rule fills by itself.
  - *Machines*: a hero object that plays on its own (the press, the
    loop) — pause it off screen.
- **Rules that keep scenes correct**:
  - In scrubbed timelines use `fromTo` — the timeline owns its start
    states; later tweens on the same target take
    `immediateRender: false`.
  - Measure from layout (`centre(el, within)`), not transformed boxes,
    so a refresh mid-scene stays right.
  - Hide things only in JS, at init, and only below the fold
    (`below(el)`). **Nothing is hidden by CSS**: under reduced motion
    the chunk never runs and `landing.css` lays every scene out in its
    end state. A scene's motion layout is written under
    `[data-scene="x"][data-scene-live]` (its end state for no motion
    under `:not([data-scene-live])`), never under `.has-motion`: a chunk
    that didn't load leaves the scene laid out, not half-built. Look at
    the reduced-motion still of every page.
  - Phones: a pinned stage must fit about 660px of height (Safari's
    small viewport) — shoot it at 390×664. Secondary copy marked
    `data-scene-aside` steps out of sight there while the scene is live
    (the visually-hidden pattern, never `display: none`: screen readers
    keep it).
- The site-wide hooks work inside landings too, and the pen and the
  reusable moves are effects of their own, not scenes: `data-split`,
  `data-reveal`, `data-scrub`, `data-mark` (`<Mark>`), `data-hand`
  (`<Hand>`), `data-kinetic`, `data-knoll`, `data-bars`,
  `data-alternate`, `data-draw` — each documented in the header of its
  module, `src/engine/effects/<id>.ts`. A move a second page could use
  becomes an effect there (a hook, `init(kit)`, its CSS with the
  reduced-motion end state, its place in `registry.ts`); a scene stays
  in `scenes.ts`. alpacode-motion, the motion catalog, is reference
  only: read it for the contract, never edit it.

## Track A — A site for a trade (studio.alpacode.it `/per/<slug>/`)

One template on Alpacode Studio (`sites/studio/src/pages/per/[slug].astro`):
the hook, the search their clients make (the `search` effect), three
reasons, the two versions, the steps, the questions, the form with the
version already chosen. In the studio's register, Italian only.

1. `shared/data/trades.ts`: the slug and the trade's name (IT, EN). The
   house's footer reads it, so the house needs its entry in `CAMPAIGNS` too.
2. `sites/studio/src/data/trades.ts`: its entry in `COPY` — copy one and
   rewrite:
   - `who` — the sentence they'd say, for the card on `/per/`.
   - `head.turn` — the worry, turned around in the same line; `lede` says
     what's included, plainly; `meta` (no figures).
   - `search` — what their clients type into Google.
   - `why` — exactly three, from their real working day (what they
     cobble together today), not generic marketing.
   What's shared (`VERSIONS`, `TRADE_STEPS`, `TRADE_QA`) is the same for
   every trade: change it for all or not at all.
3. The card: an entry in `tools/og/studio.mjs`, `npm run og -- studio`.
4. Verify: `npm run studio:check && npm run studio:build`, and send the
   form once: the log says the offer and the trade.

**The same trade on the house** (`/offerta/<slug>/`, IT + EN; back on
30 December 2026): the bespoke site, on the landing kit
(`OfferLanding.astro`), one entry in `CAMPAIGNS`
(`src/data/campaigns.ts`), with a door to the studio's page. A new trade
can have one page or both. When both: another offer (a project, the
proposal in writing / a yearly service), other sentences, another search
in the title (`sito web su misura per …` / `… con dominio e hosting`).
Never copy a sentence across.

## Track B — Bespoke landing

For a pitch that isn't "we build and look after your site, with
domain, hosting and email".

1. **Registry** — one `LANDINGS` entry in `data/audiences.ts` (a new
   group if the reader is new; see above).
2. **Data** — `src/data/<name>-landing.ts` (or `data/landing/<name>.ts`
   for a group's pages): one typed interface, `Record<Lang, Copy>`, IT
   and EN. All copy lives here, never in components.
3. **View** — `src/components/landing/<Name>Landing.astro`: import
   `landing.css`, root `<div class="lnd lnd--<name>">`, plates in
   sequence — hero (copy + its machine), a kinetic band, the scenes
   that tell the pitch, steps, objections, the form, the portals.
   **At least one scene of its own**, the thing that makes
   it memorable (SMM: the link-in-bio's links move into the site;
   partner: the loop between you and us, the scale that balances).
4. **Styles** — a block at the end of `landing.css` headed by the
   landing's name: the scene's pieces, then its `@media` rules.
5. **Scenes** — the functions in `scenes.ts`, listed in its header and
   in `SCENES` (a move that isn't this page's alone: an effect of its
   own instead, see Motion above).
6. **Pages** — `src/pages/<slug>.astro` + `src/pages/en/<slug>.astro`:
   `Layout` (the full chrome), `jsonLd={landingJsonLd({ … faq })}`.
7. **OG card** — `tools/og/og-<name>.svg` on the blueprint (see
   `og-hosting.svg`, `og-partner.svg`), then `npm run og -- og-<name>`
   (only those cards; link-preview scrapers don't render SVG, the site
   serves `public/og-<name>.png`). Keep each headline line under ~20
   characters; eyeball the PNG before committing it.
8. **Verify** — `npm run check && npm run build`, serve
   `dist/server/entry.mjs`, tour the page at 1440 and 390 (and the
   pinned scenes at 390×664), the reduced-motion still, and submit the
   form: without `AWS_REGION` the API logs the lead — check its
   campaign and details.

## A service page (`/servizi/<slug>`)

One page per service of the house (the growth services are the
studio's: they open its door and have no page here). The view is
shared; the copy and the machine are the service's own.

1. **Data** — `src/data/service-pages/<slug>.ts` (`ServiceCopy`, IT +
   EN: meta, the hero and its machine's labels, the facts of its
   `/servizi` row, «Quando serve» — the problem struck through, the fix
   written in pen —, what it covers, how we work, the questions, the
   form) and its entry in `SERVICE_PAGES` (`index.ts`): the slug, the
   `/servizi` rows it tells (each row then links to it), the works that
   prove it (by kind or id; none, none shown).
2. **View** — `ServiceLanding.astro` renders every page; the hero's
   machine is `components/landing/machines/<Kind>.astro` and its loop a
   function in `lib/landing/machines.ts`. It plays only while in view,
   and on repeat GSAP puts each property back where its first tween
   found it: the first move of each property starts from the painted
   state (`set`/`to`), or the machine loses a piece on the second lap.
3. **Wiring** — `audiences.ts` (the «servizi» group), the footer, the
   mega menu and `/servizi` read `SERVICE_PAGES`; the form posts
   `campaign: servizio-<slug>`; a link can open the contact page's
   brief on the service: `/contatti/?servizio=<slug>` (`PRESET` in
   `data/wizard.ts`).
4. **OG card** — `npm run og -- services` (`tools/og/services.mjs`:
   `public/og-servizio-<slug>.png` and `-en.png`).
5. **Verify** — as Track B, with the machine's loop watched for two
   laps.

## Track C — a studio page (`studio.alpacode.it`)

The marketing compartment's pages are data. The playbook is
`sites/studio/README.md`; the register and its rules are in
`docs/marketing-map.md`.

1. A service: `sites/studio/src/data/services.ts` (under its verb: farsi
   vedere, farsi ricordare, farsi scegliere). A package:
   `sites/studio/src/data/packages.ts` (`price: null` reads "Su
   richiesta"). A product: `sites/studio/src/data/products.ts` (price
   the final price, contents, `checkout` or `null`: then the button asks
   instead), with its page in `sites/studio/src/pages/prodotti/`.
2. A card on the studio's home («In chi ti identifichi?»), if it's a
   new reader: `sites/studio/src/data/pages.ts` (`READERS`), with its
   accent. A door
   from the house: `doorTo("studio", path, { site: "house", where })`
   (`shared/data/compartments.ts`) where the house talks about that
   work.
3. Its share card in `tools/og/studio.mjs`, then `npm run og -- studio`.
4. `npm run studio:check && npm run studio:build`, then look at it at
   390 and with reduced motion. No DM keywords, no countdowns.

## House rules (all tracks)

- **Voice**: direct, concrete, zero hype. Say what's included and how
  it's done. Never invent numbers, stats, commissions or delivery
  promises; where terms aren't fixed, say they're agreed on the first
  call and put in writing.
- **Banned: the price-reassurance tic.** "Prezzo deciso prima",
  "prezzo chiaro", "niente costi nascosti", "nessuna sorpresa",
  "nessun costo a sorpresa", "tutto incluso" and kin (EN "price agreed
  up front", "no hidden costs", "no surprises", "all included") read
  cheap. Name the things instead: "con dominio, hosting ed email",
  "una proposta scritta dopo la prima call". (A real term of an offer
  — the founders' terms of the pre-launch products — is not the tic.)
- **No prices on alpacode.it.** No figures, no "prezzo fisso", no
  "€/anno", no checkout talk: the house sells projects and proposals,
  and its pages say what's included and how it's done. Prices belong
  to the studio's products (Track C). The referral program's reward
  («fino a 100 €») is a program term, not a price.
- **No countdowns, no fake scarcity**: no rounds, no seats, no
  deadlines on the pages.
- **Risk reversal is the brand**: the site is seen and approved
  finished before it goes live ("lo vedi finito prima che vada
  online"). Said as an approval, never as money ("non paghi nulla").
- **No placeholder proof.** No logos, reviews or counts until they're
  real.
- No emoji in UI (the linktree parody in the SMM mirror depicts the
  *rented* world on purpose).
- Every form posts to `/api/contact` with its own `campaign` value.
- A landing that is a whole program (several pages, its own API) is a
  module: `/voucher` (`docs/voucher.md`) keeps its pieces in
  `components/voucher/`, its copy in `data/voucher/`, its scripts in
  `lib/voucher/` and its stylesheet scoped under `.rf`. A new door for
  an existing program is a data entry there, not a new landing
  (`/voucher/nuova-attivita/` is `program: "nuova-attivita"`).
