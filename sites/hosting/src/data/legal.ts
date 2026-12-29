/* ============================================================
   The hosting site's legal pages. Drafts, written to match what the
   site does today (a request form, cookieless statistics): check them
   with a professional before selling. The terms of the service itself
   (the contract, acceptable use, the data-processing agreement for the
   sites we host) are not written yet: docs/hosting.md. The site terms
   are the house's (alpacode.it/termini), same company.
   Bodies are rendered with set:html.
   ============================================================ */
import { business } from "@shared/data/business";

export interface LegalSection {
  h: string;
  body: string;
}

export interface LegalDoc {
  title: string;
  lede: string;
  updated: string;
  sections: LegalSection[];
}

const mail = `<a href="mailto:${business.email}">${business.email}</a>`;
const controller = `<p>${business.name} (di seguito “Alpacode”), ditta individuale.<br>Sede operativa: Monza · Milano · IT.<br>P. IVA: ${business.vat}.<br>Email: ${mail}.</p><p>Alpacode Hosting (hosting.alpacode.it) è un compartimento di Alpacode: stesso titolare, stesse regole.</p>`;

export const LEGAL: Record<"privacy" | "cookie", LegalDoc> = {
  privacy: {
    title: "Privacy",
    lede: "Come trattiamo i tuoi dati su hosting.alpacode.it. In parole semplici.",
    updated: "Bozza · 12.2026",
    sections: [
      { h: "Titolare del trattamento", body: controller },
      {
        h: "Quali dati raccogliamo",
        body: "<p>Quelli che ci dai tu: nel modulo per attivare l'hosting (nome, email, telefono se vuoi, il dominio, cosa ti serve, il messaggio) e quando prenoti una call.</p>",
      },
      {
        h: "Perché, e su che base",
        body: "<ul><li>Rispondere alla tua richiesta: il tuo consenso (art. 6.1.a GDPR).</li><li>Statistiche aggregate e sicurezza del sito: il legittimo interesse (art. 6.1.f).</li></ul><p>Quando attivi il servizio, i dati che servono a erogarlo e a fatturarlo li trattiamo per l'esecuzione del contratto e per gli obblighi di legge (art. 6.1.b e 6.1.c): le condizioni del servizio lo descrivono.</p>",
      },
      {
        h: "Per quanto tempo",
        body: "<p>Il tempo necessario a rispondere e a gestire il rapporto con te; i dati di fatturazione per i termini previsti dalle norme fiscali.</p>",
      },
      {
        h: "Chi ci aiuta",
        body: "<p><strong>Amazon Web Services (SES)</strong> consegna le email del modulo. <strong>Cal.com</strong> gestisce le prenotazioni delle call. <strong>Umami Cloud</strong> (cloud.umami.is) conta le visite, in forma aggregata e senza cookie. <strong>Cloudflare</strong> distribuisce e protegge il sito.</p>",
      },
      { h: "Cookie", body: '<p>I dettagli nella <a href="/cookie/">Cookie policy</a>.</p>' },
      {
        h: "I tuoi diritti",
        body: `<p>Accesso, rettifica, cancellazione, limitazione, portabilità, opposizione, revoca del consenso: scrivi a ${mail}. Puoi anche rivolgerti al Garante per la protezione dei dati personali.</p>`,
      },
    ],
  },
  cookie: {
    title: "Cookie",
    lede: "Cosa salviamo sul tuo dispositivo. Poco.",
    updated: "Bozza · 12.2026",
    sections: [
      {
        h: "Tecnici",
        body: "<p>Servono al sito per funzionare. Non richiedono consenso.</p>",
      },
      {
        h: "Statistiche, senza cookie",
        body: "<p>Contiamo le visite, e quante diventano una richiesta, con <strong>Umami Cloud</strong> (cloud.umami.is): nessun cookie, dati in forma aggregata, nessun incrocio con altri siti.</p>",
      },
      {
        h: "Prenotazioni",
        body: "<p>Quando prenoti una call, Cal.com imposta i cookie tecnici che gli servono, sul suo dominio, secondo la sua policy.</p>",
      },
    ],
  },
};
