import type { Lang } from "../i18n/types";
import { doorTo } from "@shared/data/compartments";

/** The terms of the hosting plan, on its own site. */
const hostingTerms = doorTo("hosting", "/condizioni/", { site: "house", where: "termini" });

export interface LegalSection {
  h: string;
  /** Rendered with `set:html`, so HTML markup is allowed. */
  body: string;
}
export interface LegalDoc {
  crumb: string;
  h1Line1: string;
  h1Line2?: string;
  lede: string;
  updated: string;
  sections: LegalSection[];
}
export type LegalKind = "privacy" | "cookie" | "termini";

export const legal: Record<LegalKind, Record<Lang, LegalDoc>> = {
  privacy: {
    it: {
      crumb: "Legale · Privacy",
      h1Line1: "Privacy",
      h1Line2: "policy.",
      lede: "Come trattiamo i tuoi dati personali. Linguaggio semplice.",
      updated: "Ultimo aggiornamento · 12.2026",
      sections: [
        { h: "Titolare del trattamento", body: "<p>Soluzioni Digitali Alpacode (di seguito “Alpacode”).<br>Sede operativa: Monza · Milano · IT.<br>P. IVA: 14463350968.<br>Email: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
        { h: "Quali dati raccogliamo", body: "<p>Raccogliamo solo i dati che ci fornisci direttamente attraverso il modulo di contatto (nome, email, telefono, azienda, argomento, budget, messaggio, a seconda del modulo) o la prenotazione di una call. Non utilizziamo profilazione né tracciamenti cross-site.</p><p>Nome ed email servono per risponderti, il resto è facoltativo. Non prendiamo decisioni automatizzate su di te e non vendiamo i tuoi dati.</p><p>Come ogni sito, i server e Cloudflare trattano anche dati tecnici, come l'indirizzo IP, per far arrivare le pagine e fermare gli abusi.</p><p>Il programma «Segnala un amico» raccoglie anche i dati di chi viene segnalato: per quello vale la sua <a href=\"/voucher/privacy/\">informativa dedicata</a>.</p>" },
        { h: "Base giuridica", body: "<ul><li>Consenso (art. 6.1.a GDPR) per il modulo di contatto e per le statistiche. Puoi revocarlo quando vuoi, senza effetti su quanto fatto prima.</li><li>Esecuzione del contratto (art. 6.1.b GDPR) per i nostri clienti.</li><li>Legittimo interesse (art. 6.1.f GDPR) per la sicurezza del sito.</li><li>Obblighi di legge (art. 6.1.c GDPR), per esempio fiscali, per i nostri clienti.</li></ul>" },
        { h: "Conservazione", body: "<p>I dati vengono conservati per il tempo necessario a rispondere alla tua richiesta e a gestire l'eventuale rapporto contrattuale, e comunque non oltre i termini previsti dalle norme civilistiche e fiscali applicabili.</p>" },
        { h: "Servizi di terze parti", body: "<p>Per consegnare le email utilizziamo <strong>Amazon Web Services (SES)</strong>. Per la prenotazione delle call utilizziamo <strong>Cal.com</strong>. Le visite le contiamo in forma aggregata, solo con il tuo consenso, con <strong>Umami Cloud</strong> (cloud.umami.is). <strong>Cloudflare</strong> distribuisce e protegge il sito e ne misura visite e velocità, in forma aggregata e senza cookie. Trattano i dati per nostro conto o, per i loro servizi, secondo la propria informativa.</p><p>Se ci scrivi su <strong>WhatsApp</strong>, il messaggio passa anche da Meta, secondo la sua informativa.</p><p>Alcuni di questi fornitori hanno sede negli Stati Uniti o possono trattare dati lì: in quel caso il trasferimento si appoggia alle garanzie del GDPR, cioè una decisione di adeguatezza o le clausole contrattuali tipo della Commissione europea.</p>" },
        { h: "Cookie", body: "<p>Maggiori dettagli sui cookie e su come gestirli nella <a href=\"/cookie\">Cookie Policy</a>.</p>" },
        { h: "I tuoi diritti", body: "<p>In qualsiasi momento puoi esercitare i diritti riconosciuti dal GDPR — accesso, rettifica, cancellazione, limitazione, portabilità, opposizione — scrivendo a <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali.</p>" },
        { h: "Foto", body: "<p>Le foto di alcune pagine arrivano da <strong>Unsplash</strong>, che riceve il tuo indirizzo IP quando si caricano.</p>" },
        { h: "Aggiornamenti", body: "<p>Questa policy può essere aggiornata. La versione corrente è sempre quella pubblicata su questa pagina.</p>" },
      ],
    },
    en: {
      crumb: "Legal · Privacy",
      h1Line1: "Privacy",
      h1Line2: "policy.",
      lede: "How we handle your personal data. Plain language.",
      updated: "Last updated · 12.2026",
      sections: [
        { h: "Data controller", body: "<p>Soluzioni Digitali Alpacode (“Alpacode”).<br>Studio: Monza · Milan · IT.<br>VAT: 14463350968.<br>Email: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
        { h: "What we collect", body: "<p>We only collect the data you provide us directly through the contact form (name, email, phone, company, topic, budget, message, depending on the form) or when you book a call. No profiling, no cross-site tracking.</p><p>We need your name and email to reply; the rest is optional. We make no automated decisions about you and we don't sell your data.</p><p>Like any site, our servers and Cloudflare also process technical data, such as your IP address, to deliver the pages and stop abuse.</p><p>The refer-a-friend program also collects the data of the people being referred: its <a href=\"/en/voucher/privacy/\">own privacy notice</a> applies there.</p>" },
        { h: "Legal basis", body: "<ul><li>Consent (Art. 6.1.a GDPR) for the contact form and for statistics. You can withdraw it at any time, without affecting what was done before.</li><li>Performance of the contract (Art. 6.1.b GDPR) for clients.</li><li>Legitimate interest (Art. 6.1.f GDPR) for site security.</li><li>Legal obligations (Art. 6.1.c GDPR), such as tax ones, for clients.</li></ul>" },
        { h: "Retention", body: "<p>Data is kept for the time needed to reply to your request and manage any contractual relationship, and in any case no longer than required by applicable civil and tax laws.</p>" },
        { h: "Third-party services", body: "<p>To deliver email we use <strong>Amazon Web Services (SES)</strong>. For call booking we use <strong>Cal.com</strong>. We count visits in aggregate form, only with your consent, with <strong>Umami Cloud</strong> (cloud.umami.is). <strong>Cloudflare</strong> delivers and protects the site and measures its visits and speed, in aggregate form and without cookies. They process data on our behalf or, for their own services, under their own privacy notice.</p><p>If you write to us on <strong>WhatsApp</strong>, the message also goes through Meta, under its own notice.</p><p>Some of these providers are based in the United States or may process data there: in that case the transfer relies on the GDPR's safeguards, meaning an adequacy decision or the European Commission's standard contractual clauses.</p>" },
        { h: "Cookies", body: "<p>More details on cookies and how to manage them in the <a href=\"/en/cookie\">Cookie Policy</a>.</p>" },
        { h: "Your rights", body: "<p>At any time you can exercise the rights granted by the GDPR — access, rectification, erasure, restriction, portability, objection — by writing to <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>. You also have the right to lodge a complaint with the Italian Data Protection Authority.</p>" },
        { h: "Photos", body: "<p>The photos on some pages come from <strong>Unsplash</strong>, which receives your IP address when they load.</p>" },
        { h: "Updates", body: "<p>This policy may be updated. The current version is always the one published on this page.</p>" },
      ],
    },
  },
  cookie: {
    it: {
      crumb: "Legale · Cookie",
      h1Line1: "Cookie",
      h1Line2: "policy.",
      lede: "Cosa salviamo sul tuo dispositivo, e come gestirlo in due clic.",
      updated: "Ultimo aggiornamento · 12.2026",
      sections: [
        { h: "Cosa sono i cookie", body: "<p>I cookie sono piccoli file di testo che il sito archivia sul tuo dispositivo per ricordare preferenze o raccogliere statistiche d'uso.</p>" },
        { h: "Cookie tecnici (sempre attivi)", body: "<p>Necessari al funzionamento del sito — preferenza di lingua, gestione del consenso, sicurezza. Non richiedono il tuo consenso e non possono essere disattivati. Allo stesso modo, se generi un link del programma «Segnala un amico», il tuo nome e il tuo codice restano salvati nel tuo browser (localStorage) per mostrartelo di nuovo quando torni: puoi cancellarli con «Genera un altro link». Anche il brief della pagina contatti, finché non lo invii, resta solo nel tuo browser, come il tema e le altre preferenze che scegli.</p>" },
        { h: "Statistiche (opzionali)", body: "<p>Contiamo le visite, e quante diventano una richiesta, con <strong>Umami Cloud</strong> (cloud.umami.is): senza cookie e senza profilare chi visita. Si attiva solo se lo accetti dal banner. <strong>Cloudflare</strong>, che distribuisce e protegge il sito, misura visite e velocità in forma aggregata, senza cookie.</p>" },
        { h: "Servizi di terze parti", body: "<p>Quando apri il calendario per prenotare una call, da un pulsante o dalla pagina «Prenota», <strong>Cal.com</strong> imposta cookie tecnici sul suo dominio per gestire la sessione di booking.</p>" },
        { h: "Gestione del consenso", body: "<p>Puoi rivedere le tue preferenze in qualsiasi momento <button type=\"button\" class=\"cookie-link\" data-cookie-prefs>aprendo le impostazioni dei cookie</button>.</p>" },
        { h: "Contatti", body: "<p>Per qualsiasi domanda: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
      ],
    },
    en: {
      crumb: "Legal · Cookies",
      h1Line1: "Cookie",
      h1Line2: "policy.",
      lede: "What we save on your device, and how to manage it in two clicks.",
      updated: "Last updated · 12.2026",
      sections: [
        { h: "What cookies are", body: "<p>Cookies are small text files the site stores on your device to remember preferences or collect usage statistics.</p>" },
        { h: "Strictly necessary (always on)", body: "<p>Required for the site to work — language preference, consent management, security. They don't need your consent and can't be disabled. Likewise, if you get a refer-a-friend link, your name and code stay in your browser (localStorage) to show it again when you come back: “Get another link” clears them. The brief on the contact page also stays in your browser only until you send it, like the theme and the other preferences you choose.</p>" },
        { h: "Statistics (optional)", body: "<p>We count visits, and how many become a request, with <strong>Umami Cloud</strong> (cloud.umami.is): no cookies, no visitor profiling. It runs only if you accept it from the banner. <strong>Cloudflare</strong>, which delivers and protects the site, measures visits and speed in aggregate form, without cookies.</p>" },
        { h: "Third-party services", body: "<p>When you open the calendar to book a call, from a button or the booking page, <strong>Cal.com</strong> sets technical cookies on its own domain to manage the booking session.</p>" },
        { h: "Managing consent", body: "<p>You can review your preferences any time by <button type=\"button\" class=\"cookie-link\" data-cookie-prefs>opening cookie settings</button>.</p>" },
        { h: "Contact", body: "<p>For any question: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
      ],
    },
  },
  termini: {
    it: {
      crumb: "Legale · Termini",
      h1Line1: "Termini",
      h1Line2: "e condizioni.",
      lede: "Le regole d'ingaggio tra te e Alpacode, dette in modo semplice.",
      updated: "Ultimo aggiornamento · 12.2026",
      sections: [
        { h: "Generale", body: "<p>Questi Termini regolano l'utilizzo del sito alpacode.it e dei servizi offerti da Soluzioni Digitali Alpacode (P. IVA 14463350968).</p>" },
        { h: "Servizi", body: `<p>Alpacode offre sviluppo siti web, software, consulenza, branding, advertising, SEO, formazione e prodotti digitali. Ogni progetto è regolato da una proposta scritta separata, sottoscritta dalle parti, che prevale su questi Termini in caso di conflitto. Il piano di Alpacode Hosting ha le sue <a href="${hostingTerms}">condizioni del servizio</a>.</p>` },
        { h: "Pagamenti", body: "<p>Le condizioni di pagamento sono indicate nella proposta sottoscritta. Per i prodotti digitali e i pacchetti pronti il pagamento avviene prima della consegna o secondo i piani di rateizzazione concordati. Per i progetti più importanti è possibile suddividere il pagamento in rate senza interessi.</p>" },
        { h: "Proprietà intellettuale", body: "<p>Il materiale realizzato su misura per il cliente diventa di sua proprietà al saldo del compenso pattuito. I prodotti standard di Alpacode (es. <em>Hive Commerce</em>, <em>Alpacode Pro Kit</em>, <em>Paco</em>) sono concessi in licenza secondo le condizioni specifiche del singolo prodotto.</p>" },
        { h: "Garanzie e responsabilità", body: "<p>I servizi sono forniti con la diligenza professionale richiesta. Salvo dolo o colpa grave e fatte salve le norme inderogabili a tutela del consumatore, Alpacode non risponde di danni indiretti o di mancato lucro derivanti dall'uso del sito o dei servizi.</p>" },
        { h: "Diritto di recesso (consumatori)", body: "<p>Per i consumatori si applicano i diritti di recesso previsti dalla normativa vigente, salvo nei casi di servizi avviati con il loro consenso espresso prima dello scadere del termine di recesso.</p>" },
        { h: "Foro competente", body: "<p>Per le controversie il foro competente è quello di Monza, salvo diversa indicazione obbligatoria di legge per i consumatori.</p>" },
        { h: "Contatti", body: "<p>Per qualsiasi domanda: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
      ],
    },
    en: {
      crumb: "Legal · Terms",
      h1Line1: "Terms",
      h1Line2: "and conditions.",
      lede: "The rules of engagement between you and Alpacode, in plain language.",
      updated: "Last updated · 12.2026",
      sections: [
        { h: "General", body: "<p>These Terms govern the use of alpacode.it and the services offered by Soluzioni Digitali Alpacode (VAT 14463350968).</p>" },
        { h: "Services", body: `<p>Alpacode offers website development, software, consulting, branding, advertising, SEO, training and digital products. Each project is governed by a separate written proposal, signed by the parties, which prevails over these Terms in case of conflict. The Alpacode Hosting plan has its own <a href="${hostingTerms}">terms of service</a> (in Italian).</p>` },
        { h: "Payments", body: "<p>Payment terms are stated in the signed proposal. For digital products and ready-made packages, payment is made before delivery or according to the agreed installment plans. For larger projects, interest-free installments can be arranged.</p>" },
        { h: "Intellectual property", body: "<p>Material produced bespoke for the client becomes their property upon full payment. Alpacode's standard products (e.g. <em>Hive Commerce</em>, <em>Alpacode Pro Kit</em>, <em>Paco</em>) are licensed under the specific terms of each product.</p>" },
        { h: "Warranties and liability", body: "<p>Services are provided with the required professional care. Except for willful misconduct or gross negligence, and without prejudice to mandatory consumer-protection rules, Alpacode is not liable for indirect damages or loss of profit arising from the use of the site or the services.</p>" },
        { h: "Right of withdrawal (consumers)", body: "<p>Consumer withdrawal rights apply as set out by applicable law, except where services begin with the consumer's express consent before the withdrawal period expires.</p>" },
        { h: "Jurisdiction", body: "<p>For any dispute, the competent court is Monza, except where mandatory consumer-protection rules apply.</p>" },
        { h: "Contact", body: "<p>For any question: <a href=\"mailto:info@alpacode.it\">info@alpacode.it</a>.</p>" },
      ],
    },
  },
};
