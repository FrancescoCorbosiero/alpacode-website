import type { Lang, Localized } from "../i18n/types";

/* ============================================================
   Campaigns — data-driven advertising landing pages.

   Each entry in CAMPAIGNS generates one pre-rendered landing
   page at /offerta/<slug> (IT) and /en/offerta/<slug> (EN), on
   the landing kit (components/landing/OfferLanding.astro).

   To launch a new target: add one object to CAMPAIGNS. Copy
   and SEO all live here — no new components.

   The offer here is the bespoke site, a project: what's included goes
   in the written proposal. The ready-made one, a yearly service, is
   Alpacode Studio's: each trade has its page there too
   (sites/studio/src/data/trades.ts), with its own copy and its own SEO.
   Two pages for one trade must never say the same sentence, nor aim at
   the same search: here "sito web su misura", there "con dominio e
   hosting".

   The shared offer, stats, steps, promises and FAQ are kept in
   one place so every campaign stays consistent; only the
   audience-specific bits (hero, pains, search) differ.
   Copy rules: docs/landing-factory.md — say what's included
   and how it's done. No prices on alpacode.it (they belong to
   the studio's products), never the price-reassurance tic.
   ============================================================ */

export type CampaignSlug =
  | "coach-consulenti"
  | "liberi-professionisti"
  | "educatori-cinofili"
  | "olistica-yoga";

/** The two versions of the offer, shown as tabs on every page. */
export type VariantId = "su-misura" | "su-misura-funzioni";

export interface OfferVariant {
  id: VariantId;
  /** Short label for the tab (and the lead form's choice). */
  tab: Localized;
  /** Headline on the proposal sheet. */
  headline: Localized;
  blurb: Localized;
  /** What's included — the checklist. */
  includes: Localized[];
  /** The line under the headline: what the service is. */
  note: Localized;
}

export interface Campaign {
  slug: CampaignSlug;
  /** Audience name, used in headings and the lead tag. */
  audience: Localized;
  /** The handwritten kicker above the hero headline. */
  eyebrow: Localized;
  hero: {
    line1: Localized;
    line2: Localized;
    lede: Localized;
    /** The pen corrects line 2: `strike` (a piece of it) is struck
     *  through and `write` (may be empty) handwritten above it. Without
     *  it, line 2 is underlined. */
    fix?: { strike: Localized; write: Localized };
  };
  /** Hero image. `id` resolves to src/assets/campaigns/<id>.<ext> when that
   *  file exists (optimized by Astro); otherwise `src` (Unsplash) is used. */
  heroImage: { id: string; src: string; alt: Localized };
  /** What their clients type into Google (the search scene). */
  search: Localized;
  /** Audience-specific reasons the offer answers: exactly three. */
  pains: { k: Localized; v: Localized }[];
  meta: { title: Localized; description: Localized };
  /** The line other landings use to point here (data/audiences.ts). */
  portal: Localized;
}

/** Build an Unsplash URL at a sensible delivery size.
 *  Hotlinked at runtime by the visitor's browser — no build dependency. */
export const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ---------- Shared building blocks ---------- */

/** Italy's digital gap — real, citable figures. Attribution shown; `bar`
 *  draws Italy against the EU where the source gives both. */
export const STATS: { value: string; label: Localized; source: string; bar?: { it: number; eu: number } }[] = [
  {
    value: "45,8%",
    label: {
      it: "degli italiani ha almeno competenze digitali di base (UE: 55,5%)",
      en: "of Italians have at least basic digital skills (EU: 55.5%)",
    },
    source: "Istat, Rapporto annuale 2025 (dati 2023)",
    bar: { it: 45.8, eu: 55.5 },
  },
  {
    value: "20,8%",
    label: {
      it: "delle imprese italiane con almeno 10 addetti ha venduto online nel 2025",
      en: "of Italian companies with at least 10 people sold online in 2025",
    },
    source: "Istat, Imprese e ICT 2026",
  },
];

/** The two versions. */
export const VARIANTS: OfferVariant[] = [
  {
    id: "su-misura",
    tab: { it: "Il sito su misura", en: "The bespoke site" },
    headline: { it: "Un sito progettato attorno a te.", en: "A site designed around you." },
    blurb: { it: "Struttura, testi e grafica partono da come lavori, non da un modello. Lo progettiamo, lo pubblichiamo e restiamo per quello che cambia.", en: "Structure, copy and design start from how you work, not from a template. We design it, publish it and stay for what changes." },
    includes: [
      { it: "Struttura e grafica disegnate per la tua attività", en: "Structure and design drawn for your business" },
      { it: "Testi scritti con le parole che cercano i tuoi clienti", en: "Copy written with the words your clients search for" },
      { it: "Veloce e chiaro sul telefono", en: "Fast and clear on a phone" },
      { it: "Moduli per contatti, richieste e preventivi", en: "Forms for contacts, requests and quotes" },
      { it: "Dominio, hosting ed email: ci pensiamo noi, o usiamo i tuoi", en: "Domain, hosting and email: we take care of them, or use yours" },
      { it: "Un pannello semplice per cambiare testi e foto", en: "A simple panel to change text and photos" },
    ],
    note: { it: "Un progetto su misura: pagine, funzioni, tempi e costo sono nella proposta scritta.", en: "A bespoke project: pages, features, timing and cost are in the written proposal." },
  },
  {
    id: "su-misura-funzioni",
    tab: { it: "Il sito + le funzioni", en: "The site + the features" },
    headline: { it: "Lo stesso sito, che lavora con te.", en: "The same site, working with you." },
    blurb: { it: "Tutto il sito su misura, più quello che ti toglie lavoro: prenotazioni, un'area riservata, i tuoi strumenti collegati.", en: "Everything in the bespoke site, plus what takes work off you: bookings, a private area, your tools connected." },
    includes: [
      { it: "Tutto il sito su misura", en: "Everything in the bespoke site" },
      { it: "Prenotazioni e calendario dal sito", en: "Bookings and calendar from the site" },
      { it: "Un'area riservata per clienti, documenti o materiali", en: "A private area for clients, documents or materials" },
      { it: "Il sito collegato agli strumenti che usi già", en: "The site connected to the tools you already use" },
      { it: "Il profilo Google della tua attività", en: "Your Google Business profile" },
      { it: "Automazioni per i passaggi ripetitivi", en: "Automations for the repetitive steps" },
    ],
    note: { it: "Scegliamo insieme le funzioni che ti servono, e solo quelle.", en: "We choose the features you need together, and only those." },
  },
];

/** From the first message to the site online. */
export const STEPS: { t: Localized; d: Localized }[] = [
  {
    t: { it: "Ci scrivi", en: "You write to us" },
    d: { it: "Due minuti di modulo, qui sotto. Poi una call per capire cosa ti serve.", en: "A two-minute form, below. Then a call to work out what you need." },
  },
  {
    t: { it: "Lo progettiamo", en: "We design it" },
    d: { it: "Una proposta scritta, con tempi e costo. Poi struttura, testi e grafica, un passo alla volta.", en: "A written proposal, with timing and cost. Then structure, copy and design, one step at a time." },
  },
  {
    t: { it: "Lo vedi finito", en: "You see it finished" },
    d: { it: "Ti mostriamo il sito completo e lo rivediamo insieme.", en: "We show you the complete site and go through it together." },
  },
  {
    t: { it: "Va online", en: "It goes live" },
    d: { it: "Quando lo approvi, lo pubblichiamo. E restiamo per quello che cambia.", en: "Once you approve it, we publish it. And we stay for what changes." },
  },
];

/** The proposal's terms — facts from the FAQ, not slogans. */
export const PROMISES: { t: Localized; d: Localized }[] = [
  {
    t: { it: "Lo approvi finito", en: "You approve it finished" },
    d: { it: "Il sito lo giudichi completo, non su una bozza: va online solo quando ti convince.", en: "You judge the site complete, not from a draft: it goes live only once it convinces you." },
  },
  {
    t: { it: "Dominio e contenuti sono tuoi", en: "Domain and content are yours" },
    d: { it: "Anche quando ce ne occupiamo noi: il sito parla di te, e resta tuo.", en: "Even when we take care of them: the site is about you, and stays yours." },
  },
  {
    t: { it: "Dopo, se vuoi, restiamo", en: "Afterwards, if you like, we stay" },
    d: { it: "Aggiornamenti, sicurezza e modifiche: la manutenzione è un canone mensile che disdici quando vuoi.", en: "Updates, security and changes: maintenance is a monthly fee you cancel whenever you want." },
  },
  {
    t: { it: "Se vuoi fare da te, puoi", en: "If you'd rather do it yourself, you can" },
    d: { it: "Testi, foto e notizie li cambi da un pannello semplice: ti mostriamo come.", en: "You change text, photos and news from a simple panel: we show you how." },
  },
];

/** How it's done: a method, not a template. */
export const HOW = {
  kicker: { it: "come lavoriamo", en: "how we work" } as Localized,
  title: { it: "Un metodo,\nnon un template.", en: "A method,\nnot a template." } as Localized,
  lede: {
    it: "Ogni sito parte dal nostro sistema e prende la tua identità. L'AI fa il lavoro ripetitivo, le persone fanno le scelte: per questo un sito fatto bene arriva presto.",
    en: "Every site starts from our system and takes on your identity. AI does the repetitive work, people make the choices: that's why a well-made site arrives quickly.",
  } as Localized,
  points: [
    {
      k: { it: "L'AI dove serve", en: "AI where it helps" },
      v: {
        it: "Strutture, varianti, controlli: li automatizziamo. Testi, scelte e verifica finale restano nostri.",
        en: "Structures, variants, checks: we automate them. Copy, choices and the final check stay ours.",
      },
    },
    {
      k: { it: "Lo stesso sistema dei progetti grandi", en: "The same system as the big projects" },
      v: {
        it: "La stessa cura e la stessa infrastruttura dei nostri lavori più impegnativi: veloce, accessibile, ben fatto.",
        en: "The same care and infrastructure as our most demanding work: fast, accessible, well made.",
      },
    },
    {
      k: { it: "Il tempo va nelle scelte", en: "The time goes into the choices" },
      v: {
        it: "Il tempo che il sistema ci fa risparmiare lo mettiamo dove conta: i testi, l'immagine, i dettagli che fanno scegliere te.",
        en: "The time the system saves us goes where it matters: the copy, the look, the details that get you chosen.",
      },
    },
  ] as { k: Localized; v: Localized }[],
};

export const FAQ: { q: Localized; a: Localized }[] = [
  {
    q: { it: "Vedo il sito prima che vada online?", en: "Do I see the site before it goes live?" },
    a: { it: "Sì. Te lo mostriamo finito, lo rivediamo insieme e va online solo quando lo approvi.", en: "Yes. We show it to you finished, go through it together, and it goes live only once you approve it." },
  },
  {
    q: { it: "Quanto costa?", en: "How much does it cost?" },
    a: { it: "Dipende dalle pagine e dalle funzioni che ti servono. Dopo la prima call ricevi una proposta scritta con contenuto, tempi e costo.", en: "It depends on the pages and features you need. After the first call you get a written proposal with scope, timing and cost." },
  },
  {
    q: { it: "Ho già un sito: lo rifate da zero?", en: "I already have a site: do you start from scratch?" },
    a: { it: "Non per forza. Partiamo da quello che c'è: lo rinnoviamo, o lo rifacciamo se conviene di più.", en: "Not necessarily. We start from what's there: we renew it, or rebuild it if that's better." },
  },
  {
    q: { it: "Chi pensa a dominio e hosting?", en: "Who takes care of domain and hosting?" },
    a: { it: "Possiamo pensarci noi, oppure lavorare su quelli che hai già. In ogni caso restano tuoi il dominio e i contenuti.", en: "We can, or we work on the ones you already have. Either way, the domain and the content stay yours." },
  },
];

/** The search scene's other results — what people find instead of you. */
export const SEARCH = {
  others: [
    { k: { it: "Directory", en: "Directory" }, t: { it: "I 10 migliori in zona — recensioni", en: "The 10 best near you — reviews" } },
    { k: { it: "Social", en: "Social" }, t: { it: "Un profilo, qualche post, un link in bio", en: "A profile, a few posts, a link in bio" } },
    { k: { it: "Un concorrente", en: "A competitor" }, t: { it: "Chi ha un sito, e quindi viene scelto", en: "Someone with a site, who gets chosen" } },
  ],
  you: {
    k: { it: "tuonome.it", en: "yourname.com" },
    t: { it: "Il tuo nome — il sito ufficiale", en: "Your name — the official site" },
    hand: { it: "tu", en: "you" },
  },
  sections: {
    it: ["Chi sono", "Il metodo", "Percorsi e prezzi", "Prenota"],
    en: ["About", "The method", "Programmes and prices", "Book"],
  },
};

/** UI strings local to the campaign pages. */
export const COPY = {
  statsKicker: { it: "perché adesso", en: "why now" },
  statsTitle: {
    it: "L'Italia è ancora indietro.\nÈ un'occasione.",
    en: "Italy is still behind.\nThat's an opportunity.",
  },
  statsLede: {
    it: "Alpacode nasce per rendere l'Italia un po' più digitale, partendo da chi ci lavora ogni giorno: i professionisti.",
    en: "Alpacode exists to make Italy a little more digital, starting with the people who work in it every day: professionals.",
  },
  italy: { it: "Italia", en: "Italy" },
  eu: { it: "UE", en: "EU" },
  offerTitle: { it: "Due strade,\nlo stesso metodo.", en: "Two paths,\nthe same method." },
  includesLabel: { it: "Cosa ricevi", en: "What you get" },
  proposal: { it: "Proposta", en: "Proposal" },
  stepsTitle: { it: "Dal primo messaggio\nal sito online.", en: "From the first message\nto the site online." },
  faqTitle: { it: "Le domande\nche ci fanno.", en: "The questions\nwe get asked." },
  ctaPrimary: { it: "Voglio il mio sito", en: "I want my site" },
  ctaSecondary: { it: "Cosa comprende", en: "What it covers" },
  formTitle: { it: "Parliamone.", en: "Let's talk." },
  formLede: {
    it: "Compila il modulo: ti ricontattiamo per capire cosa ti serve e partire.",
    en: "Fill in the form: we'll get back to you to work out what you need and get started.",
  },
  choiceLegend: { it: "La versione che ti interessa", en: "The version you're interested in" },
  studio: {
    it: "Preferisci una soluzione pronta, con un servizio annuale?",
    en: "Prefer a ready-made one, on a yearly service?",
  },
  studioLink: { it: "Il sito per te, su Alpacode Studio", en: "The site for you, on Alpacode Studio (in Italian)" },
  portals: { it: "Non è il tuo caso? C'è anche questo", en: "Not quite you? There's this too" },
} satisfies Record<string, Localized>;

/* ---------- The campaigns ---------- */

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "coach-consulenti",
    audience: { it: "Coach, consulenti & formatori", en: "Coaches, consultants & trainers" },
    eyebrow: { it: "per chi vende competenza", en: "for people who sell expertise" },
    hero: {
      line1: { it: "La tua competenza vale.", en: "Your expertise is worth it." },
      line2: { it: "Il tuo sito dovrebbe dirlo.", en: "Your website should say so." },
      lede: {
        it: "Coach, consulente, formatore: il primo colloquio oggi avviene online. Un sito curato fa la differenza tra «ci penso» e «prenoto». Lo progettiamo su misura, attorno a come lavori.",
        en: "Coach, consultant, trainer: the first conversation now happens online. A polished site is the difference between “I'll think about it” and “I'll book”. We design it to measure, around how you work.",
      },
      fix: { strike: { it: "dovrebbe dirlo", en: "should say so" }, write: { it: "lo dice", en: "says so" } },
    },
    heroImage: {
      id: "coach-consulenti",
      src: unsplash("1556761175-b413da4baf72"),
      alt: {
        it: "Sessione di consulenza one-to-one in ufficio",
        en: "One-to-one consulting session in an office",
      },
    },
    search: { it: "coach professionale vicino a me", en: "business coach near me" },
    pains: [
      { k: { it: "Autorevolezza, subito", en: "Authority, instantly" }, v: { it: "Un sito serio comunica valore prima ancora di parlare.", en: "A serious site communicates value before you even speak." } },
      { k: { it: "Prenotazioni integrate", en: "Built-in booking" }, v: { it: "Calendario e modulo contatti per riempire l'agenda.", en: "Calendar and contact form to fill your agenda." } },
      { k: { it: "Racconta i risultati", en: "Tell your results" }, v: { it: "Testimonianze e casi che convincono al posto tuo.", en: "Testimonials and cases that persuade for you." } },
    ],
    meta: {
      title: {
        it: "Sito web su misura per coach e consulenti — Alpacode",
        en: "Bespoke websites for coaches & consultants — Alpacode",
      },
      description: {
        it: "Progettiamo siti su misura per coach, consulenti e formatori: il metodo, i percorsi, i casi, le prenotazioni. Lo vedi finito prima che vada online.",
        en: "We design bespoke sites for coaches, consultants and trainers: your method, programmes, cases and bookings. You see it finished before it goes live.",
      },
    },
    portal: { it: "Il sito per coach, consulenti e formatori.", en: "The site for coaches, consultants and trainers." },
  },
  {
    slug: "liberi-professionisti",
    audience: { it: "Liberi professionisti", en: "Licensed professionals" },
    eyebrow: { it: "per chi è iscritto a un albo", en: "for licensed professionals" },
    hero: {
      line1: { it: "I clienti ti cercano online.", en: "Clients look for you online." },
      line2: { it: "Ti trovano?", en: "Do they find you?" },
      lede: {
        it: "Avvocato, commercialista, architetto, psicologo: chi ha bisogno di te parte da una ricerca. Senza un sito tuo, finisci nelle mani delle directory. Ne progettiamo uno serio, su misura per il tuo studio.",
        en: "Lawyer, accountant, architect, psychologist: whoever needs you starts with a search. Without your own site, you end up in the hands of directories. We design a serious one, made to measure for your practice.",
      },
    },
    heroImage: {
      id: "liberi-professionisti",
      src: unsplash("1521791136064-7986c2920216"),
      alt: {
        it: "Professionisti che si stringono la mano dopo un incontro",
        en: "Professionals shaking hands after a meeting",
      },
    },
    search: { it: "commercialista monza", en: "accountant monza" },
    pains: [
      { k: { it: "Presenza credibile", en: "Credible presence" }, v: { it: "Uno studio online all'altezza del tuo lavoro.", en: "An online practice worthy of your work." } },
      { k: { it: "Privacy a posto", en: "Privacy in order" }, v: { it: "Privacy, cookie e moduli sistemati insieme al sito.", en: "Privacy, cookies and forms sorted along with the site." } },
      { k: { it: "Nuovi contatti", en: "New leads" }, v: { it: "Modulo riservato per richieste e primi appuntamenti.", en: "A private form for requests and first appointments." } },
    ],
    meta: {
      title: {
        it: "Sito web su misura per liberi professionisti — Alpacode",
        en: "Bespoke websites for licensed professionals — Alpacode",
      },
      description: {
        it: "Progettiamo siti su misura per avvocati, commercialisti, architetti e psicologi: lo studio, le competenze, le richieste. Lo vedi finito prima che vada online.",
        en: "We design bespoke sites for lawyers, accountants, architects and psychologists: the practice, the expertise, the requests. You see it finished before it goes live.",
      },
    },
    portal: { it: "Il sito per chi è iscritto a un albo.", en: "The site for licensed professionals." },
  },
  {
    slug: "educatori-cinofili",
    audience: { it: "Educatori & addestratori cinofili", en: "Dog trainers & educators" },
    eyebrow: { it: "per chi lavora con i cani", en: "for people who work with dogs" },
    hero: {
      line1: { it: "Bravissimo sul campo.", en: "Brilliant in the field." },
      line2: { it: "Invisibile su Google.", en: "Invisible on Google." },
      lede: {
        it: "Il passaparola riempie i corsi, i social tengono vivo il gruppo. Ma chi cerca «educatore cinofilo» nella tua zona trova altri. Un sito tuo mette ordine: chi sei, il metodo, i percorsi, le recensioni e le prenotazioni — senza form di Google e link Calendly sparsi. Lo progettiamo su misura, attorno a come lavori.",
        en: "Word of mouth fills your classes, socials keep the group alive. But whoever searches “dog trainer” in your area finds someone else. Your own site puts it in order: who you are, your method, programmes, reviews and bookings — no scattered Google Forms and Calendly links. We design it to measure, around how you work.",
      },
      fix: { strike: { it: "Invisibile", en: "Invisible" }, write: { it: "trovabile", en: "found" } },
    },
    heroImage: {
      id: "educatori-cinofili",
      src: unsplash("1548199973-03cce0bbc87b"),
      alt: {
        it: "Educatore cinofilo a passeggio con i cani durante una lezione",
        en: "Dog trainer walking dogs during a lesson",
      },
    },
    search: { it: "educatore cinofilo vicino a me", en: "dog trainer near me" },
    pains: [
      { k: { it: "Fatti trovare, non solo seguire", en: "Get found, not just followed" }, v: { it: "Chi ha appena preso un cucciolo parte da Google, non da Instagram. Senza sito, trova i tuoi concorrenti.", en: "New puppy owners start from Google, not Instagram. Without a site, they find your competitors." } },
      { k: { it: "Basta link sparsi", en: "No more scattered links" }, v: { it: "Form di Google, Calendly, pagine social: tutto in un unico posto, professionale e tuo.", en: "Google Forms, Calendly, social pages: everything in one place, professional and yours." } },
      { k: { it: "Percorsi chiari, clienti decisi", en: "Clear programmes, decided clients" }, v: { it: "Metodo, percorsi e prezzi spiegati bene: chi ti scrive ha già capito e scelto.", en: "Method, programmes and prices well explained: whoever writes has already understood and chosen." } },
    ],
    meta: {
      title: {
        it: "Sito web su misura per educatori cinofili — Alpacode",
        en: "Bespoke websites for dog trainers — Alpacode",
      },
      description: {
        it: "Progettiamo siti su misura per educatori e addestratori cinofili: il metodo, i percorsi, le recensioni, le prenotazioni. Lo vedi finito prima che vada online.",
        en: "We design bespoke sites for dog trainers and educators: method, programmes, reviews and bookings. You see it finished before it goes live.",
      },
    },
    portal: { it: "Il sito per educatori cinofili.", en: "The site for dog trainers." },
  },
  {
    slug: "olistica-yoga",
    audience: { it: "Yoga, olistica & benessere", en: "Yoga, holistic & wellness" },
    eyebrow: { it: "per chi cura corpo e mente", en: "for those who care for body and mind" },
    hero: {
      line1: { it: "Il tuo lavoro è unico.", en: "Your work is one of a kind." },
      line2: { it: "Online, non si vede.", en: "Online, it doesn't show." },
      lede: {
        it: "Discipline, percorsi, sensibilità: nessuno lavora come te. Ma sui social tutto scorre e tutto si somiglia. Un sito tuo dà casa e ordine a quello che fai: chi sei, le pratiche, gli orari, le prenotazioni. Lo progettiamo su misura, attorno a come lavori.",
        en: "Disciplines, paths, sensibility: nobody works like you. But on social media everything scrolls by and looks the same. Your own site gives what you do a home and an order: who you are, your practices, schedules, bookings. We design it to measure, around how you work.",
      },
      fix: { strike: { it: "non", en: "doesn't" }, write: { it: "", en: "does" } },
    },
    heroImage: {
      id: "olistica-yoga",
      src: unsplash("1544367567-0f2fcb009e0b"),
      alt: {
        it: "Pratica yoga all'aperto al tramonto",
        en: "Outdoor yoga practice at sunset",
      },
    },
    search: { it: "lezioni di yoga vicino a me", en: "yoga classes near me" },
    pains: [
      { k: { it: "Uno spazio che ti somiglia", en: "A space that feels like you" }, v: { it: "Niente template freddi: un sito che rispecchia il tuo modo di lavorare e la tua energia.", en: "No cold templates: a site that mirrors how you work and your energy." } },
      { k: { it: "Le tue pratiche, in chiaro", en: "Your practices, made clear" }, v: { it: "Discipline, percorsi, orari e prezzi ordinati — non sparsi tra post e stories.", en: "Disciplines, paths, schedules and prices organised — not scattered across posts and stories." } },
      { k: { it: "Chi cerca benessere ti trova", en: "Wellness seekers find you" }, v: { it: "Su Google, col tuo nome e la tua disciplina — anche chi non ti segue ancora.", en: "On Google, by your name and your discipline — even people who don't follow you yet." } },
    ],
    meta: {
      title: {
        it: "Sito web su misura per yoga e olistica — Alpacode",
        en: "Bespoke websites for yoga & holistic practitioners — Alpacode",
      },
      description: {
        it: "Progettiamo siti su misura per insegnanti di yoga e operatori olistici: le pratiche, gli orari, le prenotazioni, la tua identità. Lo vedi finito prima che vada online.",
        en: "We design bespoke sites for yoga teachers and holistic practitioners: practices, schedules, bookings, your identity. You see it finished before it goes live.",
      },
    },
    portal: { it: "Il sito per yoga e discipline olistiche.", en: "The site for yoga and holistic practitioners." },
  },
];

export const campaignBySlug = (slug: string): Campaign | undefined =>
  CAMPAIGNS.find((c) => c.slug === slug);

/** Pick the localized variant of a `{ it, en }` record. */
export const t = <T>(v: Record<Lang, T>, lang: Lang): T => v[lang];
