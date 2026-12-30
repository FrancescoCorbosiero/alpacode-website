/* Logistica Sanchez. What was built is in the work entry (the site, the
   client portal, the management system reworked from the ground up);
   everything else is read off the live site on 30 December 2026, the
   counts included. No result is claimed: none was given. */
import type { CaseStoryData } from "./types";
import quote from "../../assets/cases/logistica-sanchez/quote.webp";
import cap from "../../assets/cases/logistica-sanchez/cap.webp";
import track from "../../assets/cases/logistica-sanchez/track.webp";
import area from "../../assets/cases/logistica-sanchez/area.webp";
import mb from "../../assets/cases/logistica-sanchez/mb.webp";
import mi from "../../assets/cases/logistica-sanchez/mi.webp";
import bg from "../../assets/cases/logistica-sanchez/bg.webp";
import mapDesktop from "../../assets/cases/logistica-sanchez/map-desktop.webp";
import quoteDesktop from "../../assets/cases/logistica-sanchez/quote-desktop.webp";

export const logisticaSanchez: CaseStoryData = {
  theme: "pallet",
  opening: { it: "Chi spedisce un pallet vuole sapere tre cose: quanto costa, quando arriva, dov'è adesso.", en: "Anyone shipping a pallet wants to know three things: what it costs, when it arrives, where it is now." },
  before: {
    title: { it: "Ogni spedizione porta con sé una telefonata.", en: "Every shipment brings a phone call with it." },
    text: { it: "Logistica Sanchez parte da Seregno e consegna in tutta Italia. Il lavoro da fare era mettere online le risposte che un cliente chiede per telefono, e rivedere da capo il gestionale che sta dietro.", en: "Logistica Sanchez starts from Seregno and delivers all over Italy. The job was to put online the answers a client asks for by phone, and to rework the management system behind them from the ground up." },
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
        name: { it: "Ritrova", en: "Finds" },
        title: { it: "La volta dopo, riparte da qui.", en: "Next time, they start from here." },
        text: { it: "Nell'area clienti ci sono gli ordini, il tracciamento e i documenti. Chi non ricorda la password entra con un link via email.", en: "The client area holds the orders, the tracking and the documents. Anyone who forgets the password gets in with a link by email." },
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
    {
      title: { it: "Il preventivo dice cosa succede dopo.", en: "The quote says what happens next." },
      text: { it: "Accanto al modulo ci sono i passi che seguono l'invio. E per i carichi fuori standard, WhatsApp e telefono restano lì di fianco.", en: "Beside the form are the steps that follow. And for unusual loads, WhatsApp and the phone stay right there." },
      shot: { src: quoteDesktop, alt: { it: "Il modulo del preventivo sul computer", en: "The quote form on a computer" } },
    },
  ],
  counts: [
    { n: 20, label: { it: "regioni, ognuna con i suoi tempi", en: "regions, each with its times" } },
    { n: 5, label: { it: "zone di ritiro con la loro pagina", en: "pick-up areas with their own page" } },
    { n: 5, label: { it: "stati per seguire la spedizione", en: "states to follow a shipment" } },
    { n: 4, label: { it: "passaggi per chiedere un preventivo", en: "steps to request a quote" } },
  ],
  after: {
    to: { it: "Un solo indirizzo", en: "One address" },
    text: { it: "Il preventivo, i tempi, il tracciamento e i documenti stanno nello stesso posto. Dietro c'è un gestionale moderno, rivisto da capo.", en: "The quote, the times, the tracking and the documents live in the same place. Behind them is a modern management system, reworked from the ground up." },
  },
  lesson: {
    title: { it: "Quali domande ti fanno al telefono ogni giorno?", en: "Which questions do you get on the phone every day?" },
    text: { it: "Quelle che si ripetono sono il punto da cui cominciare: diventano una pagina, un controllo automatico, un'area riservata. Il telefono resta per i casi che hanno bisogno di te.", en: "The ones that repeat are the place to start: they become a page, an automatic check, a private area. The phone stays for the cases that need you." },
    link: { it: "Il software su misura", en: "Custom software" },
    href: "servizi/software-su-misura",
  },
};
