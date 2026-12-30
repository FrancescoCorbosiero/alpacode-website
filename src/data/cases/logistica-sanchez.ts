/* Logistica Sanchez. The online orders and the dedicated management
   system are the owner's words (30 December 2026); everything else is
   read off the live site the same day, the counts included. What it
   changed for the company was not said: no result is claimed. */
import type { CaseStoryData } from "./types";
import quote from "../../assets/cases/logistica-sanchez/quote.webp";
import cap from "../../assets/cases/logistica-sanchez/cap.webp";
import track from "../../assets/cases/logistica-sanchez/track.webp";
import area from "../../assets/cases/logistica-sanchez/area.webp";
import mb from "../../assets/cases/logistica-sanchez/mb.webp";
import mi from "../../assets/cases/logistica-sanchez/mi.webp";
import bg from "../../assets/cases/logistica-sanchez/bg.webp";
import mapDesktop from "../../assets/cases/logistica-sanchez/map-desktop.webp";

export const logisticaSanchez: CaseStoryData = {
  theme: "pallet",
  opening: { it: "Il cliente ordina online. L'hub di Seregno gestisce tutto dal suo gestionale.", en: "The client orders online. The Seregno hub runs it all from its own management system." },
  before: {
    title: { it: "Non una vetrina. Uno strumento di lavoro.", en: "Not a shop window. A working tool." },
    text: { it: "A chi spedisce pallet in tutta Italia un sito da guardare serve a poco. Abbiamo costruito una web app sui bisogni dell'azienda: fuori porta richieste e ordini, dentro li fa gestire.", en: "A site to look at is of little use to someone shipping pallets all over Italy. We built a web app around the company's needs: outside it brings in requests and orders, inside it lets them be managed." },
  },
  strength: {
    title: { it: "Una web app cucita sull'azienda.", en: "A web app cut to fit the company." },
    text: { it: "Gli ordini dei clienti, l'hub, i tempi per ogni zona: il lavoro di Logistica Sanchez, trasformato in software. Nessun modulo generico adattato alla meglio.", en: "The clients' orders, the hub, the times for every area: Logistica Sanchez's work, turned into software. No generic form made to fit." },
    clip: { name: "logistica-sanchez", alt: { it: "La verifica dei tempi: Bari in 48 ore, Monza in 24", en: "The delivery time check: Bari in 48 hours, Monza in 24" } },
    points: [
      {
        name: { it: "Ordini online", en: "Online orders" },
        what: { it: "Il cliente entra nella sua area e fa l'ordine per l'hub di Seregno, senza passare dal telefono.", en: "The client signs in to their area and places the order with the Seregno hub, without a phone call." },
        gain: { it: "Si ordina anche a ufficio chiuso.", en: "Orders come in even when the office is closed." },
      },
      {
        name: { it: "Gestionale dedicato", en: "A dedicated management system" },
        what: { it: "Costruito per il titolare e per il suo hub: gli ordini dei clienti arrivano dove vengono lavorati.", en: "Built for the owner and the hub: the clients' orders arrive where they're worked on." },
        gain: { it: "Il software segue l'azienda, non il contrario.", en: "The software follows the company, not the other way round." },
      },
      {
        name: { it: "Tempi per CAP", en: "Times by postcode" },
        what: { it: "Si scrive il CAP e si legge la risposta: 24, 48 o 72 ore, regione per regione.", en: "Type the postcode and read the answer: 24, 48 or 72 hours, region by region." },
        gain: { it: "La prima obiezione cade in cinque cifre.", en: "The first objection falls in five digits." },
      },
      {
        name: { it: "Preventivo guidato", en: "A guided quote" },
        what: { it: "Quattro passaggi, quattro servizi spiegati in una riga. WhatsApp accanto, per i carichi fuori standard.", en: "Four steps, four services explained in one line. WhatsApp beside it, for unusual loads." },
        gain: { it: "Chi non conosce i termini chiede lo stesso.", en: "Even people who don't know the terms can ask." },
      },
      {
        name: { it: "Tracciamento", en: "Tracking" },
        what: { it: "Un codice, cinque stati, dalla presa in carico alla consegna.", en: "One code, five states, from pick-up to delivery." },
        gain: { it: "«Dov'è il mio pallet?» trova risposta da sola.", en: "“Where's my pallet?” answers itself." },
      },
      {
        name: { it: "Una pagina per provincia", en: "A page for every province" },
        what: { it: "Monza e Brianza, Milano, Como, Lecco, Bergamo, più quattro guide per chi spedisce.", en: "Monza and Brianza, Milan, Como, Lecco, Bergamo, plus four guides for shippers." },
        gain: { it: "Google porta chi ha un pallet da spedire, lì vicino.", en: "Google brings people with a pallet to ship, nearby." },
      },
    ],
  },
  journey: {
    title: { it: "Il viaggio del pallet, visto da chi lo spedisce.", en: "The pallet's journey, seen by the one who ships it." },
    lede: { it: "Quattro momenti, dalla richiesta alla consegna. In ognuno il sito risponde a una domanda precisa.", en: "Four moments, from the request to the delivery. At each one, the site answers a precise question." },
    stops: [
      {
        name: { it: "Chiede", en: "Asks" },
        title: { it: "Non sa come si chiama il servizio? Va bene lo stesso.", en: "Not sure what the service is called? That's fine." },
        text: { it: "Pallet, groupage, carico completo o magazzino: ogni scelta è spiegata in una riga. Il preventivo si chiede in quattro passaggi.", en: "Pallet, groupage, full load or storage: every choice is explained in a line. A quote takes four steps to request." },
        shot: { src: quote, alt: { it: "Il primo passaggio del preventivo, con i quattro servizi", en: "The first step of the quote, with the four services" } },
      },
      {
        name: { it: "Verifica", en: "Checks" },
        title: { it: "Scrive il CAP, legge i giorni.", en: "They type the postcode and read the days." },
        text: { it: "Bari, 70121: quarantotto ore. I tempi indicativi escono subito, prima ancora di chiedere il prezzo.", en: "Bari, 70121: forty-eight hours. The estimated time shows at once, before even asking for the price." },
        shot: { src: cap, alt: { it: "La verifica dei tempi di consegna per CAP", en: "The delivery time check by postcode" } },
      },
      {
        name: { it: "Segue", en: "Follows" },
        title: { it: "«Dov'è il mio pallet?» ha una pagina.", en: "“Where's my pallet?” has its own page." },
        text: { it: "Dalla presa in carico alla consegna, cinque stati spiegati in parole semplici. Basta il codice della spedizione.", en: "From pick-up to delivery, five states explained in plain words. All it takes is the shipment code." },
        shot: { src: track, alt: { it: "Le cinque fasi della spedizione nella pagina di tracciamento", en: "The five stages of a shipment on the tracking page" } },
      },
      {
        name: { it: "Ordina", en: "Orders" },
        title: { it: "Poi ordina da solo, online.", en: "Then they order by themselves, online." },
        text: { it: "Il cliente entra nella sua area e fa l'ordine online per l'hub di Seregno. Tracciamento e documenti restano lì.", en: "The client signs in to their area and places the order online with the Seregno hub. Tracking and documents stay there." },
        shot: { src: area, alt: { it: "L'accesso all'area clienti", en: "The client area sign-in" } },
      },
    ],
  },
  trio: {
    title: { it: "La stessa Lombardia, cercata provincia per provincia.", en: "The same Lombardy, searched province by province." },
    text: { it: "Un'azienda di Bergamo cerca chi ritira a Bergamo. Cinque zone hanno la loro pagina, con quello che cambia davvero: la distanza dall'hub, i ritiri, le consegne in centro.", en: "A company in Bergamo looks for someone who picks up in Bergamo. Five areas have their own page, with what really changes: the distance from the hub, the pick-ups, the deliveries in town." },
    searches: ["spedizione pallet monza", "spedizione pallet milano", "spedizione pallet bergamo"],
    shots: [
      { src: mb, label: "Monza e Brianza", alt: { it: "La pagina per Monza e la Brianza", en: "The page for Monza and Brianza" } },
      { src: mi, label: "Milano", alt: { it: "La pagina per Milano e provincia", en: "The page for Milan and its province" } },
      { src: bg, label: "Bergamo", alt: { it: "La pagina per Bergamo e provincia", en: "The page for Bergamo and its province" } },
    ],
  },
  details: [
    {
      title: { it: "L'Italia divisa per ore.", en: "Italy, divided by hours." },
      text: { it: "Ventiquattro, quarantotto, settantadue: i colori della mappa sono i tempi di consegna. Si capisce prima di leggere.", en: "Twenty-four, forty-eight, seventy-two: the colours of the map are the delivery times. You get it before you read it." },
      shot: { src: mapDesktop, alt: { it: "La mappa d'Italia con i tempi di consegna per regione", en: "The map of Italy with the delivery times by region" } },
    },
  ],
  counts: [
    { n: 20, label: { it: "regioni, ognuna con i suoi tempi", en: "regions, each with its times" } },
    { n: 5, label: { it: "stati per seguire la spedizione", en: "states to follow a shipment" } },
    { n: 5, label: { it: "zone di ritiro con la loro pagina", en: "pick-up areas with their own page" } },
    { n: 4, label: { it: "passaggi per il preventivo", en: "steps to a quote" } },
  ],
  specs: [
    { k: { it: "Web app", en: "Web app" }, v: { it: "Ordini online, area clienti e gestionale, su misura", en: "Online orders, client area and management system, custom built" } },
    { k: { it: "Accesso", en: "Sign-in" }, v: { it: "Password oppure link via email, anche per la prima registrazione", en: "A password or a link by email, for first-time sign-up too" } },
    { k: { it: "Peso", en: "Weight" }, v: { it: "Circa 200 KB per aprire la home dal telefono", en: "About 200 KB to open the home page on a phone" } },
    { k: { it: "Sicurezza", en: "Security" }, v: { it: "Il browser accetta solo gli script del sito", en: "The browser accepts only the site's own scripts" } },
  ],
  after: {
    to: { it: "Ordini online", en: "Online orders" },
    text: { it: "I clienti ordinano dal sito, l'hub di Seregno lavora dal suo gestionale. Un sistema solo, costruito per questa azienda.", en: "The clients order from the site, the Seregno hub works from its own management system. One system, built for this company." },
  },
  lesson: {
    title: { it: "Quale lavoro vuoi togliere dal telefono?", en: "Which job do you want to take off the phone?" },
    text: { it: "Raccontaci come lavori oggi. Partiamo da un passaggio, quello che ti pesa di più, e lo trasformiamo in un software che usano i tuoi clienti e la tua squadra.", en: "Tell us how you work today. We start with one step, the one that weighs on you most, and turn it into software for your clients and your team." },
    link: { it: "Il software su misura", en: "Custom software" },
    href: "servizi/software-su-misura",
  },
};
