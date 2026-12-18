// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import { fileURLToPath } from "node:url";

/* Alpacode Hosting — hosting.alpacode.it, the second compartment of the
   house (shared/data/compartments.ts, docs/hosting.md): the site, the
   domain and the email kept online for a monthly fee. Prerendered
   pages, plus the Node standalone adapter for the request form.
   Italian only. Its own container (sites/hosting/Dockerfile), up with
   the others on the same `docker compose up -d --build`. */
export default defineConfig({
  site: process.env.HOSTING_SITE ?? "https://hosting.alpacode.it",
  output: "static",
  adapter: node({ mode: "standalone" }),
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: {
    resolve: {
      alias: {
        "@shared": fileURLToPath(new URL("../../shared", import.meta.url)),
        // The shared engine core (shared/engine) reads this site's settings.
        "@site/engine-config": fileURLToPath(new URL("./src/engine/config.ts", import.meta.url)),
      },
    },
  },
});
