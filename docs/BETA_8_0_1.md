# Beta 8.0.1 · I nove giuramenti

Il branch `feature/beta8-0-1` parte dalla build 8.0 `42ccd0d`. Il [piano](PIANO_BETA_8_0_1.md) distingue le scelte di questa edizione dai passi dei romanzi. Ogni ZIP contiene un progetto Swift Playgrounds per iPad, un HTML offline per il browser e la guida bilingue. Estrai in una cartella nuova. Conserva una copia dei salvataggi e dei commenti prima di sostituire i file.

## [Seconda revisione · Prove e immagini / Second review · Screens and tests](BETA_8_0_1_REVIEW_2.md)

Nei prologhi del II, III e IV volume i fogli ereditati dai ragazzi non sono ancora disponibili. Per ogni oggetto conservato nella borsa ci sono tre azioni. Tocca prima l’oggetto e poi il punto in cui usarlo oppure trascinalo. Per confrontare rammendi, segni e tacche tocca i dettagli nel disegno.

## Percorso di lettura

Nel **Taccuino e indizi** apri **Marchi** oppure **Giuramenti** in alto. I fogli registrano soltanto ciò che è già noto nel volume. Dal II, la borsa conserva uno scomparto per le prove anche quando cambia il personaggio. Le scelte di interpretazione hanno conseguenze nel testo, senza cambiare l’esito storico. Le copie precedenti restano leggibili. Ogni gioco conosce gli avvenimenti dei romanzi precedenti e conserva localmente le decisioni della sua partita.

Per provare una scena, tieni premuto il medaglione del titolo per due secondi, rilascia e scegli **Attiva debug**. Apri il capitolo, poi la scena. Le prove sono separate dalla partita. Al titolo puoi esportare i commenti. Per le scene collegate, parti dal capitolo precedente e continua nella stessa partita.

| Libro | Dove provare | Che cosa verificare |
|---|---|---|
| I | 4–5, 8, 12, 17–18 | Confronta arco, calco e asse. Segui i tratti sotto la croce. Nella camera si vedono nove forme. La scadenza del patto dei cinque resta vuota. |
| II | Prologo, 2, 11–12, 14, 16 | Firma la tavoletta del 410 e completa i due limiti. Confronta il calco della fibbia e le quattro copie. Prova il silenzio di Fionn. Il Settimo è identificato come lezione del Vallo. |
| III | Prologo, 2, 10–11, 16–18 | Leggi le otto clausole, la chiusa e la mano successiva. Ruota l’architrave. Scegli chi giudica il termine, poi cancella le parole che scompaiono. Controlla la destinazione dei quattro fascicoli e la chiave di Runa. |
| IV | Prologo, 3, 6, 8, 13, 15–19 | Confronta i segni e le distanze senza colmare il vuoto. Cerca il righello e verifica la città. Al porto scegli fra promessa e intenzione. |
| V | Prologo, 3, 6–7, 11–12, 15, 17–18 | Trova le parole che limitano i tre impegni. Colloca le nove schede di Fionn. Distingui età del testo e della copia. Verifica la scadenza e il ricordo di Sigurd. |
| VI | 3, 5, 8, 12–13, 15, epilogo | Tocca il panno di Lifolf. Lascia intatta la cera, definisci la custodia, rispondi alla famiglia e ascolta Armod. Confronta la data sul foglio di Yue. |
| VII | 2–3, 10–14, 16–18, epilogo | Prova due cataloghi diversi. Osserva il vuoto accanto al Nono. Riformula la revoca, posa fascicolo, chiavi e fili, leggi a Lifolf e scegli quando firma Edric. Riapri il foglio in cucina. |

## English

[Historical checks on the previous build](VERIFICA_BETA_8_0_1.md)

Hold the title medallion for two seconds, release and enable debug to visit a chapter. Export comments at the title. In the journal, open **Marks** to compare forms and **Oaths** to read the promises and their different copies. The pocket below the bag recalls physical evidence. To check a decision and its later echo, play on in the same session. For the shortest review route, start with III’s prologue and VII chapters 16–18. Each project is independent.

## Riproduzione delle prove

- `python3 tools/package_beta8.py --isolate` ricostruisce anche i libri singolarmente e controlla che corrispondano alla build congiunta.
- `TRACES=/tmp/partite801 bash tools/check_beta8.sh` esercita le partite complete, l’esplorazione, i vecchi enigmi, il quaderno, i testi e le pagine aggiunte.
- `node tools/tablet8.js` misura gli spazi liberi di tocco sulle due geometrie di iPad. La prova Xcode su macOS è distinta.
- `node tools/upgrade74.js DIST_80 TRACCE_80 dist --from80` riproduce i salvataggi della build originale. I selettori fra persone e oggetti un tempo sovrapposti si chiudono quando resta un solo bersaglio. Non viene eseguita alcuna azione automatica.
- `node tools/staging801.js /tmp/partite801 dist` controlla che le pagine aggiunte si aprano prima della battuta che le segue nel racconto, che chi parla in una scena larga si veda e che un quadro dipinto per una battuta arrivi con quella battuta. Nel VI e nel VII misura anche la distanza fra le persone, comprese quelle dipinte nella stanza.
- `node tools/marks801.js dist /tmp/marchi801` e `python3 tools/marks801-web.py dist /tmp/marchi801 /tmp/tavole801` riaprono le domande illustrate in WebKit. Il secondo comando usa Playwright.

Le rifiniture grafiche comprendono un nuovo primo piano di Hrafn, tagli delle inquadrature, composizione di elementi pittorici già presenti e disegno delle incisioni. Per le parti di testo proposte dalla relazione e le forme VII e IX è opportuna una rilettura dell’autore prima del consolidamento.
