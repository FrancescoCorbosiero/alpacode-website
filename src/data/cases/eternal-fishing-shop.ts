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

export const eternalFishingShop: CaseStoryData = {
  theme: "float",
  opening: { it: "587 prodotti. Chi pesca trova il suo in tre tocchi.", en: "587 products. Anglers find theirs in three taps." },
  before: {
    title: { it: "Un negozio vero, senza orario di chiusura.", en: "A real shop, with no closing time." },
    text: { it: "Eternal Fishing Shop ha il banco a Cesano Maderno e vende in tutta Italia. Serviva un e-commerce solido, che parlasse la lingua di chi pesca. Lo abbiamo costruito su Shopify, con un tema customizzato.", en: "Eternal Fishing Shop has its counter in Cesano Maderno and sells all over Italy. It needed a solid online shop that spoke the anglers' language. We built it on Shopify, with a customised theme." },
  },
  strength: {
    title: { it: "Shopify sotto, pesca sopra.", en: "Shopify underneath, fishing on top." },
    text: { it: "Cassa, pagamenti e ordini stanno su una piattaforma collaudata. Tutto quello che il cliente vede, invece, è stato adattato a questo negozio.", en: "Checkout, payments and orders sit on a proven platform. Everything the customer sees has been adapted to this shop." },
    clip: { name: "eternal-fishing-shop", alt: { it: "Il prodotto va nel carrello: soglia della spedizione gratuita, prodotti consigliati e cassa", en: "The product goes into the basket: free shipping threshold, suggested products and checkout" } },
    points: [
      {
        name: { it: "Tema customizzato", en: "Customised theme" },
        what: { it: "Colori, home, menu e schede disegnati attorno alla pesca. Si entra per tecnica o per specialità, non per codice articolo.", en: "Colours, home page, menu and product pages designed around fishing. You enter by technique or speciality, not by item code." },
        gain: { it: "Chi pesca si sente nel posto giusto.", en: "Anglers know they're in the right place." },
      },
      {
        name: { it: "Carrello che spinge avanti", en: "A basket that moves you forward" },
        what: { it: "Si apre di lato senza cambiare pagina, dice quanto manca alla spedizione gratuita e propone quello che serve insieme.", en: "It opens at the side without leaving the page, says how far you are from free shipping and suggests what goes with it." },
        gain: { it: "Più motivi per aggiungere, nessuno per uscire.", en: "More reasons to add, none to leave." },
      },
      {
        name: { it: "Pagamento rapido", en: "Fast payment" },
        what: { it: "Shop Pay sta accanto al carrello, già nella scheda. Sul telefono il pulsante d'acquisto segue chi scorre.", en: "Shop Pay sits by the basket button, right on the product page. On a phone the buy button follows as you scroll." },
        gain: { it: "Dalla voglia all'ordine, senza perdersi.", en: "From wanting to ordering, without getting lost." },
      },
      {
        name: { it: "Dubbi risolti sul pulsante", en: "Doubts settled at the button" },
        what: { it: "Tempi di spedizione e reso sono scritti sotto «Aggiungi al carrello», non in fondo al sito.", en: "Delivery times and returns are written under “Add to basket”, not at the bottom of the site." },
        gain: { it: "La risposta arriva nel momento in cui si decide.", en: "The answer arrives at the moment of decision." },
      },
      {
        name: { it: "Filtri che contano", en: "Filters that matter" },
        what: { it: "Disponibilità, tecnica, marca. E una lista dei desideri per chi torna a pensarci.", en: "Availability, technique, brand. And a wishlist for those who come back to it." },
        gain: { it: "Meno scaffale, più scelta giusta.", en: "Less shelf, more of the right choice." },
      },
      {
        name: { it: "Piano di digital marketing", en: "Digital marketing plan" },
        what: { it: "Uno shop non basta aprirlo. Insieme al negozio c'è il piano completo per farlo trovare.", en: "Opening a shop isn't enough. Along with it comes the complete plan to get it found." },
        gain: { it: "Il traffico non è lasciato al caso.", en: "Traffic isn't left to chance." },
      },
    ],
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
  ],
  counts: [
    { n: 587, label: { it: "prodotti in catalogo, il 30 dicembre 2026", en: "products in the catalogue, on 30 December 2026" } },
    { n: 10, label: { it: "tipi di pesca da cui cominciare", en: "kinds of fishing to start from" } },
    { n: 2, label: { it: "lingue, italiano e inglese", en: "languages, Italian and English" } },
  ],
  specs: [
    { k: { it: "Piattaforma", en: "Platform" }, v: { it: "Shopify, con cassa e pagamenti integrati", en: "Shopify, with checkout and payments built in" } },
    { k: { it: "Tema", en: "Theme" }, v: { it: "Customizzato per il negozio", en: "Customised for the shop" } },
    { k: { it: "Google", en: "Google" }, v: { it: "Dati strutturati su prodotti, varianti e offerte", en: "Structured data on products, variants and offers" } },
    { k: { it: "Acquisto", en: "Buying" }, v: { it: "Carrello laterale, vista rapida, lista dei desideri", en: "Side basket, quick view, wishlist" } },
  ],
  after: {
    to: { it: "In tutta Italia", en: "All over Italy" },
    text: { it: "Il banco resta a Cesano Maderno. Il negozio online è aperto ovunque ci sia una riva.", en: "The counter stays in Cesano Maderno. The online shop is open wherever there's a bank." },
  },
  lesson: {
    title: { it: "Hai un negozio che merita più clienti di quelli che passano davanti?", en: "Does your shop deserve more customers than the ones walking past?" },
    text: { it: "Portaci il tuo catalogo, anche se è complicato. Lo ordiniamo come ragiona chi compra e lo mettiamo in vendita su una base solida.", en: "Bring us your catalogue, even a complicated one. We'll arrange it the way buyers think and put it on sale on solid ground." },
    link: { it: "Come facciamo gli e-commerce", en: "How we build online shops" },
    href: "servizi/e-commerce",
  },
};
