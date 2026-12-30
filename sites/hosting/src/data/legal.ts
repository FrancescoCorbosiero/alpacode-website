/* ============================================================
   The hosting site's privacy and cookie pages, written to match what
   the site does today (a request form, cookieless statistics): change
   the site, change them. The terms of the service, with the agreement
   on the data of the hosted sites, are in terms.ts. The site terms are
   the house's (alpacode.it/termini), same company.
   Bodies are rendered with set:html.
   ============================================================ */
import { business } from "@shared/data/business";

export interface LegalSection {
  h: string;
  /** An anchor, where another page or a document points at the section. */
  id?: string;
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
    updated: "Ultimo aggiornamento · 12.2026",
    sections: [
      { h: "Titolare del trattamento", body: controller },
      {
        h: "Quali dati raccogliamo",
        body: "<p>Quelli che ci dai tu: nel modulo per attivare l'hosting (nome, email, telefono se vuoi, il dominio, cosa ti serve, il messaggio) e quando prenoti una call. Se diventi cliente, anche quelli per il contratto e la fatturazione.</p><p>Nome ed email servono per risponderti, il resto è facoltativo. Non prendiamo decisioni automatizzate su di te e non vendiamo i tuoi dati.</p><p>Come ogni sito, i server e Cloudflare trattano anche dati tecnici, come l'indirizzo IP, per far arrivare le pagine e fermare gli abusi.</p>",
      },
      {
        h: "Perché, e su che base",
        body: "<ul><li>Rispondere alla tua richiesta: il tuo consenso (art. 6.1.a GDPR).</li><li>Statistiche aggregate e sicurezza del sito: il legittimo interesse (art. 6.1.f).</li></ul><p>Quando attivi il servizio, i dati che servono a erogarlo e a fatturarlo li trattiamo per l'esecuzione del contratto e per gli obblighi di legge (art. 6.1.b e 6.1.c). I dati che stanno dentro il tuo sito sono un'altra cosa: li custodiamo per tuo conto, come dicono le <a href=\"/condizioni/#dati\">condizioni del servizio</a>.</p>",
      },
      {
        h: "Per quanto tempo",
        body: "<p>Il tempo necessario a rispondere e a gestire il rapporto con te; i dati di fatturazione per i termini previsti dalle norme fiscali.</p>",
      },
      {
        h: "Chi ci aiuta",
        body: "<p><strong>Amazon Web Services (SES)</strong> consegna le email del modulo. <strong>Cal.com</strong> gestisce le prenotazioni delle call. <strong>Umami Cloud</strong> (cloud.umami.is) conta le visite, in forma aggregata e senza cookie. <strong>Cloudflare</strong> distribuisce e protegge il sito e ne misura visite e velocità, in forma aggregata e senza cookie. I fornitori che servono al tuo hosting sono elencati nel riepilogo di attivazione.</p><p>Se ci scrivi su <strong>WhatsApp</strong>, il messaggio passa anche da Meta, secondo la sua informativa.</p><p>Alcuni di questi fornitori hanno sede negli Stati Uniti o possono trattare dati lì: in quel caso il trasferimento si appoggia alle garanzie del GDPR, cioè una decisione di adeguatezza o le clausole contrattuali tipo della Commissione europea.</p>",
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
    updated: "Ultimo aggiornamento · 12.2026",
    sections: [
      {
        h: "Tecnici",
        body: "<p>Questo sito non ne imposta di suoi. Cloudflare, che lo protegge, può usare cookie tecnici di sicurezza: non richiedono consenso.</p>",
      },
      {
        h: "Statistiche, senza cookie",
        body: "<p>Contiamo le visite, e quante diventano una richiesta, con <strong>Umami Cloud</strong> (cloud.umami.is): nessun cookie, dati in forma aggregata, nessun incrocio con altri siti. <strong>Cloudflare</strong>, che distribuisce e protegge il sito, misura visite e velocità in forma aggregata, senza cookie.</p>",
      },
      {
        h: "Prenotazioni",
        body: "<p>Quando prenoti una call, Cal.com imposta i cookie tecnici che gli servono, sul suo dominio, secondo la sua policy.</p>",
      },
    ],
  },
};
