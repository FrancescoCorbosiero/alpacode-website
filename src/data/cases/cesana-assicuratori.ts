/* Cesana Assicuratori & Brokers. The before and the after are the owner's
   words (the work entry, tools/work/lavori.txt); everything else is read
   off the live site on 30 December 2026: 9 sector pages, 7 agreement
   pages, 3 steps to join. The figures and reviews the client publishes
   about itself are not repeated here. */
import type { CaseStoryData } from "./types";
import home from "../../assets/cases/cesana-assicuratori/home.webp";
import rc from "../../assets/cases/cesana-assicuratori/rc.webp";
import conv from "../../assets/cases/cesana-assicuratori/conv.webp";
import cont from "../../assets/cases/cesana-assicuratori/cont.webp";
import cyb from "../../assets/cases/cesana-assicuratori/cyb.webp";
import via from "../../assets/cases/cesana-assicuratori/via.webp";
import sal from "../../assets/cases/cesana-assicuratori/sal.webp";
import convDesktop from "../../assets/cases/cesana-assicuratori/conv-desktop.webp";

export const cesanaAssicuratori: CaseStoryData = {
  theme: "sheet",
  opening: { it: "Un broker di alto livello non può avere un sito vecchio. Adesso non ce l'ha più.", en: "A high-level broker can't have an old website. Now they don't." },
  before: {
    title: { it: "Rifatto da capo, non ritoccato.", en: "Rebuilt, not touched up." },
    text: { it: "Il sito era datato e poco credibile: toglieva autorevolezza a chi vende fiducia. Lo abbiamo sostituito con uno all'altezza, hosting incluso.", en: "The site was dated and lacked credibility: it took authority away from people who sell trust. We replaced it with one that lives up to them, hosting included." },
  },
  strength: {
    title: { it: "Da datato a moderno, chiavi in mano.", en: "From dated to modern, turnkey." },
    text: { it: "Grafica nuova, contenuti riordinati per rischio, un percorso per ogni convenzione. E il sito vive sul nostro hosting: per tutto c'è un solo numero da chiamare.", en: "New design, content rearranged by risk, a path for every agreement. And the site lives on our hosting: one number to call for everything." },
    clip: { name: "cesana-assicuratori", alt: { it: "Dai settori nella home alla pagina sui rischi informatici", en: "From the sectors on the home page to the cyber risk page" } },
    points: [
      {
        name: { it: "Immagine all'altezza", en: "A look that lives up" },
        what: { it: "Nero, oro, caratteri da studio professionale. La prima schermata dice chi sono: broker indipendente.", en: "Black, gold, the type of a professional firm. The first screen says who they are: an independent broker." },
        gain: { it: "La fiducia comincia prima della telefonata.", en: "Trust starts before the phone call." },
      },
      {
        name: { it: "Nove settori, nove pagine", en: "Nine sectors, nine pages" },
        what: { it: "Cyber, aziende, salute, viaggi, trasporti: ognuno apre sul problema del cliente, poi arriva alla polizza.", en: "Cyber, business, health, travel, transport: each opens on the client's problem, then gets to the policy." },
        gain: { it: "Ognuno riconosce il proprio caso.", en: "Everyone recognises their own case." },
      },
      {
        name: { it: "Convenzioni pronte da firmare", en: "Agreements ready to sign" },
        what: { it: "Per gli architetti: condizioni, moduli da scaricare e adesione in tre passaggi, nella stessa pagina.", en: "For architects: terms, forms to download and three steps to join, on the same page." },
        gain: { it: "Chi è convinto può aderire subito.", en: "Those convinced can join right away." },
      },
      {
        name: { it: "Consulenza a un modulo di distanza", en: "Advice one form away" },
        what: { it: "La richiesta di consulenza gratuita è già nella home, senza cercare la pagina dei contatti.", en: "The request for free advice is right on the home page, with no contact page to look for." },
        gain: { it: "L'interesse non fa in tempo a raffreddarsi.", en: "Interest has no time to cool." },
      },
      {
        name: { it: "Domande frequenti che Google legge", en: "FAQs Google can read" },
        what: { it: "Le risposte sui broker sono scritte in chiaro e segnate con i dati strutturati.", en: "The answers about brokers are written plainly and marked up with structured data." },
        gain: { it: "Lavorano sul sito e nei risultati di ricerca.", en: "They work on the site and in search results." },
      },
      {
        name: { it: "Hosting incluso", en: "Hosting included" },
        what: { it: "Il sito è ospitato da noi. Niente fornitore separato da cercare quando serve qualcosa.", en: "We host the site. No separate supplier to track down when something's needed." },
        gain: { it: "Un solo interlocutore, dal primo giorno.", en: "One contact, from day one." },
      },
    ],
  },
  journey: {
    title: { it: "Dal dubbio alla firma, una pagina alla volta.", en: "From doubt to signature, one page at a time." },
    lede: { it: "Abbiamo seguito un professionista che cerca una copertura: quattro passi, senza gergo e con i documenti a portata di mano.", en: "We followed a professional looking for cover: four steps, without jargon and with the documents within reach." },
    stops: [
      {
        name: { it: "Con chi", en: "Who" },
        title: { it: "Prima si capisce con chi si parla.", en: "First, know who you're talking to." },
        text: { it: "Un broker indipendente, detto nella prima riga. E una pagina intera spiega che cosa cambia ad averne uno.", en: "An independent broker, said in the first line. And a whole page explains what changes when you have one." },
        shot: { src: home, alt: { it: "La home di Cesana sul telefono", en: "Cesana's home page on a phone" } },
      },
      {
        name: { it: "Rischio", en: "Risk" },
        title: { it: "Poi si trova il proprio caso.", en: "Then, find your own case." },
        text: { it: "La pagina comincia dal problema, «un errore non deve mettere a rischio tutto ciò che hai costruito», e solo dopo arriva la polizza.", en: "The page starts from the problem, “a mistake mustn't put everything you've built at risk”, and only then comes the policy." },
        shot: { src: rc, alt: { it: "La pagina sulla responsabilità civile professionale", en: "The professional liability page" } },
      },
      {
        name: { it: "Adesione", en: "Joining" },
        title: { it: "Tre passaggi, con i moduli già lì.", en: "Three steps, with the forms right there." },
        text: { it: "Leggi la polizza, compila i moduli, inviali. Ogni documento si scarica dal punto in cui serve.", en: "Read the policy, fill in the forms, send them. Every document downloads from the point where it's needed." },
        shot: { src: conv, alt: { it: "I tre passaggi per aderire a una convenzione", en: "The three steps to join an agreement" } },
      },
      {
        name: { it: "Contatto", en: "Contact" },
        title: { it: "Alla fine si parla con una persona.", en: "In the end, you talk to a person." },
        text: { it: "Nome, email, messaggio: tre campi e basta. Accanto al modulo c'è l'informativa che la legge chiede, scritta dove si legge.", en: "Name, email, message: three fields and that's it. Next to the form is the notice the law requires, placed where people read it." },
        shot: { src: cont, alt: { it: "Il modulo di contatto", en: "The contact form" } },
      },
    ],
  },
  trio: {
    title: { it: "Un'azienda e un viaggiatore non hanno la stessa paura.", en: "A company and a traveller don't share the same fear." },
    text: { it: "Nove settori, nove pagine. Ognuna parla a chi ha quel rischio, con le sue parole e le sue garanzie.", en: "Nine sectors, nine pages. Each speaks to the people with that risk, in their words and with their cover." },
    searches: ["polizza cyber risk pmi", "assicurazione viaggio lavoro", "polizza sanitaria"],
    shots: [
      { src: cyb, label: "Cyber risk", alt: { it: "La pagina sui rischi informatici", en: "The cyber risk page" } },
      { src: via, label: "Viaggi", alt: { it: "La pagina sulle polizze viaggio", en: "The travel insurance page" } },
      { src: sal, label: "Salute", alt: { it: "La pagina sulle polizze salute", en: "The health insurance page" } },
    ],
  },
  details: [
    {
      title: { it: "La convenzione, voce per voce.", en: "The agreement, item by item." },
      text: { it: "Per gli architetti di Varese e di Monza e Brianza, le condizioni della polizza RC stanno in una tabella che si legge in un minuto. I documenti completi sono lì accanto.", en: "For the architects of Varese and of Monza and Brianza, the liability policy's terms sit in a table you read in a minute. The full documents are right beside it." },
      shot: { src: convDesktop, alt: { it: "La tabella di una convenzione, con i documenti accanto", en: "An agreement's table, with its documents beside it" } },
    },
  ],
  counts: [
    { n: 9, label: { it: "settori, ognuno con la sua pagina", en: "sectors, each with its own page" } },
    { n: 7, label: { it: "pagine dedicate alle convenzioni", en: "pages for the agreements" } },
    { n: 3, label: { it: "passaggi per aderire", en: "steps to join" } },
  ],
  specs: [
    { k: { it: "Piattaforma", en: "Platform" }, v: { it: "WordPress, con blocchi costruiti per Cesana", en: "WordPress, with blocks built for Cesana" } },
    { k: { it: "Hosting", en: "Hosting" }, v: { it: "Incluso, gestito da Alpacode", en: "Included, managed by Alpacode" } },
    { k: { it: "Google", en: "Google" }, v: { it: "Dati strutturati per agenzia e domande frequenti", en: "Structured data for the agency and the FAQs" } },
    { k: { it: "Tutele", en: "Safeguards" }, v: { it: "Angolo del consumatore, reclami e recesso", en: "Consumer corner, complaints and withdrawal" } },
  ],
  after: {
    from: { it: "Datato", en: "Dated" },
    to: { it: "Moderno", en: "Modern" },
    text: { it: "Un sito autorevole per un'azienda seria. E qualcuno che se ne occupa anche dopo la consegna.", en: "An authoritative site for a serious company. And someone who looks after it after delivery too." },
  },
  lesson: {
    title: { it: "Il tuo sito è rimasto indietro rispetto al tuo lavoro?", en: "Has your site fallen behind your work?" },
    text: { it: "Lo rifacciamo da capo, lo mettiamo online e lo teniamo noi. Tu torna a fare il tuo lavoro.", en: "We rebuild it, put it online and look after it. You go back to doing your job." },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
