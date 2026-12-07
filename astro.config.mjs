// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import { fileURLToPath } from 'node:url';

// https://astro.build/config
export default defineConfig({
  site: 'https://alpacode.it',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  redirects: {
    '/scuola': '/learning/',
    '/en/scuola': '/en/learning/',
    // "Lavora con noi" read as a careers page; the collaboration page lives
    // at /collabora-con-noi now. Keep old links (and indexed URLs) working.
    '/lavora-con-noi': '/collabora-con-noi/',
    '/en/lavora-con-noi': '/en/collabora-con-noi/',
    // The showcase: a client renamed (SM Luxury Chauffeur is Transfer
    // Luxury Driver now), one no longer shown.
    '/lavori/sm-luxury-chauffeur': '/lavori/transfer-luxury-driver/',
    '/en/lavori/sm-luxury-chauffeur': '/en/lavori/transfer-luxury-driver/',
    '/lavori/edizioni-rosi': '/lavori/',
    '/en/lavori/edizioni-rosi': '/en/lavori/',
    // The SMM campaign became /social-media-manager (the page for
    // freelance SMMs): links to the old offer land there.
    '/offerta/social-media-manager': '/social-media-manager/',
    '/en/offerta/social-media-manager': '/en/social-media-manager/',
  },
  markdown: {
    shikiConfig: {
      theme: 'min-light',
      wrap: true,
    },
    rehypePlugins: [
      rehypeHeadingIds,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'append',
          properties: {
            className: ['heading-anchor'],
            ariaLabel: 'Link to this section',
          },
          content: {
            type: 'element',
            tagName: 'span',
            properties: { ariaHidden: 'true' },
            children: [{ type: 'text', value: '#' }],
          },
        },
      ],
    ],
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'it',
        // Bare language codes, matching the <link rel="alternate"> hreflang
        // values in Layout.astro — mixed signals (it vs it-IT) across the two
        // sources make crawlers distrust both.
        locales: { it: 'it', en: 'en' },
      },
      // Pre-launch product pages: noindex'd, so keep them out of the sitemap
      // until launch. Drop these entries when going live.
      filter: (page) =>
        !/\/(hive-commerce|alpacode-pro-kit|paco)\/?$/.test(page),
    }),
  ],
  i18n: {
    locales: ['it', 'en'],
    defaultLocale: 'it',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Prefetch internal links on hover and, where supported, upgrade that to a
  // full prerender via the Speculation Rules API (experimental.clientPrerender).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  experimental: {
    clientPrerender: true,
  },
  // shared/: what the house and its compartments (sites/*) have in
  // common — the company facts, the compartments, the server helpers.
  vite: {
    resolve: {
      alias: {
        '@shared': fileURLToPath(new URL('./shared', import.meta.url)),
        // The shared engine core (shared/engine) reads this site's settings.
        '@site/engine-config': fileURLToPath(new URL('./src/engine/config.ts', import.meta.url)),
      },
    },
  },
});
