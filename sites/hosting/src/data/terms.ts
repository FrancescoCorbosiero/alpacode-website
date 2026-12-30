/* ============================================================
   The terms of Alpacode Hosting (/condizioni/), with the agreement on
   the data of the hosted sites (GDPR, art. 28) in the same page: one
   thing to read, one thing to accept.

   The page isn't what makes the contract: the client accepts it when
   they activate the plan, from the summary we send them (docs/hosting.md,
   «Le condizioni»). The price and the plan's lines come from plan.ts.
   Written general and prudent on purpose: it promises only what the
   plan says. Never add an uptime, a backup frequency, a server's
   location or an off-site copy before it's true (docs/status.md).
   Bodies are rendered with set:html.
   ============================================================ */
import { business, companyLine } from "@shared/data/business";
import { HOSTING_FEE } from "@shared/data/hosting-plan";
import type { LegalDoc } from "./legal";
import { studio } from "./site";

const mail = `<a href="mailto:${business.email}">${business.email}</a>`;

export const TERMS: LegalDoc = {
  title: "Condizioni",
  lede: "Cosa facciamo noi, cosa resta a te, e come si smette. Le condizioni del servizio di hosting.",
  updated: "Ultimo aggiornamento · 12.2026",
  sections: [
    {
      h: "Chi siamo, e quando valgono",
      body: `<p>Il servizio è di ${companyLine("it")} (“Alpacode”, “noi”). Ci scrivi a ${mail}.</p><p>Il modulo di questo sito è una richiesta, non un acquisto. Il contratto comincia quando accetti il riepilogo che ti mandiamo, con il tuo dominio, il canone e la data di partenza. Se il riepilogo dice una cosa diversa da questa pagina, vale il riepilogo.</p>`,
    },
    {
      h: "Cosa comprende",
      body: `<p>Un sito che hai già, tenuto online da noi: il trasloco, lo spazio sul server, WordPress aggiornato (temi e plugin compresi), il certificato, copie di backup regolari, il rinnovo di un dominio e le caselle email scritte nel riepilogo. E una persona a cui scrivere.</p><p>Le modifiche al sito (testi, foto, pagine, funzioni nuove) non sono nel piano: anche le piccole si pagano a parte, e ti diciamo il costo prima di farle. Restano a parte anche le licenze di temi e plugin a pagamento e la riparazione di un sito che ci arriva già compromesso. Chi il sito non ce l'ha ancora lo trova su <a href="${studio("/per/", "condizioni")}">Alpacode Studio</a>.</p>`,
    },
    {
      h: "Quanto costa, e come si paga",
      body: `<p>${HOSTING_FEE.price} € ${HOSTING_FEE.per}, anticipati, salvo quanto scritto nel riepilogo. Se il canone cambia te lo scriviamo almeno 30 giorni prima: se non ti va, disdici prima che parta quello nuovo.</p><p>Se un pagamento non arriva ti scriviamo. Dopo 15 giorni da quel messaggio possiamo sospendere il servizio, e lo riattiviamo quando il pagamento arriva.</p>`,
    },
    {
      h: "Come si disdice",
      body: `<p>Quando vuoi, scrivendo a ${mail}: nessuna durata minima, nessuna penale. Il servizio resta attivo fino alla fine del mese già pagato, poi il canone si ferma.</p><p>Se chi smette siamo noi, te lo scriviamo almeno 60 giorni prima e ti aiutiamo a spostarti.</p>`,
    },
    {
      h: "Se vai via, cosa porti con te",
      body: "<p>Il dominio, che è registrato a tuo nome: ti diamo il codice per trasferirlo. E una copia del sito, del database e delle email, in un formato che un altro fornitore può usare. Non costa nulla.</p><p>Dalla fine del servizio teniamo i tuoi dati ancora per 30 giorni, così hai il tempo di controllare la copia. Poi li cancelliamo; dalle copie di backup spariscono man mano che vengono sostituite.</p>",
    },
    {
      h: "Recesso, se sei un consumatore",
      body: `<p>Se attivi il piano per ragioni estranee al tuo lavoro, hai 14 giorni dall'accettazione per ripensarci senza dare spiegazioni. Basta scrivere a ${mail}, per esempio: «Recedo dal contratto di hosting per il dominio …, accettato il …», con il tuo nome. Ti confermiamo subito di averlo ricevuto e ti rimborsiamo entro 14 giorni, con lo stesso mezzo di pagamento.</p><p>Se ci hai chiesto di partire prima che i 14 giorni finiscano, paghi solo la parte di servizio usata fino a quel momento.</p>`,
    },
    {
      h: "Cosa chiediamo a te",
      body: "<ul><li>Dati e accessi corretti, e il pagamento nei tempi.</li><li>Contenuti che hai il diritto di pubblicare: testi, foto, marchi, prodotti.</li><li>Password tenute con cura. Se usi il tuo accesso a WordPress e qualcosa si rompe, la riparazione può essere un lavoro a parte.</li><li>I testi legali del tuo sito (privacy, cookie, condizioni di vendita): sono tuoi, come i rapporti con i tuoi clienti.</li></ul>",
    },
    {
      h: "Cosa non si può fare",
      body: `<p>Usare il servizio per attività illegali, contenuti che violano i diritti di altri, truffe, malware, spam o invii massivi di email, o in un modo che mette a rischio il server e i siti degli altri.</p><p>Le segnalazioni di contenuti illegali, da chiunque e dalle autorità, arrivano a ${mail}, in italiano o in inglese: scrivi l'indirizzo della pagina, il motivo e come risponderti. Le guarda una persona, che risponde a chi ha scritto.</p><p>Se dobbiamo rimuovere un contenuto o sospendere un sito, lo facciamo nella misura che serve e ti diciamo perché, prima se possibile. Se non sei d'accordo, rispondici: lo riguardiamo.</p>`,
    },
    {
      h: "Backup, interruzioni e responsabilità",
      body: "<p>Lavoriamo con la diligenza di un professionista, ma nessun sito è online sempre: ci sono la manutenzione, i guasti e i fornitori da cui dipendiamo. Se il tuo sito si ferma, scrivici e ci mettiamo al lavoro.</p><p>I backup servono a tornare indietro: ripartiamo dall'ultima copia utilizzabile, e quello che è cambiato dopo può andare perso. Dei contenuti a cui tieni di più tieni anche una copia tua.</p><p>Non rispondiamo di quello che non dipende da noi, né dei danni indiretti, come il mancato guadagno. Negli altri casi rispondiamo fino a quanto hai pagato per il servizio negli ultimi 12 mesi. Questi limiti non valgono per dolo e colpa grave, né dove la legge non li ammette; se sei un consumatore, i tuoi diritti restano tutti.</p>",
    },
    {
      h: "I dati delle persone che usano il tuo sito",
      id: "dati",
      body: `<p>Chi visita il tuo sito, ti scrive o compra da te lascia dei dati. Il titolare sei tu; noi li custodiamo per tuo conto, come responsabile del trattamento (art. 28 GDPR). Questa sezione è l'accordo tra noi su quei dati.</p><ul><li><strong>Quali, perché, per quanto</strong>: i dati che stanno nel sito, nel database, nelle email e nei log (di solito contatti, messaggi, ordini, indirizzi IP) di visitatori, clienti e collaboratori. Li conserviamo, copiamo, ripristiniamo e cancelliamo solo per darti il servizio, finché dura e per i 30 giorni dopo. Se il tuo sito raccoglie dati sulla salute o altri dati particolari, diccelo prima.</li><li><strong>Le tue istruzioni</strong>: sono queste condizioni e quello che ci chiedi per iscritto, anche per i trasferimenti fuori dall'Unione europea. Se un'istruzione ci sembra contraria alla legge, te lo diciamo. Facciamo altro solo se la legge ce lo impone, e ti avvisiamo se possiamo.</li><li><strong>Riservatezza e sicurezza</strong>: ci mette mano solo chi deve, vincolato alla riservatezza, con misure adeguate al rischio: accessi protetti, connessioni cifrate, aggiornamenti, backup.</li><li><strong>I fornitori</strong>: ci autorizzi a usarne altri (server, email, domini, protezione del sito), con gli stessi obblighi; del loro lavoro rispondiamo noi. L'elenco è nel riepilogo. Se cambia te lo scriviamo almeno 15 giorni prima, e puoi opporti o disdire. Fuori dall'Unione europea i dati vanno solo con le garanzie previste dal GDPR.</li><li><strong>Se succede qualcosa</strong>: se scopriamo una violazione dei dati ti avvisiamo senza ingiustificato ritardo, con quello che sappiamo.</li><li><strong>Ti aiutiamo</strong>: a rispondere a chi esercita i suoi diritti, sulla sicurezza, sulle violazioni e sulle valutazioni d'impatto, per la parte che ci riguarda.</li><li><strong>Alla fine</strong>: ti restituiamo i dati e li cancelliamo, come scritto sopra, salvo quelli che la legge ci obbliga a tenere.</li><li><strong>Controlli</strong>: ti diamo le informazioni che servono a dimostrare tutto questo, e accettiamo verifiche tue o di chi incarichi, concordando prima il momento.</li></ul><p>I dati tuoi, come cliente, sono un'altra cosa: li spiega la <a href="/privacy/">privacy</a>.</p>`,
    },
    {
      h: "Se le condizioni cambiano",
      body: "<p>Te lo scriviamo almeno 30 giorni prima, dicendoti cosa cambia. Se non sei d'accordo disdici, e fino ad allora valgono quelle di prima.</p>",
    },
    {
      h: "Se non ci capiamo",
      body: `<p>Scrivici prima: ${mail}. Vale la legge italiana. Per le controversie è competente il tribunale di Monza; se sei un consumatore, quello del luogo dove vivi.</p>`,
    },
  ],
};
