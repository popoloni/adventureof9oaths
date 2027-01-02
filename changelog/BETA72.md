# I nove giuramenti · Beta 7.2

Sette aggiornamenti indipendenti per iPad e browser. La revisione riguarda continuità, proporzioni e illustrazioni. I giochi iniziano dal prologo. Gli accessi diretti alle prove dei volumi II e III restano disattivati.

Seven standalone builds for iPad and desktop browsers. This revision focuses on story continuity, character scale and artwork. Every new game starts at the prologue, including Books II and III.

[Avvio e comandi / Getting started](README_8_0_1.md) · [Risultati delle prove](BETA72_TESTS.md) · [Impronte dei sette ZIP / Checksums](../tools/beta72_sha256.txt) · [GitHub Actions](https://github.com/popoloni/adventureof9oaths/pull/1/checks)

## Prima di aggiornare / Before updating

Se hai già scaricato la prima Beta 7.2, la release su GitHub aggiorna solo gli ZIP III, VI e VII per la ripresa delle partite Beta 2. Le tre vecchie domande sospese riportano il giocatore alla scena corrispondente senza assegnare una risposta.

If you already downloaded the first Beta 7.2 build, only ZIPs III, VI and VII have changed. Three retired Beta 2 prompts now return you to the corresponding scene without selecting an answer.

Conserva la cartella precedente e salva la partita in uno spazio manuale libero. Estrai il nuovo ZIP in una cartella diversa. Su iPad apri l’intero progetto `.swiftpm` in Swift Playgrounds, su computer apri l’HTML con un browser. Le chiavi di salvataggio sono invariate. Un nuovo progetto o un’altra posizione del file possono usare uno spazio di archiviazione diverso.

Keep the old folder and create a manual save first. Extract the new ZIP separately. Open the complete `.swiftpm` project in Swift Playgrounds on iPad or open the HTML file in a desktop browser. Save identifiers are unchanged. A different project or file location may have separate storage.

## Cosa osservare nei sette volumi

La tabella contiene anticipazioni. Le illustrazioni della navata e del soccorso cambiano al passaggio da un’azione all’altra. Le mappe, gli indicatori e i contrassegni degli enigmi restano elementi grafici dell’interfaccia.

| Volume | Modifiche | Prova di continuità |
| --- | --- | --- |
| I · La Casa delle Maree | Lo scrittoio rimane visibile tra i testimoni. Cambiano scala, appoggi e ombre. Rivisti anche il consiglio, la caduta di Halli, l’infermeria e la posizione dei pegni del patto. | Confronta la passerella durante la gara e dopo la riparazione. Salva al patto e riprendi davanti ai pegni. |
| II · L’ultimo romano | Gola e mappa condividono i collegamenti. Presso la tomba di Ketil cambiano le corde, la mano e il telo. Le pietre sono illustrate. | Segui una deviazione in Esplora e rifalla nella gola. Riapri la scena di Yrsa prima di coprire lo strumento. |
| III · Il nono giuramento | La cucina usa lo stesso interno nelle due viste. Due guardie e sei bambini distinti seguono Einar. Lifolf chiude la fila e resta all’interno mentre i sei escono. | Segui il gruppo sulla scala e fino all’uscita. Il rapporto sui dispersi rimane separato dal numero dei bambini accompagnati. |
| IV · La mappa oltre il mare | Il nome di Isaak emerge dall’esame della traccia. Ripuliti anche i suggerimenti che anticipavano la soluzione a Costantinopoli. | Inverti l’ordine dei primi riscontri e rileggi il diario prima della scoperta. |
| V · Corone del mare freddo | La porta e il vicolo cambiano nel riflesso. L’identità di Astrid segue l’osservazione della borsa. Per andare da Ingrid si imbocca la strada. Il controllo passa da Aila a Fionn. | Salva mentre Einar si avvicina all’uscita. Nel capitolo seguente controlla chi parla e chi può muoversi al cambio di giorno. |
| VI · Il martire delle isole | Allineati ingresso di Sigurd, colpo e cambio di prospettiva. Si possono raccogliere prima le testimonianze o le misure. Ridisegnati mantelli, ciotola, assi, strumento e folla di Birsay. | Osserva la finestra mentre la folla risponde a Yrsa. Nel capitolo 8 prova i due ordini di raccolta degli indizi. |
| VII · L’ultimo giuramento | La scelta di Edric resta al giocatore dopo i quattro riscontri. La passerella è riparata. Il carico modifica il pescaggio. Svan si ferisce prima delle cure, i copisti escono una sola volta e il Vallo crollato resta chiuso. Corrette anche le presenze al mulino. | Confronta pontile, registro ed Esplora a 60, 62 e 64 a bordo. Riapri la scena nel vicolo dopo aver messo il ragazzo al sicuro. Controlla il passaggio dal Vallo al mulino. |

## What to check in each book

| Book | Main change |
| --- | --- |
| I | Check the witnesses around the desk, the repaired bridge and the restored pledges after loading a game. |
| II | The gorge and the map use the same paths. Watch the instrument change at Ketil’s grave. |
| III | Two guards and six children move from the kitchen up the stairs. Lifolf stays behind. |
| IV | The investigation reveals Isaak’s name when the evidence is examined. Try a different order. |
| V | Find Astrid in the reflection. Take the road to Ingrid and watch the handover to Fionn. |
| VI | Gather testimony or measurements first. Watch the crowd and the silent figure at the window in Birsay. |
| VII | Name the suspect explicitly. Compare the vessel and ledger after each boarding. Follow the injury, treatment, evacuation and collapse in sequence. |

## Riprodurre le verifiche / Reproduce the checks

Esegui i comandi dalla radice del progetto. `tools/package_beta7.py` ricostruisce tutti i volumi, confronta il codice dei due formati e ricontrolla i file di ogni ZIP. Le istruzioni per i percorsi completi, i salvataggi precedenti e i simulatori sono nel [README](README_8_0_1.md#regression-tests).

```sh
python3 tools/package_beta7.py
(cd dist/saga-beta7-2 && shasum -a 256 -c ../../tools/beta72_sha256.txt)
node tools/scale72.js
node tools/narrative72.js
node tools/finale72.js
node tools/artwork72.js
```

The four dedicated suites cover desk sightlines, story order, witness selection, saves, image bounds and cargo positions. The [full regression suite](README_8_0_1.md#regression-tests) also checks individual builds, both languages, guided and unguided play, JavaScriptCore, browsers and Apple platforms. Simulator checks cannot establish how the game feels on a physical iPad.
