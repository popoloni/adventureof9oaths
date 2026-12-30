# La Casa delle Maree · Beta 7.2

**Volume I** · [01_La_Casa_delle_Maree_Beta7_2.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.2/01_La_Casa_delle_Maree_Beta7_2.zip) · [Avvio, comandi e salvataggi / Start here](../../README.md)

Il pacchetto contiene il gioco HTML offline, il progetto completo per Swift Playgrounds su iPadOS 17 o successivo e la guida bilingue. [Novità della serie](../../BETA72.md) · [Risultati delle prove](../../BETA72_TESTS.md).

## Per chi ha già giocato

Conviene ricominciare dal prologo. Al molo parla con Runa e tocca la **cassa di Einar**. L’oggetto illustrato entra nella borsa e rimane con te mentre attraversi la Casa. Nell’ala ovest tocca il letto, seleziona la cassa e tocca il letto oppure trascinala dalla borsa al giaciglio. Se la posi in un’altra stanza, la stella sulla mappa indica dove riprenderla. Runa può farla riportare al porto. Una partita salvata con la cassa già in mano la ritrova nella borsa.

Nel dormitorio Sigurd e Fionn hanno spazio per appoggiare i piedi sul pavimento. Einar passa davanti ai bauli e al pilastro. A seconda del capitolo si aprono fino a quattordici luoghi collegati. Sul mare il giocatore sale a bordo, sceglie la rotta, osserva la deriva e decide quando imboccare il porto. Sull’isola si può tornare sui propri passi, finché la marea non cambia i passaggi disponibili. Il tempo passato a leggere non alza la marea.

Dei cinque Echi, ciascuno ha una scena propria. Apri **Taccuino → Confronta** e affianca due testimonianze. Chi ha visto un fatto può ricordarlo diversamente da chi ne ha sentito cantare la storia. Anche Fionn, quando prende la parola, dispone solo delle informazioni che può conoscere.

La ferita, il canto nella sala affollata, la morte sull’isola e il cedimento del muro hanno tavole illustrate e azioni giocabili. Le azioni e le conversazioni preparano i cinque pegni. Nella scena a due che segue il giuramento, ora conta anche chi ha chiesto scusa.

In pausa, **Movimento** attiva **Moto ridotto**. Si arriva subito a destinazione e si stabilizzano nebbia, stendardi, polvere e altri effetti. Restano le immagini decisive, gli enigmi e i dialoghi.

**Partite precedenti.** Conserva la versione precedente e salva in uno spazio manuale libero prima di estrarre il nuovo ZIP in una cartella separata. Il nuovo progetto potrebbe usare un archivio di salvataggi diverso.

## Costruzione e prove

Dalla radice del progetto esegui `python3 tools/package_beta7.py`. Il primo volume si trova in `dist/saga-beta7-2/01_La_Casa_delle_Maree_Beta7_2.zip`.

Consulta i [comandi di verifica](../../README.md#regression-tests) per riprodurre le prove sui sette giochi. Per il primo volume verifica anche il ripristino degli Echi, la prova delle maree e la disposizione dei personaggi allo scrittoio con `node tools/echoes1.js`, `node tools/tides7.js` e `node tools/scale72.js`.

## Versioni precedenti

[Guida e verifiche storiche della Beta 6](https://github.com/popoloni/adventureof9oaths/blob/697203616ff0b4145bcc09b8ad3118f4d3ec3cf9/books/01-house-of-tides/README.md) · [Beta 7](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7)
