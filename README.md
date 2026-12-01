# Emergenze

Strumenti per il pronto soccorso, in un'app web installabile sul telefono: calcolatori rapidi e riassunti brevi delle linee guida.

- **Indirizzo:** `https://dversari.github.io/Emergenze/`
- **Nessun login.** I valori inseriti nei calcolatori restano nel browser e non vengono salvati. Funziona anche senza rete (service worker), tranne la barra delle domande.
- **Telefono:** apri l'indirizzo in Safari → Condividi → **Aggiungi a Home**.

## Contenuti

| Scheda | Dove si modifica |
|---|---|
| **Calcolatori** | `src/pages/Calcolatori.tsx`: punteggi a voci (CHA₂DS₂-VA, HAS-BLED, HEART, Wells EP, PERC, CURB-65, GCS) nell'array `PUNTEGGI`; Cockcroft-Gault ed elettroliti come componenti a parte. `#/?apri=<id>` apre direttamente un calcolatore |
| **Antibiotici** | `src/lib/antibiotici.ts`: `CONDIZIONI` (card per condizione; nel testo `{id}` diventa il collegamento alla scheda del farmaco), `FARMACI` (confezioni, preparazione, dose, aggiustamento per CrCl, monitoraggio), `REGOLE` (allergia, rene). Pagina `src/pages/Antibiotici.tsx` |
| **Procedure / Sedazione** | `src/lib/schede.ts` (`PROCEDURE`, `SEDAZIONE`): card con blocchi; `numerato: true` per i passaggi in sequenza. Pagina generica `src/components/PaginaSchede.tsx` |
| **Linee guida** | `src/lib/lineeGuida.ts`: per ogni linea guida fonte, data dell'ultimo controllo, punti «In PS, in breve», sezioni, registro degli aggiornamenti e calcolatori collegati |
| **Anamnesi** | `src/lib/anamnesi.ts` (`ANAMNESI`: anamnesi ed esame obiettivo mirati per sintomo di accesso, con «Da non dimenticare»). Stessa pagina modificabile delle dimissioni (`src/components/PaginaTesti.tsx`), chiave `emergenze.anamnesi.<id>` |
| **Dimissioni** | `src/lib/dimissioni.ts` (`DIMISSIONI`: testo predefinito per diagnosi, campi tra [parentesi] da completare). Le modifiche fatte nell'app restano sul telefono (`localStorage`, chiave `emergenze.dimissione.<id>`) finché non si preme «Ripristina originale» |
| **Rubrica** | `src/lib/rubrica.ts` (`CATEGORIE` per specialità con icona e tono di colore; `D` con le voci: numeri separati da spazi, marcatori `?` incerto, `!` anomalo, `~` ricostruito, `+` a penna, `x` davanti = barrato; `{ g: 1 }` = guardia in evidenza). Pagina `src/pages/Rubrica.tsx`: ricerca a tendina, blocchi espandibili, segnalazioni di modifica/eliminazione salvate sul telefono (`emergenze.rubrica.segnalazioni`) da copiare o condividere |

Le dosi riportate vanno sempre verificate su linee guida e scheda tecnica.

## Cambi turno (scheda Turni)

Pulsante «⇄ Cambio» nella barra della sigla (`src/components/Cambi.tsx`, logica in `src/lib/turni.ts`): si toccano i box nel calendario — turni di una sola persona = li regala a chi si sceglie; turni di due persone = scambio, anche più turni per lato (es. due diurni contro una notte), anche su più giorni o mesi (`componi`). In alternativa «Oppure scrivi il cambio» (`interpreta`):

- `12/12 VR > BN` regalo · `12/12 VR <> BN` scambio nello stesso giorno · `12/12 VR <> BN 15/12` scambio tra due giorni. Anche «a» / «con», `->`, `<->`. Data: `12` (mese visualizzato), `12/12`, `oggi`, `domani`, `sab`. Il turno si ricava dall'orario; se la sigla ha più turni quel giorno l'app chiede quale (oppure `12 P VR > BN`: M, P, N, NN, RM, RP, RN).
- Stesso PIN della Rubrica, nessun login: il cambio vale subito ed entra nel registro (tabella `emergenze_cambi`: autore dichiarato da «La mia sigla», ora, hash dell'indirizzo). Chiunque abbia il PIN può annullarlo; non si annulla un cambio già ceduto di nuovo a catena.
- Funzione `supabase/functions/emergenze-cambi` (verify_jwt disattivato); `emergenze-rubrica` restituisce il registro per mese (`registro`). I cambi inseriti a mano in `emergenze_turni.dati.cambi` restano e vengono applicati prima di quelli dell'app; nel calendario quelli dell'app hanno il segno ⇄.
- I cambi che riguardano VR passano da soli (trigger `emergenze_cambi_verso_turni`, SQL in `supabase/sql/emergenze_cambi.sql`) nella tabella `turni` del Cruscotto e da lì nel calendario iCloud «Lavoro» (sincronizzazione avviata subito); annullandoli, le righe tornano com'erano.

## Dati del paziente da screenshot (moduli)

In ogni modulo il pannello «Dati da screenshot» (`src/components/LeggiScreenshot.tsx`, incluso in `BarraModulo`): si incolla con Ctrl/Cmd+V (ovunque nella pagina, se negli appunti c'è un'immagine), si trascina o si sceglie l'immagine.

- **OCR sul dispositivo** con Tesseract (`tesseract.js`, lingua italiana): i file stanno in `public/ocr/`, copiati da `node_modules` da `scripts/copia-ocr.mjs` prima di `dev`/`build` (non nel repository). Non sono nella precache del service worker: si scaricano al primo uso (~6 MB) e poi restano in cache. Nessuna richiesta a server esterni, niente salvataggio; chiudendo il pannello o con «Svuota» immagine e testo spariscono.
- **Estrazione** in `src/lib/datiPaziente.ts` (`estraiDati`): etichetta → valore sulla stessa riga o sulla riga sotto; codice fiscale riconosciuto anche senza etichetta (correzione degli errori OCR per posizione, carattere di controllo), da cui sesso e data di nascita; tessera sanitaria `80380…`; indirizzo diviso in via, civico, comune, provincia.
- **Nei moduli** i campi da riempire hanno `data-campo="<chiave>"` (anche più chiavi in ordine di preferenza, es. `"via indirizzo"`); le scelte controllate da React (sesso) passano da `onDati`.

## Riconoscimenti delle card

`src/lib/riconoscimenti.ts`, componente `src/components/Riconoscimenti.tsx`. Chiave della card: `<pagina>/<id>` (es. `linee-guida/colica-renale`, `percorsi/ebola`, `dimissione/scabbia`, `modulo/trasfusione`).

- **Revisione tra pari** (cerchio con le sigle): verde = revisionata, ambra = commenti da integrare, grigio tratteggiato «!» = card modificata dopo la revisione (l'impronta del contenuto non coincide più). Si registra in `REVISIONI` con l'impronta data da `npm run impronte`.
- **Impianto aziendale** (scudo blu ASL): automatico per le schede citate in `usatoIn` dei `DOCUMENTI_ASL`, più le voci di `AZIENDALI`.
- Sopra gli elenchi compare il filtro Tutte / Revisionate / ASL quando ci sono card con riconoscimento.

## Domande sul testo completo

In fondo a ogni linea guida con `fonti` c'è una barra «Chiedi al testo completo». Chiama la Edge Function `emergenze-chiedi` del progetto Supabase del Cruscotto (`supabase/functions/emergenze-chiedi`, deploy con `verify_jwt` disattivato perché l'app non ha login):

- **Accesso:** PIN nel segreto `EMERGENZE_PIN` (inserito una volta, salvato sul telefono); dopo 10 PIN errati in un'ora si blocca; massimo 40 domande in 24 ore; stesso tetto di spesa mensile dell'assistente (`ai_spesa`, `AI_BUDGET_MENSILE_USD`).
- **Testo completo:** caricato una volta in `emergenze_testi` (bibliografia tolta). Ordine: PDF in Dropbox `/Documents/Emergenze/Linee guida/<fonte>.pdf` → PDF ad accesso libero → pagina della rivista letta con lo strumento `web_fetch` di Claude. Le linee guida AHA (ahajournals.org) non sono leggibili automaticamente: serve il PDF in Dropbox.
- **Risposta:** Claude Haiku (riserva Sonnet), solo dal testo, con sezione e classe di raccomandazione; registro in `emergenze_domande`.
- **Nuova fonte:** aggiungerla in `FONTI` nella funzione e nel campo `fonti` della linea guida in `src/lib/lineeGuida.ts`.

## Pubblicazione

Ogni push su `main` ripubblica il sito (GitHub Actions → Pages). Nel repository: Settings → Pages → Source: **GitHub Actions**.
