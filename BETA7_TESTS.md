# I nove giuramenti · Verbale di verifica della Beta 7

30 dicembre 2026 · [Sorgenti verificati](https://github.com/popoloni/adventureof9oaths/commit/d766a5a408f5591d4113eb391feeb9c7b1c816d2) · [GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/52719263884)

**Esito** · Tutti e quattro i job della build finale sono riusciti. I sette ZIP sono pronti per la prova su iPad.

## Avvio e compatibilità

**Inizia** apre il prologo di ciascun volume. Il titolo non espone l’accesso diretto alla gola o alla Casa. Anche inviando il vecchio comando il titolo rimane al suo posto. Il controllo è stato ripetuto a salvataggio vuoto e dopo la prima riapertura, per sette giochi e due lingue. **Continua** ripristina la partita. **Capitoli** mostra le sezioni raggiunte. Una partita avviata dai punti di prova della 7.1 resta una partita valida.

I sette progetti sono stati ricostruiti separatamente. La versione HTML e l’intero progetto iPad di ogni volume coincidono byte per byte con quelli della compilazione d’insieme. I file sono stati estratti dagli ZIP, confrontati con la build e riaperti offline. Sono stati controllati i nomi, le dimensioni, i CRC e le impronte SHA-256. I test di migrazione sono stati eseguiti su copie, senza usare o riscrivere salvataggi personali.

## Percorsi

Un percorso per combinazione di volume, lingua e guida, dal titolo al finale. Le prove più mirate caricano anche punti intermedi del capitolo per verificare errori, riaperture e scelte alternative. I controlli automatici conoscono le soluzioni.

| Ambiente | Esito | Che cosa è stato provato |
|---|---|---|
| Chromium 151.0.7922.34 | 28/28 | HTML estratti, eventi registrati, ripresa e finale in entrambe le lingue |
| JavaScriptCore | 28/28 | Motore e copione dei progetti estratti, stessi percorsi e verifica del finale |
| [WebKit 27.2](https://github.com/popoloni/adventureof9oaths/actions/runs/52719263884/job/163160616333) | 28/28 | HTML ricostruiti su GitHub Actions, guida attiva e disattiva. Verificate le sette impronte degli ZIP |
| [iOS ARM64](https://github.com/popoloni/adventureof9oaths/actions/runs/52719263884/job/163160616908) | 7/7 | Xcode 26.6, compilazione per dispositivo senza firma. I sette progetti hanno le impronte dei progetti estratti dagli ZIP |
| [iPad A16 simulato, iOS 26.5](https://github.com/popoloni/adventureof9oaths/actions/runs/52719263884/job/163160616753) | 7/7 | App di prova, 227 scene e 129 schermate aggiuntive, salvataggio automatico e manuale e ripresa |
| [iPad A16 simulato, progetti originali](https://github.com/popoloni/adventureof9oaths/actions/runs/52719263884/job/163160616924) | 7/7 | Progetti Swift compilati con Xcode, verifica delle risorse, avvio senza strumentazione e rilevamento della schermata iniziale |

Il simulatore entra nelle scene alternando italiano e inglese. I percorsi dal titolo al finale con entrambe le lingue e le due impostazioni di guida sono stati eseguiti sui tre motori, per un totale di 84 percorsi completi.

### Prove mirate per volume

La colonna dei tocchi somma quattro partite per volume. I numeri delle pagine si riferiscono alle prove interattive dei seguiti. Il primo volume usa un sistema diverso. I conteggi dei riavvii delle prove mirate sono indipendenti e non vanno sommati ai percorsi completi.

| Volume | Tocchi singoli | Pagine | Casi controllati |
|---|---:|---:|---|
| I | 5.964 | — | Due vie sull’isola, contratti, 5 Echi, scelta del confidente e patto. Per lingua, 48 stati riaperti sia da salvataggio automatico sia da spazio manuale. |
| II | 2.668 | 18 | Ponte e via diretta, ritorno dalla strettoia, orientamento, sequenza di Ketil, fuochi scambiati e rifiuto del contatto. |
| III | 2.564 | 10 | Vie nella Casa, invio di tre o dodici persone, rapporti prima e dopo l’ordine, ritorno nel dormitorio e pane. |
| IV | 2.584 | 10 | Otto percorsi a suono spento, incrociando contatto o misura con i due ordini delle fonti. 136 riprese e 88 recuperi dopo errori. |
| V | 2.656 | 12 | Ordine di visita a Ingrid e Sigurd, riga nella bozza, lettura e riflesso. 200 ricaricamenti mirati. |
| VI | 2.708 | 12 | Origine delle deposizioni, funerale, passaggio di controllo e conseguenze del colpo. 190 ricaricamenti mirati. |
| VII | 3.028 | 15 | Catena da tre lati, imbarco, domande a Edric, legami fra copie, perdita di una nave e due scelte sul segno. 296 riavvii mirati. |

### Gesti, disegno e leggibilità

- Le 28 partite a tocco singolo con movimento ridotto e audio spento coprono le due lingue a 1024 × 768 e 1366 × 1024. In totale 22.172 tocchi, 3.780 azioni e 392 accessi a Esplora. Le aree attive principali provate lasciano libero almeno un quadrato di 44 × 44 punti. È una misura calcolata sull’area utile simulata.
- Su Chromium sono state aperte in italiano e inglese 30 scene illustrate e le 77 pagine di prova dei volumi II–VII. Sono stati controllati immagini, sorgenti dei ritagli, testo nel canvas, diario ed esplorazione. Nei due volumi pilota si aggiungono 76 tocchi con cambio di formato e 12 riaperture a prova in corso.
- Per i nove Echi dei seguiti sono stati provati i sei ordini dei tre dettagli in entrambe le lingue, per 108 combinazioni. Un secondo tocco sullo stesso punto non vale come indizio nuovo. Le sole osservazioni non aggiornano la conclusione prima della conferma.
- In 46 ambienti sono state provate 276 posizioni a terra, con controllo della ripresa e degli ostacoli. Rimane utile osservare i piedi dei personaggi in rapporto a letti, casse e pedane durante una partita reale.

### Salvataggi e correzioni

- **Beta 6, volumi II–VII.** 3.840 stati importati, di cui 238 con una prova aperta. Controllati capitolo, lingua, avanzamento, riapertura e nuovo salvataggio. Nel I verificati separatamente la cassa trasportata e una domanda in sospeso. Una scelta rimasta aperta sul disegno della baia o all’inizio del patto può richiedere di riprendere la prova dalla stessa scena.
- **Beta 7.1, volumi II e III.** 100 stati generati dai progetti precedenti. Sono stati confrontati inventario, progressi, capitoli memorizzati e prove aperte. Dopo la ripresa è stata provata anche una nuova partita dal prologo.
- **Beta 7, volumi II–VII.** 130 prove completate nelle due lingue, 130 riaperture da spazio manuale, 864 caricamenti e 688 verifiche di dati incoerenti. Nel I il percorso di regressione ha riletto 1.337 salvataggi e verificato 83 scelte in sospeso.
- **Difetti risolti.** Corretto il fondale davanti alla casa di Ingrid, eliminata un’etichetta vuota sul mantello di Lucius, sincronizzati il registro e il pontile durante l’imbarco e dopo Riprova. Il riscontro sul posto segue 60, 62 e 64 persone anche alla seconda visita. I tasti Audio e Movimento ora superano i 44 punti sulla superficie più piccola.

## Come interpretare le prove

La simulazione rileva blocchi, divergenze di stato e diversi problemi di visualizzazione. La comodità del tocco, il comportamento di Swift Playgrounds su un dispositivo fisico, la qualità della recitazione e il livello di sfida per chi ignora la soluzione richiedono una partita reale. Non sono state eseguite sessioni di valutazione con nuovi giocatori. Le scene usano anche disegni sul fondale, pose e tavole interattive. L’esplorazione è locale e la vicenda conserva i suoi esiti narrativi.

Per riprodurre le verifiche si possono usare i comandi nel [README](https://github.com/popoloni/adventureof9oaths/blob/feature/beta7-saga/README.md). La [guida ai sette volumi](https://github.com/popoloni/adventureof9oaths/blob/feature/beta7-saga/BETA7.md) contiene anticipazioni.

## Impronte dei pacchetti

```text
93581065a11273c475dff41271c82eb915b680732314ddc235d70df8dd68349e  01_La_Casa_delle_Maree_Beta7.zip
c098d5f55a2d2bc01360028af1a76cddb99e86c6c3394d5d351b5ecb185651ed  02_L_Ultimo_Romano_Beta7.zip
efc87c98ef9fe65084698ceb4b8e530d792e97e3cf69619d07918105c86c9baf  03_Il_Nono_Giuramento_Beta7.zip
63f7ddfbcb8d2d53819a1873d4286c23768e36135788eafff145551818bc3107  04_La_Mappa_oltre_il_Mare_Beta7.zip
fcff0d72b388ec9367b506eecb71de16c6797d2119e645bd7687b8f4a3d92a8f  05_Corone_del_Mare_Freddo_Beta7.zip
9452988aa596cdf3c9efe730a38ad860dde8386d0533354864458a7729fdbaeb  06_Il_Martire_delle_Isole_Beta7.zip
9244ee69799eb2fd64aeb7d70f8a738f8176563097c96aaf1ef73db2d028747b  07_L_Ultimo_Giuramento_Beta7.zip
```
