# The marketing map — the house and its compartments

Alpacode is one name with one house and, around it, compartments: a line
of work that runs on its own subdomain, with its own register and its own
way of finding clients. The house includes them ("Alpacode ingloba
studio.alpacode", the owner): it talks to the same people, opens each
compartment's door wherever it talks about that work, and every
compartment signs as Alpacode and leads back home.

| | **alpacode.it** — the house | **studio.alpacode.it** — Alpacode Studio |
| --- | --- | --- |
| Direction | inbound: people come to us ("VENIAMO contattati NOI") | outbound: we go and find them ("NOI contattiamo LORO") |
| Does | IT consulting, digitalization, automation, sites and e-commerce, custom software, LLM integrations, professional training; the programs (partner, referral) | marketing: social and content, brand, UX and the user journey, campaigns, SEO, strategy; small products bought on the site |
| Voice | authoritative, sharp, minimal, never corporate: a small studio (a ditta individuale) that knows its craft. The copy is already good: refine it, don't rewrite it | young, direct, provocative and honest: the worry named and turned around in the same line. A website, not Instagram: no DM keywords |
| Languages | IT + EN, always both | IT |
| Look | the glass facade (a fixed, even, cool field, no glows, glass panes: `--field*`, `--glass*`), Archivo Black + Manrope, the blue `#3B72E9`, one rule of shape (straight at the screen's edge, round off it: `styles/shape.css`); the landings keep the light field | ink and volt `#D4FF3A`, Archivo Black + Manrope + Caveat (the notes in the hand), rounded, a colour per reader |
| Channel | Google (SEO), word of mouth, the landings' ads | SEO, ads, social content that points to the site |
| Converts with | a form, a call | a purchase on the site (Stripe), the contact form, a call |
| Code | `src/` (the landing kit: `docs/landing-factory.md`) | `sites/studio/` (`sites/studio/README.md`) |

The registry is `shared/data/compartments.ts` (name, origin, line, accent,
languages). `doorTo(id, path, from)` builds a link to a compartment and
tags it `utm_source=<site>&utm_medium=door&utm_campaign=<where>`, so each
side's analytics see where a visitor came through. Future compartments
get a subdomain each (the `new-compartment` skill).

**Why two sites.** The studio's register would lower the house's voice,
and the house's would slow the studio down. A subdomain keeps the name —
every studio page signs as Alpacode in its footer («Alpacode Studio è un
marchio di Soluzioni Digitali Alpacode») and shows the work built on
alpacode.it (`Proof.astro`), without talking about itself — while
search, analytics and tone stay apart. The referral program went the
other way: it lives inside alpacode.it because it speaks like the house.

## Where the doors are

On the house, the studio's door is wherever the house talks about its
work:

- the mega menu: the "Far crescere" column (social, brand, campaigns)
  leads to the studio (`src/data/mega.ts`);
- `/servizi`: the growth group's door; `/prodotti`: under the
  house's own products, the door to the packages; the mega menu's
  «Pacchetti pronti» column;
- the pages per trade, `/offerta/<slug>/` (the footer's «Per professione»
  column): under the questions, the door to the same trade's ready-made
  site, `/per/<slug>/`;
- the footer's «Marketing» column, the ⌘K palette and «Chi siamo» (all
  three read the registry's `DOORS`), the FAQ's answers, the learning
  page's studio card.

For the hosting: the mega menu's «Tenere online» column, the
«Tenere online» group of `/servizi`, the FAQ's «Hosting, dominio ed
email», the footer's «Marketing e hosting» column, the ⌘K and «Chi
siamo» (the registry). The hosting's header and footer lead back home.

On the studio, the home's readers («In chi ti identifichi?», `READERS`)
are one card per reader; the last two open on the house
(`/per-chi-fa-siti`, `/voucher`), and the header, the footer and the
work (`Proof.astro`) lead back to alpacode.it.

## The audiences

| Reader | Where | What they find | Next |
| --- | --- | --- | --- |
| Businesses and professionals who need a site, an e-commerce, a tool | alpacode.it (home, `/servizi`, `/lavori`) | the work done for you; the showcase; the method | a call, the contact form |
| Who has a trade and wants the site done for them: coaches, licensed professionals, dog trainers, yoga and wellness | studio `/per/<slug>/` (`sites/studio/src/data/trades.ts`) | a site as a yearly service, in the studio's voice | the page's form, the version already chosen |
| The same trades, who want a site designed around them | `/offerta/<slug>/`, IT + EN (`src/data/campaigns.ts`) | the bespoke site as a project, in the house's voice; the door to the ready-made one | the page's form, a call |
| People who build sites (developers, web designers) | `/per-chi-fa-siti/` (hosting, AI) | the codebase, the course, 1:1 | the form |
| Agencies | `/partner` | the three models (refer, resell, swap) | the application |
| Freelance social media managers | `/social-media-manager` (linked from the outreach emails) | the tech team behind them, white label: a fixed rate, their margin, the client stays theirs | a 15-minute call, WhatsApp, the form |
| People who know someone | `/voucher` (+ `/nuova-attivita`) | the referral program | their link |
| People who want to be seen, remembered, chosen | studio.alpacode.it | social, brand, UX, campaigns, SEO; the packages | the form, a package |
| People who need their site, domain and email kept online (or moved) | hosting.alpacode.it | the plan (24 € a month, said there, never on the house), the move, the domain that stays theirs | the request (`/attiva/`), a call |
| People who want to do it themselves | studio `/prodotti` | the crash course *AI al lavoro* (the site guide, 22 €, is set aside) | the checkout |

The house's audience registry (which page speaks to whom, the "other
doors") is `src/data/audiences.ts`; the studio's doors are
`sites/studio/src/data/pages.ts`.

## The ladder

0. **Free content** — the blog (the house), the studio's social posts.
1. **The way in** — the studio's crash course (price to set). The site
   guide (22 €) and its marketing module are set aside for now.
2. **The ready-made offers** — on the studio: Sito Pronto, E-commerce
   Starter, Social Start, Social ogni mese, Brand Kit, Landing & ADV, and
   the site for a trade as a yearly service, `/per/` (prices to set).
3. **The house** — bespoke: sites, e-commerce, software, LLM integrations, consulting, training; the
   builders' formula; the partner program.

## The two registers

- **The house**: never the aggressive register. Objections are answered
  calmly where they arise (the AI one on `/per-chi-fa-siti/ai` and
  `/partner`). No prices: the house sells projects and proposals (what's
  included, how it's done, a written proposal after the first call);
  prices live on the studio's products.
- **The studio** may provoke: a question that names the worry, answered
  in the same line ("Il tuo brand si perde nel feed? → si fa ricordare").
  One promise per line, prices stated.
- **Neither**: countdowns, invented scarcity, invented numbers,
  testimonials or income claims, placeholder proof, the price-reassurance
  tic (`docs/landing-factory.md`), "gratis" where it isn't, digs at a
  group we also sell to.

## FAST, retired

Alpacode FAST (fast.alpacode.it, `fast/`) was the social register's first
site: DM keywords, small products. The owner retired it ("FAST per ora
sparisce"); it never went online (no DNS). Its products moved to the
studio, its look became the studio's, its DM keywords were dropped. The
code is in the git history before the studio commit (`1a9a406`, 24
October 2026, "sites/studio from FAST"). What's left of it in the tree
is provenance: some engine effects name `fast/src/…` among the sources
of their values ("Sources: FAST …"), lines of that history.

## Still to decide

- The hosting compartment (Alpacode Hosting, hosting.alpacode.it,
  `sites/hosting/`; built 18 December, not online): the plan's contents,
  the checkout, the service terms. `docs/hosting.md`.
- The packages' prices and the crash course's; the checkout links of
  every product (`sites/studio/src/data/products.ts`, `packages.ts`).
- The real contents of the guide, the module and the course.
- Whether the studio needs English.
- The next compartment, when there is one — and the shape of the whole:
  the owner sees a tree (alpacode.it the root, the studio the hub of the
  services, more specific subdomains below, the copy more specific the
  lower it goes). The analysis and the brainstorm, with the questions
  to decide: `docs/domain-tree.md`.
