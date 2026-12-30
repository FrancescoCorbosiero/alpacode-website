/* Transfer Luxury Driver. The before and the after are the owner's words
   (tools/work/lavori.txt; the visits, on 30 December 2026: no period said); everything else is read off the live site on
   30 December 2026, the counts included: 17 destinations on the map of
   /areas, 5 English and 5 German pages, 5 vehicles, 4 booking steps. */
import type { CaseStoryData } from "./types";
import home from "../../assets/cases/transfer-luxury-driver/home.webp";
import como from "../../assets/cases/transfer-luxury-driver/como.webp";
import en from "../../assets/cases/transfer-luxury-driver/en.webp";
import de from "../../assets/cases/transfer-luxury-driver/de.webp";
import map from "../../assets/cases/transfer-luxury-driver/map.webp";
import price from "../../assets/cases/transfer-luxury-driver/price.webp";
import book from "../../assets/cases/transfer-luxury-driver/book.webp";
import areasDesktop from "../../assets/cases/transfer-luxury-driver/areas-desktop.webp";

export const transferLuxuryDriver: CaseStoryData = {
  theme: "car",
  opening: { it: "Chi cerca un autista sceglie il primo che risponde. Questo sito risponde subito.", en: "People looking for a driver choose the first one who answers. This site answers at once." },
  before: {
    title: { it: "Da invisibile a prenotabile.", en: "From invisible to bookable." },
    text: { it: "Le auto c'erano, online non le vedeva nessuno. Oggi il servizio si trova su Google, il sito ha ricevuto decine di migliaia di visite e porta clienti e collaborazioni.", en: "The cars were there, but online nobody saw them. Today the service shows up on Google, the site has had tens of thousands of visits, and it brings in clients and partnerships." },
  },
  strength: {
    title: { it: "Il modulo che chiude la richiesta.", en: "The form that closes the request." },
    text: { it: "Partenza, volo, orario, auto: chi prenota vede il tragitto disegnarsi sulla mappa mentre scrive. Chi guida riceve una richiesta completa, pronta da confermare.", en: "Pick-up, flight, time, car: whoever books sees the route draw itself on the map as they type. The driver gets a complete request, ready to confirm." },
    clip: { name: "transfer-luxury-driver", alt: { it: "Il modulo di prenotazione: da Monza a Malpensa, il tragitto sulla mappa e la scelta dell'auto", en: "The booking form: Monza to Malpensa, the route on the map and the choice of car" } },
    points: [
      {
        name: { it: "Prenotazione in quattro passaggi", en: "Booking in four steps" },
        what: { it: "Viaggio, veicolo, contatti, riepilogo. Una cosa alla volta, e per l'aeroporto anche il numero di volo.", en: "Trip, vehicle, contacts, summary. One thing at a time, and the flight number for the airport." },
        gain: { it: "Chi inizia, finisce.", en: "Those who start, finish." },
      },
      {
        name: { it: "Modulo già compilato", en: "A form already filled in" },
        what: { it: "Chi arriva dalla pagina di Malpensa trova Malpensa già scritta nella destinazione.", en: "People coming from the Malpensa page find Malpensa already set as the destination." },
        gain: { it: "Un passo in meno verso la richiesta.", en: "One step less to the request." },
      },
      {
        name: { it: "Stima e auto a confronto", en: "Estimate and cars compared" },
        what: { it: "Distanza, tempo e una stima per ogni auto, dalla Classe E al Range Rover, prima di lasciare un contatto.", en: "Distance, time and an estimate for each car, from the E-Class to the Range Rover, before leaving any contact." },
        gain: { it: "Il dubbio sul prezzo sparisce qui.", en: "Doubts about the price end here." },
      },
      {
        name: { it: "SEO: una pagina per ogni ricerca", en: "SEO: a page for every search" },
        what: { it: "Quaranta pagine tra servizi, zone, auto e guide. Dieci sono scritte per chi cerca in inglese e in tedesco. I dati strutturati dicono a Google servizio, zone e orari.", en: "Forty pages of services, areas, cars and guides. Ten are written for people searching in English and German. Structured data tells Google the service, the areas and the hours." },
        gain: { it: "Arriva chi sta già cercando quella corsa.", en: "The visitors are already looking for that ride." },
      },
      {
        name: { it: "Eleganza da Classe S", en: "S-Class elegance" },
        what: { it: "Nero, foto grandi, un'auto alla volta e tanto spazio. Il lusso si vede dalla prima schermata.", en: "Black, large photos, one car at a time and plenty of space. The luxury shows from the first screen." },
        gain: { it: "Il prezzo sembra giusto prima ancora di leggerlo.", en: "The price feels right before you even read it." },
      },
      {
        name: { it: "Sette lingue, tre vie di contatto", en: "Seven languages, three ways to get in touch" },
        what: { it: "Il sito si legge in sette lingue. Modulo, WhatsApp e telefono restano sempre a portata di dito.", en: "The site reads in seven languages. The form, WhatsApp and the phone always stay within reach." },
        gain: { it: "Anche il turista di passaggio prenota.", en: "Even a passing tourist can book." },
      },
    ],
  },
  journey: {
    title: { it: "La corsa comincia prima di salire in auto.", en: "The ride starts before you get in the car." },
    lede: {
      it: "Abbiamo costruito il sito seguendo chi prenota: quattro fermate, dal telefono in mano alla richiesta inviata.",
      en: "We built the site by following the person who books: four stops, from the phone in hand to the request sent.",
    },
    stops: [
      {
        name: { it: "Trova", en: "Find" },
        title: { it: "Ti trova, e sa già dove è arrivato.", en: "They find you, and know where they've landed." },
        text: {
          it: "La prima schermata dice cosa fai e dove. Chiamata, WhatsApp e prenotazione restano sempre sotto il pollice.",
          en: "The first screen says what you do and where. Call, WhatsApp and booking always stay under the thumb.",
        },
        shot: { src: home, alt: { it: "La home del sito sul telefono", en: "The site's home page on a phone" } },
      },
      {
        name: { it: "Dove", en: "Where" },
        title: { it: "Tocca la destinazione, vede la strada.", en: "They tap the destination and see the way." },
        text: {
          it: "Diciassette destinazioni sulla mappa, da Monza a Nizza. Ognuna con la sua tratta, la distanza e il tempo da Milano.",
          en: "Seventeen destinations on the map, from Monza to Nice. Each with its route, its distance and its time from Milan.",
        },
        shot: { src: map, alt: { it: "La mappa delle zone servite, con la tratta Milano-Malpensa", en: "The map of the areas served, with the Milan to Malpensa route" } },
      },
      {
        name: { it: "Quanto", en: "How much" },
        title: { it: "La domanda che tutti fanno, già risposta.", en: "The question everyone asks, already answered." },
        text: {
          it: "Per Malpensa e per il servizio a ore il simulatore dà subito una stima. Per le altre tratte parte la richiesta di preventivo.",
          en: "For Malpensa and for hourly hire the simulator gives an estimate on the spot. For every other route, it starts a quote request.",
        },
        shot: { src: price, alt: { it: "Il simulatore delle tariffe", en: "The fare simulator" } },
      },
      {
        name: { it: "Prenota", en: "Book" },
        title: { it: "Quattro passaggi, e chi guida sa tutto.", en: "Four steps, and the driver knows it all." },
        text: {
          it: "Viaggio, veicolo, contatti, riepilogo. Per l'aeroporto si può lasciare anche il numero di volo. Poi arriva la conferma, con disponibilità e prezzo.",
          en: "Trip, vehicle, contacts, summary. For the airport, there's room for the flight number too. Then comes the confirmation, with availability and price.",
        },
        shot: { src: book, alt: { it: "Il modulo di prenotazione, al primo passaggio", en: "The booking form, at its first step" } },
      },
    ],
  },
  trio: {
    title: { it: "Lo stesso lago, cercato in tre lingue.", en: "The same lake, searched in three languages." },
    text: {
      it: "Chi arriva sul Lago di Como dall'estero cerca nella sua lingua. Dieci pagine in inglese e in tedesco rispondono a ricerche precise, ognuna con i suoi itinerari e le sue domande.",
      en: "People coming to Lake Como from abroad search in their own language. Ten pages in English and German answer precise searches, each with its own routes and questions.",
    },
    searches: ["ncc como", "lake como private driver", "privatchauffeur comer see"],
    shots: [
      { src: como, label: "Italiano", alt: { it: "La pagina su Como in italiano", en: "The Como page in Italian" } },
      { src: en, label: "English", alt: { it: "La pagina sul Lago di Como in inglese", en: "The Lake Como page in English" } },
      { src: de, label: "Deutsch", alt: { it: "La pagina sul Lago di Como in tedesco", en: "The Lake Como page in German" } },
    ],
  },
  details: [
    {
      title: { it: "Ogni zona ha la sua porta.", en: "Every area has its own door." },
      text: {
        it: "Milano, Monza, Brianza e Como hanno una pagina ciascuna, con gli itinerari e le domande di quella zona: chi abita a Monza cerca un autista a Monza.",
        en: "Milan, Monza, Brianza and Como have a page each, with that area's routes and questions: people in Monza look for a driver in Monza.",
      },
      shot: { src: areasDesktop, alt: { it: "La mappa delle zone servite sul computer", en: "The map of the areas served, on a computer" } },
    },
  ],
  counts: [
    { n: 40, label: { it: "pagine che Google può trovare", en: "pages Google can find" } },
    { n: 17, label: { it: "destinazioni sulla mappa", en: "destinations on the map" } },
    { n: 7, label: { it: "lingue", en: "languages" } },
    { n: 4, label: { it: "passaggi per prenotare", en: "steps to book" } },
  ],
  specs: [
    { k: { it: "Piattaforma", en: "Platform" }, v: { it: "Next.js, con le pagine già pronte prima della visita", en: "Next.js, with pages ready before the visit" } },
    { k: { it: "Google", en: "Google" }, v: { it: "Dati strutturati per servizio, zone, orari e domande frequenti", en: "Structured data for the service, areas, hours and FAQs" } },
    { k: { it: "Mappa", en: "Map" }, v: { it: "Tragitto, distanza e tempo calcolati nel modulo", en: "Route, distance and time worked out in the form" } },
    { k: { it: "Contatti", en: "Contacts" }, v: { it: "Modulo, WhatsApp e telefono fissi sullo schermo", en: "Form, WhatsApp and phone fixed on screen" } },
  ],
  after: {
    from: { it: "Offline", en: "Offline" },
    to: { it: "Su Google", en: "On Google" },
    text: { it: "Decine di migliaia di visite, clienti e collaborazioni che arrivano dal sito.", en: "Tens of thousands of visits, with clients and partnerships coming from the site." },
  },
  lesson: {
    title: { it: "Vuoi un sito che prenota per te?", en: "Want a site that takes bookings for you?" },
    text: { it: "Tour, trasferimenti, visite, appuntamenti: se il tuo lavoro comincia da una richiesta, il modulo giusto vale più di dieci belle pagine. Portaci il tuo caso.", en: "Tours, transfers, visits, appointments: if your work starts with a request, the right form is worth more than ten pretty pages. Bring us your case." },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
