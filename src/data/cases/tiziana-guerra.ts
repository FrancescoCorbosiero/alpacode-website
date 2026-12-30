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
import qDesktop from "../../assets/cases/tiziana-guerra/q-desktop.webp";
import abitiDesktop from "../../assets/cases/tiziana-guerra/abiti-desktop.webp";
import fotoDesktop from "../../assets/cases/tiziana-guerra/foto-desktop.webp";

export const tizianaGuerra: CaseStoryData = {
  theme: "brush",
  opening: { it: "Un quadro non si spiega. Si lascia guardare, e poi si dice dove trovarlo.", en: "You don't explain a painting. You let people look, then tell them where to find it." },
  before: {
    title: { it: "Una mostra dura qualche giorno. Il sito resta aperto.", en: "An exhibition lasts a few days. The site stays open." },
    text: { it: "Tiziana Guerra, in arte Angelart, dipinge in acrilico, a spatola e perfino con il caffè, e porta le sue tele sugli abiti. Serviva un posto dove tutto questo stesse insieme, senza che la cornice coprisse i quadri.", en: "Tiziana Guerra, known as Angelart, paints in acrylic, with a palette knife and even with coffee, and takes her canvases onto clothes. It all needed a place to live together, without the frame covering the paintings." },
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
      title: { it: "Il sito fa da parete.", en: "The site is the wall." },
      text: { it: "Fondo chiaro, titoli neri, una griglia semplice. Il colore lo mettono i quadri.", en: "A light background, black titles, a simple grid. The paintings bring the colour." },
      shot: { src: qDesktop, alt: { it: "La galleria degli acrilici sul computer", en: "The acrylic gallery on a computer" } },
    },
    {
      title: { it: "La tela diventa abito.", en: "The canvas becomes a dress." },
      text: { it: "«L'arte da indossare» ha una pagina sua: abiti, completi e kimono che nascono dai quadri, raccontati come un progetto e non come un catalogo.", en: "“Art to wear” has its own page: dresses, sets and kimonos born from the paintings, told as a project and not as a catalogue." },
      shot: { src: abitiDesktop, alt: { it: "La pagina L'arte da indossare", en: "The Art to wear page" } },
    },
    {
      title: { it: "Lo shooting, tutto in fila.", en: "The whole shoot, in a row." },
      text: { it: "Quarantasei foto ordinate per capo, da scorrere come provini sul tavolo.", en: "Forty-six photos sorted by garment, to browse like contact sheets on a table." },
      shot: { src: fotoDesktop, alt: { it: "Le foto dello shooting", en: "The photos of the shoot" } },
    },
  ],
  counts: [
    { n: 22, label: { it: "opere, ognuna con la sua pagina", en: "works, each with its own page" } },
    { n: 14, label: { it: "capi nati dai quadri", en: "garments born from the paintings" } },
    { n: 46, label: { it: "foto dello shooting", en: "photos of the shoot" } },
  ],
  after: {
    to: { it: "Sempre aperta", en: "Always open" },
    text: { it: "La galleria di Angelart sta in un indirizzo solo: si apre dal telefono, dopo una mostra o da un profilo social, e l'artista è a un messaggio di distanza.", en: "Angelart's gallery lives at a single address: it opens on a phone, after an exhibition or from a social profile, and the artist is one message away." },
  },
  lesson: {
    title: { it: "Il tuo lavoro si capisce guardandolo?", en: "Does your work speak when people see it?" },
    text: { it: "Allora il sito deve farsi da parte: immagini grandi, poche parole e un modo semplice per scriverti. È più difficile di quanto sembra, ed è quello che facciamo.", en: "Then the site has to step aside: large images, few words and a simple way to write to you. It's harder than it looks, and it's what we do." },
    link: { it: "Come facciamo i siti", en: "How we build sites" },
    href: "servizi/siti-web",
  },
};
