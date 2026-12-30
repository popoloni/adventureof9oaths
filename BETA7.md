# I nove giuramenti · Beta 7.1 per iPad

I due volumi giocabili di questa prova sono **L’ultimo romano** e **Il nono giuramento**. Sono completi e indipendenti, in italiano e inglese. La prima fase riguarda anche la continuità negli altri libri. Le fasi 7.2–7.4 restano da realizzare.

Il ramo parte dalla [Beta 6 consegnata](https://github.com/popoloni/adventureof9oaths/commit/ab498aaa7bea08c4affc875b8c3e2c8ce2dc27c9). Il [candidato di gioco](https://github.com/popoloni/adventureof9oaths/commit/3de0c489e5f3aa22da951866e2c0b9219a601b76) corrisponde a queste [impronte SHA-256](tools/beta7_sha256.txt). Le modifiche successive ai soli test e alle note di collaudo non cambiano i due giochi.

## Come provarli

Estrai ogni archivio in una nuova cartella in File. Conserva la versione precedente. Apri il progetto completo in Swift Playgrounds su iPadOS 17 o successivo e premi ▶. In orizzontale la scena occupa più spazio. Su computer funziona anche il file HTML autonomo nella stessa cartella.

| Volume | Progetto | Accesso rapido a partita nuova | Per la partita completa |
|---|---|---|---|
| II | UltimoRomano.swiftpm | Prova la gola · 7 | Inizia dal prologo |
| III | NonoGiuramento.swiftpm | Prova la Casa · 14 | Inizia e visita la Casa al capitolo 1 |

La prova rapida avvia una partita dal capitolo indicato. Puoi proseguire fino al finale. Restano chiusi i capitoli precedenti. Se hai una partita in corso, usa Continua. Per rivedere una sequenza già raggiunta salva prima in uno spazio libero e poi scegli Capitoli. Ricomincia azzera la partita in corso. I dati del browser e quelli del progetto iPad sono separati. Un nuovo progetto può avere un archivio locale distinto.

## Cosa osservare senza leggere le soluzioni

- **Gola.** Al capitolo 7 guarda cosa può vedere Fionn. Al capitolo 8 confronta il segno con la corrente. Fai tornare Sigurd verso il ferito e prova a capire cosa blocca la fila prima che parli Ketil. Salva in quel momento, chiudi e riprendi. Al 9 prova a cambiare il gesto di Yrsa.
- **Casa.** Prova una volta con il sopralluogo del primo capitolo e una volta senza. Confronta il fumo con la via che Einar apre al 14. Prima di confermare l’ordine, osserva come cambiano le persone nei due presìdi. Conserva distinti i due rapporti nel diario.
- **All’alba.** Dopo aver parlato con la madre di Tovi, sposta le squadre sulla tavoletta. Prova a dire che cosa sai per certo e che cosa rimane una supposizione.

I test automatici verificano che i percorsi si possano completare. Per valutare la difficoltà è utile annotare il primo punto in cui hai cercato un suggerimento e quale particolare della scena ti ha fatto cambiare idea.

## Modifiche 7.0 e 7.1

| Riferimento | Risultato osservabile |
|---|---|
| F01, III–A | La pianta della Casa governa anche il soccorso. Il fumo chiude la via bassa. Dispensa, cucine, scala e uscita nord conservano le stesse connessioni. Sono validi i percorsi alternativi praticabili. |
| F02 | Nel V puoi osservare la coda prima di capirne il significato politico al capitolo 13. La lettura precede la scelta della copia. Incendio, undici giorni, Ingrid e visita a Sigurd seguono la cronologia della vicenda. |
| F03 | Nel VI la cesta appare scoperta dopo la consegna del panno, anche alla prima visita. L’ingresso di Einar e il colpo avvengono in due momenti distinti. |
| F04–F05 | Nel VII la strada resta accessibile. L’indagine sul ritaglio aspetta il capitolo 9. Il confronto lessicale precede la risposta di Edric e il conteggio segue. Alla fine dell’11 sono salite a bordo 60 persone e quattro attendono a terra. |
| F06 | La selezione degli oggetti a terra rispetta i bordi della superficie praticabile. Il deposito lascia spazio ai bauli. Alla riapertura le posizioni vengono riportate sul pavimento anche nell’archivio del I. |
| II–A | Puoi cambiare punto di osservazione o ruotare il disegno, ritirarti dal ponte, liberare la fila e vedere prima il colpo e poi l’ordine di Ketil. Yrsa può fermare le corde oppure riporre l’arpa e sistemare il coltello. Il racconto di Einar cambia con il percorso. |
| III–B | Puoi provare lo schieramento di dodici persone prima di decidere. Il secondo rapporto arriva dopo l’ordine. Il confronto sulla tavoletta di Einar si apre dopo l’incontro con la madre. L’ipotesi alternativa lascia intatti l’ordine e l’esito storico della vicenda. |

Queste scene riusano le tavole e i personaggi esistenti, con nuovi disegni di scena e controlli sovrapposti. La grafica è provvisoria. Le sequenze hanno identificatori di capitolo invariati. Una prova già superata nella Beta 6 resta superata. Una vecchia posizione sulla scorciatoia inesistente tra dispensa e scala riparte dalla dispensa. Il vecchio Eco alla tomba conserva i dettagli già osservati.

## Riproduzione

Dalla radice del progetto usa Python 3 e Node.js. La creazione dei due archivi controlla l’elenco dei file, i CRC e il contenuto estratto.

```sh
python3 tools/build.py all
python3 tools/package_beta7.py --built
(cd dist/saga-beta7 && shasum -a 256 -c ../../tools/beta7_sha256.txt)
node tools/ground7.js
node tools/continuity7.js
node tools/gorge7.js
node tools/house7.js
node tools/trials6.js
node tools/explore6.js
node tools/floors6.js
node tools/navigation.js
node tools/motion.js
node tools/objects.js
node tools/series.js
mkdir -p traces quick
TRACES="$PWD/traces" node tools/touch-series.js 2 3
PILOT_START=1 TRACES="$PWD/quick" node tools/touch-series.js 2 3
```

Per verificare le partite precedenti occorre una seconda copia locale della revisione ab498aa, con tutti i giochi già compilati in dist. Passa il percorso della sua radice a `node tools/upgrade7.js`. Il test rigioca le partite in memoria, confronta le illustrazioni e controlla l’impronta delle partite salvate. Non usa dati personali.

Con Playwright e il relativo browser WebKit installati, questi comandi generano anche le immagini di confronto. L’opzione `--engine chromium` dei due test visivi consente di ripeterli con Chromium. Gli script accettano anche `--dist` per controllare i file estratti.

```sh
python3 tools/web_routes.py traces
python3 tools/web_routes.py quick
python3 tools/expansion_web6.py --books 2 3 --engine webkit --screens frames
python3 tools/pilot_web7.py --screens rotations
```

## Verifiche sul candidato

| Verifica | Copertura |
|---|---|
| Migrazione | 3.840 stati della Beta 6 nei volumi II–VII, di cui 238 con una prova aperta. Ripresa, salvataggio e seconda riapertura. |
| Gola | 80 tocchi simulati e 122 ricaricamenti nei test dedicati, in italiano e inglese. |
| Casa | 186 tocchi simulati, 112 riprese e 24 posizioni precedenti. Con e senza sopralluogo. |
| Pavimenti | 227 scene e 3.200 percorsi nei sette libri. 276 verifiche di ripresa e deposito e 1.087 tocchi oltre il bordo della zona libera. |
| Enigmi | Nei volumi II–VII, 48 prove nelle due lingue, 290 riprese, 48 salvataggi manuali e 318 stati incoerenti respinti. |
| ZIP estratti | 56 file nel II e 67 nel III. In JavaScriptCore e Chromium, otto percorsi completi e otto dagli accessi rapidi per ciascun motore. Due lingue, con e senza guida. |
| Verifica visiva | Dieci tavole e quindici schermate di prova nei due piloti. Controllo delle zone attive, del diario e della ripresa dopo il colpo a Ketil. |

[Registro di GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/52702236703)

### Immagini di controllo

Le immagini provengono dai file HTML estratti dai due ZIP. Il test di rotazione in Chromium ha ripetuto i passaggi in entrambe le lingue su quattro dimensioni del browser con 76 tocchi e 12 ricaricamenti intermedi.

**II · Il ferito e Sigurd occupano lo stesso varco.**

![Il ferito incontra Sigurd sotto la radice](docs/beta7/gola.jpg)

**III · La scala durante l’evacuazione.**

![La squadra sulla scala e le vie chiuse nella pianta](docs/beta7/casa.jpg)

### Identità delle build

Il [controllo WebKit e ZIP](https://github.com/popoloni/adventureof9oaths/actions/runs/52702236703/job/163104180090) ha ricostruito i due archivi su Ubuntu e confrontato entrambe le impronte. Otto percorsi completi sono arrivati ai titoli di coda. La [compilazione per dispositivo](https://github.com/popoloni/adventureof9oaths/actions/runs/52702236703/job/163104180170) con Xcode 26.6 ha verificato i due progetti per iPad senza firma. Le impronte dei pacchetti estratti coincidono con quelle calcolate sul Mac di GitHub prima della compilazione.

| Pacchetto | SHA-256 del progetto calcolata con `tools/apple.py` |
|---|---|
| UltimoRomano.swiftpm | `e05992586a61dc95be12d8a5eeff1f978f3f07003988972e42b8ef0a3ee5297b` |
| NonoGiuramento.swiftpm | `b61652a3084f2b6936b364a871081a069e4efa12f2653a84cbcd8daf90c2898a` |

Il [simulatore iPad A16 con sistema 26.5](https://github.com/popoloni/adventureof9oaths/actions/runs/52702236703/job/163104180245) ha verificato l’avvio, il salvataggio automatico, la riapertura, il salvataggio manuale e le venti scene di ciascun progetto. Il controllo ha disegnato altre 19 schermate nel II e 13 nel III. In entrambe le lingue il test tocca i comandi alla radice e durante l’evacuazione, ricarica dopo ogni azione e verifica il completamento.

Il [controllo sui due progetti originali](https://github.com/popoloni/adventureof9oaths/actions/runs/52702236703/job/163104179703) ha compilato, installato e avviato anche le copie senza codice di prova. Il processo di ciascun gioco è rimasto attivo e la grafica era visibile alla prima acquisizione utile. In una precedente esecuzione del III il simulatore aveva restituito schermate uniformi prima di mostrare la copertina. Il ritardo non si è ripetuto nel controllo finale.

**Esito al 30 dicembre 2026** · Tutti e quattro i controlli GitHub Actions sono superati. Resta da valutare su iPad fisico l’esperienza in Swift Playgrounds, inclusa la leggibilità dei dettagli e la comprensione degli indizi alla prima partita.
