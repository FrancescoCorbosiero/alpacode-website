/* Eternal Fishing Shop. The marketing plan is the owner's word
   (tools/work/lavori.txt); everything else is read off the live shop on
   30 December 2026: 587 products in its public catalogue, 10 kinds of
   fishing on the home, 4 specialities in the menu. No result is
   claimed: none was given. */
import type { CaseStoryData } from "./types";
import tec from "../../assets/cases/eternal-fishing-shop/tec.webp";
import sto from "../../assets/cases/eternal-fishing-shop/sto.webp";
import mul from "../../assets/cases/eternal-fishing-shop/mul.webp";
import prod from "../../assets/cases/eternal-fishing-shop/prod.webp";
import sil from "../../assets/cases/eternal-fishing-shop/sil.webp";
import carp from "../../assets/cases/eternal-fishing-shop/carp.webp";
import tecDesktop from "../../assets/cases/eternal-fishing-shop/tec-desktop.webp";
import homeDesktop from "../../assets/cases/eternal-fishing-shop/home-desktop.webp";

export const eternalFishingShop: CaseStoryData = {
  theme: "float",
  opening: { it: "Chi pesca lo storione non cerca «una canna da pesca». Cerca la sua.", en: "Someone who fishes for sturgeon isn't looking for “a fishing rod”. They're looking for theirs." },
  before: {
    title: { it: "Un catalogo che solo chi pesca sa leggere.", en: "A catalogue only an angler can read." },
    text: { it: "Un negozio di pesca a Cesano Maderno, con centinaia di articoli tecnici. Al banco c'è chi ti consiglia. Online, quel consiglio deve darlo il modo in cui è ordinato lo scaffale.", en: "A fishing shop in Cesano Maderno, with hundreds of technical items. At the counter, someone advises you. Online, that advice has to come from the way the shelf is arranged." },
  },
  journey: {
    title: { it: "Prima il pesce, poi l'attrezzatura.", en: "First the fish, then the tackle." },
    lede: { it: "Abbiamo ordinato il negozio come ragiona chi pesca: quattro passi, dalla riva al carrello.", en: "We arranged the shop the way an angler thinks: four steps, from the bank to the basket." },
    stops: [
      {
        name: { it: "Tecnica", en: "Technique" },
        title: { it: "Come peschi?", en: "How do you fish?" },
        text: { it: "La home comincia da qui: dieci tipi di pesca, dallo spinning al carpfishing, ognuno con la sua porta.", en: "The home page starts here: ten kinds of fishing, from spinning to carp fishing, each with its own door." },
        shot: { src: tec, alt: { it: "I tipi di pesca nella home, sul telefono", en: "The kinds of fishing on the home page, on a phone" } },
      },
      {
        name: { it: "Pesce", en: "Fish" },
        title: { it: "Lo storione ha il suo reparto.", en: "Sturgeon has its own department." },
        text: { it: "Canne, mulinelli, piombi, esche e abbigliamento per quella pesca, e solo per quella. Il resto del catalogo non si mette in mezzo.", en: "Rods, reels, weights, baits and clothing for that kind of fishing, and only that. The rest of the catalogue stays out of the way." },
        shot: { src: sto, alt: { it: "Il reparto storione", en: "The sturgeon department" } },
      },
      {
        name: { it: "Attrezzo", en: "Tackle" },
        title: { it: "Un tocco ancora, e restano i mulinelli.", en: "One more tap, and only the reels are left." },
        text: { it: "Dentro ogni reparto si scende per attrezzo, si filtra e si ordina. Si vede subito cosa è in offerta e cosa è esaurito.", en: "Inside each department you go down by tackle, filter and sort. You see at once what's on offer and what's sold out." },
        shot: { src: mul, alt: { it: "I mulinelli da storione", en: "The sturgeon reels" } },
      },
      {
        name: { it: "Acquista", en: "Buy" },
        title: { it: "Il modello giusto, nella taglia giusta.", en: "The right model, in the right size." },
        text: { it: "Foto grande, prezzo e taglie in una schermata. Si sceglie la misura e si mette nel carrello.", en: "A large photo, the price and the sizes on one screen. Pick the size and add it to the basket." },
        shot: { src: prod, alt: { it: "La scheda di un mulinello, con il prezzo e le taglie", en: "A reel's page, with its price and sizes" } },
      },
    ],
  },
  trio: {
    title: { it: "Tre pescatori, tre negozi.", en: "Three anglers, three shops." },
    text: { it: "Chi va a siluro e chi va a carpa non hanno quasi niente in comune. Ogni specialità ha la sua pagina, con le sue categorie: quella giusta per chi la cerca su Google.", en: "People after catfish and people after carp have almost nothing in common. Each speciality has its own page, with its own categories: the right one for whoever searches for it on Google." },
    searches: ["attrezzatura pesca storione", "attrezzatura pesca siluro", "canne carpfishing"],
    shots: [
      { src: sto, label: "Storione", alt: { it: "La pagina dello storione", en: "The sturgeon page" } },
      { src: sil, label: "Siluro", alt: { it: "La pagina del siluro", en: "The catfish page" } },
      { src: carp, label: "Carpa", alt: { it: "La pagina del carpfishing", en: "The carp fishing page" } },
    ],
  },
  details: [
    {
      title: { it: "Le facce sono quelle di chi pesca.", en: "The faces are anglers' faces." },
      text: { it: "Ogni tecnica si presenta con una cattura, non con un'icona. Chi pesca riconosce il suo pesce prima di leggere il nome.", en: "Every technique introduces itself with a catch, not an icon. Anglers recognise their fish before they read its name." },
      shot: { src: tecDesktop, alt: { it: "I tipi di pesca nella home, sul computer", en: "The kinds of fishing on the home page, on a computer" } },
    },
    {
      title: { it: "Un negozio, e il piano per farlo trovare.", en: "A shop, and the plan to get it found." },
      text: { it: "Insieme allo shop abbiamo scritto un piano di digital marketing completo: un catalogo online serve quando qualcuno ci arriva.", en: "Along with the shop we wrote a complete digital marketing plan: an online catalogue is useful once someone gets to it." },
      shot: { src: homeDesktop, alt: { it: "La home di Eternal Fishing Shop", en: "The Eternal Fishing Shop home page" } },
    },
  ],
  counts: [
    { n: 587, label: { it: "prodotti in catalogo, il 30 dicembre 2026", en: "products in the catalogue, on 30 December 2026" } },
    { n: 10, label: { it: "tipi di pesca da cui cominciare", en: "kinds of fishing to start from" } },
    { n: 4, label: { it: "specialità con il loro reparto", en: "specialities with their own department" } },
  ],
  after: {
    to: { it: "In tutta Italia", en: "All over Italy" },
    text: { it: "Il negozio è a Cesano Maderno. Il suo scaffale si apre da qualsiasi riva, e la spedizione arriva in tutta Italia.", en: "The shop is in Cesano Maderno. Its shelf opens from any bank, and it ships all over Italy." },
  },
  lesson: {
    title: { it: "Anche i tuoi clienti hanno bisogno di un consiglio?", en: "Do your customers need advice too?" },
    text: { it: "Un catalogo tecnico si vende quando è ordinato come ragiona chi compra. Partiamo da lì: dalle domande che ti fanno al banco.", en: "A technical catalogue sells when it's arranged the way buyers think. That's where we start: from the questions they ask you at the counter." },
    link: { it: "Come facciamo gli e-commerce", en: "How we build online shops" },
    href: "servizi/e-commerce",
  },
};
