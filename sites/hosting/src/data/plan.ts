/* ============================================================
   The plan: the fee and what it covers, line by line.
   The owner set the formula (docs/hosting.md): 24 € a month for the
   site (managed WordPress too), the domain and the email. The lines
   beyond those three (certificate, backups, updates, a person) and
   every word of their copy are assumptions to confirm
   (docs/status.md). Never add a number here (mailboxes, GB, uptime)
   until the owner gives it.
   ============================================================ */

export const PLAN = {
  name: "Il piano",
  price: 24,
  per: "al mese",
  units: [
    { id: "sito", label: "Il sito", text: "Online sul nostro server: quello che hai già, o uno nuovo." },
    { id: "wordpress", label: "WordPress gestito", text: "Lo installiamo, lo aggiorniamo e lo teniamo in ordine, temi e plugin compresi." },
    { id: "dominio", label: "Il dominio", text: "Registrato a tuo nome. Il rinnovo lo seguiamo noi." },
    { id: "email", label: "L'email", text: "Le caselle sul tuo dominio: nome@latuaattivita.it." },
    { id: "certificato", label: "Il certificato", text: "Il lucchetto accanto all'indirizzo, rinnovato senza che tu ci pensi." },
    { id: "backup", label: "I backup", text: "Copie regolari del sito, per tornare indietro quando serve." },
    { id: "persona", label: "Una persona", text: "Scrivi, e ti risponde chi conosce il tuo sito." },
  ],
} as const;

/** "24 €" */
export const price = (n: number = PLAN.price): string => `${n} €`;
