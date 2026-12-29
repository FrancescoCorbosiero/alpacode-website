import type { Lang } from "../i18n/types";
import { doorTo } from "@shared/data/compartments";

/** The ready-made packages, sites and marketing, are the studio's. */
const packages = doorTo("studio", "/pacchetti/", { site: "house", where: "prodotti" });

export interface ProductMeta {
  k: string;
  v: string;
}
export interface Product {
  n: string;
  /** Short badge, e.g. "Prodotto di punta", "Kit digitale". */
  tag: string;
  t: string;
  d: string;
  forWho: string;
  items: string[];
  meta: ProductMeta[];
  /** When set, the card links to a dedicated product page under /<slug>. */
  slug?: string;
}
export interface ProductGroup {
  label: string;
  tagline: string;
  /** Renders the cards with the special "flagship" treatment. */
  featured?: boolean;
  list: Product[];
}
export interface ProdottiPageData {
  crumb: string;
  h1Line1: string;
  h1Line2: string;
  lede: string;
  intro: string;
  groups: ProductGroup[];
  /** Under the products: the door to the studio's packages. */
  door: { text: string; label: string; href: string };
}

export const prodotti: Record<Lang, ProdottiPageData> = {
  it: {
    crumb: "Prodotti",
    h1Line1: "I nostri",
    h1Line2: "prodotti.",
    lede: "I prodotti digitali che abbiamo costruito noi: un plugin per il tuo e-commerce, un kit per chi fa siti, un assistente che il sito lo gestisce in chat.",
    intro: "Se ti serve qualcosa di più su misura, ci sono i servizi.",
    door: {
      text: "Cerchi un pacchetto pronto? Il sito, l'e-commerce, i social, il brand e le campagne sono su Alpacode Studio, con contenuti e tempi già definiti.",
      label: "I pacchetti di Alpacode Studio",
      href: packages,
    },
    groups: [
      {
        label: "Prodotti digitali",
        tagline: "I nostri prodotti, pronti a lavorare per te.",
        featured: true,
        list: [
          {
            n: "01",
            tag: "Prodotto di punta",
            t: "Hive Commerce",
            d: "Il nostro plugin per WooCommerce che automatizza la gestione del tuo e-commerce. Funzionalità complete e tema grafico incluso: tutto il necessario per avviare un'attività commerciale online.",
            forWho: "Per chi avvia un e-commerce",
            items: ["Gestione e-commerce automatizzata", "Tema grafico incluso", "Set di funzionalità completo", "Plug-and-play su WooCommerce", "Aggiornamenti continui"],
            meta: [
              { k: "Tipo", v: "Plugin WooCommerce" },
              { k: "Incluso", v: "Tema grafico" },
              { k: "Licenza", v: "Su richiesta" },
            ],
            slug: "hive-commerce",
          },
          {
            n: "02",
            tag: "Kit digitale",
            t: "Alpacode Pro Kit",
            d: "Il kit completo per iniziare la carriera da Web Master: guide, PDF, risorse, repository, codice e kit di sviluppo WordPress, più una dashboard gestionale. Letteralmente tutto.",
            forWho: "Per chi vuole diventare Web Master",
            items: ["Guide e PDF", "Risorse e repository", "Codice e kit di sviluppo WordPress", "Dashboard gestionale", "Aggiornamenti a vita"],
            meta: [
              { k: "Formato", v: "Pacchetto digitale" },
              { k: "Licenza", v: "Personale" },
              { k: "Aggiornamenti", v: "A vita" },
            ],
            slug: "alpacode-pro-kit",
          },
          {
            n: "03",
            tag: "Assistente AI",
            t: "Paco",
            d: "L'assistente AI che fa da tramite tra te e il tuo sito web. Il sito lo genera lui, tu lo gestisci scrivendogli su WhatsApp: aggiornamenti, offerte e risposte ai clienti, tutto in chat.",
            forWho: "Per chi vuole gestire il sito da WhatsApp",
            items: ["Sito web generato dall'AI", "Gestione in chat, su WhatsApp", "Risponde ai tuoi clienti", "Zero pannelli di controllo", "Sempre aggiornato"],
            meta: [
              { k: "Tipo", v: "Chatbot AI" },
              { k: "Canale", v: "WhatsApp" },
              { k: "Licenza", v: "Su richiesta" },
            ],
            slug: "paco",
          },
        ],
      },
    ],
  },
  en: {
    crumb: "Products",
    h1Line1: "Our own",
    h1Line2: "products.",
    lede: "The digital products we've built ourselves: a plugin for your e-commerce, a kit for people who make sites, an assistant that runs your site by chat.",
    intro: "If you need something more bespoke, that's what services are for.",
    door: {
      text: "Looking for a ready-made package? Website, e-commerce, social, brand and campaigns are on Alpacode Studio, with scope and timing already set. The site is in Italian.",
      label: "Alpacode Studio's packages",
      href: packages,
    },
    groups: [
      {
        label: "Digital products",
        tagline: "Our own products, ready to work for you.",
        featured: true,
        list: [
          {
            n: "01",
            tag: "Flagship product",
            t: "Hive Commerce",
            d: "Our WooCommerce plugin that automates your e-commerce. Full feature set and a graphic theme included: everything you need to launch an online business.",
            forWho: "For launching an e-commerce",
            items: ["Automated e-commerce management", "Graphic theme included", "Complete feature set", "Plug-and-play on WooCommerce", "Continuous updates"],
            meta: [
              { k: "Type", v: "WooCommerce plugin" },
              { k: "Included", v: "Graphic theme" },
              { k: "License", v: "On request" },
            ],
            slug: "hive-commerce",
          },
          {
            n: "02",
            tag: "Digital kit",
            t: "Alpacode Pro Kit",
            d: "The complete kit to start a career as a Web Master: guides, PDFs, resources, repositories, code and WordPress dev kits, plus a management dashboard. Literally everything.",
            forWho: "For becoming a Web Master",
            items: ["Guides and PDFs", "Resources and repositories", "Code and WordPress dev kits", "Management dashboard", "Lifetime updates"],
            meta: [
              { k: "Format", v: "Digital pack" },
              { k: "License", v: "Personal" },
              { k: "Updates", v: "Lifetime" },
            ],
            slug: "alpacode-pro-kit",
          },
          {
            n: "03",
            tag: "AI concierge",
            t: "Paco",
            d: "The AI concierge that sits between you and your website. It generates the site, you run it by texting on WhatsApp: updates, offers and customer replies, all in chat.",
            forWho: "For running your site from WhatsApp",
            items: ["AI-generated website", "Managed in chat, on WhatsApp", "Answers your customers", "Zero control panels", "Always up to date"],
            meta: [
              { k: "Type", v: "AI chatbot" },
              { k: "Channel", v: "WhatsApp" },
              { k: "License", v: "On request" },
            ],
            slug: "paco",
          },
        ],
      },
    ],
  },
};
