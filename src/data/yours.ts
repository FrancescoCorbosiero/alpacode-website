import type { TradeSlug } from "@shared/data/trades";
import type { Lang } from "../i18n/types";

/* ============================================================
   «Your business, online»: the home's block «Come e perché» plays the
   pitch on the visitor's own business (components/home/YourSite.astro).
   They write its name and pick a trade; the example site, its Google
   result and the first request take them on. An example, and it says
   so: the default name is «La tua attività», never a made-up client.
   The trades are the ones with a page of their own (shared/data/trades).
   ============================================================ */
export interface YoursTrade {
  slug: TradeSlug;
  chip: string;
  /** The link to the trade's page. */
  link: string;
  /** What people type on Google. */
  query: string;
  kicker: string;
  title: string;
  sub: string;
  act: string;
  /** The first request: who writes, what they ask. */
  from: string;
  ask: string;
}
export interface YoursData {
  ask: string;
  placeholder: string;
  tradeLabel: string;
  name: string;
  example: string;
  steps: { id: "search" | "site" | "clients"; t: string }[];
  before: string;
  after: string;
  compare: string;
  nav: string[];
  note: string;
  now: string;
  old: { hello: string; links: string[]; body: string; wip: string; best: string; count: string };
  trades: YoursTrade[];
}

export const yours: Record<Lang, YoursData> = {
  it: {
    ask: "Provalo con la tua attività",
    placeholder: "Scrivi il nome",
    tradeLabel: "Di cosa ti occupi?",
    name: "La tua attività",
    example: "Un esempio",
    steps: [
      { id: "search", t: "Visibile su Google" },
      { id: "site", t: "Credibile" },
      { id: "clients", t: "Ti porta clienti" },
    ],
    before: "Prima",
    after: "Dopo",
    compare: "Confronta il sito datato con quello nuovo",
    nav: ["Servizi", "Contatti"],
    note: "Nuova richiesta dal sito",
    now: "adesso",
    old: {
      hello: "Benvenuti nel sito di",
      links: ["Home page", "Chi siamo", "Servizi", "Foto", "Link utili", "Scrivici"],
      body: "Siamo lieti di darvi il benvenuto nel nostro sito internet. Cliccate sui link a sinistra per navigare.",
      wip: "Sito in aggiornamento",
      best: "Ottimizzato per 800x600",
      count: "Visitatore n.",
    },
    trades: [
      {
        slug: "coach-consulenti",
        chip: "Coach e consulenti",
        link: "Siti per coach e consulenti",
        query: "business coach per piccole imprese",
        kicker: "Coaching e consulenza",
        title: "Un passo alla volta, nella direzione giusta.",
        sub: "Percorsi individuali per chi guida un'attività.",
        act: "Fissa un incontro",
        from: "Giulia",
        ask: "Buongiorno, vorrei fissare un primo incontro. Giovedì pomeriggio è libero?",
      },
      {
        slug: "liberi-professionisti",
        chip: "Liberi professionisti",
        link: "Siti per liberi professionisti",
        query: "studio professionale vicino a me",
        kicker: "Studio professionale",
        title: "Risposte chiare alle questioni complicate.",
        sub: "Seguiamo persone e imprese, in studio e online.",
        act: "Richiedi un appuntamento",
        from: "Marco",
        ask: "Buongiorno, avrei bisogno di una consulenza. Quando posso passare in studio?",
      },
      {
        slug: "educatori-cinofili",
        chip: "Educatori cinofili",
        link: "Siti per educatori cinofili",
        query: "educatore cinofilo vicino a me",
        kicker: "Educazione cinofila",
        title: "Capirsi, a sei zampe.",
        sub: "Percorsi per cuccioli, adulti e famiglie.",
        act: "Prenota una lezione",
        from: "Sara",
        ask: "Ciao, abbiamo appena preso un cucciolo di quattro mesi. Da dove si comincia?",
      },
      {
        slug: "olistica-yoga",
        chip: "Yoga e olistica",
        link: "Siti per yoga e olistica",
        query: "lezioni di yoga vicino a me",
        kicker: "Yoga e benessere",
        title: "Un'ora per te, ogni settimana.",
        sub: "Lezioni in piccoli gruppi e incontri individuali.",
        act: "Prova una lezione",
        from: "Elena",
        ask: "Buonasera, non ho mai fatto yoga. Posso provare una lezione del martedì?",
      },
    ],
  },
  en: {
    ask: "Try it with your business",
    placeholder: "Type its name",
    tradeLabel: "What do you do?",
    name: "Your business",
    example: "An example",
    steps: [
      { id: "search", t: "Visible on Google" },
      { id: "site", t: "Credible" },
      { id: "clients", t: "Brings you clients" },
    ],
    before: "Before",
    after: "After",
    compare: "Compare the dated site with the new one",
    nav: ["Services", "Contact"],
    note: "New request from the site",
    now: "now",
    old: {
      hello: "Welcome to the site of",
      links: ["Home page", "About us", "Services", "Photos", "Useful links", "Write to us"],
      body: "We are pleased to welcome you to our internet site. Click on the links on the left to navigate.",
      wip: "Site being updated",
      best: "Best viewed at 800x600",
      count: "Visitor no.",
    },
    trades: [
      {
        slug: "coach-consulenti",
        chip: "Coaches & consultants",
        link: "Sites for coaches & consultants",
        query: "business coach for small companies",
        kicker: "Coaching & consulting",
        title: "One step at a time, the right way.",
        sub: "One-to-one programs for people running a business.",
        act: "Book a meeting",
        from: "Giulia",
        ask: "Hello, I'd like to book a first meeting. Is Thursday afternoon free?",
      },
      {
        slug: "liberi-professionisti",
        chip: "Licensed professionals",
        link: "Sites for licensed professionals",
        query: "professional practice near me",
        kicker: "Professional practice",
        title: "Clear answers to complicated matters.",
        sub: "For people and companies, in person and online.",
        act: "Request an appointment",
        from: "Marco",
        ask: "Hello, I need some advice. When could I come by the office?",
      },
      {
        slug: "educatori-cinofili",
        chip: "Dog trainers",
        link: "Sites for dog trainers",
        query: "dog trainer near me",
        kicker: "Dog training",
        title: "Six legs, one language.",
        sub: "Programs for puppies, adult dogs and families.",
        act: "Book a lesson",
        from: "Sara",
        ask: "Hi, we've just brought home a four-month-old puppy. Where do we start?",
      },
      {
        slug: "olistica-yoga",
        chip: "Yoga & holistic",
        link: "Sites for yoga & holistic",
        query: "yoga classes near me",
        kicker: "Yoga & wellness",
        title: "An hour for you, every week.",
        sub: "Small group classes and one-to-one sessions.",
        act: "Try a class",
        from: "Elena",
        ask: "Good evening, I've never done yoga. Could I try a Tuesday class?",
      },
    ],
  },
};
