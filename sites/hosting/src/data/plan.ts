/* ============================================================
   The plan: the fee and what it covers, line by line.
   The owner set the formula (docs/hosting.md): 24 € a month for the
   site (managed WordPress too), the domain and the email. The lines
   beyond those three (certificate, backups, updates, a person) and
   every word of their copy are assumptions to confirm
   (docs/status.md). Never add a number here (mailboxes, GB, uptime)
   until the owner gives it.
   ============================================================ */

import { HOSTING_FEE } from "@shared/data/hosting-plan";

export const PLAN = {
  name: "Il piano",
  /** price, per, terms: shared, the studio's crash course says them too. */
  ...HOSTING_FEE,
  units: [
    { id: "sito", label: "Il sito", text: "Quello che hai già, online sul nostro server." },
    { id: "wordpress", label: "WordPress gestito", text: "Lo installiamo, lo aggiorniamo e lo teniamo in ordine, temi e plugin compresi." },
    { id: "dominio", label: "Il dominio", text: "Registrato a tuo nome. Il rinnovo lo seguiamo noi." },
    { id: "email", label: "L'email", text: "Le caselle sul tuo dominio: nome@latuaattivita.it." },
    { id: "certificato", label: "Il certificato", text: "Il lucchetto accanto all'indirizzo, rinnovato senza che tu ci pensi." },
    { id: "backup", label: "I backup", text: "Copie regolari del sito, per tornare indietro quando serve." },
    { id: "persona", label: "Una persona", text: "Scrivi, e ti risponde chi conosce il tuo sito." },
  ],
} as const;

/** The step above the plan: the changes. No price: it depends on the
 *  site, so it goes in the proposal. The house tells it in full on
 *  /servizi/manutenzione (same facts: keep them in step). */
export const CARE = {
  id: "manutenzione",
  kicker: "Il gradino sopra",
  title: "E se vuoi anche chi lo cambia.",
  text: "Il piano tiene online e aggiornato il sito che hai. Con la manutenzione facciamo anche le modifiche che chiedi, mese dopo mese.",
  rungs: [
    { name: "Il piano", per: PLAN.per, lines: ["Il sito, il dominio e l'email", "Aggiornamenti, certificato, backup", "Una persona a cui scrivere"], href: "/attiva/", cta: "Attiva il tuo hosting" },
    { name: "Il piano + la manutenzione", per: "Su proposta", lines: ["Tutto il piano", "Testi, foto, orari, pagine: le chiedi, le facciamo", "Un canale dedicato, risposta entro mezza giornata lavorativa"], href: "/attiva/?serve=manutenzione", cta: "Raccontaci il tuo sito" },
  ],
} as const;

/** Who has no site yet: the plan isn't for them. The studio's yearly
 *  service is (sites/studio/src/data/trades.ts, VERSIONS: same facts,
 *  keep them in step). */
export const NEW_SITE = {
  title: "Il sito non ce l'hai ancora?",
  text: "Questo piano è per chi un sito ce l'ha già. Se parti da zero, su Alpacode Studio lo facciamo noi, per il tuo mestiere: un servizio annuale con il dominio, l'hosting, l'email e le piccole modifiche.",
  link: "I siti di Alpacode Studio",
  path: "/per/",
} as const;

/** "24 €" */
export const price = (n: number = PLAN.price): string => `${n} €`;
