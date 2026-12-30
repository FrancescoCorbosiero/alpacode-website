/* ============================================================
   What the studio sells from the site: the site guide and its
   marketing module, the crash course for freelancers, and the site
   built in the course, hosted by Alpacode.

   Buying on the site. Each offer has a `checkout`: null until the
   product exists on a payment provider; then its link and the
   provider:
     stripe        a Stripe Payment Link (the owner's choice): the
                   visitor pays on Stripe's page and comes back to
                   /grazie/; the site emails the files;
     gumroad       the product's gumroad.com link, on Gumroad's page:
                   Gumroad delivers the files.
   Without a checkout the button becomes "Chiedi", which opens the
   contact form with the product already chosen.
   `files` is what a Stripe sale delivers: names, never the files
   themselves (they are paid for, the repo is public). They sit on the
   server (lib/server/delivery.ts). How to set it all up: README,
   "Buying on the site".

   Prices are final prices to the consumer (no page says anything about VAT). The
   contents are a draft of each product: line them up with the real
   guide, module and course before selling.
   ============================================================ */

import { HOSTING_FEE } from "@shared/data/hosting-plan";
export type Provider = "stripe" | "gumroad";

export interface Checkout {
  provider: Provider;
  url: string;
}

export interface ProductFile {
  /** The file's name on the server, and the buyer's. */
  file: string;
  /** What it is, in the email's subject. */
  name: string;
  /** In the email's button: "Scarica la guida". */
  label: string;
}

export interface Offer {
  id: string;
  name: string;
  /** Euro, the final price; null until it's set. */
  price: number | null;
  checkout: Checkout | null;
  files: ProductFile[];
  blurb: string;
  includes: string[];
  featured?: boolean;
}

export interface Chapter {
  t: string;
  d: string;
}

export interface Qa {
  q: string;
  a: string;
}

export interface Product {
  slug: string;
  name: string;
  kind: string;
  /** On the index card. */
  line: string;
  /** From the cheapest offer; null until set. */
  from: number | null;
  accent: string;
}

/* ---------- The site guide ---------- */

/** Off since 30 December 2026: the owner isn't convinced by the guide
 *  "for now". Everything about it stays here, unseen; how to bring it
 *  back: README, "The guide, set aside". */
export const GUIDE_LIVE: boolean = false;

export const GUIDE = {
  name: "Guida Sito Vetrina",
  price: 22,
  chapters: [
    { t: "Prima del sito", d: "Cosa serve davvero, cosa è gratis e cosa no: dominio, spazio, email." },
    { t: "Il sito, con l'AI", d: "Struttura, testi e immagini con l'AI, senza scrivere una riga di codice." },
    { t: "Online", d: "Pubblicarlo, collegare il dominio, metterlo in sicurezza." },
    { t: "La gestione", d: "Aggiornarlo, fare i backup, non romperlo." },
  ] as Chapter[],
};

export const MARKETING = {
  name: "Modulo Marketing",
  price: 48,
  title: "Il sito c'è. Ora deve portarti clienti.",
  chapters: [
    { t: "Su Google", d: "La scheda della tua attività, e come farla vedere." },
    { t: "Le parole giuste", d: "Quelle che usano i tuoi clienti quando ti cercano." },
    { t: "Social e sito", d: "Dai post al sito, e dal sito ai messaggi." },
    { t: "Cosa funziona", d: "Misurare, e tenere solo quello che porta clienti." },
  ] as Chapter[],
};

const GUIDE_FILE: ProductFile = { file: "guida-sito-vetrina.pdf", name: GUIDE.name, label: "la guida" };
const MARKETING_FILE: ProductFile = { file: "modulo-marketing.pdf", name: MARKETING.name, label: "il modulo Marketing" };

export const GUIDE_OFFERS: Offer[] = [
  {
    id: "guida",
    name: "La guida",
    price: GUIDE.price,
    checkout: null,
    files: [GUIDE_FILE],
    blurb: "Crea e gestisci il tuo sito vetrina, da solo.",
    includes: ["La guida Sito Vetrina", "Da leggere su telefono o computer", "Tua, per sempre"],
  },
  {
    id: "guida-marketing",
    name: "Guida + Marketing",
    price: GUIDE.price + MARKETING.price,
    checkout: null,
    files: [GUIDE_FILE, MARKETING_FILE],
    blurb: "Il sito, e i clienti che lo trovano.",
    includes: ["La guida Sito Vetrina", `Il modulo Marketing (+${MARKETING.price} €)`, "Google, social, misure"],
    featured: true,
  },
];

export const GUIDE_QA: Qa[] = [
  {
    q: "Davvero il sito è gratis?",
    a: "Sì: la guida usa strumenti con un piano gratuito. Se vuoi un dominio tuo (nometuo.it) costa qualche euro l'anno, e la guida ti dice come prenderlo.",
  },
  {
    q: "Devo saper programmare?",
    a: "No. Se sai scrivere un messaggio, sai dare istruzioni all'AI: la guida ti dice quali, e in che ordine.",
  },
  {
    q: "Come la ricevo?",
    a: "In digitale, subito dopo l'acquisto: la scarichi dal link che ti arriva per email e la leggi da telefono o computer. È tua.",
  },
  {
    q: "E se mi blocco?",
    a: "Scrivici: ti diciamo come andare avanti. E se preferisci, il sito te lo fa Alpacode.",
  },
];

/* ---------- The crash course ---------- */

export const COURSE = {
  name: "AI al lavoro",
  /** Euro, the final price; null until it's set (the page then asks). */
  price: null as number | null,
  checkout: null as Checkout | null,
  files: [] as ProductFile[],
  modules: [
    { t: "Cosa delegare", d: "Cosa dare all'AI, cosa no, e come controllare quello che fa." },
    { t: "I tuoi assistenti", d: "Istruzioni e flussi per il tuo mestiere: email, preventivi, contenuti, ricerche." },
    { t: "Il tuo sito, con l'AI", d: "Lo costruisci durante il corso. Lo ospita Alpacode: il primo anno è gratis." },
    { t: "Lavoro nuovo", d: "Il tempo che ti restituisce, trasformato in servizi e clienti." },
  ] as Chapter[],
};

/** The scene on the course page: the needle goes from fear to leverage. */
export const METER = [
  { word: "PAURA", t: "«Mi ruberà il lavoro.»", d: "Lo ruba a chi la subisce. Non a chi la usa." },
  { word: "METODO", t: "Le dai i compiti giusti.", d: "Nell'ordine giusto, con le istruzioni giuste: in poche ore fa il lavoro di un team." },
  { word: "LEVA", t: "Il tempo torna a te.", d: "E diventa lavoro nuovo: più clienti, più servizi, gli stessi giorni." },
];

export const COURSE_QA: Qa[] = [
  {
    q: "Funziona per il mio lavoro?",
    a: "Se il tuo lavoro passa da un computer, sì: il corso parte da quello che fanno tutti i professionisti — email, preventivi, contenuti, ricerche — e lo porta sul tuo mestiere.",
  },
  {
    q: "Devo già saper usare l'AI?",
    a: "No: si parte da zero. Alla fine hai i tuoi assistenti, pronti al lavoro.",
  },
  {
    q: "Il sito gratis ha dei vincoli?",
    a: `Il primo anno lo ospita Alpacode, gratis. Dal secondo, se vuoi tenerlo online, c'è il piano di Alpacode Hosting: ${HOSTING_FEE.price} € ${HOSTING_FEE.per}, e lo disdici quando vuoi.`,
  },
];

/* ---------- The index ---------- */

const GUIDE_PRODUCT: Product = {
  slug: "guida-sito-vetrina",
  name: GUIDE.name,
  kind: "Guida · fai da te",
  line: "Il tuo sito vetrina, fatto da te con l'AI: dalla prima pagina al sito online. Con il modulo Marketing, anche i clienti che lo trovano.",
  from: GUIDE.price,
  accent: "#d4ff3a",
};

export const PRODUCTS: Product[] = [
  ...(GUIDE_LIVE ? [GUIDE_PRODUCT] : []),
  {
    slug: "ai-al-lavoro",
    name: `Crash course «${COURSE.name}»`,
    kind: "Crash course · per partite IVA",
    line: "L'AI al lavoro sul tuo mestiere, e il tuo sito costruito durante il corso: lo ospita Alpacode, gratis il primo anno.",
    from: COURSE.price,
    accent: "#9d8cff",
  },
];

/** True once at least one product can be bought here: until then the
 *  pages say "write to us", not "you buy it here". */
export const ON_SALE: boolean = [...(GUIDE_LIVE ? GUIDE_OFFERS : []), COURSE].some((o) => o.checkout !== null);
