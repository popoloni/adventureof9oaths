# I nove giuramenti · Beta 7

Il ramo `feature/beta7-saga` prosegue la Beta 6 su tutti i sette volumi. Ogni gioco è indipendente, in italiano e inglese, e funziona offline. **Inizia** apre il prologo anche nei volumi II e III. Le prove della gola e della Casa si raggiungono durante l’avventura. **Capitoli** permette di rivedere le sezioni già raggiunte nella partita.

[Verifiche della serie](BETA7_TESTS.md) · [Impronte dei sette ZIP](../tools/beta7_sha256.txt) · [Beta 6](BETA6.md)

## Guida rapida

1. Prima di cambiare versione, conserva il progetto che stai usando e salva la partita in uno spazio manuale libero. Estrai ogni ZIP in una cartella separata. Il file `Inizia_qui_Start_here.txt` contiene le istruzioni nelle due lingue.
2. Su iPadOS 17 o successivo apri l’intero progetto `.swiftpm` in Swift Playgrounds, premi ▶ e ruota l’iPad in orizzontale. Su Mac o PC apri il file `.html` in un browser con JavaScript attivo. L’anteprima di File può impedire l’avvio.
3. Scegli **IT** o **EN**. Usa **Inizia** per una partita nuova oppure **Continua** per riprendere il salvataggio automatico. In **Pausa** puoi regolare l’audio, ridurre il movimento e aprire **Salvataggi** per gestire tre spazi manuali.

| Volume | Progetto iPad | Versione browser |
|---|---|---|
| I · La Casa delle Maree | `Maree.swiftpm` | `La_Casa_delle_Maree.html` |
| II · L’ultimo romano | `UltimoRomano.swiftpm` | `02_UltimoRomano.html` |
| III · Il nono giuramento | `NonoGiuramento.swiftpm` | `03_NonoGiuramento.html` |
| IV · La mappa oltre il mare | `MappaOltreIlMare.swiftpm` | `04_MappaOltreIlMare.html` |
| V · Corone del mare freddo | `CoroneDelMareFreddo.swiftpm` | `05_CoroneDelMareFreddo.html` |
| VI · Il martire delle isole | `MartireDelleIsole.swiftpm` | `06_MartireDelleIsole.html` |
| VII · L’ultimo giuramento | `UltimoGiuramento.swiftpm` | `07_UltimoGiuramento.html` |

### Muoversi, indagare e chiedere un indizio

- Tocca il terreno per camminare, un personaggio per parlare e il dialogo per proseguire. Tieni premuto per mostrare i punti interattivi. Nella borsa scegli un oggetto e tocca la destinazione oppure trascinalo.
- Nel **I** la cassa di Einar entra nella borsa. Se la lasci a terra, cercala sulla mappa. Nel taccuino scegli **Confronta** e affianca due schede.
- Dal **II al VII**, quando appare **Esplora**, puoi seguire le uscite e confrontare le osservazioni. **Alla storia** torna alla scena principale. Nel taccuino, **Piste e ricordi** raccoglie obiettivi, indizi e immagini. Durante una prova usa **Indizio** per un aiuto progressivo.
- Se un Eco suggerisce un nome, un gesto o una direzione, cerca un riscontro nel luogo o nella testimonianza di un compagno. Alcune risposte possono restare incerte.

### Movimento e lettura

In tutti i volumi apri **Pausa → Movimento** per passare a **Moto ridotto**. Il personaggio raggiunge direttamente il punto scelto e gli effetti sul fondale si fermano. Il dialogo, le pose che indicano un gesto e le prove restano disponibili. Il comando **Passo veloce** regola separatamente la velocità normale di camminata. Nella gola rimangono i riferimenti per la direzione della corrente anche senza il movimento delle foglie.

## Che cosa cambia rispetto alla Beta 6

Le sezioni seguenti anticipano situazioni di gioco. Le lettere A, B e C seguono il piano di evoluzione. Per una prima partita senza anticipazioni puoi fermarti qui.

### I · La Casa delle Maree

- **A · L’isola.** Puoi raggiungere la nicchia da direzioni diverse e verificare la provenienza della lana con il profilo dei due edifici o ruotando il rilievo di Aila. Al ritorno Runa ricorda il percorso. Gli Echi della mano, dello stipite e della lastra mostrano come cambiano la sagoma e la luce.
- **B · Il consiglio.** Sulla pianta della baia collochi Yrsa, Fionn e Aila e confronti le loro visuali. La pista dei contratti e quella del nome di Einar aprono due domande diverse a Haldor. Se confondi il mandato con il compenso, puoi ricontrollare le date. La confidenza del molo rimane privata.
- **C · Il patto.** La passerella mostra il gesto di Sigurd, il sorriso dello jarl e la caduta di Halli. Puoi studiare le impronte o ascoltare Halli e decidere quando sbarrare il varco. Sul muro affidi un dubbio ad Aila o Fionn. Il compagno scelto interviene di nuovo nella camera. I pegni sulla coperta, le scuse e la promessa sulla spiaggia hanno momenti distinti.

### II · L’ultimo romano

- **A · La gola.** Il punto di osservazione e l’orientamento del disegno cambiano la lettura del torrente. Puoi tornare dal ponte e liberare la fila. Il colpo precede il gesto di Ketil. Il modo in cui Yrsa affronta il commiato torna nel racconto.
- **B · I due fuochi.** Si confrontano la successione dei ricordi, l’inventario e la commemorazione. Puoi correggere l’ordine dei fuochi conservando i documenti consultati. Einar può rifiutare un altro contatto.
- **C · Dal cortile al pozzo.** Scegli se seguire Haldor o aiutare Runa per prima cosa. Alle stalle puoi verificare la reazione del cavallo. Alla torre contano il passo di Lucius e il tempo che Sigurd gli dedica. Solo Sigurd può rileggere l’offerta privata.

### III · Il nono giuramento

- **A · La Casa.** Il sopralluogo iniziale e il soccorso durante l’incendio condividono la pianta. Quando il fumo chiude la via bassa, le stanze e i punti di riferimento già visti orientano la ricerca.
- **B · L’ordine.** Puoi provare lo schieramento sui due presìdi. Il secondo rapporto arriva dopo la decisione. La tavoletta consente di riesaminare l’alternativa dopo l’incontro con la madre di Tovi, mantenendo l’esito storico.
- **C · Il ritorno.** La coppa e il pane scandiscono due incontri fra Yrsa e Fionn. Nel dormitorio misuri con Otryg il passaggio fra le finestre e sposti il segno del letto con Halli. Negli Echi l’acqua nei solchi e il bordo della cenere aiutano a valutare cosa sia rimasto leggibile.

### IV · La mappa oltre il mare

- **A · Il vicolo.** Yue deve distinguere cinghia e corda della tenda, riprendere la custodia e trovare il retro del deposito. Può riconoscere i cardini già osservati o seguire la luce. I colpi sul perno hanno un riscontro visivo e non richiedono un ritmo preciso.
- **B · Le fonti.** Alla mensola puoi scegliere tra contatto e misura. Le tracce del seme e della cera conducono a due ricevute. Il confronto riguarda chi ha riunito le fonti e lascia aperta la questione delle intenzioni.
- **C · La copia.** Decidi riga per riga che cosa consegnare a Shen, distinguendo misure, lacune e note private. Ogni correzione conserva le altre righe. Durante il confronto con Theodoros e Orm puoi separare la testimonianza dalla traduzione.

### V · Corone del mare freddo

- **A · Le dodici copie.** L’ordine delle visite fra famiglia, cantiere e rematori cambia la prima testimonianza. L’incendio e il ritrovamento del bastone di Halli sono separati da undici giorni. Einar raggiunge Ingrid prima di rispondere a Sigurd.
- **B · Le omissioni.** Dal canto ripetuto in cortile alla bozza di Aila e alla copia del Caithness, puoi verificare dove si perde una precisazione e distinguere una proposta dalla lettura pubblica.
- **C · Le persone esposte.** Al banco del mercante il riflesso cambia con il punto di osservazione. Nella nota di Petrus puoi provare quali dati coprire mantenendo verificabile il conto.

### VI · Il martire delle isole

- **A · Le deposizioni.** Puoi iniziare dai racconti o dalle distanze. Verifica separatamente i rifiuti di Vestar e Páll e la provenienza delle parole attribuite a Leif.
- **B · Il funerale.** Yrsa riconosce le tacche della barca, osserva le reazioni della folla e cerca Lifolf oltre la soglia. Puoi seguire la scena anche senza audio. La revisione del canto distingue le parole riferite da quelle aggiunte da Yrsa.
- **C · I testimoni.** Tre visuali sulla lancia, la cesta dopo la consegna del panno e lo stilo dello jarl mostrano i limiti delle prove. L’ingresso di Einar precede il colpo. Con Svan puoi mettere al sicuro la lama e restare accanto al cuoco.

### VII · L’ultimo giuramento

- **A · Il porto.** Le strisce di Aila si distinguono anche dalla forma. La via dei civili passa per i depositi. Il registro segue le persone sul pontile e quelle imbarcate mentre cambia la linea di carico.
- **B · Il ritaglio.** La strada è accessibile prima che arrivi la notizia. Dal capitolo 9 puoi ricostruire gli accessi al banco, confrontare i testi e poi interrogare Edric. La verifica delle copie distingue il primo invio dalle successive abbreviazioni.
- **C · L’archivio.** Le azioni al varco e all’uscita dei copisti seguono l’ordine dei soccorsi. Nei dieci legami fra manoscritti puoi correggere singole attribuzioni. Decidi come controllare le chiavi e simula la perdita di una nave dopo aver distribuito le casse.

## Riprendere una partita precedente

I dati restano locali. Riapri lo stesso progetto o lo stesso HTML nel medesimo browser. Un progetto estratto in un’altra cartella può non vedere i dati precedenti. I salvataggi del browser e di Swift Playgrounds sono separati. La conversione riguarda le partite che il gioco riesce a leggere. Conserva la versione precedente finché hai verificato la ripresa.

- I capitoli e i passi mantengono gli identificatori esistenti. Una prova già conclusa resta acquisita. Per provare un’aggiunta precedente al tuo salvataggio, crea una copia manuale e rientra da **Capitoli**.
- Nel **I**, una domanda della Beta 6 lasciata aperta sul disegno della baia o all’inizio del patto può chiudersi alla ripresa. Sei nella stessa stanza e puoi affrontare i nuovi passaggi. Nel **II** i vecchi Echi della fibbia e del focolare conservano i dettagli esaminati. Il gioco lascia indeterminate le scelte assenti nella partita originale.
- Nel **III** un salvataggio sul vecchio passaggio diretto fra dispensa e scala riparte dalla dispensa. Il diario ricostruisce solo i rapporti già ascoltati. Nel **V** e nel **VI** i dialoghi precedenti già in corso conservano la loro sequenza fino alla fine.
- Nel **VII** il registro si riallinea allo stato dell’imbarco. Una verifica lessicale iniziata nella vecchia sequenza può riprendere dal conteggio senza ripetere l’interrogatorio. Le selezioni dei vocaboli non vengono conteggiate come consegne.

## Limiti della beta

L’esplorazione libera riguarda aree e scene specifiche. Alcuni percorsi cambiano ciò che i personaggi apprendono o si dicono e poi riconducono allo stesso evento. Le sequenze illustrate combinano gli sfondi e i personaggi esistenti con nuovi disegni, pose e comandi di scena. Alcune ricostruzioni usano schemi e tavole interattive. Una simulazione dei tocchi o del browser non certifica l’esecuzione di Swift Playgrounds su un iPad fisico.

Gli Echi del I prevedono gesti guidati. Nel prologo il secondo tocco allinea la sagoma. Al capitolo 3 scegli il lato da illuminare mentre il lampo è ancora visibile. Al 12 provi le posizioni della luce con opzioni discrete. Al 18 esprimi l’attesa di Einar selezionando una delle tre formulazioni. Il diario offre confronti mirati per gli indizi previsti dal copione. Alcune schede rimangono consultive.

## Generare i pacchetti dai sorgenti

Dalla radice del progetto esegui i comandi seguenti con Python 3 e Node.js disponibili. Lo script genera i giochi, confronta il codice delle versioni web e iPad, controlla il contenuto degli archivi e scrive le impronte in `dist/saga-beta7-final/SHA256SUMS`.

```sh
python3 tools/package_beta7.py
(cd dist/saga-beta7-final && shasum -a 256 -c SHA256SUMS)
```
