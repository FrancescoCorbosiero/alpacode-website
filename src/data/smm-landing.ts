/* ============================================================
   SMM landing — /social-media-manager
   For freelance social media managers who follow their clients in
   person: when a client asks them for a site, a landing or an
   automation, we build it behind the scenes (white label) and they
   resell it at the price they set. The page is linked from the first
   outreach emails: the reader has already heard from us once, and is
   curious but wary. Every section takes away one of four fears —
   losing the client, looking bad, the technical stuff, a cost that
   eats the margin.
   On the landing kit (components/landing/SmmLanding.astro), in the
   house's blue; the puzzle is its scene (lib/landing/scenes.ts).
   The terms are those of /partner (white label, the client stays
   yours, no minimums): this page is its door for one trade.
   Copy rules: docs/landing-factory.md. No prices, no lead times, no
   proof we don't have.
   ============================================================ */
import type { Lang } from "../i18n/types";
import type { Objection } from "./landing/shared";

export interface SmmCopy {
  title: string;
  description: string;
  ogImage: string;
  ogAlt: string;
  hero: {
    kicker: string;
    lines: string[];
    accent: string;
    lede: string;
    cta: string;
    alt: string;
    imgAlt: string;
  };
  band: string[];
  problem: {
    kicker: string;
    /** Who writes, on the phone. */
    from: string;
    message: string;
    time: string;
    title: string;
    lede: string;
    /** The two ways out today, struck through. */
    roads: string[];
    turn: string;
  };
  puzzle: {
    kicker: string;
    title: string;
    lede: string;
    you: { k: string; sub: string; items: string[] };
    us: { k: string; sub: string; items: string[] };
    close: string;
  };
  steps: { title: string; items: { t: string; d: string }[] };
  guarantees: {
    kicker: string;
    title: string;
    items: { t: string; d: string }[];
    cta: string;
    note: string;
  };
  services: { kicker: string; title: string; lede: string; items: { t: string; d: string }[]; note: string };
  now: { kicker: string; lead: string; body: string };
  fit: {
    title: string;
    lede: string;
    yes: { k: string; items: string[] };
    no: { k: string; items: string[] };
  };
  qa: { title: string; items: Objection[] };
  final: {
    title: string;
    lede: string;
    cta: string;
    or: string;
    whatsapp: string;
    whatsappText: string;
    email: string;
    emailSubject: string;
  };
  lead: {
    title: string;
    lede: string;
    company: { label: string; ph: string };
    message: { label: string; ph: string };
  };
  portalsTitle: string;
}

export const smmLanding: Record<Lang, SmmCopy> = {
  it: {
    title: "Collaborazione per social media manager: servizi digitali in outsourcing — Alpacode",
    description:
      "Sei un social media manager freelance? Siti, landing, e-commerce e automazioni per i tuoi clienti li realizziamo noi, dietro le quinte, a tariffa fissa. Il prezzo lo decidi tu, il cliente resta tuo.",
    ogImage: "/og-smm.png",
    ogAlt: "Tu i social, noi la tecnologia. Il cliente resta tuo. — Alpacode",
    hero: {
      kicker: "per social media manager freelance",
      lines: ["Tu i social.", "Noi la tecnologia."],
      accent: "Il cliente resta tuo.",
      lede: "Quando un cliente ti chiede un sito, una landing o un'automazione, non devi più dire di no. Lo realizziamo noi, dietro le quinte, a tariffa fissa. Tu decidi a quanto rivenderlo, e il cliente continua a parlare con te.",
      cta: "Prenota una call di 15 minuti",
      alt: "Come funziona",
      imgAlt: "Due pezzi di un puzzle che si incastrano: a sinistra SMM, con i simboli dei social; a destra alpacode.it, con codice e ingranaggi.",
    },
    band: ["TU I SOCIAL", "NOI LA TECNOLOGIA", "IL CLIENTE RESTA TUO", "TARIFFA FISSA", "IL MARGINE LO DECIDI TU", "WHITE LABEL"],
    problem: {
      kicker: "la scena la conosci",
      from: "Un tuo cliente",
      message: "Ciao! Visto che ci sei… mi faresti anche il sito?",
      time: "ora",
      title: "Ti chiedono\nqualcosa che non fai.",
      lede: "Un cliente che segui da mesi si fida di te, e un giorno ti chiede un sito. O una landing per la promo, o le prenotazioni che arrivano da sole. Oggi hai due strade, e nessuna ti piace.",
      roads: ["Dici di no, e il cliente cerca altrove.", "Lo mandi da un'agenzia, che domani gli propone anche i social."],
      turn: "Da oggi ce n'è una terza.",
    },
    puzzle: {
      kicker: "la soluzione",
      title: "Il reparto tecnico\nche non hai.",
      lede: "Non devi assumere nessuno né imparare a programmare. Siamo professionisti come te: ci chiami quando serve, e la parte tecnica è nostra.",
      you: { k: "Tu", sub: "i social", items: ["La relazione con il cliente", "Contenuti e strategia", "La faccia e il prezzo"] },
      us: { k: "Alpacode", sub: "la tecnologia", items: ["Siti, landing, e-commerce", "Automazioni e AI", "Messa online e manutenzione"] },
      close: "Alpacode è il tuo punto di riferimento quando non vuoi avere a che fare con la tecnologia.",
    },
    steps: {
      title: "Come funziona.\nTre passi.",
      items: [
        { t: "Il cliente ti chiede qualcosa", d: "Ce lo giri così com'è, anche con un vocale." },
        { t: "Ti diamo una tariffa fissa", d: "Ti diciamo quanto costa a te. Il prezzo al cliente lo fai tu." },
        { t: "Lo realizziamo, tu lo consegni", d: "Noi dietro le quinte, tu davanti al cliente. E il margine è tuo." },
      ],
    },
    guarantees: {
      kicker: "le tre garanzie",
      title: "Tre cose\nche mettiamo per iscritto.",
      items: [
        { t: "Tariffa fissa", d: "Ogni lavoro ha una tariffa fissa per te. Sai quanto spendi, e quindi quanto ti resta." },
        { t: "Il margine lo decidi tu", d: "Rivendi al prezzo che vuoi. Il listino per il cliente è tuo, la differenza pure." },
        { t: "Il cliente resta tuo", d: "Non lo contattiamo mai direttamente, a meno che sia tu a chiedercelo. Lavoriamo in white label: sul progetto c'è il tuo nome." },
      ],
      cta: "Prenota una call di 15 minuti",
      note: "Quindici minuti per conoscerci e capire se ha senso.",
    },
    services: {
      kicker: "cosa puoi offrire",
      title: "Quello che ti chiedono\ne che non è un post.",
      lede: "Lo metti nella tua offerta con il tuo nome. Lo realizziamo noi.",
      items: [
        { t: "Siti web", d: "Il sito che il cliente non ha, o quello vecchio che lo frena." },
        { t: "Landing page", d: "Una pagina per la promo o l'evento, dove le tue campagne atterrano bene." },
        { t: "E-commerce", d: "Il negozio online, con pagamenti e spedizioni." },
        { t: "Prenotazioni e automazioni", d: "Appuntamenti, moduli ed email che vanno avanti da soli." },
        { t: "Integrazioni AI", d: "Un assistente che risponde ai clienti, con una persona che controlla." },
        { t: "Hosting e manutenzione", d: "Il sito resta online, aggiornato e al sicuro. Il cliente non ci pensa, e nemmeno tu." },
        { t: "Software su misura", d: "Gestionali e strumenti interni, per i clienti più strutturati." },
      ],
      note: "La tariffa di ogni lavoro te la diamo sulla richiesta concreta del tuo cliente.",
    },
    now: {
      kicker: "perché adesso",
      lead: "Per anni il lavoro tecnico l'hanno venduto le agenzie. Adesso non serve essere un'agenzia per offrirlo.",
      body: "Usiamo l'intelligenza artificiale ogni giorno, sul lavoro ripetitivo: così siamo veloci, e le persone restano dove contano, sul progetto e sulla cura. Per te vuol dire una cosa concreta: puoi offrire quello che offre un'agenzia, alla pari, e restare l'unico punto di riferimento dei tuoi clienti.",
    },
    fit: {
      title: "Per chi è.\nE per chi no.",
      lede: "Meglio dirlo subito: non lavoriamo con tutti, e non tutti devono lavorare con noi.",
      yes: {
        k: "Fa per te se",
        items: [
          "Segui di persona i tuoi clienti",
          "I tuoi clienti ti chiedono più dei social",
          "Vuoi crescere senza diventare un'agenzia",
          "Ci tieni a come consegni",
        ],
      },
      no: {
        k: "Non fa per te se",
        items: ["Cerchi un fornitore anonimo da rivendere a catalogo", "Vuoi delegare anche la relazione con il cliente"],
      },
    },
    qa: {
      title: "Le domande\nche ti stai facendo.",
      items: [
        {
          q: "Il mio cliente saprà che lavoro con voi?",
          a: "Solo se glielo dici tu. Lavoriamo in white label: sul progetto c'è il tuo nome, e con il cliente parli tu.",
        },
        {
          q: "E se il cliente non è soddisfatto?",
          a: "Il lavoro lo vedi tu per primo, finito. Lo rivedi, ci chiedi le modifiche e lo porti al cliente quando convince te. Se dopo il cliente chiede altro, ce lo giri e ci pensiamo noi.",
        },
        {
          q: "Devo avere competenze tecniche?",
          a: "No. Ci basta sapere cosa chiede il cliente, con parole sue. Le domande tecniche le facciamo noi, a te, in italiano semplice.",
        },
        {
          q: "Quanto tempo ci vuole?",
          a: "Dipende da cosa chiede il cliente: una landing non è un e-commerce. I tempi te li diamo insieme alla tariffa, per ogni richiesta, così li puoi girare al cliente.",
        },
        {
          q: "Ci sono costi di ingresso o vincoli?",
          a: "No. Niente quote, niente minimi, niente esclusiva: paghi i lavori che ci giri, quando ce li giri.",
        },
        {
          q: "Chi parla con il cliente durante il progetto?",
          a: "Tu. Noi parliamo con te: ti diciamo cosa ci serve dal cliente e a che punto siamo. Se un giorno vuoi che ci siamo anche noi a una call, ci presenti tu.",
        },
      ],
    },
    final: {
      title: "Quindici minuti.\nPoi decidi tu.",
      lede: "Nessun impegno: ci conosciamo, ci racconti i tuoi clienti e vediamo insieme se ha senso.",
      cta: "Prenota una call di 15 minuti",
      or: "Preferisci scrivere?",
      whatsapp: "Scrivici su WhatsApp",
      whatsappText: "Ciao Alpacode, sono un social media manager: vorrei capire come funziona la collaborazione.",
      email: "Mandaci un'email",
      emailSubject: "Collaborazione per social media manager",
    },
    lead: {
      title: "Oppure lasciaci\ndue righe.",
      lede: "Ti ricontatta una persona entro mezza giornata lavorativa.",
      company: { label: "Il tuo profilo o la tua attività (facoltativo)", ph: "@iltuoprofilo" },
      message: { label: "Cosa ti chiedono i tuoi clienti (facoltativo)", ph: "Es. un sito per un ristorante, una landing per una promo." },
    },
    portalsTitle: "Non è il tuo caso? C'è anche questo",
  },

  en: {
    title: "Partnering with social media managers: outsourced digital services — Alpacode",
    description:
      "Are you a freelance social media manager? We build your clients' websites, landing pages, e-commerce and automations behind the scenes, at a fixed rate. You set the price, the client stays yours.",
    ogImage: "/og-smm.png",
    ogAlt: "You do the socials, we do the tech. The client stays yours. — Alpacode",
    hero: {
      kicker: "for freelance social media managers",
      lines: ["You do the socials.", "We do the tech."],
      accent: "The client stays yours.",
      lede: "When a client asks you for a website, a landing page or an automation, you no longer have to say no. We build it, behind the scenes, at a fixed rate. You decide what to resell it for, and the client keeps talking to you.",
      cta: "Book a 15-minute call",
      alt: "How it works",
      imgAlt: "Two puzzle pieces locking together: on the left SMM, with social media symbols; on the right alpacode.it, with code and gears.",
    },
    band: ["YOU DO THE SOCIALS", "WE DO THE TECH", "THE CLIENT STAYS YOURS", "FIXED RATE", "YOU SET THE MARGIN", "WHITE LABEL"],
    problem: {
      kicker: "you know the scene",
      from: "One of your clients",
      message: "Hi! While we're at it… could you do my website too?",
      time: "now",
      title: "They ask you\nfor something you don't do.",
      lede: "A client you've followed for months trusts you, and one day asks you for a website. Or a landing page for the promo, or bookings that come in on their own. Today you have two ways out, and you like neither.",
      roads: ["You say no, and the client looks elsewhere.", "You send them to an agency, which tomorrow offers them the socials too."],
      turn: "From today there's a third.",
    },
    puzzle: {
      kicker: "the solution",
      title: "The tech team\nyou don't have.",
      lede: "You don't have to hire anyone or learn to code. We're professionals like you: you call us in when it's needed, and the technical side is ours.",
      you: { k: "You", sub: "the socials", items: ["The relationship with the client", "Content and strategy", "Your face and your price"] },
      us: { k: "Alpacode", sub: "the tech", items: ["Websites, landing pages, e-commerce", "Automations and AI", "Going live and maintenance"] },
      close: "Alpacode is who you turn to when you don't want to deal with technology.",
    },
    steps: {
      title: "How it works.\nThree steps.",
      items: [
        { t: "The client asks you for something", d: "You pass it on as it is, even as a voice note." },
        { t: "We give you a fixed rate", d: "We tell you what it costs you. The client's price is yours to set." },
        { t: "We build it, you deliver it", d: "Us behind the scenes, you in front of the client. And the margin is yours." },
      ],
    },
    guarantees: {
      kicker: "the three guarantees",
      title: "Three things\nwe put in writing.",
      items: [
        { t: "Fixed rate", d: "Every job has a fixed rate for you. You know what you spend, and so what you keep." },
        { t: "You set the margin", d: "Resell at the price you want. The client's price list is yours, and so is the difference." },
        { t: "The client stays yours", d: "We never contact them directly, unless you ask us to. We work white label: your name is on the project." },
      ],
      cta: "Book a 15-minute call",
      note: "Fifteen minutes to meet and see whether it makes sense.",
    },
    services: {
      kicker: "what you can offer",
      title: "What they ask you for\nthat isn't a post.",
      lede: "You put it in your offer under your name. We build it.",
      items: [
        { t: "Websites", d: "The site the client doesn't have, or the old one holding them back." },
        { t: "Landing pages", d: "A page for the promo or the event, where your campaigns land well." },
        { t: "E-commerce", d: "The online shop, with payments and shipping." },
        { t: "Bookings and automations", d: "Appointments, forms and emails that run on their own." },
        { t: "AI integrations", d: "An assistant that answers customers, with a person checking." },
        { t: "Hosting and maintenance", d: "The site stays online, up to date and safe. The client doesn't think about it, and neither do you." },
        { t: "Custom software", d: "Management tools and internal software, for the more structured clients." },
      ],
      note: "We give you the rate for each job on your client's actual request.",
    },
    now: {
      kicker: "why now",
      lead: "For years, technical work was sold by agencies. Now you don't need to be an agency to offer it.",
      body: "We use artificial intelligence every day, on the repetitive work: that keeps us fast, and keeps people where they matter, on the project and on the care. For you it means something concrete: you can offer what an agency offers, on equal terms, and stay your clients' one point of contact.",
    },
    fit: {
      title: "Who it's for.\nAnd who it isn't.",
      lede: "Better said up front: we don't work with everyone, and not everyone should work with us.",
      yes: {
        k: "It's for you if",
        items: [
          "You follow your clients in person",
          "Your clients ask you for more than socials",
          "You want to grow without becoming an agency",
          "You care about how you deliver",
        ],
      },
      no: {
        k: "It's not for you if",
        items: ["You want an anonymous supplier to resell from a catalogue", "You want to hand off the client relationship too"],
      },
    },
    qa: {
      title: "The questions\nyou're asking yourself.",
      items: [
        {
          q: "Will my client know I work with you?",
          a: "Only if you tell them. We work white label: your name is on the project, and you're the one talking to the client.",
        },
        {
          q: "What if the client isn't happy?",
          a: "You see the work first, finished. You review it, ask us for changes and take it to the client when it convinces you. If the client asks for more afterwards, pass it on and we handle it.",
        },
        {
          q: "Do I need technical skills?",
          a: "No. We just need to know what the client is asking for, in their own words. The technical questions are ours to ask, to you, in plain language.",
        },
        {
          q: "How long does it take?",
          a: "It depends on what the client asks for: a landing page isn't an e-commerce site. We give you the timing with the rate, for each request, so you can pass it on to the client.",
        },
        {
          q: "Are there entry fees or commitments?",
          a: "No. No quotas, no minimums, no exclusivity: you pay for the jobs you pass on, when you pass them on.",
        },
        {
          q: "Who talks to the client during the project?",
          a: "You do. We talk to you: we tell you what we need from the client and where we are. If one day you want us on a call too, you introduce us.",
        },
      ],
    },
    final: {
      title: "Fifteen minutes.\nThen you decide.",
      lede: "No commitment: we meet, you tell us about your clients and we see together whether it makes sense.",
      cta: "Book a 15-minute call",
      or: "Rather write?",
      whatsapp: "Message us on WhatsApp",
      whatsappText: "Hi Alpacode, I'm a social media manager: I'd like to understand how the partnership works.",
      email: "Send us an email",
      emailSubject: "Partnership for social media managers",
    },
    lead: {
      title: "Or leave us\na couple of lines.",
      lede: "A person gets back to you within half a working day.",
      company: { label: "Your handle or business (optional)", ph: "@yourhandle" },
      message: { label: "What your clients ask you for (optional)", ph: "E.g. a site for a restaurant, a landing page for a promo." },
    },
    portalsTitle: "Not quite you? There's this too",
  },
};
