# I nove giuramenti · Beta 7.4.4 · Volumi III–VII

Questa beta estende ai cinque volumi la revisione iniziata con [L’ultimo romano](BETA744.md). Il punto di partenza è il [commit del volume II](https://github.com/popoloni/adventureof9oaths/commit/ef28ead227c93ab5964b207205a3b8760fefeb76). Il primo gioco resta alla 7.4 e il secondo alla 7.4.4. I loro archivi mantengono le stesse impronte della consegna precedente.

[Dieci schermate di gioco](docs/Anteprima_III_VII_Beta7_4_4.jpg) · [Impronte SHA-256](../tools/beta744_all_sha256.txt) · [Verifiche su GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/53006828474)

## Prova su iPad

Estrai uno ZIP per volta in File, apri il progetto `.swiftpm` in Swift Playground e premi ▶. Conserva una copia del vecchio progetto se hai partite in corso. Il browser e Swift Playground conservano i dati separatamente. Per la versione web apri il file HTML estratto in un browser con JavaScript attivo.

La revisione è spenta all’avvio. Tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Apri un capitolo, poi scegli **Commenta** o **Indica punto**. Se una battuta descrive un gesto diverso da quello visibile, registra la nota prima di proseguire. Torna al **Titolo** per esportare il registro. Le prove dei percorsi completi partono dal titolo con il debug spento.

## Che cosa controllare

Ogni volume comprende il prologo, diciotto capitoli e l’epilogo. Il conteggio delle azioni riguarda la sequenza principale per lingua. I nuovi file WebP includono anche primi piani, oggetti e fogli di immagini. Un singolo luogo può avere più stati. Le scene che tornano davvero alla Casa, al medesimo porto o davanti allo stesso seggio conservano i loro riferimenti.

| Volume | Azioni | Nuovi WebP | Stati 7.4 ricaricati | Punti consigliati per il collaudo |
| --- | ---: | ---: | ---: | --- |
| III · Il nono giuramento | 114 | 59 | 2.387 | 3, 12, 14 |
| IV · La mappa oltre il mare | 109 | 60 | 2.292 | 6, 8, 13 |
| V · Corone del mare freddo | 110 | 55 | 2.344 | 4, 5, 13 |
| VI · Il martire delle isole | 110 | 52 | 2.453 | 7, 12, 16 |
| VII · L’ultimo giuramento | 116 | 52 | 2.679 | 1, 10, 12, 14, 15, 17 |
| Totale | 559 | 278 | 12.155 | 100 episodi giocabili |

### III · Il nono giuramento

Il controllo della nave di Westray passa dalla sala della reggenza alla banchina. Il cordame sulla nave indica dove cercare i sacchi. La stanza di Haldor e il passaggio durante l’assedio hanno punti di osservazione distinti. Prova a riaprire l’inventario dopo un cambio di scena e a tornare da un indizio facoltativo. La via di fuga deve cambiare aspetto quando si libera.

### IV · La mappa oltre il mare

Il quartiere dei mercanti, i luoghi di studio e l’assemblea hanno prospettive proprie. Nel confronto delle carte i cucchiai restano riconoscibili durante il trascinamento. Prova a rilasciarne uno fuori posto, riprendilo e verifica i due punti di appoggio. Al mercato la custodia e il telo hanno corde distinte. Dopo la caduta del telo anche la visita in Esplora deve mostrarne le conseguenze.

### V · Corone del mare freddo

Il confine di Birsay si riconosce dalla pietra e dai riferimenti sulla costa. Nella sala della canzone di Yrsa la prova parte dalle corde, con gli ascoltatori in vista. Presso il cantiere, la fila davanti alla casa e lo scafo appartengono alla stessa sequenza. Il raccordo chiarisce quando i personaggi tornano alla barca. Verifica anche le diverse visite al seggio, che rappresenta lo stesso luogo.

### VI · Il martire delle isole

La partenza dalla spiaggia richiede di toccare la barca. Le razioni si controllano sul registro. Al molo Runa prende lo stilo accanto alla tavoletta e lo usa per redigere la proposta. I chiodi appartengono invece alla rimessa. Le ultime scene distinguono la cava, la trincea, il cantiere dell’abside e l’arrivo del canto da Bergen. Nei primi piani degli oggetti si sospende il movimento dei personaggi sul pavimento.

### VII · L’ultimo giuramento

La nave di Yue approda a Kirkwall accanto alla chiesa in costruzione. Nel capitolo 10 la consegna delle chiavi e la protesta al porto accompagnano le rispettive battute. Durante il salvataggio, lo stato della barca conserva passeggeri e casse. Al mulino si vedono l’ultima richiesta di Lucius, Mara con l’acqua e il mantello con il foro di brace. Sulla riva la comparsa del sesto uomo dipende dall’albero della nave. Al capitolo 17 il dettaglio dei collegamenti lascia posto a Edric quando occorre mostrargli la tavola. Nell’epilogo il ragazzo è seduto sul muretto.

## Continuità e limiti

Le azioni mantengono gli identificatori usati da inventario, diario, commenti e salvataggi. Se un salvataggio precedente contiene un menu con bersagli sovrapposti, il gioco prova a ricostruire le voci con le nuove posizioni e, quando necessario, recupera il vecchio elenco. Il controllo di migrazione verifica stati registrati durante partite di riferimento. Non copre ogni possibile cronologia personale né il trasferimento tra contenitori di app diversi.

La camminata conserva i profili di Lucius e di Shen nel VII, oltre all’opzione di movimento ridotto. Le illustrazioni di luoghi e oggetti convivono con indicatori grafici funzionali, comandi, diagrammi degli enigmi e mappe. Le verifiche automatiche individuano errori di stato, oggetti irraggiungibili e disallineamenti nei punti campionati. Per giudicare leggibilità, naturalezza delle pose e chiarezza della soluzione resta utile la prova su un iPad fisico.

## Riproduzione

Usa il ramo `feature/beta7-4-4-serie-iii-vii` con Python 3.10+ e Node.js. L’archivio estratto e il progetto generato devono produrre gli stessi file. In una directory di lavoro pulita, su Linux, esegui i comandi seguenti.

```sh
set -eu
python3 tools/package_beta7.py
games=dist/saga-beta7-4-4
(cd "$games" && sha256sum --strict -c ../../tools/beta744_all_sha256.txt && for f in *.zip; do unzip -oq "$f"; done)
export TRACES="$(mktemp -d)"
node tools/touch-series.js
node tools/review_seeds73.js "$TRACES" "$games" --check
node tools/review_continuity73.js "$TRACES" "$games" --english
node tools/frames72.js "$TRACES" "$games"
node tools/stride_saga74.js "$games"
node tools/isole744.js "$TRACES" "$games"
for test in terzo744 quarto744 quinto744 objects finale72 navigation floors6 explore6 performance; do
  node "tools/$test.js"
done
ROMANO744=1 node tools/scene_samples74.js "$TRACES" "$games" "$TRACES/checkpoints"
python3 tools/isolation.py
```

Per ripetere le migrazioni usa una seconda copia del repository al commit di partenza. Genera gli ZIP e le tracce di quel commit in directory separate. Esegui sul ramo aggiornato `node tools/upgrade74.js "$PREVIOUS_GAMES" "$PREVIOUS_TRACES" "$games" 3 4 5 6 7 --from74`. Il [workflow](../.github/workflows/serie744.yml) contiene i comandi per WebKit, Xcode e il simulatore. Le build per dispositivo sono prive di firma.

## Risultati della build distribuita

Il [collaudo della consegna](https://github.com/popoloni/adventureof9oaths/actions/runs/53006828474) ha superato i sei lavori. Le impronte dei sette archivi sono state verificate sia su Linux sia su macOS. Per i cinque volumi aggiornati, WebKit ha concluso venti partite da titolo a epilogo, con e senza prologo guidato, in italiano e inglese. I progetti sono stati compilati per iPad senza firma e avviati su iPad A16 simulato con iPadOS 26.5. Nel VII il primo campione di avvio era vuoto, il successivo ha confermato il disegno della schermata. La prova strumentata ha aperto venti episodi, ripristinato dodici passaggi e controllato sessanta fotogrammi di camminata per ciascuno dei cinque giochi. Non è stato usato un iPad fisico.

La [verifica delle migrazioni](https://github.com/popoloni/adventureof9oaths/actions/runs/53009131852/job/164134239819) ha inoltre riaperto 1.814 stati della beta 2 e 12.155 della 7.4 nei volumi III–VII. La verifica generale del ramo confronta i progetti I e II con i due progetti precedenti. Nel volume I resta [un problema distinto](https://github.com/popoloni/adventureof9oaths/actions/runs/53008160786/job/164130970087) con un vecchio salvataggio della beta 2 durante «Partenza». Il ramo verifica la migrazione dalla beta 2 per i volumi III–VII. Il controllo completo sui sette titoli rimane attivo per le pull request e per main.
