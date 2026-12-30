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
import fleetDesktop from "../../assets/cases/transfer-luxury-driver/fleet-desktop.webp";

export const transferLuxuryDriver: CaseStoryData = {
  theme: "car",
  opening: {
    it: "Chi cerca un autista per l'aeroporto ha un volo, un orario e un telefono in mano. Se non ti trova, sale in macchina con qualcun altro.",
    en: "Someone looking for a driver to the airport has a flight, a time and a phone in hand. If they can't find you, they get into someone else's car.",
  },
  before: {
    title: { it: "Le auto c'erano. Online, nessuno le vedeva.", en: "The cars were there. Online, nobody saw them." },
    text: {
      it: "Un servizio di autista di lusso tra Milano e il Lago di Como, con la sua flotta e le sue tratte, e nessuno spazio online: chi lo cercava su Google non lo trovava.",
      en: "A luxury chauffeur service between Milan and Lake Como, with its fleet and its routes, and no space online: people looking for it on Google didn't find it.",
    },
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
    {
      title: { it: "L'auto si sceglie guardandola.", en: "You choose the car by looking at it." },
      text: {
        it: "Cinque mezzi, dalla Classe S al minibus. Ognuno con la sua scheda, i posti e i bagagli, e un pulsante che prenota proprio quello.",
        en: "Five vehicles, from the S-Class to the minibus. Each with its own page, its seats and luggage, and a button that books that very one.",
      },
      shot: { src: fleetDesktop, alt: { it: "La Mercedes Classe S nella pagina della flotta", en: "The Mercedes S-Class on the fleet page" } },
    },
  ],
  counts: [
    { n: 17, label: { it: "destinazioni sulla mappa", en: "destinations on the map" } },
    { n: 10, label: { it: "pagine in inglese e tedesco", en: "pages in English and German" } },
    { n: 5, label: { it: "mezzi, ognuno con la sua scheda", en: "vehicles, each with its page" } },
    { n: 4, label: { it: "passaggi per prenotare", en: "steps to book" } },
  ],
  after: {
    from: { it: "Offline", en: "Offline" },
    to: { it: "Su Google", en: "On Google" },
    text: {
      it: "Oggi il servizio si trova su Google, il sito ha ricevuto decine di migliaia di visite, e da lì arrivano clienti e collaborazioni.",
      en: "Today the service shows up on Google, the site has had tens of thousands of visits, and it brings in clients and partnerships.",
    },
  },
  lesson: {
    title: { it: "Anche il tuo lavoro comincia da una richiesta?", en: "Does your work start with a request too?" },
    text: {
      it: "Dove, quanto, quando: sono le domande di chi sta per scegliere. Un sito che risponde subito, e chiede solo quello che serve per confermare, lavora anche mentre tu stai guidando.",
      en: "Where, how much, when: those are the questions of someone about to choose. A site that answers at once, and asks only for what it takes to confirm, works even while you're driving.",
    },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
