/* ============================================================
   /per/<slug>/ — the site made for a trade: one page per kind of
   professional, on one template (pages/per/[slug].astro). The trades
   and their addresses: shared/data/trades.ts (the house links them and
   redirects its old /offerta/<slug> here).

   A new trade: its slug there, its entry here, its card in
   tools/og/studio.mjs (npm run og -- studio).
   What's shared (the two versions, the steps, the questions) is said
   once, so every page offers the same thing. The guide's page says a
   site can cost nothing if you make it yourself: here it's the other
   step, made for you.
   ============================================================ */
import { TRADES, type TradeSlug } from "@shared/data/trades";
import type { PageHead } from "./pages";
import type { Chapter, Qa } from "./products";

export interface Trade {
  slug: TradeSlug;
  /** The trade's name, as the lead's label and the breadcrumb say it. */
  name: string;
  /** On the index card: what they'd say. */
  who: string;
  head: PageHead;
  accent: string;
  /** What their clients type into Google. */
  search: string;
  /** Three reasons, from their working day. */
  why: { title: string; items: Chapter[] };
}

const COPY: Record<TradeSlug, Omit<Trade, "slug" | "name">> = {
  "coach-consulenti": {
    who: "Vendo la mia competenza.",
    accent: "#ff6b1a",
    head: {
      sticker: "Per coach e consulenti",
      ghost: "COACH",
      turn: ["La tua competenza ", { from: "online non si vede?", to: "adesso si vede." }],
      said: "La tua competenza online non si vede? Adesso si vede.",
      lede: "Coach, consulente, formatore: il primo colloquio oggi avviene online. Un sito curato fa la differenza tra «ci penso» e «prenoto». Lo costruiamo noi, con dominio, hosting ed email.",
      meta: {
        title: "Sito per coach e consulenti, con dominio e hosting — Alpacode Studio",
        description: "Il sito per coach, consulenti e formatori, fatto per te: dominio, hosting, prenotazioni. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-coach-consulenti.png",
      },
    },
    search: "coach professionale vicino a me",
    why: {
      title: "Prima di parlarti, ti cercano.",
      items: [
        { t: "Autorevole, subito", d: "Un sito serio dice quanto vali prima ancora di parlare." },
        { t: "L'agenda, collegata", d: "Calendario e modulo contatti: chi è convinto prenota, senza dieci messaggi." },
        { t: "I risultati, raccontati", d: "Casi e testimonianze dei tuoi clienti, dove chi ti valuta li trova." },
      ],
    },
  },
  "liberi-professionisti": {
    who: "Sono iscritto a un albo.",
    accent: "#3ec8ff",
    head: {
      sticker: "Per chi ha un albo",
      ghost: "STUDIO",
      turn: ["Chi ti cerca ", { from: "trova una directory?", to: "trova te." }],
      said: "Chi ti cerca trova una directory? Ora trova te.",
      lede: "Avvocato, commercialista, architetto, psicologo: chi ha bisogno di te parte da una ricerca. Senza un sito tuo, a presentarti è una directory. Ne costruiamo uno serio, con dominio, hosting ed email.",
      meta: {
        title: "Sito per liberi professionisti, con dominio e hosting — Alpacode Studio",
        description: "Il sito per avvocati, commercialisti, architetti e psicologi, fatto per te: dominio, hosting, privacy. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-liberi-professionisti.png",
      },
    },
    search: "commercialista monza",
    why: {
      title: "Il tuo studio, anche online.",
      items: [
        { t: "Una presenza credibile", d: "Uno studio online all'altezza del lavoro che fai." },
        { t: "Privacy e cookie, a posto", d: "Informative, consensi e dati dei moduli: ce ne occupiamo insieme al sito." },
        { t: "Il primo appuntamento", d: "Un modulo riservato per le richieste, e per fissare il primo incontro." },
      ],
    },
  },
  "educatori-cinofili": {
    who: "Lavoro con i cani.",
    accent: "#2ee6c5",
    head: {
      sticker: "Per educatori cinofili",
      ghost: "BAU",
      turn: ["Il tuo metodo ", { from: "lo conosce solo il campo?", to: "ha un posto suo." }],
      said: "Il tuo metodo lo conosce solo il campo? Ora ha un posto suo.",
      lede: "Il passaparola riempie i corsi, i social tengono vivo il gruppo. Ma chi cerca «educatore cinofilo» nella tua zona trova altri. Un sito tuo mette ordine: chi sei, il metodo, i percorsi, le prenotazioni. Lo costruiamo noi, con dominio, hosting ed email.",
      meta: {
        title: "Sito per educatori cinofili, con dominio e hosting — Alpacode Studio",
        description: "Il sito per educatori e addestratori cinofili, fatto per te: metodo, percorsi e prenotazioni in un posto solo. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-educatori-cinofili.png",
      },
    },
    search: "educatore cinofilo vicino a me",
    why: {
      title: "Un cucciolo a casa. E ora?",
      items: [
        { t: "Trovato, non solo seguito", d: "Chi ha appena preso un cucciolo parte da Google, non da Instagram." },
        { t: "Basta link sparsi", d: "Form di Google, Calendly, pagine social: tutto in un posto solo, ed è tuo." },
        { t: "Percorsi chiari", d: "Metodo, percorsi e prezzi spiegati bene: chi ti scrive ha già capito cosa fai." },
      ],
    },
  },
  "olistica-yoga": {
    who: "Mi occupo di corpo e mente.",
    accent: "#9d8cff",
    head: {
      sticker: "Per yoga e olistica",
      ghost: "RESPIRA",
      turn: ["La tua pratica ", { from: "si perde tra le storie?", to: "ha una casa." }],
      said: "La tua pratica si perde tra le storie? Ora ha una casa.",
      lede: "Discipline, percorsi, sensibilità: nessuno lavora come te. Ma sui social tutto scorre e tutto si somiglia. Un sito tuo dà ordine a quello che fai: chi sei, le pratiche, gli orari, le prenotazioni. Lo costruiamo noi, con dominio, hosting ed email.",
      meta: {
        title: "Sito per yoga e discipline olistiche, con dominio e hosting — Alpacode Studio",
        description: "Il sito per insegnanti di yoga e operatori olistici, fatto per te: pratiche, orari e prenotazioni in un posto solo. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-olistica-yoga.png",
      },
    },
    search: "lezioni di yoga vicino a me",
    why: {
      title: "Uno spazio che ti somiglia.",
      items: [
        { t: "La tua energia, non un template", d: "Un sito che rispecchia il tuo modo di lavorare, dalle parole ai colori." },
        { t: "Le pratiche, in chiaro", d: "Discipline, orari e prezzi in ordine, non sparsi tra post e storie." },
        { t: "Anche chi non ti segue", d: "Su Google ti cerca chi non ti conosce ancora: con la tua disciplina e la tua zona." },
      ],
    },
  },
};

export const TRADE_PAGES: Trade[] = TRADES.map((t) => ({ slug: t.slug, name: t.label.it, ...COPY[t.slug] }));

/** The index, /per/. */
export const TRADES_HEAD: PageHead = {
  sticker: "Siti fatti per te",
  ghost: "PER TE",
  turn: ["Il sito ", { from: "lo devi fare tu?", to: "lo facciamo noi." }],
  said: "Il sito lo devi fare tu? No: lo facciamo noi.",
  lede: "Progettato e scritto per il tuo mestiere, con dominio, hosting, email e manutenzione. Un servizio annuale: lo vedi finito prima che vada online.",
  meta: {
    title: "Siti per professionisti, con dominio e hosting — Alpacode Studio",
    description: "Il sito per il tuo mestiere, fatto per te: coach e consulenti, liberi professionisti, educatori cinofili, yoga e olistica. Con dominio, hosting ed email.",
    og: "/og-studio-per.png",
  },
};

/** The two versions, the same for every trade. `id` is the offer the
 *  form sends. */
export const VERSIONS = [
  {
    id: "sito-completo",
    name: "Il sito completo",
    blurb: "Tutto quello che serve per stare online: lo costruiamo, lo pubblichiamo e lo seguiamo per un anno.",
    includes: [
      "Il sito, scritto e progettato su misura",
      "Il dominio (per esempio nometuo.it)",
      "L'hosting, gestito da noi",
      "Le caselle email sul tuo dominio",
      "Manutenzione e piccole modifiche",
      "Certificato e backup automatici",
    ],
  },
  {
    id: "sito-extra",
    name: "Il sito + gli extra",
    blurb: "Lo stesso sito, con i servizi che aiutano a farlo trovare.",
    includes: [
      "Tutto il sito completo",
      "La SEO di base",
      "La scheda Google della tua attività",
      "I tuoi canali social collegati",
      "Le prenotazioni dal sito",
      "Un report al mese: visite e contatti",
    ],
  },
] as const;

export const TRADE_STEPS = [
  { t: "Ci scrivi", d: "Due minuti di modulo, qui sotto. Ti risponde una persona." },
  { t: "Lo costruiamo", d: "Testi, grafica, dominio, hosting: partiamo da quello che fai." },
  { t: "Lo vedi finito", d: "Il sito completo, non una bozza. Lo rivediamo insieme." },
  { t: "Va online", d: "Quando lo approvi tu. Da lì lo seguiamo noi." },
];

export const TRADE_QA: Qa[] = [
  {
    q: "Vedo il sito prima che vada online?",
    a: "Sì. Te lo mostriamo finito, lo rivediamo insieme e va online solo quando lo approvi.",
  },
  {
    q: "Cosa comprende il servizio?",
    a: "Il sito completo, il dominio, l'hosting, le caselle email professionali e la manutenzione per il primo anno, piccole modifiche comprese.",
  },
  {
    q: "Il sito ce l'ho già. Mi serve lo stesso?",
    a: "No: se ti basta tenerlo online, c'è Alpacode Hosting (hosting.alpacode.it), con il sito, il dominio e l'email in un canone mensile. Lì le modifiche sono a parte; qui il sito lo facciamo noi, e le piccole modifiche sono comprese.",
  },
  {
    q: "E dal secondo anno?",
    a: "Il servizio si rinnova di anno in anno, con le stesse cose: sito, dominio, hosting, email e manutenzione.",
  },
  {
    q: "Posso aggiornare i contenuti da solo?",
    a: "Sì. Le piccole modifiche le facciamo noi, comprese nel servizio. Se preferisci gestirlo tu, ti lasciamo gli accessi e una breve guida.",
  },
  {
    q: "E se voglio farlo da me?",
    a: "Si può: la Guida Sito Vetrina ti porta dalla prima pagina al sito online, con l'AI. Il sito fatto da te non costa niente; la guida, 22 €.",
  },
];
