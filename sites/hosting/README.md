# Alpacode Hosting — hosting.alpacode.it

The second compartment of the house (`shared/data/compartments.ts`):
the site, the domain and the email kept online for a monthly fee
(24 €, the owner's formula), managed WordPress too. Why it's its own
node, its register and the open questions: `docs/hosting.md`.

Italian only. The house's family (Archivo Black, Manrope, paper and
ink, square corners) with a light of its own: the green of «online»
(`#1FD18B`) and JetBrains Mono for what a machine writes.

## Run

```sh
npm run hosting:dev      # http://localhost:4321
npm run hosting:check
npm run hosting:build
npm run hosting:start    # node sites/hosting/dist/server/entry.mjs
npm run og -- hosting-site   # the share card -> public/og-hosting-site.png
```

Deploy: the `alpacode-hosting` service in `docker-compose.yml`, up with
the others on `docker compose up -d --build` (`HOSTING_DOMAIN`, default
hosting.alpacode.it; its DNS must point at the VPS).

## What's where

- `src/data/` — all the copy: `home.ts` (the home, top to bottom),
  `plan.ts` (the fee and its lines), `contact.ts` (the request page),
  `terms.ts` (the terms of the service, with the data agreement),
  `legal.ts` (privacy and cookies), `site.ts` (facts, nav, doors).
- `src/pages/` — `/` (the home), `/attiva/` (the request form),
  `/condizioni/`, `/privacy/`, `/cookie/`, `404`, `robots.txt`; `api/contact.ts` (the
  only on-demand route: the same guards and sender as the house's, the
  auto-reply in this site's look, `shared/server/reply.ts`).
- `src/engine/` — `config.ts` and `registry.ts` on the shared core
  (`shared/engine`); its own moves: `effects/rack` (the plan's lines
  slide into a rack and light up) and `effects/move` (the site travels
  from the old hosting to the new one with the scroll). The hero's
  scene is CSS, above the fold; `lib/domain.ts` puts the name you type
  in its address bar.

No `stage.css`: there's no pinned stage here, and the shared stage
stretches every `[data-scene-live]` to its scroll length.

## Not built yet

No checkout and no prices beyond the fee: «Attiva» is a request, the
answer comes by email, with the summary the client accepts
(`docs/hosting.md`, «Le condizioni»).
The lines of the plan beyond site, domain and email are assumptions
(`docs/status.md`).
