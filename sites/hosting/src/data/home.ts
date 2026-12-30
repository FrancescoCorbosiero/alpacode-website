/* ============================================================
   The home's copy, top to bottom. The house's voice (calm, concrete,
   never the studio's provocation), with the price said
   (docs/hosting.md, «Il registro»). Banned as everywhere: «tutto
   incluso», «niente sorprese» and kin; invented numbers; digs at the
   providers. The promises marked (?) in docs/status.md are to confirm.
   ============================================================ */

export const HOME = {
  meta: {
    title: "Alpacode Hosting — il sito, il dominio e l'email, tenuti online da noi",
    description:
      "Hosting per professionisti e piccole attività: il sito (anche WordPress gestito), il dominio a tuo nome e l'email in un canone di 24 € al mese. E una persona che conosce il tuo sito.",
  },
  hero: {
    kicker: "Alpacode Hosting",
    lines: ["Il tuo sito, online.", "Lo teniamo noi."],
    lede: "Il sito, il dominio e l'email in un canone mensile. Anche WordPress, gestito da noi. E quando serve qualcosa, una persona che conosce il tuo sito.",
    domain: {
      label: "Il nome che hai, o quello che vuoi",
      placeholder: "latuaattivita.it",
      button: "Verifichiamo noi",
      note: "Se è nuovo, ti diciamo se è libero. Ti scriviamo noi.",
    },
    scene: {
      domain: "latuaattivita.it",
      status: "Online",
      mail: { from: "Un cliente", to: "info@", subject: "Richiesta di preventivo" },
    },
  },
  plan: {
    kicker: "Il piano",
    title: "Cosa comprende.",
    lede: "Un canone, sette righe. Ognuna è un lavoro che facciamo noi, ogni mese.",
    cta: "Attiva il tuo hosting",
  },
  person: {
    kicker: "Il servizio",
    title: "Non un pannello. Una persona.",
    text: "Spesso con l'hosting arriva un pannello e una guida, e il resto tocca a te. Qui ci scrivi cosa ti serve e lo trovi fatto: dalla casella nuova al plugin che non si aggiorna.",
    chat: [
      { who: "tu", text: "Si può aggiungere una casella per Giulia?" },
      { who: "noi", text: "Fatta: giulia@latuaattivita.it. La password te la mandiamo a parte." },
    ],
  },
  move: {
    kicker: "Sei già online altrove?",
    title: "Il trasloco lo facciamo noi.",
    from: "Il vecchio hosting",
    to: "Alpacode Hosting",
    steps: [
      { title: "Ci dai gli accessi", text: "Del vecchio hosting e del dominio. Se non li trovi, li cerchiamo insieme." },
      { title: "Copiamo e proviamo", text: "Il sito, le email, il database: su un indirizzo di prova, finché è tutto a posto." },
      { title: "Spostiamo il dominio", text: "Solo quando la copia è pronta e l'hai vista." },
    ],
  },
  yours: {
    kicker: "Il dominio",
    title: "È tuo. Anche il giorno che vai via.",
    text: "Il dominio è registrato a tuo nome, non al nostro. Se un giorno decidi di cambiare, ti diamo il codice per trasferirlo e una copia del sito e delle email.",
    card: { label: "Codice di trasferimento", domain: "latuaattivita.it", holder: "Intestatario: tu" },
  },
  qa: {
    kicker: "Domande",
    title: "Prima di cominciare.",
    items: [
      {
        q: "Quanto costa?",
        a: "24 € al mese per il sito, il dominio e l'email. Se ti serve qualcosa in più, ne parliamo prima e te lo mettiamo per iscritto.",
      },
      {
        q: "Posso portare il sito che ho già?",
        a: "Sì: il trasloco lo facciamo noi, con le email. Il dominio si sposta solo quando la copia è pronta e l'hai vista.",
      },
      {
        q: "Che siti ospitate?",
        a: "WordPress, che gestiamo noi, e i siti statici. Per un'applicazione su misura ne parliamo: dipende da cosa fa.",
      },
      {
        q: "Il sito lo fate voi?",
        a: "Sì, ma non con questo piano, che è per chi un sito ce l'ha già. Su Alpacode Studio c'è il sito per il tuo mestiere: un servizio annuale con il dominio, l'hosting, l'email e le piccole modifiche. Per un progetto su misura c'è alpacode.it.",
        studio: true,
      },
      {
        q: "Ho un pannello di controllo?",
        a: "Non ti serve: ci scrivi e lo facciamo noi. Se vuoi mettere mano a WordPress, hai il tuo accesso.",
      },
      {
        q: "Per quanto tempo mi impegno?",
        a: "Nessuna durata minima: il canone è mensile e lo disdici quando vuoi.",
      },
      {
        q: "E se voglio andare via?",
        a: "Ce lo scrivi e fermiamo il canone. Il dominio è a tuo nome: ti diamo il codice per trasferirlo e una copia del sito e delle email.",
      },
    ],
  },
  end: {
    title: "Mettiamolo online.",
    text: "Scrivici l'indirizzo del sito che hai, o il nome che vuoi: ti rispondiamo con i passi per partire.",
    cta: "Attiva il tuo hosting",
  },
} as const;
