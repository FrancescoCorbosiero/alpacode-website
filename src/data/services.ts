import type { Lang } from "../i18n/types";
import { doorTo } from "@shared/data/compartments";

/** Growing is the studio's work: the group opens its door. */
const studio = doorTo("studio", "/servizi/", { site: "house", where: "servizi" });
/** Keeping a site online is the hosting's work (docs/hosting.md): its
 *  group opens that door. No prices on the house: the fee is said there. */
const hosting = doorTo("hosting", "/", { site: "house", where: "servizi" });

/** The anchor of a service on /servizi/ ("Siti & web app" → "siti-web-app"):
 *  the footer and the mega menu link straight to it. */
export const anchorOf = (title: string): string =>
  title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export interface ServiceMeta {
  k: string;
  v: string;
}
export interface ServiceRow {
  n: string;
  t: string;
  d: string;
  meta: ServiceMeta[];
}
export interface ServiceGroup {
  verb: string;
  tagline: string;
  rows: ServiceRow[];
  /** A compartment that runs this work (shared/data/compartments.ts). */
  door?: { text: string; label: string; href: string; /** Where a row of the group says it leads. */ rowLabel: string };
}
export interface ServiziPageData {
  crumb: string;
  h1Line1: string;
  h1Line2: string;
  lede: string;
  /** The scrubbed sentence between the services and the method. */
  statement: string;
  groups: ServiceGroup[];
}

export const servizi: Record<Lang, ServiziPageData> = {
  it: {
    crumb: "Servizi",
    h1Line1: "Costruire. Tenere online.",
    h1Line2: "Far crescere. Insegnare.",
    lede: "Quattro aree, un solo metodo: capire cosa ti serve davvero e trovare la soluzione più adatta — anche al tuo budget. Compreso quello che di solito chiedi a un'agenzia.",
    statement:
      "Non lavoriamo a listino: partiamo dal tuo obiettivo e dal tuo budget, anche quando è contenuto, e cerchiamo la soluzione più adatta.",
    groups: [
      {
        verb: "Costruire",
        tagline: "Dalla strategia alla messa online: la base digitale della tua attività.",
        rows: [
          {
            n: "01",
            t: "Consulenza & digitalizzazione",
            d: "Capiamo dove sei e dove vuoi arrivare, poi tracciamo la strada: cosa serve davvero, in che ordine, con che budget. A volte bastano pochi incontri.",
            meta: [
              { k: "Formato", v: "Remoto · in studio" },
              { k: "Tempi", v: "da 2 a 8 settimane" },
              { k: "Si parte da", v: "Una call di 30 minuti" },
            ],
          },
          {
            n: "02",
            t: "Siti & web app",
            d: "Siti vetrina, portali e aree riservate su misura. Curati, semplici da gestire e fatti per durare nel tempo.",
            meta: [
              { k: "Per chi", v: "Privati & imprese" },
              { k: "Tempi", v: "da 3 a 12 settimane" },
              { k: "Formula", v: "Pacchetto o su misura" },
            ],
          },
          {
            n: "03",
            t: "E-commerce",
            d: "Negozi online che vendono davvero: catalogo, pagamenti, spedizioni e gestione ordini, senza grattacapi.",
            meta: [
              { k: "Base", v: "WooCommerce · Shopify" },
              { k: "Tempi", v: "da 4 a 10 settimane" },
              { k: "Formula", v: "Pacchetto o su misura" },
            ],
          },
          {
            n: "04",
            t: "Software & automazioni",
            d: "Gestionali, integrazioni e automazioni — con l'AI dove serve — che fanno il lavoro noioso al posto tuo. Trasformiamo fogli Excel in processi che si tengono in piedi.",
            meta: [
              { k: "Ambiti", v: "Gestione · ERP · CRM" },
              { k: "Tempi", v: "da 6 a 20 settimane" },
              { k: "Formula", v: "Su misura" },
            ],
          },
          {
            n: "05",
            t: "Integrazioni AI (LLM)",
            d: "Modelli linguistici dentro processi reali: assistenti che rispondono ai clienti, automazioni che fanno risparmiare ore di lavoro, contenuti generati e curati. Solo casi d'uso concreti, con un ritorno chiaro sull'investimento.",
            meta: [
              { k: "Ambiti", v: "Assistenti · automazioni · contenuti" },
              { k: "Dove", v: "Nei sistemi che usi già" },
              { k: "Formula", v: "Su misura" },
            ],
          },
          {
            n: "06",
            t: "Manutenzione & supporto",
            d: "Dopo il lancio non spariamo. Aggiornamenti, sicurezza, backup e modifiche, con un canale dedicato e risposte rapide.",
            meta: [
              { k: "Formato", v: "Canone mensile" },
              { k: "Risposta", v: "< mezza giornata" },
              { k: "Disdetta", v: "Quando vuoi" },
            ],
          },
        ],
      },
      {
        verb: "Tenere online",
        tagline: "Il sito, il dominio e l'email, tenuti online da noi.",
        door: {
          text: "Questo è il lavoro di Alpacode Hosting: il sito (anche WordPress gestito), il dominio a tuo nome e l'email in un canone mensile, con una persona che conosce il tuo sito.",
          label: "Vai all'hosting",
          href: hosting,
          rowLabel: "Su Alpacode Hosting",
        },
        rows: [
          {
            n: "07",
            t: "Hosting, dominio & email",
            d: "Il sito sul nostro server, il dominio registrato a tuo nome, le caselle email sul tuo dominio. Aggiornamenti, backup e certificato li seguiamo noi; il trasloco dal vecchio hosting anche.",
            meta: [
              { k: "Formato", v: "Canone mensile" },
              { k: "Anche", v: "WordPress gestito" },
              { k: "Trasloco", v: "Lo facciamo noi" },
            ],
          },
        ],
      },
      {
        verb: "Far crescere",
        tagline: "Quello che di solito chiedi a un'agenzia di comunicazione, qui sotto lo stesso tetto.",
        door: {
          text: "Questo è il lavoro di Alpacode Studio: social e contenuti, brand, UX, campagne e SEO, con pacchetti pronti per partire.",
          label: "Vai ad Alpacode Studio",
          href: studio,
          rowLabel: "Su Alpacode Studio",
        },
        rows: [
          {
            n: "08",
            t: "Branding & identità visiva",
            d: "Logo, palette, tono di voce e linee guida. L'immagine coordinata che ti fa sembrare — ed essere — professionale.",
            meta: [
              { k: "Consegna", v: "Brand kit pronto" },
              { k: "Tempi", v: "da 2 a 4 settimane" },
              { k: "Formula", v: "Pacchetto Brand Kit" },
            ],
          },
          {
            n: "09",
            t: "Design UI/UX",
            d: "Interfacce belle e facili da usare. Studiamo come si muovono le persone e togliamo ogni attrito tra loro e l'obiettivo.",
            meta: [
              { k: "Ambiti", v: "Web · app · prodotto" },
              { k: "Output", v: "Prototipi navigabili" },
              { k: "Formula", v: "Su misura" },
            ],
          },
          {
            n: "10",
            t: "Pubblicità & campagne",
            d: "Campagne Google e Meta gestite con criterio: budget sotto controllo, risultati misurati, niente soldi buttati.",
            meta: [
              { k: "Canali", v: "Google · Meta" },
              { k: "Formato", v: "Setup + gestione" },
              { k: "Formula", v: "Canone + budget ADV" },
            ],
          },
          {
            n: "11",
            t: "SEO & contenuti",
            d: "Ti facciamo trovare da chi ti cerca. Posizionamento, contenuti e velocità del sito, con numeri verificabili.",
            meta: [
              { k: "Strumenti", v: "Search Console · Analytics" },
              { k: "Tempi", v: "Continuativo" },
              { k: "Formula", v: "Progetto o canone" },
            ],
          },
        ],
      },
      {
        verb: "Insegnare",
        tagline: "Quello che impariamo, te lo lasciamo. Così diventi autonomo.",
        rows: [
          {
            n: "12",
            t: "Corsi & percorsi",
            d: "Percorsi pratici per chi vuole imparare a muoversi nel digitale, dai primi passi fino agli approfondimenti.",
            meta: [
              { k: "Formato", v: "In aula · remoto" },
              { k: "Durata", v: "8 — 32 ore" },
              { k: "Programma", v: "Su richiesta" },
            ],
          },
          {
            n: "13",
            t: "Kit & risorse pro",
            d: "Template, starter e snippet pronti all'uso, con documentazione in italiano e aggiornamenti nel tempo.",
            meta: [
              { k: "Formato", v: "Pacchetto digitale" },
              { k: "Licenza", v: "Commerciale" },
              { k: "Aggiornamenti", v: "Nel tempo" },
            ],
          },
          {
            n: "14",
            t: "Formazione per team",
            d: "Formazione su misura per le aziende, calibrata sui tuoi strumenti e sui tuoi casi reali, con supporto anche dopo l'aula.",
            meta: [
              { k: "Formato", v: "In aula · remoto" },
              { k: "Durata", v: "Da 1 giornata" },
              { k: "Supporto", v: "Anche dopo l'aula" },
            ],
          },
        ],
      },
    ],
  },
  en: {
    crumb: "Services",
    h1Line1: "Build. Keep online.",
    h1Line2: "Grow. Teach.",
    lede: "Four areas, one method: understand what you actually need and find the right fit — for your budget too. Including the things you'd normally ask an agency for.",
    statement:
      "We don't work from a price list: we start from your goal and your budget, even a modest one, and look for the solution that fits best.",
    groups: [
      {
        verb: "Build",
        tagline: "From strategy to going live: the digital backbone of your business.",
        rows: [
          {
            n: "01",
            t: "Consulting & digitalization",
            d: "We figure out where you are and where you want to go, then map the road: what you really need, in what order, on what budget. Sometimes a few meetings are enough.",
            meta: [
              { k: "Format", v: "Remote · in studio" },
              { k: "Lead time", v: "2 to 8 weeks" },
              { k: "Starts with", v: "A 30-minute call" },
            ],
          },
          {
            n: "02",
            t: "Websites & web apps",
            d: "Brochure sites, portals and private areas, custom-built. Crafted, easy to manage and made to last.",
            meta: [
              { k: "For", v: "People & businesses" },
              { k: "Lead time", v: "3 to 12 weeks" },
              { k: "Engagement", v: "Package or tailored" },
            ],
          },
          {
            n: "03",
            t: "E-commerce",
            d: "Online shops that actually sell: catalog, payments, shipping and order management, no headaches.",
            meta: [
              { k: "Base", v: "WooCommerce · Shopify" },
              { k: "Lead time", v: "4 to 10 weeks" },
              { k: "Engagement", v: "Package or tailored" },
            ],
          },
          {
            n: "04",
            t: "Software & automations",
            d: "Internal tools, integrations and automations — with AI where it helps — that do the boring work for you. We turn spreadsheets into processes that stand on their own.",
            meta: [
              { k: "Areas", v: "Ops · ERP · CRM" },
              { k: "Lead time", v: "6 to 20 weeks" },
              { k: "Engagement", v: "Tailored" },
            ],
          },
          {
            n: "05",
            t: "AI integrations (LLMs)",
            d: "Language models inside real processes: assistants that answer your clients, automations that save hours of work, content generated and curated. Concrete use cases only, with a clear return on the investment.",
            meta: [
              { k: "Areas", v: "Assistants · automations · content" },
              { k: "Where", v: "In the systems you already use" },
              { k: "Engagement", v: "Bespoke" },
            ],
          },
          {
            n: "06",
            t: "Maintenance & support",
            d: "After launch we don't disappear. Updates, security, backups and changes, with a dedicated channel and quick replies.",
            meta: [
              { k: "Format", v: "Monthly plan" },
              { k: "Reply", v: "< half a worked day" },
              { k: "Cancel", v: "Anytime" },
            ],
          },
        ],
      },
      {
        verb: "Keep online",
        tagline: "Your site, domain and email, kept online by us.",
        door: {
          text: "This is the work of Alpacode Hosting: your site (managed WordPress too), a domain in your name and email for a monthly fee, with a person who knows your site. In Italian.",
          label: "Go to hosting",
          href: hosting,
          rowLabel: "On Alpacode Hosting",
        },
        rows: [
          {
            n: "07",
            t: "Hosting, domain & email",
            d: "Your site on our server, the domain registered in your name, mailboxes on your domain. Updates, backups and certificates are on us; so is the move from your old host.",
            meta: [
              { k: "Format", v: "Monthly fee" },
              { k: "Also", v: "Managed WordPress" },
              { k: "Moving", v: "We do it" },
            ],
          },
        ],
      },
      {
        verb: "Grow",
        tagline: "What you'd normally ask a communication agency for, here under one roof.",
        door: {
          text: "This is the work of Alpacode Studio: social and content, brand, UX, campaigns and SEO, with ready-made packages. In Italian.",
          label: "Go to Alpacode Studio",
          href: studio,
          rowLabel: "On Alpacode Studio",
        },
        rows: [
          {
            n: "08",
            t: "Branding & visual identity",
            d: "Logo, palette, tone of voice and guidelines. The coordinated image that makes you look — and be — professional.",
            meta: [
              { k: "Delivery", v: "Ready brand kit" },
              { k: "Lead time", v: "2 to 4 weeks" },
              { k: "Engagement", v: "Brand Kit package" },
            ],
          },
          {
            n: "09",
            t: "UI/UX design",
            d: "Interfaces that are beautiful and easy to use. We study how people move and remove every bit of friction between them and the goal.",
            meta: [
              { k: "Areas", v: "Web · app · product" },
              { k: "Output", v: "Clickable prototypes" },
              { k: "Engagement", v: "Tailored" },
            ],
          },
          {
            n: "10",
            t: "Advertising & campaigns",
            d: "Google and Meta campaigns run with judgment: budget under control, results measured, no money wasted.",
            meta: [
              { k: "Channels", v: "Google · Meta" },
              { k: "Format", v: "Setup + management" },
              { k: "Engagement", v: "Fee + ad budget" },
            ],
          },
          {
            n: "11",
            t: "SEO & content",
            d: "We get you found by the people looking for you. Ranking, content and site speed, with numbers you can verify.",
            meta: [
              { k: "Tools", v: "Search Console · Analytics" },
              { k: "Timing", v: "Ongoing" },
              { k: "Engagement", v: "Project or retainer" },
            ],
          },
        ],
      },
      {
        verb: "Teach",
        tagline: "What we learn, we hand over. So you become independent.",
        rows: [
          {
            n: "12",
            t: "Courses & paths",
            d: "Practical paths for anyone who wants to find their way in digital, from first steps to deeper dives.",
            meta: [
              { k: "Format", v: "In person · remote" },
              { k: "Duration", v: "8 — 32 hours" },
              { k: "Programme", v: "On request" },
            ],
          },
          {
            n: "13",
            t: "Pro kits & resources",
            d: "Templates, starters and snippets ready to use, with documentation and updates over time.",
            meta: [
              { k: "Format", v: "Digital pack" },
              { k: "License", v: "Commercial" },
              { k: "Updates", v: "Over time" },
            ],
          },
          {
            n: "14",
            t: "Team training",
            d: "Bespoke training for companies, calibrated on your tools and your real cases, with support after class too.",
            meta: [
              { k: "Format", v: "In person · remote" },
              { k: "Duration", v: "From 1 day" },
              { k: "Support", v: "After the class too" },
            ],
          },
        ],
      },
    ],
  },
};
