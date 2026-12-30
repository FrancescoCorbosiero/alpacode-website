/* Tiziana Guerra, in art Angelart. Read off the live site on 30 December
   2026: 22 paintings with a page each (15 acrylic, 6 palette knife, 1
   coffee), 14 garments, 46 photos of the shoot. The artworks are the
   artist's: they appear only inside the site's own screens. What was
   there before, and any result, is for the owner to say. */
import type { CaseStoryData } from "./types";
import home from "../../assets/cases/tiziana-guerra/home.webp";
import quadri from "../../assets/cases/tiziana-guerra/quadri.webp";
import op from "../../assets/cases/tiziana-guerra/op.webp";
import cont from "../../assets/cases/tiziana-guerra/cont.webp";

export const tizianaGuerra: CaseStoryData = {
  theme: "brush",
  opening: { it: "Un'artista non può avere un sito qualunque. Questo si muove come una pennellata.", en: "An artist can't have just any website. This one moves like a brushstroke." },
  before: {
    title: { it: "Il design è metà dell'opera.", en: "Design is half the work." },
    text: { it: "Tiziana Guerra, in arte Angelart, dipinge tele e le porta sugli abiti. Il suo sito doveva farsi ricordare quanto i quadri, senza mai coprirli.", en: "Tiziana Guerra, known as Angelart, paints canvases and takes them onto clothes. Her site had to be as memorable as the paintings, without ever covering them." },
  },
  strength: {
    title: { it: "Si apre come un sipario.", en: "It opens like a curtain." },
    text: { it: "Il nome si compone lettera per lettera, una pennellata gialla lo sottolinea, il fondo si alza e il primo quadro è lì. Pochi secondi, solo alla prima visita: poi il sito lascia lavorare le opere.", en: "The name builds letter by letter, a yellow brushstroke underlines it, the backdrop lifts and the first painting is there. A few seconds, on the first visit only: then the site lets the works speak." },
    clip: { name: "tiziana-guerra-ingresso", alt: { it: "L'ingresso del sito: il nome, la pennellata, il sipario", en: "The site's entrance: the name, the brushstroke, the curtain" } },
    points: [
      {
        name: { it: "Un segno solo, ovunque", en: "One mark, everywhere" },
        what: { it: "La pennellata gialla indica dove sei e dove puoi andare: nel menu, nei titoli, nei pulsanti.", en: "The yellow brushstroke shows where you are and where you can go: in the menu, the titles, the buttons." },
        gain: { it: "Un sito che si riconosce da un dettaglio.", en: "A site you recognise from a detail." },
      },
      {
        name: { it: "Il cursore invita", en: "The cursor invites" },
        what: { it: "Sopra un quadro il puntatore diventa un disco giallo con scritto «Guarda».", en: "Over a painting the pointer becomes a yellow disc that says “Look”." },
        gain: { it: "Il clic viene naturale.", en: "The click comes naturally." },
      },
      {
        name: { it: "Testi in movimento", en: "Moving words" },
        what: { it: "Le parole dell'artista scorrono grandi quanto le tele, al ritmo di chi scorre la pagina.", en: "The artist's words run as large as the canvases, at the pace of whoever scrolls." },
        gain: { it: "La pagina si guarda fino in fondo.", en: "You watch the page to the end." },
      },
      {
        name: { it: "Ogni opera porta a lei", en: "Every work leads to her" },
        what: { it: "Titolo, misure, anno e il pulsante «Richiedi informazioni» accanto al quadro.", en: "Title, size, year and the “Request information” button beside the painting." },
        gain: { it: "L'emozione diventa un messaggio.", en: "The emotion becomes a message." },
      },
      {
        name: { it: "Movimento con educazione", en: "Motion with manners" },
        what: { it: "Chi ha chiesto meno animazioni al suo dispositivo vede il sito fermo e completo.", en: "Anyone who has asked their device for less motion sees the site still and complete." },
        gain: { it: "Spettacolo per chi lo vuole, chiarezza per tutti.", en: "A show for those who want it, clarity for all." },
      },
    ],
  },
  journey: {
    title: { it: "Una visita in galleria, dal telefono.", en: "A visit to the gallery, on a phone." },
    lede: { it: "Muri bianchi, titoli grandi e una pennellata gialla che dice dove andare. Quattro passi, dall'ingresso alla richiesta.", en: "White walls, large titles and a yellow brushstroke that says where to go. Four steps, from the entrance to the enquiry." },
    stops: [
      {
        name: { it: "Entra", en: "Enter" },
        title: { it: "Il primo quadro è già appeso.", en: "The first painting is already on the wall." },
        text: { it: "Niente presentazioni: due parole e le opere. Il resto della storia aspetta chi scorre.", en: "No introductions: two words and the works. The rest of the story waits for those who scroll." },
        shot: { src: home, alt: { it: "La home di Angelart sul telefono", en: "Angelart's home page on a phone" } },
      },
      {
        name: { it: "Gira", en: "Browse" },
        title: { it: "Ventidue opere, stanza per stanza.", en: "Twenty-two works, room by room." },
        text: { it: "Acrilico, spatola, caffè: la galleria è divisa per tecnica, e accanto a ogni nome c'è quante opere contiene.", en: "Acrylic, palette knife, coffee: the gallery is divided by technique, and beside each name is how many works it holds." },
        shot: { src: quadri, alt: { it: "La galleria dei quadri", en: "The gallery of paintings" } },
      },
      {
        name: { it: "Guarda", en: "Look" },
        title: { it: "Davanti a una tela, solo quella.", en: "In front of a canvas, only that one." },
        text: { it: "Ogni opera ha la sua pagina: il titolo, una frase dell'artista, le misure, l'anno. Come il cartellino accanto al quadro.", en: "Every work has its own page: the title, a line from the artist, the size, the year. Like the label next to the painting." },
        shot: { src: op, alt: { it: "La pagina dell'opera Chimera", en: "The page of the work Chimera" } },
      },
      {
        name: { it: "Scrive", en: "Write" },
        title: { it: "E se piace, si scrive a chi l'ha dipinta.", en: "And if they like it, they write to the painter." },
        text: { it: "Nessun carrello: un quadro si compra parlando. La richiesta parte dall'opera e arriva direttamente a lei.", en: "No basket: you buy a painting by talking. The enquiry starts from the work and goes straight to her." },
        shot: { src: cont, alt: { it: "La pagina dei contatti", en: "The contact page" } },
      },
    ],
  },
  details: [
    {
      title: { it: "Dal quadro alla sua stanza.", en: "From the painting to its room." },
      text: { it: "Un clic e la galleria lascia il posto alla scheda dell'opera, con un passaggio continuo. Il visitatore non perde mai il filo.", en: "One click and the gallery gives way to the work's own page, in one continuous move. The visitor never loses the thread." },
      clip: { name: "tiziana-guerra-quadro", alt: { it: "Dalla galleria alla pagina dell'opera L'Ascensione", en: "From the gallery to the page of the work L'Ascensione" } },
    },
    {
      title: { it: "Gli abiti sfilano davvero.", en: "The dresses really walk." },
      text: { it: "Scorri in basso e la passerella avanza di lato: abiti, completi, kimono. Il gesto è quello di sempre, l'effetto è una sfilata.", en: "Scroll down and the catwalk moves sideways: dresses, sets, kimonos. The gesture is the usual one, the effect is a show." },
      clip: { name: "tiziana-guerra-passerella", alt: { it: "I testi in movimento e la passerella degli abiti", en: "The moving words and the catwalk of dresses" } },
    },
  ],
  counts: [
    { n: 22, label: { it: "opere, ognuna con la sua pagina", en: "works, each with its own page" } },
    { n: 14, label: { it: "capi in passerella", en: "garments on the catwalk" } },
    { n: 46, label: { it: "foto dello shooting", en: "photos of the shoot" } },
  ],
  specs: [
    { k: { it: "Piattaforma", en: "Platform" }, v: { it: "Astro, con le pagine già pronte prima della visita", en: "Astro, with pages ready before the visit" } },
    { k: { it: "Animazioni", en: "Animation" }, v: { it: "GSAP e transizioni native del browser", en: "GSAP and the browser's native transitions" } },
    { k: { it: "Ricerca", en: "Search" }, v: { it: "Istantanea, su tutte le opere", en: "Instant, across all the works" } },
    { k: { it: "Design", en: "Design" }, v: { it: "Disegnato per l'artista, non per un catalogo", en: "Designed for the artist, not for a catalogue" } },
  ],
  after: {
    to: { it: "Come un'opera", en: "Like a work of art" },
    text: { it: "Una galleria sempre aperta, con il carattere di chi l'ha dipinta. E l'artista a un messaggio di distanza.", en: "A gallery that's always open, with the character of the one who painted it. And the artist one message away." },
  },
  lesson: {
    title: { it: "Il tuo sito somiglia a quello di tutti gli altri?", en: "Does your site look like everyone else's?" },
    text: { it: "Se il tuo lavoro ha un carattere, il sito deve averlo uguale. Mostraci cosa fai: ti proponiamo un'idea che può essere solo tua.", en: "If your work has character, your site needs the same. Show us what you do: we'll come up with an idea that can only be yours." },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
