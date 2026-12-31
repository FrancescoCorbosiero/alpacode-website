# Stato del progetto

_Aggiornato il 31 dicembre 2026. Si aggiorna a fine sessione (skill
`handoff`). È scritto in italiano perché è anche la lista che il
proprietario rilegge e corregge._

Il lavoro è un **diamante grezzo**: molte scelte qui sotto le ha fatte
Claude in autonomia ("vedi tu", «procedi in autonomia») e vanno
confermate. Prima di costruire sopra a qualcosa della sezione «Ipotesi da
validare», chiedi.

## Cosa c'è

| Area | Dove | Stato |
| --- | --- | --- |
| La casa e i compartimenti | `shared/data/compartments.ts`, `shared/` | Fatto. alpacode.it è la casa; studio.alpacode.it il primo compartimento. I link tra i due passano da `doorTo()` (UTM `utm_source`, `utm_medium=door`, `utm_campaign`). Skill `new-compartment` per il prossimo. |
| Alpacode Studio | `sites/studio/` → studio.alpacode.it: `/`, `/servizi/`, `/pacchetti/`, `/prodotti/` (guida sito vetrina, *AI al lavoro*), `/contatti/`, `/grazie/`, privacy, cookie, condizioni di vendita | Costruito; attivo sul server al 5 dicembre. Servizio già in `docker-compose.yml`. Acquisti predisposti: Lemon Squeezy, Gumroad o Stripe, webhook firmati e verificati, ordini in un ledger JSONL e per email. Niente parole chiave DM. |
| Le pagine marketing della casa | `/social-media-manager/`, `/partner/`, `/per-chi-fa-siti/*`, `/voucher/*`, `/prodotti/` | Rimesse nel tono della casa: header e footer completi, il blu della casa, niente giri, posti, scadenze, timbri né pillola sticky. **Niente prezzi sulla casa** (nessuna cifra, niente «prezzo fisso», niente «€/anno», niente checkout): i prezzi stanno sui prodotti dello Studio. |
| La pagina per social media manager | `/social-media-manager/` e `/en/social-media-manager/` — `src/data/smm-landing.ts`, `src/components/landing/SmmLanding.astro`, la scena `puzzle` in `src/lib/landing/scenes.ts`, `src/assets/landing/smm-puzzle.webp` | **Rifatta** (7 dicembre) dal brief per le email di primo contatto: non più «il sito per te che fai social», ma Alpacode come reparto tecnico dietro gli SMM freelance, in white label («Tu i social. Noi la tecnologia. Il cliente resta tuo.»). Le sezioni del brief: testata con il puzzle (la tua immagine, scontornata), il problema (il messaggio del cliente che arriva, le due strade barrate), la soluzione (i due pezzi si incastrano sullo scroll, la giuntura si accende), tre passi, le tre garanzie (con la call a metà pagina), cosa puoi offrire, perché adesso, per chi è e per chi no, le domande, la call di 15 minuti (il quarto d'ora che si disegna) con WhatsApp ed email, il modulo (`campaign: smm-partner`). Ora sta nel gruppo «professionisti», accanto a `/partner`. `/offerta/social-media-manager` (IT e EN) porta qui con un redirect permanente: la campagna «sito per SMM e creator» non c'è più. Card di condivisione nuova (`og-smm`). |
| Mega menu e link allo Studio | `src/data/mega.ts`, footer «Marketing», ⌘K, `/servizi/`, `/prodotti/`, `/learning/` | La colonna «Far crescere» del mega menu porta allo Studio. La colonna «Costruire» ha quattro voci (siti, e-commerce, software, AI), ognuna alla sua pagina servizio. |
| FAQ | `/faq/` — `src/data/faq.ts` | Rifatta: per argomento, con ricerca, legge le FAQ delle landing. |
| Chi siamo | `/chi-siamo/` — `src/data/chi-siamo.ts`, `src/components/pages/ChiSiamo.astro`, `src/styles/chi-siamo.css` | **Rifatta** (26 ottobre), **ritoccata** il 7 dicembre: via la lastra con i dati dell'attività in cima (nome, forma, sede, P.IVA: stanno nel footer); l'alpaca resta, accanto al titolo «Le persone». Le tre persone alla pari, tre lastre di vetro che scorrendo si sovrappongono dove sta «Il tuo progetto» (`effects/team.ts`); poi una scheda per persona con le parole prima e un **ritratto piccolo** accanto al nome (in bianco e nero, a colori al passaggio del mouse): le foto di Francesco e Riccardo (`src/assets/people/<id>.jpg`), le iniziali per Irene. «Cosa facciamo» con un link a ogni pagina servizio; con chi lavoriamo meglio, la rete, le porte. |
| Titoli delle pagine | `PageHero`, `components.css`, `landing.css`, `collabora.css`, `product-pages.css`, `voucher.css` | Più piccoli **solo sul desktop**: sul telefono hanno di nuovo le proporzioni di prima della riduzione (testate, titoli di sezione, landing, adesivo del voucher). Verificato contro la versione di prima: telefono identico a prima della riduzione, desktop identico a dopo. |
| Lo sfondo | `src/styles/tokens.css` (`--field*`, `--glass*`), `src/styles/base.css` | Via la carta color crema. Sotto tutto c'è un campo freddo, fisso e uniforme. I montanti (le righe verticali della facciata) sono stati tolti il 31 dicembre: passavano sopra i testi. **Niente macchie di colore sfocate**: il proprietario le ha fatte togliere (31 dicembre), con quelle delle pagine dei casi, delle pagine prodotto e la luce che seguiva il mouse sulle lastre. Header, sezioni «tinta», card, mega menu, ⌘K e menu mobile sono lastre di vetro (trasparenza e sfocatura). Il tema scuro ha la sua facciata; le landing restano nel campo chiaro anche in tema scuro, come prima la carta. |
| La forma, una regola sola | `src/styles/shape.css`, `tokens.css` (`--r-l`, `--r-m`, `--r-s`, `--line`, `--card`, `--lift`) | **Nuova** (31 dicembre), dalla tua osservazione sul troppo squadrato. Quello che tocca il bordo dello schermo è dritto, quello che ne è staccato è arrotondato: 22px pannelli, schede e cornici, 12px quello che si preme o si compila, 8px etichette. Un blocco si riconosce dalla superficie (chiara, blu, inchiostro) e da un filo sottile, non da un contorno nero. I colori non cambiano. Le landing su misura (`.lnd`) e il volantino del voucher (`.rf`) tengono i loro disegni; cambiano solo i pulsanti. |
| «Come e perché», il blocco principale della home | `components/home/{Pitch,YourSite}.astro`, `data/yours.ts`, `lib/yours.ts`, `engine/effects/yours.ts`, `styles/yours.css` | **Nuovo** (31 dicembre), da validare. A tutta larghezza sul blu. Chi visita scrive il nome della sua attività e sceglie il mestiere (i quattro con una pagina propria): il risultato su Google, il sito e la prima richiesta diventano i suoi. Tre passi, dalle parole del testo: visibile su Google, credibile (il sito datato e quello nuovo, con una maniglia da trascinare), ti porta clienti. Parte da solo una volta, poi si ferma; un tocco lo interrompe. Il nome resta nella pagina: va solo nelle note della prenotazione, se la aprono. Il secondo link porta alla pagina del mestiere scelto (prima: «Guarda i prodotti»). |
| Vetro e angoli | `styles/tokens.css` (`--pane`, `--plane-*`, `--r-*`), `styles/shape.css`, `base.css` | **Ritoccati** (31 dicembre), da validare. Il vetro torna dove era stato tolto (schede di home, servizi, prodotti, corsi, contatti, report, chi siamo; mega menu e ⌘K) e si legge contro larghe fasce di luce oblique, dai bordi netti, sul campo. Angoli: 2px per bottoni, campi ed etichette, 10px solo per schede e superfici grandi (prima 12, 8 e 22). |
| La home da computer, più corta | `src/components/pages/Home.astro`, `components/home/` | **Rifatta** (31 dicembre): da 15.058 a 9.324 pixel a 1920, il 38% in meno. I siti dei clienti nella prima schermata al posto del logo gigante, i casi subito dopo, poi «Come e perché» con la risposta su una scheda, «Tre modi di aiutarti» in quattro pannelli (il quarto è l'Hosting, che non è più una sezione), prodotti, mappa, contatti. **Testi spostati, non tolti**: «Cresci alla tua scala» su `/servizi`; il Manifesto su `/chi-siamo`, con dentro la frase «Un sito bello non basta…»; «Cosa puoi aspettarti» era già su `/prodotti` e resta lì, ridisegnato; le descrizioni lunghe dei tre prodotti restano su `/prodotti`. |
| La barra in alto: «La misura» | `Header.astro`, `src/engine/core/core.css` (`[data-read-progress]`), `.brand-measure` | **Nuova** (31 dicembre): la barra blu sotto ALPACODE si riempie mentre si legge la pagina. Tolte le altre barrette blu (in cima alla pagina, a sinistra, davanti ai titoletti e ai titoli, sotto le schede e le voci del menu). Sotto i 1200px il menu diventa a panino: prima fino a 1150 andava a capo e usciva dallo schermo. |
| Servizi da computer | `Servizi.astro`, `components.css` (`.svc-*`) | **Rifatta** (31 dicembre): il nome dell'area resta a sinistra mentre scorrono le sue schede, su due colonne; il tabellone è un pannello unico con i quattro passi sotto, senza righe vuote. |
| Le pagine dei servizi | `/servizi/<slug>/` e `/en/servizi/<slug>/` — `src/data/service-pages/`, `src/components/landing/ServiceLanding.astro`, `src/lib/landing/machines.ts` | **Nuove**, sul kit delle landing, nel blu della casa: consulenza-digitale, siti-web, e-commerce, software-su-misura, integrazioni-ai, manutenzione, formazione. Ognuna: la testata con la sua **macchina** (una scena in loop presa dal servizio: la roadmap che si riordina, il disegno a filo che diventa sito, l'ordine che passa carrello, pagamento e spedizione, il foglio Excel che passa le righe al processo, l'AI che risponde e una persona che approva, il monitor del sito, la lezione), i fatti della riga di `/servizi`, «Quando serve» (il problema barrato e la correzione scritta a penna), cosa comprende, come lavoriamo, i lavori che lo provano (solo dove ci sono), le domande, il modulo (`campaign: servizio-<slug>`). Registrate in `audiences.ts` («servizi»), nel footer (colonna «Servizi»), nel mega menu, su `/servizi` (ogni riga porta alla sua pagina), con lo schema `Service` e la loro card di condivisione (`npm run og -- services`). |
| La vetrina | `/lavori/` e `/lavori/<id>/` (IT + EN) — `src/content/work/*.md`, `src/data/work.ts` | Fatta: righe tipografiche, filtri per tipo (Flip), la cornice del sito che segue il mouse, una pagina per progetto con la sua card di condivisione (`npm run og -- work`), la transizione dalla riga alla pagina. **I lavori da «URL -> parole chiave»**: `tools/work/lavori.txt` (una riga per lavoro, in ordine di importanza), `npm run work-pull` (ordina le schede, crea in bozza le mancanti, legge i siti in `tools/work/digests/`, scatta le schermate), la skill `work-from-url` (come si scrive la scheda). |
| I casi studio | `src/data/cases/`, `src/components/cases/CaseStory.astro`, `src/engine/effects/journey.ts`, `src/styles/cases.css` | **Nuovi** (30 dicembre): il racconto lungo dentro la pagina del lavoro (`/lavori/<id>/`, IT e EN), un file di dati per progetto sullo stesso modello. Sei: Transfer Luxury Driver, Logistica Sanchez, Eternal Fishing Shop, Cesana, Tiziana Guerra (scheda nuova), Shoes Clothing Store. La partenza, il percorso del cliente (un palco fermo, quattro fermate con le schermate vere del sito), i dettagli, i numeri contati sul sito, l'arrivo. Ognuno ha i colori del suo cliente e qualcosa che corre sulla linea (`theme`: auto, pallet, galleggiante, polizza, pennello, scatola). Chi non ha ancora il racconto tiene il caso breve. |
| La home da telefono | `src/styles/phone.css`, `src/lib/fit.ts`, `src/components/FloatingActions.astro` | **Rifinita** (31 dicembre), dai prima e dopo approvati dal proprietario. Fino a 700px: titoli grandi quanto la colonna (`fit()` misura le parole, `--fit`), i siti dei clienti nel primo schermo al posto del logo grande, «Cosa facciamo» in tre lastre che si impilano, i casi con la schermata da telefono a tutta larghezza (`assets/work/<id>-phone.webp`, 390×844 a 3x; `phoneCrop` nella scheda dice da dove parte il taglio), i prodotti che si sfogliano, il piè di pagina che si apre al tocco. In basso una barra con menu, call e WhatsApp, su tutte le pagine; si ritira dove la pagina ha già quei bottoni e sopra i moduli. Il ritmo e i titoli valgono anche per i blocchi condivisi delle altre pagine. Su desktop cambia solo il finto grassetto, tolto dai titoli. ResellPiacenza è fuori dalla home finché il negozio è in pausa: al suo posto Shoes Clothing Store (come rimetterlo: `content/work/resellpiacenza.md`). **Da fare**: le altre pagine interne prendono solo la testata nuova; i loro blocchi restano da guardare uno a uno. |
| Servizi, Lavori e Contatti da telefono | `src/styles/phone.css`, `components/pages/{Servizi,Lavori,Contatti}.astro`, `PageHero.astro` | **Rifinite** (31 dicembre), dai prima e dopo approvati dal proprietario. **Testata** di ogni pagina interna: titolo grande quanto la colonna, meno vuoto. **Servizi**: indice delle quattro aree, il nome dell'area fisso in alto, schede compatte (la pagina è più corta di un quarto). **Lavori**: i filtri su una riga, fissi in alto (cambiando filtro la lista riparte dal primo lavoro), il sito del cliente da telefono a tutta larghezza con il nome sotto, su una lastra nera; nuove schermate da telefono di Logistica Sanchez ed Eternal Fishing Shop. ResellPiacenza, Stiven PT ed EdilCalmi usano ancora un ritaglio di quella da desktop: per cambiarla basta `assets/work/<id>-phone.webp`. **Contatti**: il brief è l'azione principale, tasti da bordo a bordo, il foglio esce da sotto e si compila mentre si risponde; recapiti su due colonne. Testi e palette invariati; su desktop cambia solo il finto grassetto, già tolto con la home. |
| Casi di studio, Metodo, Dove operiamo (home) | `src/components/home/` | Rifatti: i casi su un palco fermo (il «prima» barrato, entra il «dopo»); l'Italia a punti con un arco verso ogni cliente e la lista dei clienti per luogo. Il Metodo, il **tabellone delle partenze** («Come si parte.»: palette che girano lettera per lettera; `effects/method.ts`; dal 31 dicembre una riga sola con i quattro passi sotto), **non è più sulla home** (26 ottobre, per snellirla): resta su `/servizi`. |
| La mappa | `src/data/places.ts`, `src/components/home/Coverage.astro`, `src/engine/effects/map.ts` | Una città per regione (tutte e venti: dove c'è un cliente vale il cliente). Torino, Roma e Napoli sono collegate alla base con un arco più chiaro di quello dei clienti; la legenda sotto la mappa distingue «Clienti» da «Da remoto, in tutta Italia». |
| Contatti | `/contatti/` — `src/components/pages/Contatti.astro`, `src/data/contatti.ts`, `src/data/wizard.ts`, `src/components/islands/BriefBuilder.tsx`, `src/styles/contatti.css` | **Rifatta** (26 ottobre) per convertire: in cima «Quattro modi per cominciare» (il brief, la call, WhatsApp, l'email con «Copia l'indirizzo»), lastre di vetro che si accendono, con l'orologio dello studio (aperto o chiuso, ora di Milano) e il tempo di risposta. Poi **il brief che si scrive da solo**: tre tap e un contatto, e accanto il foglio indirizzato a chi lo legge si compila a ogni risposta; la bozza resta sul dispositivo finché non la invii; un link può impostare la prima risposta con il servizio (`/contatti/?servizio=e-commerce`, per una campagna o una mail: oggi nessuna pagina lo usa); dopo l'invio propone subito la call (Cal.com) o WhatsApp. Poi «Cosa succede quando scrivi» (quattro passi, dalla copy delle FAQ), quattro domande dalla FAQ, il modulo lungo (che c'era) con la persona a cui scrivi e i dati diretti, la mappa. Ogni via d'ingresso si misura: `contact_channel`, `brief_start`, `lead_sent` (nel `dataLayer` e come eventi `alpa:*`). Il vecchio `BriefWizard.tsx` non c'è più (i link a `#wizard` arrivano al brief). |
| Il motore delle animazioni | `shared/engine/` (il nucleo e gli effetti comuni, dal 12 novembre), `src/engine/` e `sites/studio/src/engine/` (impostazioni e mosse di ogni sito) | **Fatto.** Casa e Studio girano sullo stesso motore, scritto sul contratto di alpacode-motion (che resta solo un riferimento): il nucleo, un modulo per mossa, le selezioni della casa in `config.ts`. Il vecchio `lib/motion.ts` non c'è più. Le scene delle landing stanno sul palco del motore (`stage`), gli script del voucher e dei moduli chiamano le sue funzioni (coriandoli, scossa dei campi, link che si decodifica, QR che si stampa). Verificato pagina per pagina contro il motore di prima: stessa resa, a 1440, 390 e 390×664 e a movimento ridotto. |
| Hero della home con video «blueprint» | `src/data/home.ts` (`heroVideo`), `tools/media/` | Fatto, invariato. |
| «Segnala un amico» | `/voucher/`, `/voucher/nuova-attivita/`, `POST /api/referral` — `docs/voucher.md`, `src/components/voucher/ReferralStudio.astro`, `Invite.astro` | **Riparato** (27 ottobre). A chi compila con il riempimento automatico di Chrome, «Genera il mio link» rispondeva «Qualcosa è andato storto». La trappola per i bot (`website`) era solo nascosta alla vista: Chrome prendeva la frase sopra («Ti basta un'email…») per la sua etichetta e ci scriveva l'email. Il server allora prendeva la richiesta per un bot e rispondeva «ok» senza link. Lo stesso succedeva in «Mandaci tu i contatti» (ci finiva la provincia), nella richiesta dalla pagina invito e nel modulo di `/collabora-con-noi/` (`PartnerForm.tsx`). In questi ultimi due la pagina diceva «inviato», ma non partiva niente. Ora la trappola non è disegnata (`display: none`) in nessun modulo. Provato con l'autofill di Chromium su ogni modulo della casa: trappola vuota, link generato, richieste inviate. `REFERRAL_SECRET` non c'entrava: senza, i codici usano una chiave di sviluppo. |
| Alpacode FAST | — | **Ritirato** («FAST per ora sparisce»): i prodotti sono passati allo Studio, il codice è nella storia di git. |
| Email dei moduli | `shared/server/mail.ts`, `shared/server/reply.ts` | Due trasporti: SMTP (`SMTP_HOST`…, la casella di info@) o AWS SES (in produzione: SES, e funziona); senza nessuno dei due il server **non invia** e lo scrive nel log («NOT SENT»). Chi scrive riceve una **risposta automatica** nel tono del sito (casa o Studio), al massimo due al giorno per indirizzo (`CONTACT_AUTOREPLY=0` la spegne). Provato con un server SMTP finto: il lead arriva a info@, la risposta a chi scrive. |
| Moduli delle pagine marketing | `src/components/landing/LeadForm.astro`, `src/lib/landing/lead.ts`, `sites/studio/src/components/ContactForm.astro` | Non arrivavano solo loro. La causa più probabile: il campo trappola per i bot (`website`) era nascosto **fuori schermo**, non tolto dalla pagina, e il riempimento automatico del browser (o un gestore di password) poteva compilarlo con il tuo sito; il server allora lo prende per un bot, risponde «ok» e non invia nulla. Ora la trappola non è mai disegnata (`hidden`, `display: none`), sia nella casa sia nello Studio (dal 27 ottobre anche nel voucher e in «Collabora con noi», che erano rimasti fuori: vedi «Segnala un amico»). Quando scatta, il log lo scrive con nome ed email (`honeypot filled`): un lead vero preso per un bot non si perde più senza traccia. L'altra causa possibile: il limite di 5 invii in 10 minuti dalla stessa connessione, condiviso da tutti i moduli della casa. Chi prova le pagine una dopo l'altra lo supera. Ora la pagina lo dice («Troppe richieste…») e il log scrive `rate limited`. |
| Testate dello Studio | `sites/studio/src/styles/studio.css` (`.fx-to`, `.fx-hook`) | L'evidenziatore volt è una **banda fissa** (0,84em) centrata sulle lettere. Prima lo sfondo copriva l'intera riga del font: su Windows Archivo Black usa metriche più alte (circa 1,35em contro un'interlinea di 0,9) e il volt finiva sulla riga sopra («RICORDARE.» copriva «SI FA»). Da 901px il titolo si misura sulla sua colonna (`cqi`), così non finisce sotto il telefono. Provato con le metriche di Mac e di Windows, da 1024 a 1600px e a 390. |
| Footer | `src/components/Footer.astro`, `sites/studio/src/components/Foot.astro`, `shared/data/business.ts` | Completi su tutti e due i siti: navigazione, servizi, i dati dell'impresa (`companyLine()`: ditta individuale, sede operativa, P.IVA; sede legale, REA e PEC quando ci sono), le pagine legali. |
| Le mosse dello Studio | `sites/studio/src/engine/effects/` | Fatte su misura per le sue pagine: **feed** (i tre verbi su un telefono, su un palco fermo: il feed corre e si inchioda sul tuo post, il tuo marchio su avatar, biglietto, storia e busta, la tua pagina, il tap su «Prenota», la richiesta che arriva), **type** (le frasi «che diresti tu» si scrivono da sole), **scribble** (le note a mano si scrivono), **grow** («crescere» cresce), **stamp** (il prezzo atterra come un timbro), **tilt** (carte e telefoni si inclinano verso il mouse). La casa resta sobria: le sue mosse su misura sono il tabellone del Metodo, le macchine dei servizi, le lastre di «Chi siamo». |
| Le mosse nuove della casa | `src/engine/effects/pane.ts` (+ `pane.css`), `effects/team.ts`, `src/lib/landing/machines.ts` | **pane**: una banda di luce attraversa il vetro quando entra in vista, il chiarore segue il puntatore, i contorni SVG si disegnano a filo (`data-pane`, `data-pane-glint`); **team**: le tre lastre di «Chi siamo», legate allo scroll; **machines**: le sette macchine delle pagine servizio (in loop solo mentre sono in vista) e le correzioni a penna di «Quando serve» (`data-machine`, `data-fixes`). Tutte con lo stato finale a movimento ridotto. |
| La direzione del movimento | `docs/motion-direction.md` | **Un brainstorm, non costruito** (tua domanda: spigoli vivi e animazioni «lit»). La proposta: «corpi rigidi, luce fluida», il vocabolario della casa (binari, cerniere, luce, costruzione, la mano poca, un'idea per sezione), le curve da mettere nei token, sei mosse da costruire in ordine di impatto, cosa rivedere. È il lavoro della prossima sessione sulla casa. |
| Le pagine per mestiere dello Studio, nuova grafica | `sites/studio/src/components/trade/`, `styles/trade.css`, `engine/effects/` (`fetch`, `agenda`, `list`, `bloom`, `throw`); i contenuti in `data/trades.ts` (`show`) | **Rifatte tutte e quattro** (30 dicembre), da guardare prima del merge. Ogni mestiere ha il suo colore come fondo, un animale che si affaccia dal sito finito in testata e una scena sua: il cane riporta nel sito quello che è sparso; i messaggi per trovare un'ora diventano appuntamenti (capra, coach); una scheda esce dalla lista della directory e diventa un sito (gufo, professionisti); le storie si spengono e un fiore si apre (gatto, yoga). Poi le due versioni con il prezzo, i passi, tre siti veri, il modulo che chiede solo quale versione. |
| L'albero dei domini | `docs/domain-tree.md` | **Un'analisi e un brainstorm, non costruiti** (10 novembre; tua domanda: «esamina se l'organizzazione attuale è solida e coerente»). Le fondamenta reggono, ma sono fatte per due nodi: registro piatto, motore copiato in ogni sito, ogni nodo un sito intero; e le foglie (le campagne per mestiere) stanno sulla radice. La proposta: l'albero si divide per lettore, la profondità sta nel registro, un sottodominio si guadagna; sette domande da decidere. Disegnato in una pagina (privata, del proprietario: https://claude.ai/artifact/YS85BmSCoPM2JCSEnxNnQd), con «Oggi» e «La proposta» a confronto e il disegno di come i siti restano indipendenti. **Sistemato** (fatto): i residui di FAST nella skill di passaggio, i riferimenti a `House.astro`, a «Le porte» e ai `DOORS` dello Studio nei documenti, la casa «editorial» nella mappa, il README; il ⌘K legge le porte dal registro. |
| Alpacode Hosting | `sites/hosting/` → hosting.alpacode.it: `/`, `/attiva/`, privacy, cookie — `docs/hosting.md`, `sites/hosting/README.md` | **Costruito** (18 dicembre); se è online va verificato. Il secondo compartimento, fratello dello Studio: la voce della casa con il prezzo detto (24 €/mese), la carta della casa a righe come un rack, la luce verde dell'«online». La home: il nome che scrivi finisce nella barra del browser della scena (che lo mette online: lucchetto, pagina, luce, prima mail, backup), il piano come un rack che si accende riga per riga, «Non un pannello. Una persona.», il trasloco (il sito viaggia dal vecchio hosting al nuovo con lo scroll), il dominio che resta tuo, le domande. `/attiva/` è una **richiesta**, non un acquisto: niente checkout. Risposta automatica nel suo aspetto (`shared/server/reply.ts`), card di condivisione (`npm run og -- hosting-site`), servizio in `docker-compose.yml`, CI. Sulla casa: la colonna «Tenere online» nel mega menu (il menu si allarga a quattro colonne), il gruppo «Tenere online» in `/servizi` (riga 07; le righe dopo scalano di uno: crescita 08–11, formazione 12–14; il titolo diventa «Costruire. Tenere online. / Far crescere. Insegnare.»), l'argomento «Hosting, dominio ed email» nelle FAQ, il footer («Marketing e hosting»), ⌘K e Chi siamo dal registro. In home, dopo «Cosa facciamo», **la fascia dell'hosting** (18 dicembre): «Il sito online. Lo teniamo noi.», il pannello del server con le sette righe che si accendono una alla volta (`effects/online`), le porte all'hosting e al trasloco. Nessun prezzo sulla casa. |

| Le offerte pronte sullo Studio (seconda ondata) | `sites/studio/src/data/trades.ts`, `packages.ts`, `pages/per/`, `engine/effects/search.ts`; `shared/data/trades.ts` | Fatta (29 dicembre). `/pacchetti/` ha due scaffali, il sito (Sito Pronto, E-commerce Starter) e il marketing. `/per/` e quattro pagine per mestiere (coach, liberi professionisti, cinofili, yoga) nel tono dello Studio: la domanda ribaltata, la ricerca che si scrive da sola, due versioni, il modulo con la versione già scelta e il mestiere nell'oggetto dell'email. Le originali sono tornate su alpacode.it il 30 dicembre. Sulla casa `/prodotti/` tiene i tre prodotti nostri e una porta ai pacchetti; menu, footer e FAQ aggiornati. |
| Studio ripulito e un solo canone (terza ondata) | `sites/studio/src/styles/studio.css`, `engine/effects/type.ts`; `sites/hosting/src/data/plan.ts` (`CARE`); `src/data/service-pages/manutenzione.ts` | Fatta (29 dicembre). **Glitch dello Studio**: le descrizioni dei pacchetti in home quasi invisibili sul bianco; la parola gigante sullo sfondo tagliata di netto; le schede «In chi ti identifichi?» vuote mentre si scrivevano, e una rimasta sola; la notifica che non copriva la barra del sito sul telefono disegnato; la barra d'acquisto trasparente sopra i testi; i titoli troppo grandi sui portatili bassi. **Un solo canone**: su Hosting la manutenzione è il gradino sopra il piano. |
| La base stabile (prima ondata di fix) | `shared/server/outbox.ts`, `src/lib/track.ts`, `src/lib/booking.ts`, `src/data/legal.ts` | Fatta (29 dicembre), dagli audit del sito e dei domini. **Email**: se l'invio non riesce, la richiesta resta in `data/outbox.jsonl` sul volume del sito e riparte da sola (dopo 5 minuti, poi sempre più di rado, e al primo modulo inviato); quando parte, esce dal file. Hosting ha ora il suo volume (`hosting-data`). **Conversioni**: `lead_sent` (da ogni modulo), `referral_link`, `brief_start`, `contact_channel`, `booking_open`, `booking_success` arrivano a Umami, se chi visita ha accettato le statistiche. **Cal.com** si carica solo al clic (o su `/prenota/`). **Privacy e cookie** dicono Umami Cloud e Cloudflare. **Telefono**: `/faq/`, la home e i prodotti dello Studio non escono più dallo schermo. **Studio**: niente «li compri qui» finché nessun prodotto ha un checkout (`ON_SALE`), i link a Hosting, un ordine notificato due volte si registra una volta. |
| Condizioni di Hosting e informative | `sites/hosting/src/data/terms.ts` (`/condizioni/`), `data/legal.ts` dei tre siti, `src/data/voucher/privacy.ts` | Fatte (30 dicembre). **Una pagina sola** per Hosting: il servizio, il canone, la disdetta, cosa si porta via chi va, il recesso, l'uso accettabile, le responsabilità e l'accordo sui dati dei siti ospitati (`#dati`, art. 28 GDPR). Linkata dal piano, da `/attiva/`, dal footer e dai Termini della casa. **Informative**: via la dicitura «Bozza», aggiunti i trasferimenti fuori UE, i dati tecnici, WhatsApp, la revoca; la casa non dice più insieme «consenso» e «legittimo interesse» per le statistiche. |
| Vendere la guida con Stripe | `sites/studio/src/lib/server/delivery.ts`, `src/pages/api/scarica.ts`, `api/checkout/[provider].ts` | **In pausa** (30 dicembre): la guida non è più sul sito, il codice resta dormiente (`sites/studio/README.md`, «The guide, set aside»). Pronto (30 dicembre), provato con un acquisto simulato. Pagato su Stripe, chi compra riceve un'email con il link firmato per scaricare; l'avviso allo Studio dice se la consegna è partita. **Per andare in vendita**: il file sul server, il link di pagamento, il webhook, `checkout` in `products.ts` (`sites/studio/README.md`, «Buying on the site»). Il recesso online è su `/recesso/`: compili, confermi, ricevuta per email con data e ora. |

## Decisioni del proprietario

Dalla chat del 31 dicembre:

- **Il vetro resta, gli angoli quasi vivi.** Gli effetti glass erano
  «molto gradevoli»; passare da zero a tutto arrotondato era troppo,
  anche nei moduli dei contatti. «Come e perché» è il blocco più
  importante della home: va valorizzato con estetica, CTA e animazioni.

- **Meno squadrato, home più corta.** «Forse in passato ho esagerato con
  lo stile architetturale/editoriale sharp e squadrato»: ti piace perché
  è elegante, ma in certi blocchi da computer è sgradevole e datato.
  Home più corta con i lavori visibili subito; il copy è buono, si sposta
  e non si butta; unione in main alla fine. I colori restano questi.
  Via anche le macchie di colore sfocate.

- **«Collabora con noi»: una nota in testata.** Le proposte sono più di
  quelle a cui si riesce a rispondere, e nessuno deve restare in attesa.
  Il modulo resta aperto (scelta mia). Modulo, conferma, FAQ ed email
  automatica dicono la stessa cosa; l'email per chi propone una
  collaborazione non promette più una risposta e non invita a prenotare
  una call (`kind: "collaboration"` in `shared/server/reply.ts`). Se
  l'avviso si toglie, si riallineano anche quelle.
  **Rifatto** lo stesso giorno, dopo due versioni bocciate (una fascia
  chiara, «un banner piazzato lì brutalmente»; un foglio su una pila,
  «tutto sproporzionato»): è una nota piccola sopra i pulsanti, con il
  mese da cui vale («Da dicembre 2026», vero finché c'è). Il resto della
  spiegazione sta accanto al modulo. Lezione: un messaggio di una frase
  occupa lo spazio di una frase.

Dalla chat del 30 dicembre:

- **La guida da 22 €**: «non mi convince proprio... omettiamo per il
  momento quella strada». Tolta dallo Studio e da alpacode.it; il suo
  indirizzo porta ai pacchetti.
- **I pagamenti online**: Stripe («procedi con stripe»), venditore
  Alpacode; l'account, il link e il file della guida li prepara lui.
  Lemon Squeezy, provato in passato, chiude il 31 marzo 2027: tolto. Il
  Managed Payments di Stripe (vende Stripe, con l'IVA) si valuta solo
  per l'estero.
- **I testi legali**: «le condizioni più generali e "safe" possibili»,
  curate ma senza che diventino «un intralcio ai veri obiettivi». Niente
  attese per la burocrazia.
- **I termini delle condizioni di Hosting** («le condizioni vanno bene»):
  sospensione 15 giorni dopo il sollecito, preavviso di 30 giorni se
  cambia il canone e di 60 se smettiamo noi, dati tenuti 30 giorni dopo
  la fine, responsabilità fino a 12 mesi di canone.
- **I dati legali**: sede, PEC e REA sono in `shared/data/business.ts`.

Dalla chat del 30 dicembre:

- **Il sito annuale dello Studio costa 300 € l'anno**, uguale per ogni
  mestiere (`YEARLY` in `sites/studio/src/data/trades.ts`).

Dalla chat del 29 dicembre:

- **Le pagine per mestiere stanno su tutti e due i siti** (30 dicembre):
  quelle originali tornano su alpacode.it (`/offerta/<mestiere>/`, anche
  in inglese), quelle dello Studio (`/per/<mestiere>/`) restano; copy e
  SEO diversi, secondo la voce del sito.
- **Le condizioni di Alpacode Hosting**: 24 € al mese,
  nessuna durata minima, disdici quando vuoi. È anche quello che si paga
  dal secondo anno per il sito fatto nel corso «AI al lavoro»
  (`shared/data/hosting-plan.ts`, un prezzo solo per i due siti).
- **Hosting o sito annuale** (30 dicembre): il piano di Hosting è per chi
  un sito ce l'ha già; chi parte da zero va ai siti per mestiere dello
  Studio (`/per/`), un servizio annuale con le piccole modifiche
  comprese. Hosting lo dice sotto il piano, nelle domande, in fondo e su
  `/attiva/` (`NEW_SITE` in `sites/hosting/src/data/plan.ts`).
- **Niente «IVA inclusa» sui siti**: i prezzi sono quelli finali e basta.
  La formula fiscale esatta, dove serve, la dà il commercialista.
- **Lo Studio ospita tutte le offerte pronte**: i pacchetti e le campagne
  per mestiere passano allo Studio (il 30 dicembre le originali tornano anche sulla casa); la casa tiene i
  lavori e i progetti su misura. Costruito lo stesso giorno (vedi «Cosa
  c'è»).
- I repo restano pubblici (già deciso: non riproporlo).

Dalla chat del 17 dicembre:

- Il nome: «Alpacode Hosting» su hosting.alpacode.it («va bene»).
- Il piano com'è in pagina («va bene così», 18 dicembre): sette righe,
  il sito, WordPress gestito, il dominio, l'email, il certificato, i
  backup, una persona (`sites/hosting/src/data/plan.ts`). Restano aperti
  il numero di caselle e lo spazio.

- Alpacode apre anche all'hosting, «nella formula che offrono i
  provider più popolari (all inclusive 24 €/mese: sito, anche WordPress
  gestito, dominio, email)»: «una parte significativa del business,
  merita il giusto peso». Vive in un **compartimento suo**
  (`docs/hosting.md`).

Dalla chat del 10 novembre (la direzione; i dettagli sono le domande di
`docs/domain-tree.md`):

- «fast.alpacode.it non è più presente, è stato convertito in "studio",
  corretto?» — sì: `fast/` è diventato `sites/studio/` il 24 ottobre, e
  FAST non era mai andato online.
- Lo Studio «sarà l'hub per tutti i servizi offerti da alpacode»: «servizi
  da digital studio/creative agency, per professionisti e usufruitori di
  social. Focus sul marketing e sulle campagne».
- alpacode.it: «mondo IT, consulenze, biglietto da visita professionale».
- «Multipli altri sottodomini sempre più specifici. L'intera struttura è
  come un albero dove più su scende e più il copy diventa specifico.»
- Sul motore copiato e il registro piatto: «questo potrebbe essere un
  serio problema se non gestito bene. Non voglio che i singoli siti siano
  impattati da ciò. In teoria essendo tutti siti statici questo non
  dovrebbe avvenire.» Le regole per rispettarlo (online i siti non si
  toccano; nella build sì, e lì valgono le regole): `docs/domain-tree.md`,
  «I siti restano indipendenti».

Dalla chat del 26 ottobre:

- Le testate: la riduzione chiesta prima era «solo per la versione
  desktop»; le proporzioni da telefono «erano già ottime» e tornano
  com'erano.
- Via «questo maledetto color crema / editoriale» che c'è «in ogni
  singolo prodotto generato dell'AI»: «qualche background eccentrico, un
  po' glassy ma sempre elegante e sobrio».
- Il Metodo esce dalla home, «per snellire un po'»: riprendeva
  l'animazione dei lavori subito prima.
- La mappa: «collega anche Torino, Roma e Napoli, aggiungi almeno una
  città importante per ogni regione… altrimenti discrimini».
- Una pagina per ogni servizio, «come per le pagine di marketing».
- «Non mi piace il layout di chi siamo.»
- Contatti, «una delle pagine più importanti»: i moduli sono «già molto
  cool, ma si potrebbe osare un po' di più», nella UI, nella UX e nelle
  funzioni: «come potremmo convertire al massimo tramite questo sito?»
- Il movimento: «mantenere il look sharp (quasi architetturale) dei
  design token del sito, ma voglio anche animazioni "lit"», senza che i
  due concetti entrino in contrasto. È un brainstorm («l'unico punto in
  cui puoi fare brainstorming e operare alla prossima sessione»):
  `docs/motion-direction.md`.
- Al sito manca ancora «quel guizzo» di comunicazionecinofila, che
  viene dalle animazioni fatte su misura per il suo contesto.
- Lo Studio: «ne parliamo nella prossima sessione».

Dalla chat precedente:

- «alpacode deve rimanere un obelisco di autoritevolezza e
  professionalità, dove VENIAMO contattati NOI»: consulenza IT,
  digitalizzazione, automazioni, formazione professionale.
  studio.alpacode è «il sito più friendly e giovane che si occupa in pieno
  di marketing»: «NOI contattiamo LORO».
- «Alpacode "ingloba" studio.alpacode», e parla comunque alle stesse
  persone.
- La testata della home resta. «Non rendiamo alpacode troppo
  corporativa. È comunque una semplice piccola ditta individuale.»
- «La copy di Alpacode è già molto buona. Considera di non trasformarla
  troppo.»
- `/lavori`: «una UX stravolgente» e una pagina per ogni lavoro con il
  caso studio approfondito: la copy dei casi la scrive il proprietario
  («non farlo adesso»). «Ci penseremo dopo ad arricchire la sezione dei
  lavori.»
- Una pagina «chi siamo», non centrata su una persona, con Irene
  Bellapianta (SMM) e Riccardo Grassi (partner tecnologico per i progetti
  enterprise).
- Contatti: struttura e form restano; le FAQ cambiano «decisamente»
  (struttura, UI, copy). (Superata il 26 ottobre per la pagina dei
  contatti, «si potrebbe osare un po' di più»: il modulo lungo resta.)
- Il blog resta su alpacode, con lo stesso concept.
- Le pagine marketing restano tutte su alpacode, nel tono formale della
  casa.
- Il mega menu resta («troppo figo»); i riferimenti agli alpaca restano.
- Lo Studio: niente ossessione per i DM («siamo su un sito, non su
  instagram»); acquisti direttamente dal sito (Stripe, Lemon Squeezy,
  Gumroad).
- I sottodomini: «in futuro ogni compartimento di alpacode avrà il suo
  sottodominio».
- IT/EN confermati; «FAST per ora sparisce».
- alpacode-motion è la fondamenta della UX e delle animazioni del sito e
  dei suoi sottodomini, ovunque.
- Ma alpacode-motion è **solo un riferimento**: «lo avevo allegato solo
  come riferimento e contesto per la generazione». Non si modifica da una
  sessione su questo repo; le mosse nascono qui, in `src/engine/effects/`.
  In questa sessione ci avevo scritto per errore, sul ramo
  `claude/busy-noether-amfgzf`: «lascio alpacode-motion così com'era».
  Quel ramo non si unisce e non si tocca; il riferimento è il suo `main`.
- «Usa placeholder dove non hai le info. Procedi in autonomia.»
- Su alpacode «rimuovi ogni riferimento "poco professional" tipo prezzi e
  quan'altro. Queste cose vanno in studio.alpacode»; e «non usare termini
  come "crash course" in alpacode».
- Il Metodo: «fantastico come idea ma gli SVG sono abbastanza fuori
  luogo».
- Footer con informazioni, navigazione e «cavilli giuridico-legali» su
  tutti e due i siti.
- Lo Studio: niente «porte» né «la casa»; «Scegli la tua porta» diventa
  «In chi ti identifichi?»; via frasi come «lo studio è il suo
  compartimento marketing… un'altra voce» («cringiate»).
- Una risposta automatica alle email, «in tema con il sito».
- Animazioni su misura come in comunicazionecinofila: «sfogati su
  studio.alpacode e rimani un po' più sobrio in alpacode».
- (25 ottobre, sera) AWS SES funzionava: non arrivavano solo i moduli
  delle pagine marketing. Transfer Luxury Driver è il nuovo nome (non più
  «SM Chauffeur»); Shoes Clothing Store è in Puglia, a Barletta; Edizioni
  Rosi esce dalla vetrina. Le testate dello Studio avevano ancora
  problemi (allegato a 1356px).
- I lavori, in ordine di importanza: ResellPiacenza, transferluxurydriverncc.it
  (sito e prenotazioni online: «il cliente non aveva uno spazio online,
  ora riceve clienti e collaborazioni ed è visibile su Google»), Cesana,
  Shoes Clothing Store (e-commerce, catalogo B2B e gestionale su misura),
  Logistica Sanchez (con il gestionale rivisitato), Eternal Fishing Shop
  (con il piano di digital marketing), poi GT Cars, Stiven PT, EdilCalmi.

Da prima, ancora valide:

- Il deploy è **solo** `docker compose up -d --build`: niente profili o
  passaggi in più.
- Niente frasi tipo «prezzo deciso prima», «nessun costo sorpresa».
- Il video come sfondo dell'hero della home.
- Il voucher vive dentro alpacode.it.
- Prezzi della guida: **22 €**, marketing **+48 €**.

## Ipotesi da validare

Decise da Claude, non confermate.

**Il blocco principale, il vetro, gli angoli** (31 dicembre)
- I siti d'esempio (nome «La tua attività», etichetta «Un esempio») hanno
  colori loro, come i siti dei clienti: la palette della casa non cambia.
- Le fasce di luce oblique sullo sfondo: servono a far leggere il vetro.

**La home corta e la forma** (31 dicembre)
- Tolte le righe verticali dello sfondo (i montanti): passavano sui testi.
- I testi usciti dalla home stanno su Servizi, Chi siamo e Prodotti (tabella
  sopra, «La home da computer, più corta»).
- La barra «La misura» in alto e il menu a panino sotto i 1200px.
- L'Hosting sulla home è il quarto pannello di «Cosa facciamo», non più
  una sezione sua.

**Alpacode Hosting** (18 dicembre; `docs/hosting.md`)
- **Le promesse**: il dominio registrato a nome del cliente, il codice di
  trasferimento e una copia del sito e delle email se va via; il
  trasloco fatto da noi, il dominio spostato «solo quando la copia è
  pronta e l'hai vista»; un accesso a WordPress per chi vuole; ospitiamo
  WordPress e siti statici («un'applicazione su misura, ne parliamo»).
- **Nessun numero**: né caselle, né spazio, né tempi di risposta. Il
  modulo chiede «quante caselle email ti servono».
- **«Attiva» è una richiesta**: chi la manda riceve la risposta per email.
  Il campo nella home («Verifichiamo noi») non controlla il dominio: lo
  porta nel modulo. Una ricerca vera vuole un rivenditore di domini con
  un'API.
- **L'aspetto**: la famiglia della casa (spigoli vivi, carta e inchiostro)
  senza la facciata di vetro, con un verde «online» `#1FD18B` e
  JetBrains Mono. Solo italiano.
- **Sulla casa**: il quarto gruppo in `/servizi` e il titolo cambiato,
  il mega menu a quattro colonne, la colonna del footer «Marketing e
  hosting». La fascia in home dopo «Cosa facciamo», senza prezzo e
  senza monospazio (la casa l'ha ritirato).
- **Nelle condizioni** (30 dicembre), i dettagli che il proprietario non
  ha visto uno per uno: canone anticipato di mese in mese, un dominio nel
  piano, 15 giorni di preavviso per un fornitore nuovo. Nessuna promessa
  su uptime, frequenza dei backup, copie fuori dal server o luogo dei
  server.

**La pagina per social media manager** (7 dicembre)
- **«Tariffa fissa» sulla casa.** Il brief la chiede come prima
  garanzia; finora la casa non diceva «prezzo fisso». L'ho tenuta perché
  è il patto con chi rivende (il suo costo), non una rassicurazione al
  cliente finale, ma senza «prima di iniziare» né «nessuna sorpresa»:
  «Ogni lavoro ha una tariffa fissa per te. Sai quanto spendi, e quindi
  quanto ti resta.» Da confermare.
- **Nessun segnaposto in pagina** ([PREZZO], [TEMPI], [TESTIMONIANZA]):
  la pagina va online e la casa non mostra prezzi né prove inventate. I
  tempi e le tariffe «te li diamo per ogni richiesta»; niente
  testimonianze finché non ce n'è una vera. I servizi offerti sono quelli
  della casa (siti, landing, e-commerce, prenotazioni e automazioni, AI,
  hosting e manutenzione, software su misura).
- **Il cliente resta tuo**: «non lo contattiamo mai direttamente, a meno
  che sia tu a chiedercelo; white label, sul progetto c'è il tuo nome»,
  e «niente quote, minimi, esclusiva». Sono le regole già scritte su
  `/partner`: da confermare che valgano anche qui (il brief chiedeva di
  verificare la policy).
- **La call di 15 minuti** apre lo stesso evento di Cal.com delle altre
  (30 minuti) finché non ne crei uno da 15: poi basta impostare
  `PUBLIC_CALCOM_LINK_SHORT` (per esempio
  `https://cal.eu/alpacode/15min`) nell'ambiente del deploy, che resta
  `docker compose up -d --build`.
- **Indicizzata, non noindex**: è linkata dal footer, dal ⌘K e da
  `/partner`, e il titolo è scritto per la ricerca («collaborazione per
  social media manager: servizi digitali in outsourcing»). Se la vuoi
  solo per le email, si mette `noindex`.
- I titoli alternativi della testata: «Il tuo cliente chiede un sito. Tu
  rispondi sì.» e «Il reparto tecnico che non hai.» (quest'ultimo è il
  titolo della soluzione).
- L'immagine del puzzle è la tua, scontornata (via lo sfondo crema,
  restano le ombre): ha il corallo, che sulla casa non c'è altrove. La
  scena del puzzle e la card usano il bianco e il blu della casa.

**Chi siamo, il ritocco** (7 dicembre)
- Delle due foto, la prima (occhiali, maglietta) l'ho messa a
  Francesco, la seconda (abito, occhiali da sole) a Riccardo, nell'ordine
  del messaggio. Se è il contrario, basta scambiare i due file in
  `src/assets/people/`.
- I ritratti sono in bianco e nero e prendono colore al passaggio del
  mouse, per tenere l'attenzione sulle parole. Da confermare.
- La scena delle tre lastre sul telefono faceva scorrere la pagina di
  lato (la lastra di Irene sbordava di 60px): ora è tagliata al bordo.

**Il badge «Realizzato da Alpacode»** (9 novembre)
- Per i siti dei clienti: `<alpacode-badge>`, un Web Component in un solo
  file servito da alpacode.it (`public/badge.js` → `https://alpacode.it/badge.js`, ~3 KB gzip, Shadow DOM, nessuna
  dipendenza, nessun font o richiesta esterna). Un vetro squadrato con lo
  strut blu; l'alpaca dietro una finestrella: a riposo spunta la testa,
  all'hover sale, guarda la scritta e muove l'orecchio, lo strut corre
  sotto la scritta, una lama di luce passa sul vetro e «ALPACODE» rotola
  in «alpacode.it ↗». Ogni tanto l'orecchio si muove da solo.
- Testo: «Realizzato da» / «Made by». Tema light/dark/auto, `compact`.
- Il link porta UTM (`utm_source` = dominio del cliente,
  `utm_medium=credit-badge`) e si apre in una nuova scheda; `rel`
  `noopener` (link «follow»: da confermare, si può passare `nofollow`).
- Servito da alpacode.it, non copiato: i siti dei clienti lo caricano con
  un tag `<script>`, così una modifica qui arriva a tutti (nome del tag e
  attributi da tenere stabili). Il backlink è il `<a>` dentro
  l'elemento, nell'HTML della pagina: lo leggono i crawler e resta se lo
  script non carica. Il prompt da incollare in una chat di Claude Code sul
  codice del cliente è `docs/credits-badge-prompt.md` (`npm run
  badge-prompt`). Il link funziona solo dopo il deploy di alpacode.it.

**Le pagine dei servizi** (26 ottobre)
- Sono sette, i servizi della casa: consulenza-digitale (la riga 01 di
  `/servizi`), siti-web (02), e-commerce (03), software-su-misura (04),
  integrazioni-ai (05), manutenzione (06), formazione (11 e 13). Gli
  indirizzi li ho scelti io; in inglese sono gli stessi, sotto `/en/`.
- I servizi della crescita (08–11: brand, UI/UX, campagne, SEO) non hanno
  una pagina sulla casa: sono il lavoro dello Studio e aprono la sua
  porta. «Kit & risorse pro» (12) resta su `/prodotti`.
- **La copy delle sette pagine è mia** (quando serve, cosa comprende,
  come lavoriamo, le domande, il modulo), presa da `/servizi`, dalle FAQ
  e dal Metodo: da rileggere. I tempi nei fatti e nelle risposte sono
  quelli di `/servizi` («da 3 a 12 settimane»…); la formazione «da 1
  giornata a 32 ore» viene da «8 — 32 ore».
- I lavori per servizio: siti → i lavori «Siti»; e-commerce → gli
  «E-commerce»; software → i «Software» e Shoes Clothing Store (il
  gestionale); consulenza → Logistica Sanchez e Shoes Clothing Store. AI,
  manutenzione e formazione non mostrano lavori (nessuna prova finta).
- Le scritte dentro le macchine sono una dimostrazione, non dati veri:
  «Il tuo prodotto», il numero d'ordine che sale da 1041 a ogni giro, le
  righe del foglio, la domanda all'AI, i log del monitor, la lezione.
- Il problema barrato e la correzione a penna di «Quando serve»: la mano
  sulla casa, poca (vedi `docs/motion-direction.md`).
- Nel mega menu «Costruire» ha ora quattro voci (siti, e-commerce,
  software, AI); consulenza, manutenzione e formazione si trovano da
  `/servizi`, dal footer e da «Chi siamo».

**Lo sfondo, le testate, la mappa** (26 ottobre)
- La facciata di vetro: i colori del campo, le sei campate dei montanti,
  la deriva con lo scroll e quanto è trasparente il vetro sono scelte
  mie. Le landing restano nel campo chiaro anche in tema scuro.
- Le testate: sul telefono i minimi di prima della riduzione (per esempio
  il titolo della testata 38px, i titoli di sezione 30px, il titolo delle
  landing 46px); sul desktop (provato a 1024 e 1440) è tutto come dopo
  la riduzione.
- La mappa: una città per regione, il capoluogo, tranne Bolzano per il
  Trentino-Alto Adige (Trento si sovrapponeva) e Barletta per la Puglia
  (c'è il cliente; Bari si sovrapponeva). Torino, Roma e Napoli hanno un
  arco più chiaro, non quello dei clienti, perché lì non ci sono lavori:
  la legenda dice «Da remoto, in tutta Italia».

**Chi siamo e Contatti** (26 ottobre)
- «Chi siamo»: i fatti della lastra («Dal 2025», «Monza · Milano»,
  «Ditta individuale», «In tutta Italia, anche da remoto»), «Il tuo
  progetto» al centro delle tre lastre, le competenze brevi di ognuno
  («Software · AI · siti», «Social · contenuti», «Enterprise ·
  architetture»).
- Contatti: il brief è indirizzato a «Francesco Corbosiero · Alpacode»;
  ha quattro opzioni in più nella prima domanda (Integrazioni AI,
  Consulenza, Manutenzione, Formazione) e «Pubblicità & SEO» è diventato
  «Social, pubblicità & SEO».
- «Stiamo prendendo nuovi progetti per Q3 2026» (una data già passata) è
  diventato «Stiamo prendendo nuovi progetti».
- I quattro passi di «Cosa succede quando scrivi» e le quattro domande
  scelte dalla FAQ («Come funziona il preventivo?», «Quanto costa un
  sito?», «Con chi parlo durante il progetto?», «Lavorate solo a Monza e
  Milano?»).
- La bozza del brief resta nel browser di chi scrive (si cancella
  all'invio): nessun dato lascia il dispositivo prima dell'invio.

**La casa e lo Studio**
- Il nome «Alpacode Studio», il dominio studio.alpacode.it, solo
  italiano, il volt di FAST come colore dello Studio, un colore per porta.
- Sul mega menu la colonna «Far crescere» (social, brand, campagne) porta
  allo Studio; su `/servizi` il gruppo della crescita ha la porta; su
  `/prodotti` Brand Kit e Landing & ADV sono «Su Alpacode Studio».
- `/servizi`: aggiunto «Integrazioni AI (LLM)» come 05 (era nel testo del
  LinkedIn).
- `/partner`: il profilo è «Agenzie web e di comunicazione».

**Le landing**
- Tolti giri, posti rimasti, scadenze, timbri e la pillola sticky; tutte
  nel blu della casa, con header e footer completi.
- Senza prezzi: via le cifre annuali delle campagne (300, 350, 450 €) da
  titoli, testi, foglio della proposta e moduli; il lead non porta più il
  prezzo. Se quelle offerte devono vivere sullo Studio con il prezzo, è da
  decidere (lo Studio oggi non vende siti).
- «Paghi solo se ti convince» è diventato «lo approvi finito»: il sito va
  online quando lo approvi. Via anche «ti regaliamo i mesi fino a fine
  anno» (il rinnovo: «si rinnova di anno in anno, con gli stessi
  servizi») e «senza interessi su 3, 6 o 12 mesi» (le rate: «che fissiamo
  nella proposta»).
- La landing SMM non ha più la «corsia veloce» con i loghi delle carte e
  «pagamento sicuro»: un acquisto finto, sul sito non c'era.
- Rimasti, perché non sono prezzi della casa: i «fino a 100 €» del
  voucher, le fasce di budget del modulo contatti, il calcolatore
  dell'hosting (i costi di chi legge), l'indicatore «a prezzo fisso» del
  report d'impatto, i prezzi dei clienti sui loro siti finti («Percorsi e
  prezzi»).
- Servizi e prodotti: la riga «Prezzo» è diventata un fatto che c'era già
  («Si parte da: una call di 30 minuti», «Formula», «Pagine: fino a 5»,
  «Dove: Alpacode Studio»…); i corsi senza riga di prezzo, «Guide e corsi
  brevi» al posto di «crash course».
- Le pagine prodotto in pre-lancio: «Prezzo fondatori» è diventato
  «Condizioni da fondatore»; il lancio «nel terzo trimestre 2026», già
  passato, è diventato «in preparazione» (Hive Commerce, Pro Kit). Paco
  resta «quarto trimestre 2026».

**Il voucher e il motore**
- Il messaggio da condividere del voucher diceva «il prezzo lo sai
  prima di iniziare» (il tic vietato): ora «ti dicono subito se e come
  possono aiutarti», la stessa promessa della sezione contatti (IT ed
  EN, tutte e due le pagine).
- Il contatore dell'adesivo del voucher resta uno script della pagina:
  gira nell'hero, sopra la piega, dove gli effetti del motore non
  toccano nulla.
- I passi di «Collabora con noi» e del voucher si accendono con la linea
  solo dove lo script la anima; senza script, o se la linea è già nella
  prima schermata, sono tutti accesi.

**Chi siamo**
- Le bio di Irene e Riccardo sono scritte dal ruolo (segnaposto,
  `draft: true`); al posto dei ritratti ci sono le iniziali disegnate sul
  vetro (basta una foto in `src/assets/people/<id>.jpg`); nessun link
  LinkedIn (`linkedin: null`).

**La vetrina**
- Tipi di lavoro per i filtri: Siti, E-commerce, Software (Logistica
  Sanchez è «Software»).
- Luoghi: EdilCalmi «Brianza» (sulla mappa al centro della Brianza),
  Stiven PT Monza, Cesana e Transfer Luxury Driver Milano, Logistica
  Sanchez Seregno, Eternal Fishing Shop Cesano Maderno, ResellPiacenza
  Piacenza, Shoes Clothing Store Barletta (la mappa ora arriva in
  Puglia; Roma non c'è più).
- Settori riscritti in minuscolo; Eternal Fishing Shop è «Pesca» (era
  «E-commerce»), Transfer Luxury Driver «NCC di lusso».
- **Le citazioni dei clienti**: le bozze che avevo scritto non stanno più
  nei file (il repo è pubblico). Una citazione entra quando il cliente
  l'ha detta, con `quoteConfirmed: true`.
- I casi della home sono i primi tre della tua lista: ResellPiacenza,
  Transfer Luxury Driver e Cesana (EdilCalmi esce dalla home, resta in
  /lavori). Il caso di Transfer Luxury Driver è scritto dalle tue parole
  chiave e dalla schermata che mi hai mandato: Milano e Lago di Como,
  transfer aeroportuali, servizio a ore e tour privati, il modulo
  (transfer o a ore, partenza, destinazione, data, ora, passeggeri).
- La sua pagina ora è `/lavori/transfer-luxury-driver/`: il vecchio
  indirizzo (`/lavori/sm-luxury-chauffeur/`) ci rimanda, e
  `/lavori/edizioni-rosi/` rimanda a `/lavori/` (`astro.config.mjs`).
- Le schermate di Transfer Luxury Driver, Shoes Clothing Store,
  ResellPiacenza e Logistica Sanchez sono le immagini che mi hai mandato
  (i siti di oggi; le vecchie mostravano le versioni precedenti). La
  descrizione di Logistica Sanchez ora parte dalle spedizioni di pallet
  in tutta Italia, come il sito.
- I siti che mi hai dato ora sono linkati («Visita il sito»): se un
  cliente non vuole il link, togli `url` dalla sua scheda.
- Shoes Clothing Store: il settore è «Sneakers e abbigliamento» (dalla
  schermata: «Shoes & Clothing Reselling», le sneakers, i rivenditori);
  l'anno non lo so (la pagina lo salta); il catalogo B2B è il secondo
  link.
- GT Cars è in bozza (non si vede): di lui ho solo l'indirizzo.
- Il Metodo come tabellone delle partenze: «Partenze · Monza · Milano»,
  le destinazioni CALL, PROPOSTA, SVILUPPO, ONLINE e le note «30
  minuti», «cosa · tempi · costo», «lo vedi crescere», «e restiamo»
  (prese dalla copy dei passi).
- «Dove operiamo» elenca i clienti per luogo (sono gli stessi nomi di
  `/lavori`).
- Sulla mappa ci sono anche le città di riferimento, anche dove non ci
  sono lavori (tua richiesta): ora una per regione (vedi sopra). Sono
  tenui e fuori dall'elenco dei clienti (`REFERENCES` in
  `src/data/places.ts`).

**Lo Studio**
- Pacchetti «Su richiesta» (nessun prezzo); il crash course senza prezzo.
- I lettori della home («In chi ti identifichi?») sono `READERS` in
  `data/pages.ts`; il legame con Alpacode è la riga legale del footer
  («… è un marchio di Soluzioni Digitali Alpacode»), e il blocco dei
  lavori rimanda a alpacode.it.
- Le parole sul telefono dei tre verbi: «questo si ferma», «lo
  riconosci ovunque», «e sceglie te», «Nuova richiesta · dal tuo sito».
- «Crescere» è in volt in tutte le chiamate finali che lo contengono.
- I bottoni d'acquisto dicono «Chiedi» finché un prodotto non ha il suo
  link di checkout.
- Il banner dei cookie compare solo se ci sono pixel pubblicitari (Meta,
  Google Ads); Umami è senza cookie e si carica senza banner.

Dalla seconda ondata (29 dicembre), scelte mie da confermare:

- Le pagine per mestiere, come si dividono (30 dicembre): alpacode.it
  propone il **sito su misura**, un progetto con la proposta scritta; lo
  Studio il **sito pronto**, un servizio annuale. Sulla casa ho riscritto
  la proposta, i passi, le domande e i titoli per Google; grafica,
  titoli, scene e ragioni sono gli originali. Sullo Studio ho riscritto
  introduzioni, ragioni e descrizioni, che ripetevano la casa.
- Le quattro foto delle pagine su alpacode.it arrivano ancora da Unsplash
  (l'informativa privacy lo dice). Con i file in
  `src/assets/campaigns/<mestiere>.jpg` il collegamento sparisce da solo:
  poi va tolta la riga dall'informativa.
- Tolto il dato «1 professionista su 2» (nessuna fonte trovata) e
  aggiornati gli altri due con i numeri Istat.
- Sito Pronto ed E-commerce Starter sono «Su richiesta».
- «Una tantum» per i due pacchetti del sito (la manutenzione dopo è
  facoltativa); il sito per mestiere è un servizio annuale.
- Il messaggio del modulo dello Studio («Grazie, è arrivato») si vedeva
  prima dell'invio: corretto (Hosting non era toccato, ha la stessa regola
  per prudenza).

Dalla nuova grafica delle pagine per mestiere (30 dicembre), scelte mie
da confermare:

- Il sito nel telefono è un esempio («Il tuo nome», dichiarato): nessuna
  attività, recensione o cifra inventata.
- I lavori mostrati sono Transfer Luxury Driver, Tiziana Guerra e Cesana.
- «Il sito + gli extra» è «Su richiesta»: il suo prezzo non è deciso.
- Un animale per mestiere: cane, capra, gufo, gatto.

Dalla terza ondata (29 dicembre), scelte mie da confermare:

- La manutenzione su Hosting è «Su proposta», senza prezzo.
- Via dalla pagina manutenzione le promesse non verificate: copie «fuori
  dal server» e «ce ne accorgiamo noi» se il sito si ferma. Tornano
  quando un ripristino è provato e c'è un controllo esterno.
- In testa alla home «Soluzioni digitali a Monza e Milano» al posto di
  «Studio digitale»: «Studio» resta il nome di Alpacode Studio. Le pagine
  che si raccontano (Chi siamo, Sostenibilità) dicono ancora «uno studio
  piccolo».
- L'hosting per chi fa siti si chiama «Un server tuo».

## Decisioni aperte

- **I casi studio** (30 dicembre): i clienti sono d'accordo a comparire e
  il lavoro è tutto del proprietario, con l'aiuto dell'AI generativa: se e
  come dirlo in pagina è da decidere. Seconda versione, dal suo parere
  («molta enfasi sulla backstory e poco sulle specifiche», «tono blando»):
  storia corta, al centro il punto forte che ha indicato lui per ognuno
  (`strength`), con una clip del sito al lavoro e, per ogni specifica, a
  cosa serve; in fondo la scheda tecnica e l'invito. Le ragioni sono
  ragioni, non misure. Risultati: solo quelli dati da lui (Transfer Luxury
  Driver: decine di migliaia di visite, periodo non detto). Logistica
  Sanchez: ordini online all'hub di Seregno e gestionale dedicato, dalle
  sue parole; cosa gli abbia tolto non è detto. Assunti: Cesana a Lissone
  (il suo sito), ospitato da noi («hosting incluso»); Tiziana Guerra senza
  anno né luogo; Transfer Luxury Driver primo tra i casi in home finché
  ResellPiacenza è in pausa. Shoes
  Clothing Store, dalle sue parole: online non vendeva, ha iniziato con
  il B2C e ora ha anche un gestionale B2B personalizzato; il gestionale
  segue accessi dei rivenditori, IVA per paese e pro-forma (confermato da
  lui il 30 dicembre). Manca ResellPiacenza.

- **L'hosting** (`docs/hosting.md`, «Le domande»; il nome è deciso): uno o tre piani, le lingue, l'area
  clienti. Fuori dal sito: il rivenditore di domini, l'email, i server.
  Finché non sono decise, nessun prezzo e nessuna promessa vanno
  in pagina.
- **Prima del primo pagamento online su Hosting**: la funzione digitale
  di recesso per i consumatori (art. 54-bis del Codice del consumo). Sullo
  Studio c'è (`/recesso/`): si riusa quella. Su Hosting oggi non si
  compra e il recesso è per email.
- **L'albero dei domini** (`docs/domain-tree.md`, «Le domande»): deciso
  che i pacchetti e le campagne `/offerta/*` scendono allo Studio (29
  dicembre). Restano aperti: `/social-media-manager`; foglie come percorsi o subito
  sottodomini, e quali sono i primi; i prodotti (Paco, Hive, Pro Kit) su
  un sottodominio al lancio; Learning.
- **Le pagine dei servizi**: rileggere la copy (la prima stesura è mia),
  confermare i sette servizi e i loro indirizzi, e se la crescita resta
  solo sullo Studio.
- **Il movimento della casa** (`docs/motion-direction.md`): se la regola
  «corpi rigidi, luce fluida» ti torna e quali delle sei mosse proposte
  costruire. È il lavoro della prossima sessione sulla casa.
- **Lo Studio**: la sessione che hai annunciato («ne parliamo nella
  prossima sessione»).
- **Da provare dopo il deploy: i moduli delle pagine marketing.** Manda
  una richiesta da una pagina `/per/…` dello Studio e una da
  `/partner/` (al massimo cinque invii in
  dieci minuti dalla stessa connessione). Se non arriva a info@,
  `docker compose logs alpacode-website | grep -E "honeypot|rate limited"`
  dice se è stata la trappola o il limite. (La mia prima diagnosi, «in
  produzione manca il trasporto», era sbagliata: SES funziona.)
- **Prima del prossimo deploy: le richieste prese per bot.**
  `docker compose logs alpacode-website | grep "honeypot filled"` elenca
  nome ed email di chi è stato preso per un bot (link del voucher,
  segnalazioni, richieste dalle pagine invito, proposte di
  collaborazione). `up --build` ricrea il container e quei log si
  perdono: salvali prima. Dopo il deploy, prova a generare un link da
  `/voucher/` con il riempimento automatico.
- **La rete per i lavori**: per leggere i siti e scattare le schermate a
  pagina intera (`npm run work-pull`) l'ambiente deve poter raggiungere
  resellpiacenza.shop, transferluxurydriverncc.it, cesanaassicuratori.it,
  shoesclothingstore.com, b2b.shoesclothingstore.com, logisticasanchez.com
  e gtcars.netlify.app (Network access dell'ambiente). Poi le schede si
  rifiniscono dai testi letti.
- GT Cars: cos'è e cosa abbiamo fatto (le sue parole chiave).
- Shoes Clothing Store: l'anno, e come si scrive il marchio («Shoes
  Clothing Store» o «Shoes & Clothing»).
- Le citazioni dei clienti: da chiedere a loro.
- La copy dei casi studio: il corpo di `src/content/work/<id>.md`.
- Bio, foto e LinkedIn di Irene e Riccardo (e il LinkedIn e la foto di
  Francesco, che compare anche nei contatti: `src/assets/people/`).
- Prezzi dei pacchetti e del crash course; l'account Stripe e i
  link dei prodotti; i contenuti veri di guida, modulo e corso.
- Studio risultava attivo sul server, con DNS, il 5 dicembre. Hosting è
  stato costruito dopo: da verificare dal browser se rispondono.
- Lo Studio anche in inglese?
- Archiviare il repo `alpacode-voucher` e far puntare voucher.alpacode.it
  (se è ancora online) su alpacode.it/voucher/.

## Da sapere

- La rete di questo ambiente non raggiunge internet (nemmeno
  alpacode.it): niente screenshot dei siti dei clienti da qui.
  `npm run work-pull` è provato sui siti locali.
- L'invio vero delle email (SMTP o SES) non è provato da qui: solo con
  un server SMTP finto in locale. In produzione SES funziona (lo dice il
  proprietario).
- L'immagine Docker dello Studio non è mai stata costruita in una
  sessione (nessun demone Docker): il primo deploy è anche il primo test
  del container. Le build dei due siti invece sono verificate.
- Non ci sono test automatici oltre a check e build (anche in CI).
- Il motore è codice del sito, scritto sul contratto di alpacode-motion:
  un modulo per mossa (un aggancio, `init(kit)`, il suo CSS con lo stato
  finale a movimento ridotto) e il suo posto in `registry.ts`. Una mossa
  nuova si scrive qui, in `src/engine/effects/`; alpacode-motion non si
  tocca.
- Pagine prodotto in pre-lancio, `noindex` e fuori dalla sitemap:
  `/hive-commerce`, `/alpacode-pro-kit`, `/paco`.
- L'email del sito è `info@alpacode.it`.
- La prenotazione di Cal.com non si carica da questo ambiente (la rete):
  della call nei contatti è provato solo il bottone; senza Cal
  configurato porta a `/prenota`.
- La deriva dello sfondo con lo scroll usa le animazioni CSS legate allo
  scroll (`animation-timeline`, nessuno script): dove il browser non le
  supporta il campo resta fermo, ed è voluto.
- I moduli e il riempimento automatico: un campo solo nascosto alla vista
  (`.visually-hidden`, fuori schermo) Chrome lo riempie, se dal testo
  vicino lo prende per email, nome o indirizzo; uno in `display: none`
  no. Si prova con il Chromium di Playwright: `--show-autofill-type-predictions`
  scrive su ogni campo il tipo che Chrome gli dà (`autofill-prediction`),
  e `Autofill.trigger` (CDP) compila il modulo con un indirizzo finto.
- In produzione `REFERRAL_SECRET` è impostata (lo ha detto il
  proprietario il 27 ottobre): non va più cambiata, o cambiano i codici
  di tutti.
- Gli screenshot a pagina intera di Playwright disegnano male i livelli
  fissi dello sfondo: per giudicare la facciata servono le schermate
  della finestra.

## Sessioni

- PR #47 — un solo motore di animazioni e un solo invio email; il
  voucher dentro il sito; il video della home.
- PR #48 — via le frasi cheap; per chi fa siti (hosting, AI, hub); le
  landing `/offerta/*`, SMM e partner rifatte sul kit.
- PR #49 — Alpacode FAST v1, la mappa, il contesto per Claude Code.
- Branch `claude/busy-noether-amfgzf` — la casa e i compartimenti, lo
  Studio, le pagine marketing nel tono della casa, la FAQ, Chi siamo, la
  vetrina e i blocchi della home, tutti e due i siti sul nuovo motore
  delle animazioni (PR #50).
- Stesso branch, dopo la PR #50 — le email (SMTP, risposta automatica),
  i footer con i dati legali, lo Studio senza «porte» e «la casa», le
  testate dello Studio, la casa senza prezzi, il Metodo come tabellone,
  i lavori da «URL -> parole chiave», le mosse su misura dello Studio
  (PR #51).
- Stesso branch, dopo la PR #51 — i moduli delle pagine marketing (la
  trappola per i bot, il limite detto chiaro), le testate dello Studio
  anche su Windows, Transfer Luxury Driver, Shoes Clothing Store a
  Barletta, via Edizioni Rosi, le schermate nuove dei lavori (PR #52).
- Stesso branch, dopo la PR #52 — le città di riferimento sulla mappa
  (PR #53).
- Branch `claude/main-site-refinements-wag4r4` — le testate di nuovo
  proporzionate sul telefono, lo sfondo a facciata di vetro, il Metodo
  fuori dalla home, una città per regione e tre archi in più sulla mappa,
  una pagina per servizio con la sua macchina, «Chi siamo» e «Contatti»
  rifatti, il brainstorm sul movimento (`docs/motion-direction.md`)
  (PR #54).
- Branch `claude/wonderful-pasteur-sk0co6` — i moduli del voucher e di
  «Collabora con noi»: la trappola per i bot che l'autofill di Chrome
  riempiva (PR #55).
- Branch `claude/happy-sagan-dtwzr9` — il badge «Realizzato da Alpacode»
  per i siti dei clienti, servito da `alpacode.it/badge.js` (PR #56).
- Branch `claude/youthful-johnson-eejvq1`, 12 novembre («procedi con
  quello che ritieni necessario, effettua il merge su main subito
  dopo») — le fondamenta senza cambiamenti visibili: il nucleo del
  motore e gli effetti identici in `shared/engine/`, il registro come
  albero (`kind`, `parent`, `children()`, `trail()`). Pagine identiche a
  prima. Unito su `main`.
- Branch `claude/youthful-johnson-eejvq1` — l'ordine nei domini: i
  residui di FAST e i riferimenti stantii nei documenti e nelle skill, il
  ⌘K che legge le porte dal registro; l'analisi e il brainstorm
  sull'albero dei domini (`docs/domain-tree.md`), la pagina con l'albero
  disegnato, le regole perché i siti restino indipendenti.
- Branch `claude/quirky-einstein-wz53tl`, 7 dicembre — la pagina per
  social media manager rifatta dal brief delle email di primo contatto
  (reparto tecnico in white label), `/offerta/social-media-manager` che
  porta lì, la scena del puzzle, la card nuova.
- Stesso branch, 7 dicembre — Chi siamo: via la lastra con i dati
  dell'attività, ritratti piccoli con le foto di Francesco e Riccardo.
- Branch `claude/admiring-edison-2jh3m2`, 17–18 dicembre — l'hosting:
  il brainstorm (`docs/hosting.md`), poi Alpacode Hosting
  (`sites/hosting/`, hosting.alpacode.it) e le sue porte sulla casa.
- Branch `claude/project-thread-qo1ede`, 30 dicembre — le condizioni di
  Alpacode Hosting (`/condizioni/`) e le informative dei tre siti.
- Branch `claude/project-thread-o3y56v`, 30 dicembre — i casi studio: il
  modello, Transfer Luxury Driver, Logistica Sanchez, Eternal Fishing
  Shop, Cesana, Tiziana Guerra; poi Shoes Clothing Store.
- Branch `claude/project-thread-5hlh0c`, 31 dicembre — l'avviso su
  «Collabora con noi» e la sua email automatica.
- Branch `claude/project-thread-6d5zsp`, 31 dicembre — la home da
  telefono: proporzioni, componenti, la barra in basso.
