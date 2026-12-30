# L'hosting di Alpacode — il terzo nodo

_Brainstorm del 17 dicembre 2026. **Deciso**: l'hosting è un
compartimento suo, non una sezione della casa né dello Studio, e si
chiama «Alpacode Hosting» su hosting.alpacode.it. **Costruito** il 18
dicembre (sotto, «Cosa c'è»): le domande in fondo restano aperte, e
finché non sono chiuse in pagina non va nessun numero né promessa in
più._

## La richiesta

Il proprietario: Alpacode apre anche all'hosting, «nella formula che
offrono i provider più popolari»: un canone di **24 €/mese** con sito
(anche WordPress gestito), dominio, email «e il resto». «È una parte
significativa del business e merita il giusto peso.»

## Perché un compartimento

Tre strade (casa, Studio, compartimento); la scelta è la terza
(«Compartimento hosting»).

- **La casa** non mostra prezzi (decisione del proprietario: «rimuovi
  ogni riferimento a prezzi… queste cose vanno in studio»), e l'hosting
  si compra guardando il prezzo. Un checkout e un listino nel biglietto
  da visita lo abbasserebbero.
- **Lo Studio** ha prezzi e checkout, ma il suo registro provocatorio
  stona con chi affida dominio ed email; e lo Studio è il marketing.
- **Il compartimento** supera la soglia di `docs/domain-tree.md` su
  quattro punti su cinque: un lettore suo (chi cerca «hosting
  WordPress», «dominio ed email»), un modo di comprare suo
  (l'abbonamento, la ricerca del dominio), un canale suo (gli annunci
  sulle parole dell'hosting), un aspetto suo. Il quinto, il nome, è da
  scegliere.

Nel registro (`shared/data/compartments.ts`) è un ramo (`branch`) che
pende dalla casa, fratello dello Studio.

## Il registro: «il listino detto bene»

Un terzo registro, tra i due di oggi:

- la **voce della casa**: sobria, affidabile, concreta; niente
  provocazione, niente battute su chi perde il sito;
- ma **i prezzi detti**, come sullo Studio: il canone, cosa comprende,
  riga per riga.

Valgono le regole di sempre: niente «tutto incluso», «niente
sorprese», «nessun costo nascosto» e simili (la formula si dice
elencando cosa comprende); niente numeri inventati (uptime, velocità,
clienti); niente frecciate ai provider; niente scadenze o posti
limitati.

## Cosa ci distingue

I grandi provider vendono un pannello: lo fai da solo, l'assistenza è
un centralino. Alpacode vende **una persona che conosce il tuo sito**
(la frase è già di `/servizi/manutenzione`). Le promesse, **da
confermare** una per una:

- lo facciamo noi: aggiornamenti, backup, certificato, WordPress gestito;
- il trasloco dal vecchio provider lo facciamo noi;
- il dominio è intestato al cliente, e il codice per trasferirlo glielo
  diamo quando vuole (chi lascia uscire si fida di più);
- server nell'Unione europea.

## Cosa cambia sulla casa (senza cifre)

Le porte, tutte con `doorTo("hosting", …)`:

- il mega menu: una colonna accanto a «Costruire» e «Far crescere»
  (titolo da scegliere, per esempio «Tenere online»);
- la home: una fascia che porta al compartimento;
- `/servizi`: una riga «Hosting e dominio», che apre la porta;
- il footer: una colonna sua (oggi la colonna dei compartimenti si
  chiama «Marketing», quella dello Studio); il ⌘K e «Chi siamo» lo
  leggono dal registro da soli;
- le FAQ: un argomento «Hosting, dominio ed email»;
- **le pagine per mestiere** (dal 29 dicembre `/per/*` sullo Studio, prima `/offerta/*`) vendono già «il sito a canone annuale
  con dominio, hosting, email e la manutenzione del primo anno»: con
  l'hosting diventano «il sito + il piano», e il canone lo dice il
  compartimento;
- **`/servizi/manutenzione`**: è il gradino sopra il piano (29 dicembre):
  il piano tiene online e aggiornato, la manutenzione aggiunge le
  modifiche. Sul compartimento `CARE` in `data/plan.ts`, «Su proposta»;
  la pagina della casa la racconta per intero e apre la porta al piano;
- `/per-chi-fa-siti/hosting` resta com'è: è un altro prodotto (il
  server tuo per chi fa siti ai clienti), un altro lettore.

## Il sito del compartimento

- **Home**: la ricerca del dominio come gesto principale. Scrivi il nome
  e la scena lo mette online: il lucchetto si chiude, la prima mail
  arriva nella casella, il backup si riempie. È la mossa nata dal
  contenuto, nel vocabolario della casa (luce, costruzione; corpi
  rigidi, luce fluida: `docs/motion-direction.md`).
- **Piani**: uno o tre, cosa comprende ognuno riga per riga, mensile o
  annuale.
- **Trasloco**: «Sei già su un altro provider?»: come funziona, chi fa
  cosa.
- **WordPress gestito**.
- **FAQ**: email, DNS, rinnovi, cosa succede se disdici.
- **Legali**: fatti (sotto, «Le condizioni»).
- **Dopo l'acquisto**: niente pannello, una persona (più coerente con la
  promessa) oppure un'area clienti; una pagina di stato in ogni caso
  (vera, mai simulata).
- **Il checkout**: Stripe con abbonamenti ricorrenti (Lemon Squeezy e
  Gumroad, che lo Studio può usare, servono meno a rinnovi e domini).
  I webhook firmati e il registro degli ordini come nello Studio.
- **Il badge** (`public/badge.js`) nel footer dei siti ospitati: porta
  verso Alpacode e il voucher.

## Fuori dal sito (prima del lancio)

Il sito non è la parte difficile:

- un rivenditore di domini con un'API per la ricerca e la registrazione;
- un fornitore per l'email (un server di posta proprio a 24 €/mese è un
  rischio che non consiglio);
- dove girano i siti (server nell'UE) e come si fanno i backup;
- fatture: privati o solo partite IVA (24 € è il prezzo finale, senza diciture
  sull'IVA).

## Cosa c'è (18 dicembre)

- **Il sito**: `sites/hosting/` (il suo `README.md`), sul motore
  condiviso. `/`, `/attiva/`, `/condizioni/`, privacy e cookie, 404. Le mosse
  sue: la scena della testata in CSS (l'indirizzo si scrive, il lucchetto
  si chiude, la pagina si costruisce, la luce si accende, arriva la prima
  mail, il backup si riempie; il nome che scrivi nel campo finisce nella
  barra), `rack` (il piano: le righe entrano nel rack come unità e si
  accendono), `move` (il trasloco: il sito viaggia lungo la linea con lo
  scroll, i passi si accendono). A movimento ridotto, tutto acceso.
- **Il modulo**: `/attiva/` (nome, email, dominio, telefono, «Da dove
  partiamo?», messaggio), `POST /api/contact` con le stesse guardie della
  casa; la risposta automatica nel suo aspetto.
- **Le porte sulla casa**: la fascia in home dopo «Cosa facciamo» (il
  pannello che si accende, `src/engine/effects/online.ts`), la colonna
  «Tenere online» del mega menu, il
  gruppo «Tenere online» di `/servizi`, l'argomento delle FAQ, il footer,
  ⌘K e Chi siamo. Senza prezzi.
- **Il deploy**: il servizio `alpacode-hosting` in `docker-compose.yml`
  (`HOSTING_DOMAIN`), la CI, la card di condivisione.
- **Non c'è ancora**: il checkout (Stripe con abbonamenti), la ricerca
  vera del dominio, l'area clienti o la pagina di stato.

## Le condizioni (30 dicembre)

`/condizioni/` (`sites/hosting/src/data/terms.ts`) è il contratto, con
dentro l'accordo sui dati dei siti ospitati (art. 28 GDPR, `#dati`): una
pagina, un'accettazione. La pagina da sola non basta: il contratto nasce
quando il cliente accetta il **riepilogo di attivazione** (dominio,
canone, caselle, partenza, elenco dei fornitori), a cui la pagina rimanda.

- Con un'azienda o un professionista, i limiti di responsabilità, la
  sospensione e il foro valgono solo con una **seconda firma** su quelle
  clausole (art. 1341 c.c.; una spunta non basta, Cass. 20945/2026).
- Con un consumatore: il recesso di 14 giorni va detto nel riepilogo, e
  serve la sua richiesta esplicita per partire prima.
- Un termine che cambia qui si cambia anche nel riepilogo.

## Le domande (per decidere)

1. ~~Il nome e il sottodominio.~~ Deciso: «Alpacode Hosting» su
   hosting.alpacode.it.
2. **Cosa comprendono i 24 €/mese.** Le sette righe del piano sono
   confermate («va bene così», 18 dicembre); restano aperti i numeri. Solo WordPress gestito, o anche i
   siti che costruiamo noi? Quante caselle email, quanto spazio? Il sito
   stesso è compreso, o solo l'hosting di un sito che il cliente ha già?
3. **Un piano o tre.** Le condizioni sono decise (29 dicembre): 24 € al
   mese, prezzo finale, nessuna durata minima, si disdice quando si vuole.
4. **Le campagne «sito a canone»** diventano questo prodotto?
5. ~~La manutenzione.~~ Il gradino sopra il piano (proposta dell'audit,
   costruita il 29 dicembre).
6. **Le lingue**: solo italiano (come lo Studio) o IT + EN (come la casa)?
7. **Dopo l'acquisto**: una persona e basta, o un'area clienti?
