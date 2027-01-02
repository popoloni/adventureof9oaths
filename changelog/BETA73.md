# I nove giuramenti · Beta 7.3

## Revisione delle scene

La revisione è disattivata a ogni avvio. Per provarla usa lo ZIP della 7.3. Su iPad apri il progetto completo `.swiftpm` in Swift Playgrounds. Sul computer apri l’HTML estratto in un browser. Le due versioni si usano offline e conservano dati separati.

1. Dalla copertina, scegli la lingua e tieni premuto per due secondi il medaglione rotondo sopra il titolo. Nel I è l’onda fra due righe dorate. Rilascia e scegli **Attiva debug**. Se sei in partita, torna prima alla copertina da **Pausa → Torna al titolo**.
2. Scegli il prologo, un capitolo o l’epilogo. Nel volume I scegli anche una delle scene. Negli altri volumi entri all’inizio del capitolo e puoi continuare a giocare fino alle singole prove, agli Echi e alle deviazioni locali.
3. Per una battuta, una motivazione poco chiara o un passaggio brusco, tocca **Commenta**. Per un dettaglio grafico tocca **Indica punto**, poi il punto della scena. Scrivi la nota e salvala. L’azione resta ferma mentre scegli o scrivi. Puoi inserire più commenti sulla stessa scena.
4. **Titolo** riapre l’indice. **Riprendi** torna alla prova. Un altro capitolo carica un nuovo punto di partenza e conserva i commenti.
5. Con **Esporta log** ottieni un file di testo UTF-8 per il volume corrente. Su iPad scegli **Salva su File**. Nel browser controlla i download. Il contatore indica il numero di note salvate. Se è a zero non viene creato un file vuoto.
6. **Disattiva** ripristina la partita normale. Le prove e i tre spazi di salvataggio della revisione sono temporanei. Se chiudi e riapri, riattiva il debug nello stesso progetto o nello stesso file e browser per ritrovare le note.

### Esempio dal volume I

Apri **15 · La pace di Haldor → Da dove guardavano?**. Se il riquadro di dialogo nasconde i nomi dei testimoni puoi scrivere «Mostrerei i nomi solo dopo la battuta del narratore». Per la carta sullo scrittoio, usa **Indica punto** e tocca la linea che vuoi ridisegnare.

[Apri un esempio esportato dallo scrittoio](docs/Esempio_log_Beta7_3.txt) con due note di prova.

Il log riporta il volume, la versione, la lingua, l’ora UTC, il capitolo, la scena, la stanza, il personaggio, l’obiettivo e, quando pertinenti, la battuta, la scelta, la prova o la posizione di esplorazione. Aggiunge i testi visibili e i nomi delle tavole usate. I punti sono riferiti alla scena di 1500 × 1000 unità, con origine in alto a sinistra. Il registro non contiene immagini né copie complete dei salvataggi.

### Conservazione e invio

I commenti restano nel progetto o nei dati locali del browser. Se il salvataggio fallisce, l’editor resta aperto. Copia il testo prima di uscire e controlla i permessi e lo spazio disponibile. Esporta prima di eliminare o sostituire il gioco o di cancellare i dati del browser. Ogni file comprende anche le note esportate in precedenza. Per la revisione invia l’ultimo TXT di ogni volume e dispositivo utilizzato. Il gioco non effettua invii automatici.

## Scene review

Review is off at every launch. On the cover, **hold the round medallion above the title for two seconds**, release and choose **Enable debug**. Choose a chapter, including the prologue or epilogue. Book I also lets you choose a scene. **Comment** pauses play and opens the editor. **Mark a spot** lets you tap the detail first. Save the comment, then use **Title → Export log**. On iPad, choose **Save to Files**. On desktop check your downloads.

Each volume has a cumulative UTF-8 text log for this project or browser. Send the latest file for each volume and device. No data leaves the device automatically. **Resume** continues your temporary review. **Disable** restores normal play. Only the comments persist across review sessions. Export before replacing your project or clearing browser data.

## Verifica tecnica / Reproducible checks

The reviewer starts from ordinary checkpoints captured during successful touch playthroughs. It stores a compact set of differences in each book, with no dependency on another book or on the user’s save files. A direct jump uses that route’s inventory and clues, which may differ from choices you made in your own game. **Resume** on first activation lets you inspect a temporary copy of your own progress.

Build with Python 3.10+ and Node.js. The browser test requires Playwright. The JavaScriptCore check requires macOS or JavaScriptCoreGTK 4.1.

```sh
python3 tools/package_beta7.py
export TRACES="$PWD/dist/traces"
mkdir -p "$TRACES"
node books/01-house-of-tides/qa/touch.js
node tools/touch-series.js
node tools/review_seeds73.js "$TRACES" dist --check
node tools/review_continuity73.js "$TRACES" dist --english
python3 tools/review_jsc73.py
python3 tools/review_web73.py
python3 tools/review_web73.py --chromium
```

The JavaScriptCore test substitutes memory adapters for the native editor and share sheet. Verify keyboard layout, rotation, saving a TXT to Files and reopening it in Swift Playgrounds separately on iPad. After changing a story, run the seeds command without `--check` to regenerate the affected checkpoints, then rebuild and retest.

[SHA-256](../tools/beta73_sha256.txt) · [Integration tests](https://github.com/popoloni/adventureof9oaths/actions/runs/52789909993) · [iPad workflow](https://github.com/popoloni/adventureof9oaths/actions/runs/52789910022)
