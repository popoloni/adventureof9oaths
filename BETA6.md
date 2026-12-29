# I nove giuramenti · Beta 6

Sette avventure autonome, ciascuna in italiano e inglese. Estrai lo ZIP del libro in una cartella nuova. Su iPadOS 17 o successivo apri il progetto completo `.swiftpm` in Swift Playgrounds e premi ▶. Su computer apri l’HTML in un browser. Le due versioni funzionano offline e mantengono i salvataggi separati. Conserva la versione precedente prima di iniziare.

[Comandi](README.md) · [Impronte SHA-256 degli ZIP](tools/beta6_sha256.txt) · [Verifiche su GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/52632724222)

## I · La cassa di Einar

Il primo percorso teneva memoria della stanza in cui Einar aveva appoggiato la cassa. Quando la trasportava, il gioco conservava un indicatore separato dalla borsa e continuava a mostrarne il disegno in scena. Ora, quando entra nella borsa, scompare dal molo. La stessa illustrazione con le assi e i rinforzi in ferro la rende riconoscibile nelle due viste.

| Al molo | Nella borsa | Nell’ala ovest |
| --- | --- | --- |
| ![Einar al porto con la cassa accanto a Fionn](docs/beta6/pier-chest.webp) | ![La cassa fra gli oggetti di Einar](docs/beta6/chest-in-bag.webp) | ![Cassa al letto e Sigurd sul pavimento](docs/beta6/west-wing-chest.webp) |
| Parla con Runa e tocca la cassa. | Se la posi, la mappa segna dove si trova. Puoi anche chiedere aiuto a Runa. | Tocca il letto o trascinaci sopra la cassa dalla borsa. |

Il baule scuro sulla destra è un mobile del dormitorio. Sigurd e Fionn sono stati riposizionati, con i piedi sul pavimento libero. La cassa consegnata rimane ai piedi del letto. Il movimento dell’acqua nelle due scene di traversata si arresta in pausa e con **Moto ridotto**.

## II–VII · Scegliere dove cercare

**Esplora** apre i percorsi disponibili nel capitolo. Tocca il terreno per spostarti, usa le uscite e consulta **Pianta**. Puoi ripercorrere una strada già aperta finché gli eventi lo consentono. Raccogli due osservazioni, mettile in relazione e verifica la deduzione. **Alla storia** torna alla scena di partenza. **Segui la pista** propone un’azione della trama quando è già possibile compierla.

Nel taccuino, **Piste e ricordi** mostra l’intenzione di chi stai guidando, le osservazioni e le immagini incontrate. Ogni seguito ha venti obiettivi in prima persona, cinque nuove tavole e quattro fondali esclusivi per l’esplorazione. Le tavole sono illustrazioni legate alle battute e si possono rivedere. Alcuni luoghi riutilizzano la stessa ambientazione in momenti diversi. I percorsi sono locali e facoltativi. Una partenza, un incendio o una variazione della marea possono chiudere una strada.

| Volume | Percorsi | Destinazioni | Incontri nuovi | Schermate di prova | Di cui Echi | Da provare |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| II · L’ultimo romano | 4 | 27 | 5 | 7 | 4 | Cambia riva nella gola e verifica la testimonianza del coltello. |
| III · Il nono giuramento | 3 | 21 | 4 | 4 | 2 | Cerca la scala dietro la dispensa. Ricorda i passaggi nel fumo. |
| IV · La mappa oltre il mare | 3 | 24 | 3 | 5 | 2 | Ascolta Orm prima o dopo l’Eco. Il confronto con Yue richiede entrambe le fonti. |
| V · Corone del mare freddo | 4 | 27 | 3 | 5 | 0 | Segui una delle copie e riconosci che cosa è scomparso nella sintesi. |
| VI · Il martire delle isole | 4 | 27 | 2 | 3 | 1 | Ricostruisci i passi e distingui ciò che Lifolf ha sentito da ciò che ha visto. |
| VII · L’ultimo giuramento | 4 | 30 | 3 | 4 | 0 | Torna al porto durante l’evacuazione e segui le trasformazioni della parola di Aila. |
| Totale dei seguiti | 22 | 156 | 20 | 28 | 9 | 120 intenzioni, 30 nuove tavole e 24 fondali. |

La colonna Echi conta le schermate di memoria giocabile dei nuovi incontri. Nel IV una è facoltativa. Il V e il VII affidano le rivelazioni al confronto delle testimonianze. I cinque Echi del volume I sono separati da questi conteggi.

| Il varco nel II | La dispensa nel III |
| --- | --- |
| ![L’agguato sotto la radice](docs/beta6/it-scene-1.webp) | ![Sigurd esamina la dispensa](docs/beta6/explore-3.webp) |
| **Birsay nel VI** | **Il porto nel VII** |
| ![La tomba e le uscite accessibili](docs/beta6/explore-6.webp) | ![Pianta di Kirkwall con i tratti percorsi](docs/beta6/it-map.webp) |

## Riprendere una partita

Riparti dal prologo se vuoi vedere anche le nuove sequenze dei capitoli superati. Riapri lo stesso progetto o lo stesso HTML nel medesimo browser per ritrovare i salvataggi. Una nuova cartella può avere un archivio separato. Per sicurezza usa uno spazio manuale libero.

- **Prima Beta 6 del I** · La cassa che Einar portava con sé entra nella borsa al caricamento.
- **Beta 5 del I** · Sono state provate 1.083 riprese su un percorso registrato. In 15 delle 40 domande rimaste aperte è necessario toccare nuovamente il personaggio o l’oggetto. La scena e i progressi si conservano.
- **Beta 2** · Sono state provate 2.630 riprese sui sette titoli. Nel I, 29 gesti o domande relativi ad azioni sostituite ripartono dalla scena. Il gioco conserva la copia quando incontra un riferimento sconosciuto.

## Riprodurre il collaudo

Usa `python3 tools/package_beta6.py` per ricostruire i sette ZIP, aprirli, verificarne i CRC e confrontare ogni file con la build. Dalla cartella `dist/saga-beta6` verifica le impronte distribuite con `shasum -a 256 -c ../../tools/beta6_sha256.txt`. Il volume I ha il suffisso Rev2 per distinguerlo dalla prima consegna della Beta 6.

Le [istruzioni di verifica](README.md#regression-tests) coprono le due lingue e i percorsi con e senza guida. I test su scene specifiche comprendono i rami che una singola partita non può attraversare insieme. Le verifiche automatiche misurano il comportamento del gioco e dei salvataggi. Difficoltà percepita e comodità del tocco richiedono anche una prova con giocatori su dispositivo fisico.

## English

Extract one archive per game. Open the complete Swift project in Swift Playgrounds on iPadOS 17 or later, or use the offline HTML on a computer. In Book I, speak to Runa and pick up the chest. Drag it from the bag to the bed or tap the bed in the west wing. The map shows where you set it down. In Books II–VII, use **Explore** to investigate local routes. **Story** returns to the current chapter. Open **Trails & memories** in the journal to review goals, observations and illustrations. Start at the prologue to see new scenes in chapters you have already passed.
