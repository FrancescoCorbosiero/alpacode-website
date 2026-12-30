/* ============================================================
   The request form (/attiva/): where the reader stands. A link can
   name the domain, /attiva/?dominio=<name> (the home's hero sends it),
   and the topic, /attiva/?serve=<id>.
   ============================================================ */

export const ATTIVA = {
  meta: {
    title: "Attiva il tuo hosting — Alpacode Hosting",
    description: "Il sito che hai o il nome che vuoi, e due righe su di te: ti rispondiamo per email con i passi per partire.",
  },
  kicker: "Attiva",
  title: "Attiva il tuo hosting.",
  lede: "Il sito che hai o il nome che vuoi, e due righe su di te. Ti rispondiamo per email con i passi per partire.",
} as const;

export const TOPICS = [
  { id: "trasloco", label: "Ho già un sito: il trasloco" },
  { id: "nuovo", label: "Un dominio nuovo" },
  { id: "manutenzione", label: "Il piano + la manutenzione" },
  { id: "sito", label: "Mi serve anche il sito" },
  { id: "domanda", label: "Ho una domanda" },
] as const;
