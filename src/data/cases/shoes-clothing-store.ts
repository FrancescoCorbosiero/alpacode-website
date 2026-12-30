/* Shoes Clothing Store. That it didn't sell online before, that it began
   with the consumer shop and now also has its own B2B management system
   are the owner's words (30 December 2026); everything else is read off
   the two live sites the same day. The number of resellers, the
   suppliers and the fee are private: never here. No result is claimed. */
import type { CaseStoryData } from "./types";
import product from "../../assets/cases/shoes-clothing-store/product.webp";
import request from "../../assets/cases/shoes-clothing-store/request.webp";
import catalog from "../../assets/cases/shoes-clothing-store/catalog.webp";
import order from "../../assets/cases/shoes-clothing-store/order.webp";
import nike from "../../assets/cases/shoes-clothing-store/nike.webp";
import jordan from "../../assets/cases/shoes-clothing-store/jordan.webp";
import nb from "../../assets/cases/shoes-clothing-store/nb.webp";
import shop from "../../assets/cases/shoes-clothing-store/shop.webp";
import access from "../../assets/cases/shoes-clothing-store/access.webp";

export const shoesClothingStore: CaseStoryData = {
  theme: "box",
  opening: { it: "Prima un negozio online. Poi un sistema per vendere anche ai rivenditori.", en: "First an online shop. Then a system to sell to resellers too." },
  before: {
    title: { it: "Online non vendeva. Oggi vende su due canali.", en: "It didn't sell online. Today it sells on two channels." },
    text: { it: "Siamo partiti dal negozio per i privati. Per i rivenditori abbiamo costruito quello che un e-commerce non fa: un catalogo riservato e un gestionale B2B su misura.", en: "We started with the shop for consumers. For resellers we built what an e-commerce site doesn't do: a reserved catalogue and a custom B2B management system." },
  },
  strength: {
    title: { it: "Un paio al privato. Una fornitura al rivenditore.", en: "One pair for the shopper. A supply for the reseller." },
    text: { it: "Sono due modi di comprare, e ognuno ha il suo sito. Il privato sceglie la taglia e paga. Il rivenditore cerca il modello, controlla i pezzi taglia per taglia e invia l'ordine.", en: "They are two ways of buying, and each has its own site. The shopper picks a size and pays. The reseller looks up the model, checks the stock size by size and sends the order." },
    clip: { name: "shoes-clothing-store", host: "b2b.shoesclothingstore.com", alt: { it: "Il catalogo B2B: si cerca un modello, si passa alle taglie americane, si apre la disponibilità", en: "The B2B catalogue: searching a model, switching to US sizes, opening the availability" } },
    points: [
      {
        name: { it: "Gestionale B2B", en: "B2B management system" },
        what: { it: "Costruito per questa azienda e per come vende all'ingrosso, accanto al negozio che c'era già.", en: "Built for this company and the way it sells wholesale, alongside the shop it already had." },
        gain: { it: "Il canale nuovo cresce senza appesantire il primo.", en: "The new channel grows without weighing on the first." },
      },
      {
        name: { it: "Pezzi taglia per taglia", en: "Stock, size by size" },
        what: { it: "Ogni modello mostra quanti pezzi ci sono in ogni numero, in taglie europee o americane.", en: "Every model shows how many pairs there are in each size, European or American." },
        gain: { it: "Il rivenditore decide senza chiedere «cosa avete?».", en: "The reseller decides without asking “what have you got?”." },
      },
      {
        name: { it: "Vetrina aperta, prezzi riservati", en: "Open catalogue, reserved prices" },
        what: { it: "Modelli e disponibilità li vedono tutti. I prezzi netti solo chi ha la partita IVA e l'accesso approvato.", en: "Anyone can see models and availability. Net prices are only for approved, VAT-registered resellers." },
        gain: { it: "Il catalogo attira rivenditori nuovi e protegge i listini.", en: "The catalogue draws new resellers and protects the price list." },
      },
      {
        name: { it: "IVA secondo il paese", en: "VAT by country" },
        what: { it: "Ventinove paesi. Merce, spedizione e IVA si calcolano al momento dell'ordine.", en: "Twenty-nine countries. Goods, shipping and VAT are worked out as the order is placed." },
        gain: { it: "Il totale da bonificare è chiaro prima dell'invio.", en: "The amount to transfer is clear before sending." },
      },
      {
        name: { it: "Bonifico già pronto", en: "The transfer, ready to make" },
        what: { it: "Dopo la richiesta arriva l'email con coordinate e causale. Alla conferma, la pro-forma in PDF.", en: "After the request comes an email with bank details and reference. On confirmation, the pro-forma as a PDF." },
        gain: { it: "Ogni pagamento si riconosce dal suo ordine.", en: "Every payment can be matched to its order." },
      },
      {
        name: { it: "Dal negozio al B2B", en: "From the shop to the B2B" },
        what: { it: "«Sei un rivenditore?» sta nel menu del negozio e porta al catalogo riservato.", en: "“Are you a reseller?” sits in the shop's menu and leads to the reserved catalogue." },
        gain: { it: "Chi compra per rivendere trova subito la sua porta.", en: "Those who buy to resell find their door at once." },
      },
    ],
  },
  journey: {
    title: { it: "Dalla prima scarpa al primo ordine all'ingrosso.", en: "From the first pair to the first wholesale order." },
    lede: { it: "Quattro momenti, due clienti diversi. I primi due sono di chi compra per sé, gli altri di chi compra per il suo negozio.", en: "Four moments, two different customers. The first two belong to people buying for themselves, the others to people buying for their shop." },
    stops: [
      {
        name: { it: "Sceglie", en: "Chooses" },
        title: { it: "Taglia, prezzo, carrello. Tutto sotto il pollice.", en: "Size, price, cart. All under the thumb." },
        text: { it: "Ogni taglia porta il suo prezzo e il pulsante d'acquisto resta fermo in basso. Dal telefono si compra senza cercare niente.", en: "Every size carries its price and the buy button stays at the bottom. On a phone, there's nothing to hunt for." },
        shot: { src: product, alt: { it: "La scheda di una sneaker nel negozio, con le taglie e il pulsante d'acquisto", en: "A sneaker's page in the shop, with the sizes and the buy button" } },
      },
      {
        name: { it: "Chiede", en: "Asks" },
        title: { it: "Il modello non c'è? Si può chiedere.", en: "The model isn't there? They can ask." },
        text: { it: "Una pagina raccoglie le richieste per i modelli introvabili: marca, colore, taglia. Una ricerca a vuoto diventa una conversazione.", en: "A page takes requests for hard-to-find models: brand, colour, size. A search that found nothing becomes a conversation." },
        shot: { src: request, alt: { it: "La pagina per richiedere un modello che non è in negozio", en: "The page to request a model that isn't in the shop" } },
      },
      {
        name: { it: "Rivende", en: "Resells" },
        title: { it: "Il rivenditore apre il suo catalogo.", en: "The reseller opens their catalogue." },
        text: { it: "Filtra per marca, taglia o disponibilità e legge i pezzi per ogni numero. Per i prezzi netti chiede l'accesso.", en: "They filter by brand, size or availability and read the stock for every size. For net prices, they request access." },
        shot: { src: catalog, alt: { it: "Il catalogo B2B filtrato per marca, con i pezzi per taglia", en: "The B2B catalogue filtered by brand, with the stock by size" } },
      },
      {
        name: { it: "Ordina", en: "Orders" },
        title: { it: "L'ordine all'ingrosso, un passo alla volta.", en: "The wholesale order, one step at a time." },
        text: { it: "Quantità per taglia, richiesta, bonifico, conferma. La guida spiega ogni passaggio, dalla registrazione alla consegna.", en: "Quantities by size, request, bank transfer, confirmation. The guide explains every step, from sign-up to delivery." },
        shot: { src: order, alt: { it: "La guida all'ordine B2B: la richiesta e il bonifico", en: "The B2B order guide: the request and the bank transfer" } },
      },
    ],
  },
  trio: {
    title: { it: "Chi cerca una marca trova la sua pagina.", en: "Whoever looks for a brand finds its page." },
    text: { it: "Le sneakers si cercano per nome. Nel negozio ogni marca ha una pagina con i suoi modelli, un indirizzo da mostrare a Google e da condividere sui social.", en: "Sneakers are searched by name. In the shop every brand has a page with its models, an address to show Google and to share on social media." },
    searches: ["nike air force 1", "jordan 4 retro", "new balance 1906"],
    shots: [
      { src: nike, label: "Nike", alt: { it: "La pagina Nike del negozio", en: "The shop's Nike page" } },
      { src: jordan, label: "Jordan", alt: { it: "La pagina Jordan del negozio", en: "The shop's Jordan page" } },
      { src: nb, label: "New Balance", alt: { it: "La pagina New Balance del negozio", en: "The shop's New Balance page" } },
    ],
  },
  details: [
    {
      title: { it: "La scheda che chiude la vendita.", en: "The page that closes the sale." },
      text: { it: "La foto grande, le taglie da toccare, i pezzi rimasti, WhatsApp per un dubbio. Pagamento e resi sono spiegati lì accanto, prima del carrello.", en: "The large photo, the sizes to tap, the pairs left, WhatsApp for a doubt. Payment and returns are explained right there, before the cart." },
      shot: { src: shop, alt: { it: "La scheda prodotto del negozio con la taglia scelta", en: "The shop's product page with a size selected" } },
    },
    {
      title: { it: "Un modulo che lavora anche dopo.", en: "A form that keeps working afterwards." },
      text: { it: "Il rivenditore lascia i dati dell'azienda una volta sola. Servono ad approvare l'accesso, a calcolare l'IVA e a compilare gli ordini che verranno.", en: "The reseller gives the company's details just once. They serve to approve access, work out the VAT and fill in the orders to come." },
      shot: { src: access, host: "b2b.shoesclothingstore.com", alt: { it: "La richiesta di accesso al catalogo B2B", en: "The request for access to the B2B catalogue" } },
    },
  ],
  counts: [
    { n: 2, label: { it: "canali di vendita, uno per tipo di cliente", en: "sales channels, one for each kind of customer" } },
    { n: 29, label: { it: "paesi da cui un rivenditore può ordinare", en: "countries a reseller can order from" } },
    { n: 5, label: { it: "passi dalla registrazione alla consegna", en: "steps from sign-up to delivery" } },
    { n: 2, label: { it: "lingue nel catalogo B2B", en: "languages in the B2B catalogue" } },
  ],
  specs: [
    { k: { it: "Negozio", en: "Shop" }, v: { it: "WooCommerce, con pagine per marca, richieste su misura e recensioni", en: "WooCommerce, with brand pages, custom requests and reviews" } },
    { k: { it: "B2B", en: "B2B" }, v: { it: "Catalogo e gestionale sviluppati su misura, a un indirizzo proprio", en: "Custom-built catalogue and management system, at their own address" } },
    { k: { it: "Accesso", en: "Access" }, v: { it: "Richiesta, verifica della partita IVA, password personale", en: "Request, VAT number check, personal password" } },
    { k: { it: "Disponibilità", en: "Availability" }, v: { it: "Aggiornata ogni giorno e verificata all'invio dell'ordine", en: "Updated daily and checked when the order is sent" } },
  ],
  after: {
    from: { it: "Niente vendite online", en: "No online sales" },
    to: { it: "B2C e B2B", en: "B2C and B2B" },
    text: { it: "Prima il negozio, poi il catalogo riservato e il gestionale. Due clienti diversi, ognuno con il sito giusto per comprare.", en: "First the shop, then the reserved catalogue and the management system. Two different customers, each with the right site to buy from." },
  },
  lesson: {
    title: { it: "Il tuo negozio online può essere solo l'inizio.", en: "Your online shop can be just the beginning." },
    text: { it: "Raccontaci a chi vendi oggi e a chi vorresti vendere domani. Partiamo da quello che ti serve adesso e costruiamo il resto quando serve.", en: "Tell us who you sell to today and who you'd like to sell to tomorrow. We start with what you need now and build the rest when you need it." },
    link: { it: "Il software su misura", en: "Custom software" },
    href: "servizi/software-su-misura",
  },
};
