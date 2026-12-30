/* ============================================================
   /per/<slug>/ — the site made for a trade: one page per kind of
   professional, on one template (pages/per/[slug].astro). The trades
   and their addresses: shared/data/trades.ts (the house has
   its own page for each, /offerta/<slug>, for the bespoke site: another
   offer, other words, another search. Never copy a sentence across).

   A new trade: its slug there, its entry here, its card in
   tools/og/studio.mjs (npm run og -- studio).
   What's shared (the two versions, the steps, the questions) is said
   once, so every page offers the same thing.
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
  /** The page told with the trade's own things (components/trade/). */
  show: TradeShow;
}

/** The trade's animal: it looks over the hero's phone and the form, and
 *  picks the scene (components/trade/Scene.astro). */
export type Animal = "dog" | "goat" | "owl" | "cat";

export interface TradeShow {
  animal: Animal;
  /** The colours beside `accent`: the dark one, the pale one, the middle. */
  tone: { deep: string; soft: string; mid: string };
  /** The example site on the hero's phone: no invented name or review. */
  site: { role: string; hook: string; action: string; list: { t: string; d: string }[] };
  /** The scene's title. */
  scene: { hand: string; title: string };
  /** Four pieces: what each is today (`was`), what it is on the site (`home`). */
  loose: { t: string; was: string; home: string }[];
  /** The note over the four steps. */
  steps: string;
  /** The form's title. */
  close: string;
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
      lede: "Chi sta per sceglierti ti cerca. Se trova un profilo e due righe di bio, passa al prossimo. Il sito te lo facciamo noi, pronto da usare: dominio, hosting, email e piccole modifiche in un servizio annuale.",
      meta: {
        title: "Sito per coach e consulenti, con dominio e hosting — Alpacode Studio",
        description: "Il sito pronto per coach, consulenti e formatori: lo facciamo noi, in un servizio annuale con dominio, hosting, email e piccole modifiche. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-coach-consulenti.png",
      },
    },
    search: "coach professionale vicino a me",
    why: {
      title: "Prima di parlarti, ti cercano.",
      items: [
        { t: "Autorevole, subito", d: "Chi arriva capisce in un minuto cosa fai, per chi e come." },
        { t: "L'agenda, collegata", d: "Chi è convinto prenota da solo, senza dieci messaggi per trovare un'ora." },
        { t: "I risultati, raccontati", d: "Le storie dei tuoi clienti in una pagina, non in fondo a un feed." },
      ],
    },
    show: {
      animal: "goat",
      tone: { deep: "#4a1a02", soft: "#ffe6d3", mid: "#c94a05" },
      site: {
        role: "Coaching e formazione",
        hook: "Da dove vuoi ripartire?",
        action: "Prenota una prima call",
        list: [
          { t: "Percorsi individuali", d: "Un obiettivo alla volta" },
          { t: "Per i team", d: "In azienda, con chi c'è già" },
          { t: "Workshop", d: "In gruppo, dal vivo" },
        ],
      },
      scene: { hand: "e alla fine, quando?", title: "Dieci messaggi per un'ora. Oppure un tocco." },
      loose: [
        { t: "Prima call", was: "Martedì riesci?", home: "Prenotata" },
        { t: "Percorso", was: "No, meglio giovedì", home: "Prenotato" },
        { t: "Workshop", was: "Giovedì sono in aula", home: "Prenotato" },
        { t: "Prima call", was: "Allora ti faccio sapere", home: "Prenotata" },
      ],
      steps: "quattro salti",
      close: "Il primo passo è tuo.",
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
      lede: "Nella lista di una directory sei un nome tra tanti, con lo stesso riquadro degli altri. Ti diamo un posto tuo, fatto da noi: dominio, hosting, email e piccole modifiche in un servizio annuale.",
      meta: {
        title: "Sito per liberi professionisti, con dominio e hosting — Alpacode Studio",
        description: "Il sito pronto per avvocati, commercialisti, architetti e psicologi: un servizio annuale con dominio, hosting, email e piccole modifiche. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-liberi-professionisti.png",
      },
    },
    search: "commercialista monza",
    why: {
      title: "Il tuo studio, anche online.",
      items: [
        { t: "Una presenza credibile", d: "Il tuo nome, le tue materie, il tuo indirizzo: non un riquadro uguale agli altri." },
        { t: "Privacy e cookie, a posto", d: "Informative, consensi e dati dei moduli: ce ne occupiamo insieme al sito." },
        { t: "Il primo appuntamento", d: "Ti scrivono dal sito, e il primo incontro si fissa da lì." },
      ],
    },
    show: {
      animal: "owl",
      tone: { deep: "#08294a", soft: "#e3f3ff", mid: "#1b7fc4" },
      site: {
        role: "Studio professionale",
        hook: "Partiamo dal tuo caso.",
        action: "Fissa il primo incontro",
        list: [
          { t: "Di cosa mi occupo", d: "Le materie, una per una" },
          { t: "Lo studio", d: "Dove siamo e quando" },
          { t: "Prima di venire", d: "Che cosa portare" },
        ],
      },
      scene: { hand: "trova le differenze", title: "Nella lista siete tutti uguali. Esci dalla lista." },
      loose: [
        { t: "Le materie", was: "", home: "Spiegate una per una" },
        { t: "Lo studio", was: "", home: "Indirizzo, orari, come arrivare" },
        { t: "Chi sei", was: "", home: "Il tuo percorso, il tuo albo" },
        { t: "Primo incontro", was: "", home: "Nuova richiesta dal sito" },
      ],
      steps: "quattro passaggi",
      close: "Apriamo la pratica.",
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
      lede: "Il divano è già mangiato e il cucciolo ha tre mesi: qualcuno, stasera, cerca uno come te. Fatti trovare con un sito che facciamo noi: dominio, hosting, email e piccole modifiche in un servizio annuale.",
      meta: {
        title: "Sito per educatori cinofili, con dominio e hosting — Alpacode Studio",
        description: "Il sito pronto per educatori e addestratori cinofili: lo facciamo noi, in un servizio annuale con dominio, hosting, email e piccole modifiche. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-educatori-cinofili.png",
      },
    },
    search: "educatore cinofilo vicino a me",
    why: {
      title: "Un cucciolo a casa. E ora?",
      items: [
        { t: "Trovato, non solo seguito", d: "Il gruppo ti segue già. Chi ha un cucciolo da ieri, ancora no." },
        { t: "Un link solo", d: "Iscrizioni, orari, contatti: in bio ne metti uno, e porta a casa tua." },
        { t: "Percorsi chiari", d: "Puppy class, base, agility: chi ti scrive sa già cosa chiederti." },
      ],
    },
    show: {
      animal: "dog",
      tone: { deep: "#0b3b33", soft: "#ffe9c9", mid: "#1f9d7c" },
      site: {
        role: "Educazione cinofila",
        hook: "Il cane giusto ce l'hai già.",
        action: "Prenota la prima lezione",
        list: [
          { t: "Puppy class", d: "Per chi ha un cucciolo" },
          { t: "Educazione base", d: "In campo e in città" },
          { t: "Agility", d: "Per chi vuole correre" },
        ],
      },
      scene: { hand: "riporta!", title: "Oggi è sparso. Sul tuo sito torna tutto." },
      loose: [
        { t: "Orari", was: "in una storia", home: "Sempre lì, anche domani" },
        { t: "Iscrizioni", was: "in un modulo a parte", home: "Si compilano sul sito" },
        { t: "Percorsi", was: "spiegati in chat", home: "Una pagina ciascuno" },
        { t: "Contatti", was: "in fondo alla bio", home: "A un tocco, ovunque" },
      ],
      steps: "quattro rimbalzi",
      close: "Ora lancia tu.",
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
      lede: "Una storia dura un giorno. L'orario delle lezioni serve tutto l'anno. Ti facciamo noi un posto che resta: dominio, hosting, email e piccole modifiche in un servizio annuale.",
      meta: {
        title: "Sito per yoga e discipline olistiche, con dominio e hosting — Alpacode Studio",
        description: "Il sito pronto per insegnanti di yoga e operatori olistici: un servizio annuale con dominio, hosting, email e piccole modifiche. Lo vedi finito prima che vada online.",
        og: "/og-studio-per-olistica-yoga.png",
      },
    },
    search: "lezioni di yoga vicino a me",
    why: {
      title: "Uno spazio che ti somiglia.",
      items: [
        { t: "La tua energia, non un template", d: "Le parole e i colori partono da te, non da una schermata già vista." },
        { t: "Le pratiche, in chiaro", d: "Che cosa fai, quando e quanto costa: si legge senza scorrere tre mesi di post." },
        { t: "Anche chi non ti segue", d: "C'è chi scrive «yoga» e il nome del tuo quartiere, e non sa ancora che esisti." },
      ],
    },
    show: {
      animal: "cat",
      tone: { deep: "#2a1b63", soft: "#efe9ff", mid: "#6a55d8" },
      site: {
        role: "Yoga e benessere",
        hook: "Un'ora solo per te.",
        action: "Prenota una lezione",
        list: [
          { t: "Le pratiche", d: "Che cosa facciamo, e per chi" },
          { t: "Gli orari", d: "Tutta la settimana" },
          { t: "I trattamenti", d: "Su appuntamento" },
        ],
      },
      scene: { hand: "dopo un giorno, puf", title: "Le storie spariscono. La tua pratica resta." },
      loose: [
        { t: "Yoga", was: "storia di ieri", home: "Mattina e sera" },
        { t: "Respiro", was: "storia di lunedì", home: "In piccoli gruppi" },
        { t: "Meditazione", was: "reel di maggio", home: "Anche per chi inizia" },
        { t: "Trattamenti", was: "nelle storie in evidenza", home: "Su appuntamento" },
      ],
      steps: "quattro respiri",
      close: "Inspira. Scrivici.",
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
  lede: "Progettato e scritto per il tuo mestiere, con dominio, hosting, email e manutenzione. 300 € l'anno: lo vedi finito prima che vada online.",
  meta: {
    title: "Siti per professionisti, con dominio e hosting — Alpacode Studio",
    description: "Il sito per il tuo mestiere, fatto per te: coach e consulenti, liberi professionisti, educatori cinofili, yoga e olistica. Con dominio, hosting ed email.",
    og: "/og-studio-per.png",
  },
};

/** What the yearly service costs, in euro, the final price: the same for
 *  every trade (the owner, 30 December). The version with the extras has
 *  no price yet: null shows "Su richiesta". */
export const YEARLY = 300;
export const VERSION_PRICE: Record<string, number | null> = {
  "sito-completo": YEARLY,
  "sito-extra": null,
};

/** The two versions, the same for every trade. `id` is the offer the
 *  form sends. */
export const VERSIONS = [
  {
    id: "sito-completo",
    name: "Il sito completo",
    blurb: "Tutto quello che serve per stare online: lo costruiamo, lo pubblichiamo e lo seguiamo per un anno.",
    includes: [
      "Il sito, scritto e progettato per te",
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
    q: "Quanto costa, e cosa comprende?",
    a: "300 € l'anno. Comprende il sito completo, il dominio, l'hosting, le caselle email professionali e la manutenzione per il primo anno, piccole modifiche comprese.",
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
    q: "E se mi serve qualcosa di più particolare?",
    a: "Un'area riservata, i tuoi programmi collegati, funzioni solo tue: è un progetto su misura, e lo fa Alpacode su alpacode.it.",
  },
];
