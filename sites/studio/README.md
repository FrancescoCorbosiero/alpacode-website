# Alpacode Studio — studio.alpacode.it

The house's marketing compartment. alpacode.it is the house: it speaks
for everything Alpacode does, in its own voice. The studio is the part
that goes out to find clients — social and content, brand, UX and the
user journey, campaigns, SEO, strategy — with its own register (young,
direct, provocative and honest) and its own ways in: SEO, ads, products
bought on the site. Why the house and its compartments are arranged this
way: [`docs/marketing-map.md`](../../docs/marketing-map.md). The
compartments themselves: `shared/data/compartments.ts`.

An Astro site of its own (Italian only), in this repo for the shared
lockfile, `shared/` and the brand fonts. Pages are prerendered; the Node
standalone adapter runs the contact form and the payment providers'
webhooks.

```sh
npm run studio:dev      # http://localhost:4321
npm run studio:check
npm run studio:build    # -> sites/studio/dist
npm run studio:start    # node sites/studio/dist/server/entry.mjs
```

## Pages

| Path | What |
| --- | --- |
| `/` | the hook, the readers («In chi ti identifichi?», `READERS`: one card per reader; the last two open on alpacode.it), the three verbs, the packages, the products, the work (on alpacode.it) |
| `/servizi/` | strategy first, then the three verbs — farsi vedere (social, formats), farsi ricordare (brand, positioning), farsi scegliere (UX, campaigns, SEO) — the method, the questions |
| `/pacchetti/` | the site (Sito Pronto, E-commerce Starter) and the marketing (Social Start, Social ogni mese, Brand Kit, Landing & ADV) |
| `/per/`, `/per/<slug>/` | the site made for a trade, a yearly service: a page per trade, with the form in it. The house has its own page per trade, for the bespoke site (`/offerta/<slug>`) |
| `/prodotti/` | the do-it-yourself products: `/prodotti/ai-al-lavoro/` (the crash course). The guide is set aside: its address redirects to `/pacchetti/` |
| `/contatti/` | the form (a link can choose the offer: `?pacchetto=<id>`, `?prodotto=<id>`), the call, email, WhatsApp |
| `/grazie/` | where a payment provider brings the buyer back (`noindex`) |
| `/recesso/` | the withdrawal function for consumers (art. 54-bis, Codice del consumo): fill, confirm, a receipt by email; recorded in `ORDERS_LEDGER` |
| `/privacy/`, `/cookie/`, `/condizioni-di-vendita/` | drafts; the site terms are the house's |

Every page: the hook that turns the worry around (`components/Turn.astro`,
CSS above the fold), a way to write, often the work Alpacode built
(`components/Proof.astro`, on alpacode.it), and the footer's legal line
(«… è un marchio di Soluzioni Digitali Alpacode»): the tie to Alpacode,
never told on the page. No DM keywords: the buttons are a website's — buy, ask,
book a call. WhatsApp is one way to write among the others.

## Data — where to change things

- `src/data/pages.ts` — each page's sticker, hook, lede and meta; the
  doors of the home.
- `src/data/services.ts` — the three verbs and their services, the
  strategy, the method, the services' questions.
- `src/data/packages.ts` — the packages; `price: null` shows "Su
  richiesta" (the prices are still to be set).
- `src/data/trades.ts` — the sites made for a trade: the copy of each,
  the two versions, the steps, the questions (the slugs:
  `shared/data/trades.ts`). A new one: `docs/landing-factory.md`, Track A.
- `src/data/products.ts` — the products, their offers, prices (final,
  no word on VAT), contents (a draft: line them up with the real products) and
  their checkout.
- `src/data/site.ts` — the navigation and the links into the house
  (`house(path, where)`, tagged for the house's analytics).
- `src/data/legal.ts` — the legal pages (drafts).
- The company facts are the house's: `shared/data/business.ts`.

## Buying on the site

Every offer has a `checkout` in `src/data/products.ts` (packages in
`src/data/packages.ts`): `null` until the product exists on a payment
provider — the button then says "Chiedi" and opens the contact form with
the offer chosen — or `{ provider, url }`:

| Provider | `url` | Webhook (set it at the provider) | Secret (.env) |
| --- | --- | --- | --- |
| `stripe` (in use) | a Payment Link | `/api/checkout/stripe`, events `checkout.session.completed` and `checkout.session.async_payment_succeeded` | `STRIPE_WEBHOOK_SECRET` |
| `gumroad` | the product's gumroad.com link | Ping URL `/api/checkout/gumroad?key=…` | `GUMROAD_WEBHOOK_KEY` (+ `GUMROAD_SELLER_ID`) |

A verified sale is appended to `ORDERS_LEDGER` (one JSON per line, the
`studio-data` volume) and emailed to the studio; an unsigned or stale
notification is refused (401), a provider without its secret gets 503 so
it retries once configured.

**Stripe sends no file**: the site does (`src/lib/server/delivery.ts`).
The button adds the offer's id to the link; when the paid amount covers
that offer, the buyer gets an email with a signed link per file
(`Offer.files`), served by `/api/scarica`. The studio's notice says
whether it left, and has the links to forward by hand if not.

Putting a product on sale:

1. **The file** goes on the server, never in this public repo, named as in
   `Offer.files`: `docker compose cp guida-sito-vetrina.pdf
   alpacode-studio:/app/data/` (another folder: `PRODUCT_FILES`).
2. **Stripe, Public details**: the terms of service URL
   (`https://studio.alpacode.it/condizioni-di-vendita/`) and the privacy
   one (`/privacy/`).
3. **The Payment Link**: the same price as in `products.ts`, in euro;
   terms of service required; after the payment, redirect to
   `https://studio.alpacode.it/grazie/`.
4. **The webhook**, as above; its signing secret in `.env`.
5. **`checkout`** in `products.ts`: `{ provider: "stripe", url: "https://buy.stripe.com/…" }`.
6. `docker compose up -d --build`, then buy it once.

With Stripe alone the seller is Alpacode: invoices and VAT are ours.
Lemon Squeezy was removed: it closes on 31 March 2027.

### The guide, set aside

The owner put the guide on hold on 30 December 2026. Its copy, page,
share card and delivery are all still here. To bring it back:
`GUIDE_LIVE = true` in `products.ts`, delete the redirect
`src/pages/prodotti/guida-sito-vetrina.ts` and take the underscore off
`_guida-sito-vetrina.astro` next to it; then the mentions edited by hand: the share card
`og-studio-prodotti` (`tools/og/studio.mjs`), the terms of sale, the
trades' questions, and alpacode.it's `courses.ts` and `faq.ts`.

## Ads, consent, analytics

Umami is cookieless: `PUBLIC_UMAMI_SRC` + `PUBLIC_UMAMI_STUDIO_ID` at
build, no banner. The ad tags (`PUBLIC_META_PIXEL_ID`, `PUBLIC_GADS_ID`)
ship only when set; then a consent banner asks once (`lib/consent.ts`)
and the tags load only after a yes. Conversions (`lead`, `checkout`) go to
Umami always and to the ad tags when allowed.

## Motion

The same engine as the house's, on the contract of the motion catalog
`FrancescoCorbosiero/alpacode-motion` (reference only: never edited from
here): the core and the shared effects live in `shared/engine/` (one
copy for every site; the core reads `src/engine/config.ts` through the
`@site/engine-config` alias); `src/engine/` keeps the studio's settings,
its `core/core.css` and its own effects. The effects the studio uses —
`reveal` (rising blocks, shared), `deal` (the readers' cards
landing), `skew` (the band leaning with the scroll), `meter` (the
course's pinned meter) and `feed` (the home's three verbs told on a
phone), both standing on `stage`; and the studio's own small moves,
`type` (the readers' phrases typing themselves), `scribble` (the notes
in the hand writing themselves), `grow` (the last call's «crescere»),
`stamp` (the products' prices), `tilt` (cards and phones leaning to the
mouse). `config.ts` maps the studio's classes onto their hooks;
`registry.ts` lists them. Each effect's header is its markup API. The
hero is CSS (the core's intro section is left out of `core.css`: the
studio's hero has its own). Under reduced motion nothing runs and every
piece sits in its end state; the hooks show the old words struck
through next to the new ones.

## Share cards

`tools/og/studio.mjs` → `sites/studio/public/og-studio*.png`:
`npm run og -- studio` (or one card by name). Check the PNGs.

## Deploy

Its own container (`sites/studio/Dockerfile`, Node), behind the same
caddy-docker-proxy as the house, in the same `docker-compose.yml`: the
usual `docker compose up -d --build` brings up both. Point
`studio.alpacode.it` (or `STUDIO_DOMAIN`) at the VPS first — or a
wildcard `*.alpacode.it`, which covers every compartment to come.
