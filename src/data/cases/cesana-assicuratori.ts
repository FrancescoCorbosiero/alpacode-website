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
import consDesktop from "../../assets/cases/cesana-assicuratori/cons-desktop.webp";

export const cesanaAssicuratori: CaseStoryData = {
  theme: "sheet",
  opening: { it: "Nessuno compra una polizza volentieri. Prima vuole capire se può fidarsi di chi gliela propone.", en: "Nobody enjoys buying insurance. First they want to know if they can trust whoever is offering it." },
  before: {
    title: { it: "La competenza c'era. Il sito non le rendeva giustizia.", en: "The expertise was there. The site didn't do it justice." },
    text: { it: "Un broker assicurativo di alto livello, raccontato da un sito datato e poco credibile. In un mestiere fatto di fiducia, è la prima cosa che si vede.", en: "A high-level insurance broker, told by a dated site that lacked credibility. In a trade built on trust, it's the first thing people see." },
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
    {
      title: { it: "I diritti del cliente hanno una pagina loro.", en: "The client's rights have a page of their own." },
      text: { it: "L'angolo del consumatore spiega le regole con parole normali, e i reclami hanno il loro indirizzo. È un obbligo, trattato come un servizio.", en: "The consumer corner explains the rules in ordinary words, and complaints have their own address. It's an obligation, treated as a service." },
      shot: { src: consDesktop, alt: { it: "L'angolo del consumatore", en: "The consumer corner" } },
    },
  ],
  counts: [
    { n: 9, label: { it: "settori, ognuno con la sua pagina", en: "sectors, each with its own page" } },
    { n: 7, label: { it: "pagine dedicate alle convenzioni", en: "pages for the agreements" } },
    { n: 3, label: { it: "passaggi per aderire", en: "steps to join" } },
  ],
  after: {
    from: { it: "Datato", en: "Dated" },
    to: { it: "Autorevole", en: "Authoritative" },
    text: { it: "Un sito all'altezza di un'azienda seria: chiaro per chi cerca una polizza, preciso per chi la deve firmare.", en: "A site worthy of a serious company: clear for those looking for a policy, precise for those about to sign it." },
  },
  lesson: {
    title: { it: "Il tuo sito è all'altezza del tuo lavoro?", en: "Does your site live up to your work?" },
    text: { it: "Chi non ti conosce ti giudica da lì. Se sei bravo e il sito dice il contrario, il primo passo è rimetterli d'accordo.", en: "People who don't know you judge you by it. If you're good and the site says otherwise, the first step is to make them agree." },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
