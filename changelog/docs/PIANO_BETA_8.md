# Beta 8 · Un solo mondo per storia ed esplorazione

**Stato del piano** · Fasi 8.0–8.8 riunite nella [Beta 8.0](../BETA8.md) sul branch `feature/beta8-saga`. I segni di spunta indicano gli interventi realizzati. Le prove con lettori su iPad fisico restano aperte. Le indicazioni «Oggi» nelle schede originali descrivono il punto di partenza della 7.x. Verifica iniziale del 2 gennaio 2027 sul [codice dei sette volumi con i medaglioni](https://github.com/popoloni/adventureof9oaths/tree/7cf068f4bbb8ae53d1d15b7d5341784e37de3f69). Per il II vale la [Beta 7.5 della PR 3](https://github.com/popoloni/adventureof9oaths/pull/3), verificata sulla [revisione 1be4d98](https://github.com/popoloni/adventureof9oaths/blob/1be4d98355ee9c0598577b1940b9fe0f9bb43ebc/BETA75_II.md). Il documento contiene anticipazioni fino all’epilogo del VII.

**Da dove ripartire** · [Registro delle verifiche](#registro) e [guida ai sette ZIP](../BETA8.md). Nel II giocare dal capitolo 7 all’8 nella stessa partita. Osservare se il giocatore ritrova da solo, sotto i dardi, un passaggio visto il giorno prima. Conservare il log e il racconto del giocatore anche se arriva al funerale senza richiedere aiuto.

[Sequenza delle versioni](#sequenza) · [Regole comuni](#regole) · [8.0 Motore](#motore) · [8.1 Prototipo](#prototipo) · [8.2–8.7 Sviluppo](#sviluppo) · [Schede dei 24 percorsi](#schede) · [8.8 Volume I](#primo) · [Verifiche e consegna](#consegna)

<a id="sequenza"></a>

## Sequenza delle versioni

La numerazione 8.0–8.8 riprende la proposta iniziale. I sotto-passi sono unità di lavoro proposte per seguirla in Git. Ogni riga indica una versione verificabile. Le righe di lavoro restano aperte finché esistono solo come piano. Aggiornare questo stesso documento quando cambia il codice.

| Versione | Risultato da ottenere | Prova per passare alla fase successiva |
|---|---|---|
| 8.0 | Un unico sistema di luoghi, oggetti, indizi, decisioni e intermezzi | Un tragitto di andata e ritorno con un oggetto, una prova e un salvataggio, senza effetti sugli altri libri |
| 8.1 | II, capitoli 7–8. Fionn osserva, Einar affronta l’imboscata | Passano la ricognizione parziale, completa, taciuta e omessa. Prova di comprensione su iPad |
| 8.2 | II completo. Casa, canale, Caithness e Vallo si aggiungono al prototipo | Entrambe le lingue dal prologo all’epilogo, compresa la ripresa dalla 7.4.6 e dalla 7.5 |
| 8.3 | III. Casa abitata, assediata e ricostruita, tumuli e Dublino | Le 19 correzioni della [7.5](../BETA75_III.md) sopravvivono ai percorsi alternativi |
| 8.4 | IV. Il quartiere nel tempo e il ritorno alle Orcadi | Si ritrova il retro del deposito anche se si sono ignorati i rivetti |
| 8.5 | V. Notizie, confini, imbarco e punti di vista | Non si contano due volte la stessa persona, una voce o una vela |
| 8.6 | VI. Testimonianze, ascolto e costruzione | Il giocatore sa distinguere chi era presente da chi ha sentito raccontare |
| 8.7 | VII. Kirkwall, evacuazione, Vallo e mulino | I salvataggi conservano le persone messe in salvo, le perdite e le strade chiuse |
| 8.8 | I. Armonizzazione delle nove sequenze e collaudo della saga | Tutti i volumi restano autonomi e completabili. Il I conserva la sua libertà di movimento |

**Riferimento misurato** · Il I comprende 107 scene raggiungibili dal debug. Nei volumi II–VII i 120 ingressi di capitolo convivono con 24 aree dell’atlante. Le 167 posizioni conteggiano le diverse versioni di uno stesso luogo. Un punto può essere una finestra, un punto di vista sul ponte o una ricostruzione. Il numero di fondali da dipingere si decide dal sopralluogo sulla singola scena.

| Volume | Versione di partenza | Aree | Posizioni | Definizioni di partenza |
|---|---|---:|---:|---|
| I | 7.5.2 | 9 sequenze di riferimento | Fuori dal conteggio | [Scene e percorsi](../../books/01-house-of-tides/story/) |
| II | 7.5 | 6 | 38 | [Atlante](../../books/02-the-last-roman/explore.js) · [Percorsi](../../books/02-the-last-roman/esplora744.js) · [Viaggio](../../books/02-the-last-roman/viaggio745.js) |
| III | 7.5 | 3 | 21 | [Atlante](../../books/03-the-ninth-oath/explore.js) · [Percorsi](../../books/03-the-ninth-oath/percorsi744.js) · [Fionn](../../books/03-the-ninth-oath/fionn75.js) |
| IV | 7.4.4 | 3 | 24 | [Atlante](../../books/04-the-map-beyond-the-sea/explore.js) |
| V | 7.4.4 | 4 | 27 | [Atlante](../../books/05-crowns-of-the-cold-sea/explore.js) |
| VI | 7.4.4 | 4 | 27 | [Atlante](../../books/06-the-martyr-of-the-islands/explore.js) |
| VII | 7.4.4 | 4 | 30 | [Atlante](../../books/07-the-last-oath/explore.js) · [Chiusure](../../books/07-the-last-oath/saga7.js) |
| **II–VII** | | **24** | **167** | **38 + 21 + 24 + 27 + 27 + 30** |

<a id="regole"></a>

## Regole comuni di regia e di gioco

Il giocatore deve poter dire «Ho capito perché devo andare lì, ho riconosciuto una strada e ho deciso che cosa fare». È lecito anche seguire la vicenda in modo diretto. Il romanzo stabilisce che cosa accade, il gioco lascia spazio alla scoperta di come e perché.

1. **Muoversi nel luogo.** Tocco sulla porta, sul sentiero, sulla scala o sulla barca. Il personaggio raggiunge il varco e ricompare dal lato corretto. La mappa orienta, mostra i passaggi conosciuti, permette di tornare dove si è già stati se la via è libera. Nessun salto oltre un ostacolo o attraverso un intermezzo.
2. **Una sola rappresentazione del mondo.** Eliminare «Esplora», «Alla storia» e «Segui la pista» nell’area convertita. Conservare una pianta facoltativa. Una serratura aperta, un attore spostato e un oggetto raccolto restano tali da ogni accesso. Sostituire il pannello delle prove con un gesto in scena quando ripete la stessa azione. Tenere un primo piano se aiuta a leggere, ruotare o confrontare un dettaglio.
3. **Oggetti, conoscenze e persone.** La borsa contiene ciò che il protagonista può portare. Una pedina entra in tasca, un argano rimane sul molo, una voce resta nel diario. Per un oggetto ingombrante mostrare presa, trasporto e posa. Indicare il possessore effettivo e aggiornare insieme disegno, punto attivo e borsa. Lasciare la borsa accessibile in ogni luogo giocabile. Durante una battuta sospendere i gesti incompatibili.
4. **Il diario aiuta a ragionare.** Ogni osservazione riporta autore, luogo, momento e fonte. Distinguere vista diretta, testimonianza, ipotesi ed Eco. Due riscontri permettono un confronto sul posto oppure dal diario. Riaprire una nota può riportare alla fonte raggiungibile. Evitare sia il registro da compilare obbligatoriamente sia la soluzione anticipata. Chi ricorda già il dettaglio può agire direttamente.
5. **Capacità dei protagonisti.** Fionn segue persone, provenienza e rimbalzo delle voci. Einar legge il terreno e separa l’Eco dal presente. Aila confronta misure, testi e obblighi. Yrsa ascolta il pubblico e riconosce omissioni, Sigurd dispone persone e valuta il rischio. Leif riconosce il lavoro materiale, Yue collega dettagli costruttivi e percorsi. A ciascuno dare un verbo motivato in quel momento. Il punto di vista cambia con il racconto. Una confidenza privata arriva a un altro personaggio solo se qualcuno la comunica.
6. **Conseguenze locali.** Una ricognizione può far riconoscere una scorciatoia, abbreviare un confronto, cambiare una battuta o evitare un’esposizione. Non cambiare chi muore, chi è responsabile, il destinatario di un patto o il finale. Un errore mostra un fatto utile e lascia almeno una via di recupero. Nessuna morte casuale, attesa a tempo reale o raccolta di oggetti per riempire la borsa.
7. **Ritmo.** Prima di un momento forte consentire di prepararsi. Al gesto decisivo prendere la regia, nascondere le deviazioni e mantenere accessibili pausa, sottotitoli e revisione. Dopo l’ultima battuta restituire il controllo con luogo, obiettivo e persone leggibili. Un salto applica una volta sola quanto già avvenuto e si ferma alla prima scelta irrisolta. Non richiedere un altro tocco per confermare un’emozione.
8. **Leggibilità.** Un fondale diverso per un luogo diverso. Per lo stesso sito conservare i riferimenti e cambiare luce, danni, oggetti e presenze con l’ora e la vicenda. Illustrare le azioni cruciali nello stile della saga. Nessun simbolo generico al posto di un oggetto. Ingrandire il dettaglio se il suo punto di tocco naturale è insufficiente. Mantenere i sette [medaglioni originali](../SIMBOLI.md), l’accesso al debug, le proporzioni, i piedi a terra e le andature individuali.

<a id="motore"></a>

## 8.0 · Preparare il motore senza cambiare la storia

Oggi [30-explore.js](../../engine/episodes/30-explore.js) mantiene un percorso laterale in `S.explore6.paths`. Un’osservazione aggiorna la visita e gli indizi locali. Il seguito può richiamare un’azione della storia già disponibile. Nel II [bag74.js](../../books/02-the-last-roman/bag74.js) riapre la borsa tornando alla storia. Esistono già scorciatoie, stanze variabili e osservazioni persistenti. Conservare questi risultati durante la sostituzione del pannello.

- [x] **8.0.1 · Congelare il riferimento.** Costruire e conservare i sette ZIP, gli identificatori di salvataggio, i percorsi guidati e liberi IT/EN, le tavole e i log esportati. Dal gioco compilato censire per ogni sito anche le modifiche successive a `explore.js`. Annotare condizioni di apertura, autore, oggetti e passi di trama. Produrre una tabella di corrispondenza per i 167 punti.
- [x] **8.0.2 · Definire i luoghi.** Separare identità stabile del luogo, stato temporale, punto di ingresso e inquadratura. Ogni uscita ha destinazione, ritorno, eventuale impedimento visibile e condizione di riapertura. Classificare i siti come ambiente percorribile, dettaglio, ricostruzione o momento sotto regia. Provare due ingressi e un’uscita bloccata nello stesso ambiente.
- [x] **8.0.3 · Unificare l’azione.** Fare arrivare tocco, trascinamento, incontro e scelta alla medesima regola in [10-story.js](../../engine/episodes/10-story.js). Prima verificare posizione, oggetto e conoscenza. Poi raggiungere il bersaglio e applicare l’effetto una volta. Disegnare da quello stato in [20-stage.js](../../engine/episodes/20-stage.js) e misurare il piano di cammino in [21-floor.js](../../engine/episodes/21-floor.js). Il secondo tocco descrive ciò che è cambiato.
- [x] **8.0.4 · Borsa e diario.** Definire per ciascun oggetto chi lo possiede e dove può essere posato, prestato, consumato o recuperato. Introdurre osservazioni private e riferite, fonte e confronto. Riaprire la borsa e il diario senza perdere luogo, selezione o direzione. Verificare che un compagno non conosca una nota mai condivisa.
- [x] **8.0.5 · Regia e ritorno.** Per ciascuna sequenza stabilire evento iniziale, inquadrature, personaggi, ultima azione irreversibile e primo fotogramma giocabile. Integrare [cronaca](../../engine/episodes/29-chronicle.js) e [prove](../../engine/episodes/32-trials.js). Provare lettura intera, salto e ripresa alla singola battuta. Un Eco conserva un contesto e un ritorno propri.
- [x] **8.0.6 · Compatibilità.** Conservare gli identificatori di capitolo, azione e archivio. Mappare coppia area e indice verso luogo e fase. Trasferire visite, osservazioni e autore solo quando esistono. Un vecchio `solved` conserva la deduzione senza eseguire azioni narrative. Riprendere un vecchio pannello nella posizione valida più vicina e spiegare eventuali porte già chiuse. Conservare una copia del salvataggio originale prima della conversione.
- [x] **8.0.7 · Debug e strumenti.** Aggiornare [ripresa](../../engine/00-runtime.js), [revisione](../../engine/review/review73.js) e [registro](../../engine/review/diary73.js). Aggiungere luogo, fase, provenienza, obiettivo, autore dell’indizio, oggetto selezionato e identificatore dell’ultimo gesto ai commenti. Separare i progressi di prova. Il debug resta spento al lancio. Rigenerare gli ingressi da partite concluse, senza fabbricare oggetti o segnali di avanzamento.
- [x] **8.0.8 · Confronto.** Abilitare il nuovo comportamento per singola area in sviluppo. Una sola versione è giocabile per area. Verificare con i percorsi di controllo che gli altri libri e i capitoli ancora da convertire conservino i loro eventi. Quando l’ultimo percorso è migrato, togliere la vecchia interfaccia mantenendo il lettore dei salvataggi.

**Esito minimo** · Dal tavolo alla porta e ritorno, una prova osservata, una pedina raccolta e un salvataggio a metà cammino. L’oggetto esiste una volta sola. Interazione e ripresa funzionano sia con tocco sia con trascinamento, con guida disattivata e senza aprire una modalità parallela.

<a id="prototipo"></a>

## 8.1 · Una strada, due sguardi

**Perché cominciare qui.** Il II ha già sei posizioni in [`gola`](../../books/02-the-last-roman/viaggio745.js) e altre sei in [`fuga`](../../books/02-the-last-roman/yrsa745.js). Cinque sono gli stessi luoghi. La prima sera Fionn può perdere tempo. All’alba Einar deve portare un ferito fuori tiro. Lo stesso bivio acquista un significato diverso senza bisogno di un secondo enigma astratto.

| Passo | Cosa costruire | Evidenza da raccogliere |
|---|---|---|
| 8.1.1 | Separare il racconto di Egil a colazione dalla quinta sosta. Toccare la pedina d’osso che il mercante spinge accanto alla scacchiera, `c07s0`. La sera passare al banco della stalla. Dal banco si vedono tazza, braci e uscita. | Chi non ha letto il libro sa dire chi gli ha dato la pedina e perché vuole appartarsi. |
| 8.1.2 | Usare la pedina sul banco, svitare la base e leggere il rotolino, `c07s1–2`. Permettere di allontanarsi e tornare. La pedina aperta resta sul banco. Richiusa, torna a Fionn. | Solo Fionn riconosce la firma di Niall e la richiesta della rotta di Sigurd. Verificare anche la porta `c07x0` al secondo tocco. Ricaricare prima e dopo l’apertura. Una sola pedina, un solo messaggio. Nessuno dei due compare in due posti. |
| 8.1.3 | Dalla stalla arrivare al bivio. Lasciare liberi ponte, croce e ansa. Al ritorno, rami e rive hanno lo stesso orientamento. Il passaggio sotto la radice si può scorgere dal basso. | Fare un giro in ciascun senso. Il diario sa chi ha visto la croce e da quale lato. Nessun dardo il giorno prima. |
| 8.1.4 | Rientrare alla stalla. Nelle braci bruciare soltanto il foglietto, `c07s3`. Prima del raccordo all’alba offrire a Fionn l’occasione di riferire il tratto di strada osservato, in parte, per intero o per nulla. | Separare il fatto privato della firma di Niall dai riferimenti sul terreno. La partenza resta possibile se non si è mai lasciata la stalla. L’oste ha visto uomini armati a sudovest. Svan e Ketil cambiano strada anche senza sopralluogo. |
| 8.1.5 | Con Einar partire dalla quercia. Mostrare tre dardi sul lato rivolto al ponte e Fionn che fascia il ferito al riparo. Ketil indica monte, `c08s0`. Riutilizzare i profili della sera, con luce e pericolo mutati. | Einar vede Fionn esitare davanti ai tre tagli sulla guaina di un aggressore. Solo Fionn li associa alla pedina. Se gli è stato descritto, Einar riconosce il bivio. Altrimenti giudica dagli impatti e dalle foglie. Il messaggio privato non appare tra le sue conoscenze. |
| 8.1.6 | Confrontare pietra e corrente, `c08s1–2`. Nell’Eco l’acqua è a destra, nel presente è a sinistra. Lasciare la deduzione al giocatore. Far arretrare il gruppo al riparo se si tenta il ponte. Offrire un riscontro visivo equivalente senza suono o movimento. | Il ponte rivela la direzione del tiro. Non sottrae oggetti, non uccide e non azzera il confronto. Camminare fino alla radice non conclude il soccorso. |
| 8.1.7 | Al varco c’è posto per uno. Predisporre chi aiuta dal lato opposto, assicurare il passaggio e far transitare il ferito, `c08s3`. Il gruppo segue con ordine leggibile. | Tentare il passaggio troppo presto, correggersi e riprendere a metà. Il ferito passa una volta. All’uscita chiudere il ritorno alla gola. |
| 8.1.8 | Conservare la decisione di Einar rivolta a Yrsa, `c08s4`, le tavole di Ketil e il funerale. Lasciare «Nessun canto» alla fine delle esequie. | In lettura completa e con salto la scelta rimane del giocatore. Niente atlante su Ketil. Nessuna seconda arpa al focolare del 9. |
| 8.1.9 | Consegnare un solo ZIP del II dopo prove su WebKit e iPad simulato. Fare osservare su iPad reale un giocatore con guida spenta e uno con guida attiva, preferibilmente senza spiegazioni preliminari. | Raccogliere log e salvataggi nei punti di esitazione. Se il giocatore cerca «Alla storia» o segue il segnale senza saper spiegare il rischio, ridisegnare la scena prima di estendere il sistema. |

### Come mantenere le rivelazioni del II nella sequenza giusta

La 7.5 mantiene le sei aree e le 38 posizioni. Le differenze che incidono sul prototipo riguardano il punto di vista e la regia. Applicare questi vincoli anche al caricamento da un capitolo successivo, alla guida, al diario e alla versione inglese.

1. **8.0.1 e 8.0.4 · Conoscenza.** Registrare chi ha osservato un fatto, quale parte ha raccontato a chi e in quale momento. La mappa può ricordare al giocatore un luogo già visto. La voce del protagonista, gli obiettivi e le piste firmate devono considerare solo quanto ha appreso. Conservare le 23 note, le 80 risposte aggiunte, il secondo e il terzo tocco. Lucius appare tra i volti dal 10.
2. **8.1.6 · La croce.** Oggi `earlier(3)` in [pilot7.js](../../books/02-the-last-roman/pilot7.js) controlla la visita di Fionn. In entrambi i rami sostituirlo con la comunicazione specifica della croce a Einar. In `c08s1` eliminare «Ieri ne ho vista una» in IT ed EN. Einar la riconosce dal racconto, oppure la scopre sul posto. Parlare soltanto del ponte lascia aperta la seconda possibilità.
3. **8.1.8 · Dietro la casa.** In `c08s4` conservare nell’ordine scontro, mano alzata di Ketil e Svan che trattiene Yrsa. Chiudere la tavola all’indice 5. Agli indici 6–10 passare alla notte dietro la casa. Einar vede la mano chiudersi sulla pedina e sente «Un debito di gioco». Quando rientra, solo Fionn confronta i tagli. Il mandante rimane ignoto. La guaina può aver cambiato mano.
4. **8.1.8 · Alba e funerale.** In `c09s0`, pagina 0, Yrsa tocca la terra e l’arpa è a terra accanto a lei. Eseguire «Nessun canto» una volta. Pagina 1, il giorno dopo al Vallo, il tocco sulla pietra attiva soltanto l’Eco. Salvare la pagina e l’esito oltre all’identificativo della scena.

### Matrice minima del prototipo

| Partita | Fionn | Cosa cambia per Einar | Verifica negativa |
|---|---|---|---|
| A | Nessun sopralluogo | Ricostruisce da tronco, pietra e foglie | Il passaggio non richiede un indizio inaccessibile del 7 |
| B | Vede il ponte e lo racconta | Riconosce il ponte e valuta la sua esposizione | Non conosce già il varco |
| C | Vede tutto e tace | Il giocatore può ricordare la strada. Einar la verifica sulla scena | Einar non cita una confidenza mai ricevuta |
| D | Descrive anche la croce | Propone il riparo un passaggio prima. Restano da verificare il tiro e la sicurezza del ferito | Nessuna soluzione automatica, nessuna rivelazione di Niall |
| E | Salvataggio 7.4.6 o 7.5 in `gola` o `fuga` | Ritrova il punto pertinente con le osservazioni precedenti | Visitato non implica riferito. Nessuna duplicazione del foglietto |
| F | Ripresa intorno all’ultima riga originale di `c04s3` e `c08s4` | Ritrova le righe aggiunte dalla 7.5 | Nessuna scelta ripetuta o scena serale proiettata sulla tavola di Ketil |
| G | Ripresa prima, durante e dopo l’arpa, poi al focolare | Conserva esito e pagina anche saltando il dialogo | Non si salta né si ripete la prova |
| H | Ripresa prima e dopo `c14s4`, poi al pozzo nel 16 | Cambiare punto di vista e confrontare diario, registro, guida e risposte | Nessuna confidenza a Einar o conoscenza futura tornando indietro in debug |

Domande da porre dopo la prova, senza suggerire la risposta. «Perché hai lasciato la stalla?», «Come hai capito che il ponte era pericoloso?», «Che cosa sapeva Einar di ciò che avevi visto con Fionn?», «Chi doveva trovarsi dall’altra parte della radice?». Registrare il primo tentativo e l’eventuale aiuto richiesto.

<a id="sviluppo"></a>

## 8.2–8.7 · Ordine dei lavori per volume

Ogni sotto-passo comprende testo IT/EN, attori, tavole, punti attivi, cambi di stato, salvataggi e test della scheda corrispondente. Partire da un ambiente che si possa già attraversare in entrambi i sensi. Prima di dipingere un secondo fondale verificare se si è cambiato luogo, ora o soltanto punto di vista.

### 8.2 · Completare il II

- [x] **8.2.1** Collegare molo, cortile e stalle. Percorrere l’arrivo del messo e l’indagine senza confondere le due giornate.
- [x] **8.2.2** Integrare cappella, ago, fodera e rimessa. Mostrare sulla superficie di lavoro dove finiscono i sassolini. Conservare il prologo romano e il primo enigma sotterraneo. Verificare che ogni oggetto richiesto sia riconoscibile prima dell’istruzione.
- [x] **8.2.3** Sostituire le cinque posizioni del secondo canale con osservazioni sullo stesso tratto di mare. Provare partenza diretta e lettura autonoma della corrente.
- [x] **8.2.4** Rendere il carro di Caithness una piccola indagine tra fattoria e strada. Collegare costo, decisione di Aila e soccorso. Riattraversare i capitoli 7–8 con il salvataggio ottenuto dal 6.
- [x] **8.2.5** Vallo, capitoli 9–11. Scoprire il percorso dell’acqua prima di cambiare fisicamente il deflusso. Distinguere il luogo dell’Eco, l’archivio e la grata.
- [x] **8.2.6** Vallo, capitoli 12–15. Consentire confronti tra reperti, rapporti e testimoni al banco. Annotare sulla carta cosa è osservato e cosa è una lettura incerta.
- [x] **8.2.7** Vallo, capitoli 16–18. Rendere percorribile la salita con Lucius, proteggere il colloquio privato e verificare deposito, uscita ed epilogo. Controllare la zoppia anche dopo una ripresa.
- [x] **8.2.8** Collaudo del II completo in entrambe le lingue con e senza guida. Includere il caricamento delle decisioni in sospeso e la ripresa al funerale. Produrre lo ZIP del II e annotare i problemi di orientamento residui.

**Controlli di continuità specifici della 7.5 del II**

- **8.2.1–2 · casa** · L’occhiata di Fionn a morto, busta e fibbia in `c02s0` e la domanda di Aila sul sacco già pronto in `c04s3` devono insospettire senza spiegare. In rimessa due sassi grigi e uno rosso conservano identità dalla borsa alla ricostruzione. Svan lascia visibile quello del Vallo. Al 4 è sera, Runa entra sulla propria battuta.
- **8.2.3–4 · canale e Caithness** · Al timone si vedono le maniche di Einar, anche se Svan ha scelto la rotta. Nella casa di Muirenn farla vedere mentre parla, poi mostrare la lettera di Astrid aperta sul tavolo.
- **8.2.5 · Vallo 9–11** · Distinguere tomba, focolare e cortile. Cerchio di sassi attorno alla cenere, tavoletta e coltello appoggiati, lucerna posata. Nel 10 riprodurre la striscia di testo. Dopo cena, pioggia leggera e secchio sotto la grondaia. Nel pieno dell’allagamento Sigurd passa le casse dalla scala. Conservare la scelta del giocatore nel dialogo con Mara su dove inviare Edwin, `c11s5`. La sola visita alla grata non cambia il deflusso.
- **8.2.6 · Vallo 12–15** · L’ultimo avvistamento di Astrid viva a sud del Vallo non ne conferma il destino. Sul leggio un solo sigillo tondo di Haldor. Restano ignoti data e destinatario dell’ordine. Dopo la lite nel 13 la pioggia è cessata, le pietre del pozzo sono bagnate. Mara posa un solo panno al pozzo, accanto al secchio, da prendere in `c13s3` e usare su Einar in `c13s4`. Nel 14 ricostruire i rapporti con ciottoli **sulla panca dietro casa**, in privato fra Aila e Fionn, separatamente dal leggio. Fionn parla del messaggio e di Cormac in `c14s3`. Mostra la pedina in `c14s4` e la conserva. Solo allora Aila ha accesso alla variante riservata della nota 7.3. Nella nota 14.5 solo loro leggono «undici, forse dodici». Gli altri sanno che i due hanno parlato. La guaina può aver cambiato mano. Nel 15 il coltello è una copia e l’Eco resta una lettura incerta.
- **8.2.7 · Vallo 16–18** · Sigurd racconta la prova della fibbia. Sulla sommità del Vallo rifiuta l’offerta di Lucius di portarne il nome. Al pozzo di sera, `c16s4`, Einar apprende solo che ha rifiutato qualcosa. Il colloquio privato compare in una sola riga del registro. Nel 17 la moneta esce dal borsello di Fionn, Lucius è visibile quando parla e York rimane un’ipotesi. Nel 18 mantenere l’alba sulla torre e il deposito della terza copia. In epilogo il porto di partenza è privo di cupole e Santa Sofia di minareti.

Usare come riferimento della 7.5 `node tools/romano75.js`, `TRACES=dist/traces node tools/touch-series.js 2` e `node tools/partite75.js dist/traces`. Acquisire le tracce prima della conversione. Adattare ai nuovi percorsi i controlli basati sulle coordinate, mantenendo le asserzioni su conoscenze, didascalie, risposte e riprese. In `tools/upgrade74.js` esiste `--from746`. Aggiungere una sorgente esplicita `--from75` per confrontare la build proposta con i salvataggi reali della 7.5.

In inglese verificare la coerenza di *Custodian*, *bolt*, *scabbard*, *religious house* e *jetty* in tavole, azioni, note e dialoghi.

### 8.3 · III, conoscere la Casa prima di perderla

- [x] **8.3.1** Capitoli 1–8. Casa quotidiana, percorsi verso le cucine e il cancello, libertà di osservare prima dell’urgenza. Salvaguardare la sacca, il nastro e la distinzione tra Niall e Lucius.
- [x] **8.3.2** Capitoli 9–10. Carta di Astrid e sopralluogo nei tumuli. Conservare le due deduzioni diverse della 7.5. Separare ciò che appare sulla carta da ciò che si tocca sull’isola.
- [x] **8.3.3** Capitoli 11–13. Dare continuità ad archivio e camera dello jarl. A Dublino seguire la circolazione di una notizia attraverso persone e luoghi. La fasciatura resta al braccio di Fionn.
- [x] **8.3.4** Capitoli 14–15. Riutilizzare i percorsi imparati, cambiando concretamente il passaggio per fumo e ingombri. Si guida il gruppo nella Casa. La pianta può ricordare il percorso senza riproporre la soluzione su una seconda griglia.
- [x] **8.3.5** Capitoli 16–18 ed epilogo. Mostrare le conseguenze negli stessi ambienti. Provare evacuazione con e senza sopralluogo precedente, poi ricostruzione e congedo. Consegnare III.

### 8.4 · IV, riconoscere una città che cambia

- [x] **8.4.1** Preparare la geografia comune del quartiere. Contrassegnare le soglie degli interni distinti. Preservare il prologo e la scala di Lin Yue e Shen.
- [x] **8.4.2** Collegare calco, misure e confronti all’arco. Verificare i percorsi alternativi fino alla Camera. Proteggere il viaggio dell’11.
- [x] **8.4.3** Riaprire il quartiere nel tempo di Yue. Far funzionare la pista dei rivetti e quella della luce anche separatamente. Dopo il cambio di stagione eliminare gli accessi anacronistici.
- [x] **8.4.4** Passare alle Orcadi. Fare spazio alla madre di Tovi attraverso il movimento del gruppo. Provare il ritorno senza aver scoperto ogni dettaglio di Costantinopoli. Consegnare IV.

### 8.5 · V, distinguere persone, voci e numeri

- [x] **8.5.1** Definire chi ha udito una notizia e chi la ripete. Conservare separatamente il testo ascoltato, quello cambiato e le inferenze del personaggio.
- [x] **8.5.2** Capitolo 4. Costruire il sopralluogo ai pascoli. Percorrere la sorgente dai due lati prima e dopo il patto.
- [x] **8.5.3** Capitoli 5–16. Inseguire le parole della strofa e le persone in coda. Proteggere la scena di Astrid. Verificare le uscite dopo l’incendio.
- [x] **8.5.4** Capitoli 17–18. Contare a bordo, verificare sul ruolo, ritornare alla passerella e vedere l’ordine eseguito. Separare i conteggi dalla validità delle copie.
- [x] **8.5.5** Epilogo. Rendere leggibili le sovrapposizioni delle vele da prua e da poppa. Ripetere l’osservazione invertendo l’ordine. Consegnare V.

### 8.6 · VI, distinguere una voce da una testimonianza

- [x] **8.6.1** Disporre Egilsay, i due accessi alla sala e il telo. Conservare chi è effettivamente presente nel soccorso.
- [x] **8.6.2** Costruire la casa sorvegliata con oggetti e rumori locali. Restituire il controllo soltanto fuori dalla sequenza della morte di Leif.
- [x] **8.6.3** Ricostruire le deposizioni con Einar. Consentire il confronto delle distanze con le fonti. Separare la ricostruzione dalla possibilità fisica di tornare sul posto.
- [x] **8.6.4** Distinguere interno ed esterno a Birsay. Far ascoltare Lifolf prima della correzione della strofa. Rendere accessibile il respiro anche con audio spento.
- [x] **8.6.5** Collegare conti, trasporto e lavoro materiale a Kirkwall. Mostrare il tragitto per la cava. Riaprire il piazzale dopo la processione senza cancellarne le conseguenze. Consegnare VI.

### 8.7 · VII, far contare ciò che resta

- [x] **8.7.1** Visitare Kirkwall prima della crisi. Sbloccare il confronto delle varianti soltanto quando il ritaglio è disponibile.
- [x] **8.7.2** Usare gli stessi riferimenti durante l’evacuazione. Unificare corde, elenco dei civili, carico e scarico. Proteggere l’azione di Svan nel vicolo.
- [x] **8.7.3** Nel Vallo far leggere l’uscita con mano, pietra, aria e luce. Dopo il crollo, verificare che neppure mappa e caricamento riaprano la via. Conservare le andature di Lucius e Shen.
- [x] **8.7.4** Al mulino riconciliare casse e registro. Rendere comprensibile la pagina rimasta bianca. I capitoli 15–19 mantengono le loro pause e la conclusione al muretto. Consegnare VII.

<a id="schede"></a>

## Schede operative delle 24 aree

I riferimenti come `c07s3` identificano azioni del copione. I capitoli e i vincoli di accesso descrivono la base 7.x. Gli interventi e le prove descrivono il risultato atteso. In caso di differenza tra la prima definizione e il gioco compilato, verificare gli adattamenti successivi e il log della partita.

### II · L’ultimo romano

Sei aree, 38 posizioni nell’atlante. `gola` e `fuga` condividono cinque luoghi, con osservatori e rischi diversi. Il prologo di Lucius resta una scena continua. La borsa del II conserva già la selezione, ma riporta alla storia. Il passaggio da eliminare è quel ritorno obbligato.

#### `casa` · Le vie della Casa · 1 dopo `c01s3`, poi 2–4 · 6 posizioni

- **Tracciato** · Molo, Cortile, Stalle, Rimessa, Accanto alla cappella, Porta di servizio.
- **Intervento** · Dal molo raggiungere il cortile, osservare il guanto e verificare i segni sulle redini alle stalle. Dal 2, avvicinarsi da sinistra per liberare la porta di servizio. Raggiungere Runa e raccogliere l’ago accanto alla cappella. Usarlo direttamente sulla fodera. In rimessa lasciare i sassolini sul banco e spostarsi al pavimento per completare il Vallo.
- **Proteggere** · L’arrivo del messo precede ogni esame del corpo. Conservare il congedo del 4.
- **Verifica** · Provare stalle e cortile nei due ordini. Nel primo capitolo nessun corpo anticipato. Ricaricando fra `c02s2` e `c02s3`, ago unico e fodera raggiungibile.

#### `canale` · Il secondo canale · 5 fra `c05s2` e `c05s3` · 5 posizioni

- **Tracciato** · Le prue, Il passaggio, Le alghe, Il vecchio, Da Svan.
- **Intervento** · Riunire le cinque osservazioni sul molo. Scorrere dalle prue al passaggio, guardare la fascia di alghe, ascoltare il vecchio se serve, indicare il varco a Svan. Toccare la nave a strisce per imbarcarsi. Lasciare la scelta della rotta a Svan se si riparte subito.
- **Proteggere** · Lezione al timone, sbarco e ritorno in mare. Mantenere il salto di giorni prima della raffica.
- **Verifica** · Confrontare partenza immediata e deduzione autonoma. Si arriva allo stesso ponte, ma solo nel secondo caso Einar può dire di aver trovato il varco.

#### `caithness` · Il carro di Caithness · 6 · 6 posizioni

- **Tracciato** · Fattoria, Strada, Amministratore, Muro caduto, Il carro, Casa di Muirenn.
- **Intervento** · Aila può esaminare le tacche alla fattoria o chiedere conto delle giornate all’amministratore. Il muro e il mozzo chiariscono le condizioni di lavoro. Prendere l’argento alla cintura, pagare l’uomo e seguire il carro fino a Muirenn. La stecca si tiene sul posto.
- **Proteggere** · Conservare la contestazione dell’autorità di Aila dopo il pagamento e l’abbraccio dopo la cura.
- **Verifica** · Leggere il conto prima o dopo la fattoria. Nessuna osservazione cancella il debito. Da un salvataggio dopo `c06s2` si raggiunge la stecca senza pagare di nuovo.

#### `gola` · Il sentiero della croce · 7 · 6 posizioni

- **Tracciato** · Stalla, Bivio, Ponte alto, Pietra incisa, Ansa, Radice.
- **Intervento** · Fionn può uscire dalla stalla e osservare bivio, ponte, croce, ansa e radice. Tornando alla locanda trova il tavolo nello stato lasciato. Alla stalla apre la pedina sul banco e brucia nelle braci solo il foglietto. Le osservazioni utili possono essere riferite a Einar.
- **Proteggere** · Fionn tiene la pedina, brucia soltanto il foglietto e non risponde a Niall. La ricognizione non deve anticipare l’agguato.
- **Verifica** · Con e senza ricognizione, `c07s3` consuma soltanto il foglietto. Alla ripresa la pedina resta in borsa. Nessuna azione `c08*` eseguibile nel 7.

#### `fuga` · Einar · Sotto tiro · 8 prima di `c08s3` · 6 posizioni

- **Tracciato** · Quercia, Bivio, Ponte alto, Pietra incisa, Ansa, Radice.
- **Intervento** · Mostrare dalla quercia il lato colpito dai dardi. Al bivio confrontare croce e corrente, risalire al coperto fino all’ansa e aiutare il ferito al varco. Il ponte si valuta dal riparo. Chi ha saltato la ricognizione può dedurre tutto da qui.
- **Proteggere** · Dal passaggio del ferito all’addio di Ketil la regia prende il controllo. «Nessun canto» chiude il funerale.
- **Verifica** · Provare il ponte, tornare al bivio e correggersi senza azzerare l’aiuto al ferito. Dopo il varco nessun ritorno alla gola. Al focolare del 9 nessuna arpa.

#### `vallo` · Il forte segue l’acqua · 9, 10 dopo `c10s0`, 11–18 · 9 posizioni

- **Tracciato** · Rovine, Angolo sepolto, Canale, Focolare, Cortile, Grata nord, Pozzo, Archivio, Torre.
- **Intervento** · Nel 9 seguire i rivoli tra rovine e canale, incidere sulla cera, scavare all’angolo. Nel 10–11 spostare il secchio e seguire la piena dall’archivio alla grata. Nel 12–15 verificare le copie e l’unico sigillo di Haldor sul leggio, usare il panno di Mara al pozzo e ricostruire i rapporti in privato sulla panca. Nel 16–18 aprire torre e pozzo al momento giusto, tornare al cortile e nascondere la copia nella cassa.
- **Proteggere** · L’Eco del focolare, la scelta su Edwin nel dialogo con Mara e il colloquio privato di Sigurd ed Einar al pozzo devono restare distinti.
- **Verifica** · Nel 9 nessun accesso all’archivio oltre i blocchi. Vedere la grata non invia Edwin. Dopo `c11s5` il deflusso persiste. Torre inaccessibile fino al 16. L’involto depositato in `c18s3` non resta in borsa.

### III · Il nono giuramento

Tre aree, 21 posizioni. Le trasformazioni della Casa seguono il tempo del racconto. Carta, viaggio e sopralluogo devono rendere sempre riconoscibile dove si trova il personaggio.

#### `casa` · La Casa e le sue uscite · 1–8, 11–12, 14–18 · 9 posizioni

- **Tracciato** · Porto, Cortile, Cancello nord, Sala, Dispensa, Cucine, Archivio, Porta bassa, Scala.
- **Intervento** · Nei capitoli 1–8 far imparare i percorsi attraverso azioni ordinarie. Dalla sala passare in dispensa, osservare il lembo mosso dall’aria, trovare cucine e scala. Confrontare questi passaggi con la pianta incompleta dell’ala occidentale. Nei capitoli 11–12 collegare archivio e colloquio con Haldor. Nel 14 usare la leva sul battente. Nel 15 guidare i sei bambini con Lifolf dalle cucine alla scala e al cancello nord. Nel 16–18 mostrare i danni e misurare la nuova costruzione.
- **Proteggere** · Proteggere il saluto di Fionn a Yrsa, la visita a Haldor, l’attacco dalla baia, l’ordine di Sigurd e la notizia delle perdite.
- **Verifica** · Percorrere la stessa via prima, durante e dopo l’assedio. La porta aperta nel 14 può diventare impraticabile nel fumo. Bloccare la scorciatoia sotto la tettoia. Un sopralluogo non completa `c15s3` e i sei bambini non si sommano automaticamente agli undici dispersi.

#### `tumuli` · I due tumuli · 9 dopo `c09s3` e 10 · 6 posizioni

- **Tracciato** · Sbarco di Svan, Crocevia, Foce, Crinale, Calcare, Nicchia.
- **Intervento** · Nel 9 mantenere la carta di Astrid sul leggio. Una volta scelto il calcare, segnare l’incrocio dei tre sentieri. Nel 10 partire dallo sbarco di Svan. Dal crocevia controllare foce o crinale, seguire l’acqua nel calcare, raggiungere la nicchia e misurare le sequenze con la corda.
- **Proteggere** · Mantenere il saluto di Sigurd prima della traversata e la scoperta delle tavolette nella camera.
- **Verifica** · Nessun accesso fisico alla nicchia nel 9. Nel 10 chi ha già individuato il calcare può procedere senza ripetere il cifrario. Dalla foce si torna al crocevia senza perdere misure.

#### `dublino` · Dublino · sotto copertura · 13 · 6 posizioni

- **Tracciato** · Banchina, Mercato, Deposito vele, Magazzino, Retro, Banco dei cambi.
- **Intervento** · Con Fionn osservare il cappuccio al deposito vele e il gesto delle dita sul retro. Mettere alla prova Torlak con la falsa notizia su Birsay. Riconoscere il ritorno della voce al mercato, confrontare ricevute e registro, prendere la lista nel magazzino e portarla alla banchina.
- **Proteggere** · Il taglio, la fasciatura e il ritorno alle Orcadi precedono le parole di Yrsa. Il segno di Cormac non equivale ad averlo visto.
- **Verifica** · Tentare di rivelare la rotta di Svan e correggersi. La falsa voce non torna prima di `c13s2`. Dopo `c13s3`, lista unica e benda visibile anche durante il cammino. L’imbarco avviene sulla nave.

### IV · La mappa oltre il mare

Tre aree, 24 posizioni di esplorazione. Il quartiere ricompare in due momenti. Al capitolo 11 Aila e Sigurd sono in viaggio. Il calendario delle decisioni accompagna la traversata senza aprire un percorso di ritorno in città.

#### `arco` · Costantinopoli · il quartiere · capitoli 3–10

- **Tracciato** · Banchina, Magazzini, Arco, Mercato, Cortile, Archivio, Vicolo, Deposito, Porta bassa. Oggi la posizione dell’Archivio vale anche per Camera, Sala delle carte e Banco dei pesi nei capitoli 7, 8 e 9. Dare a questi interni ingressi distinti e lasciarli riconoscibili al ritorno.
- **Intervento** · Consentire a Einar di verificare i due Stephanos prima o dopo aver osservato la pietra. Usare il carbone sul disegno del muro e aggiungere al calco il luogo e la traccia del riuso (`c03s0`, `c03s2–4`). Distinguere il nome del locatore dall’identità dell’ospite. Far riconoscere a Yue il chiodo anomalo nella Camera prima di usare la lama di Svan. I tre rivetti del Deposito restano una scoperta facoltativa.
- **Regia e verifica** · Lasciare intatto l’Eco della mensola (`c07s1`). Provare i due ordini, uscire col carbone in borsa e rientrare. Un solo calco, nessuna attribuzione certa ad Astrid. Controllare che la visita al Deposito sia ricordata al capitolo 13.

#### `retro` · Dopo la partenza · capitoli 12–18

- **Tracciato** · Banchina, Prestatori, Arco, Mercato, Casa di Shen, Archivio, Vicolo, Deposito, Porta bassa. Riutilizzare l’orientamento appreso in città. Il banco chiude d’inverno e riapre in primavera.
- **Intervento** · Al mercato Yue libera il polso, abbatte il telo tirando la corda con due nodi e recupera la custodia. Il carro chiude il vicolo. Riconoscere i rivetti già visti oppure osservare la luce sotto la porta deve condurre fisicamente al retro. Estrarre il martelletto dalla custodia e dare tre colpi sul perno (`c13s0–5`). Non ripetere la prova in una seconda finestra. Dopo `c18s4` conservare il quartiere solo nel diario.
- **Regia e verifica** · Dalla risposta oltre la porta al passaggio della lama di Einar, nessuna interruzione. Provare entrambe le piste, salvare dopo il secondo colpo, riprendere dal terzo. Un colpo sul legno deve far sentire la differenza e permettere un altro tentativo.

#### `thing` · Ritorno alle Orcadi · epilogo «Il nuovo jarl» (`c19`)

- **Tracciato** · Molo, Casa, Panche, Thing, Armatori, Varchi.
- **Intervento** · Dalle panche vedere la madre di Tovi in piedi. Dal campo capire chi le copre la visuale. Dopo il cenno di Aila, spostarsi tra la corda e l’ultima panca e fare largo nel gruppo (`c19s1–3`). La disposizione della folla cambia stabilmente.
- **Regia e verifica** · La donna decide di avanzare e formula lei stessa la domanda. Raggiungere il varco partendo da ciascun lato, anche con le panche affollate. Al ritorno nessuno richiude il passaggio e la domanda non si ripete.

### V · Corone del mare freddo

Quattro aree, 27 posizioni. Le stesse strade cambiano con ciò che i personaggi possono sapere in quel momento.

#### `voci` · Le vie delle notizie · capitoli 1–3 e 5–16

- **Tracciato** · Molo, Magazzino, Casa di Halla, Mercato, Cortile, Archivio, Vicolo, Casa di Leif, Cantiere. Al capitolo 16 distinguere il Consiglio dall’Archivio.
- **Intervento** · Far confrontare le tacche dei sacchi con la farina rimasta a Halla. Dopo il canto di Yrsa, seguire la strofa nel cortile e annotare col carbone le parole perdute (`c05s2–4`). Lasciare osservare il ritorno in coda fin dall’inizio. Solo al capitolo 13 Sigurd può collegare la porta sul retro al padre del bambino con la febbre, entrando dal vicolo o dal cantiere. Usare la tavoletta senza registrare nomi (`c13s0–3`). Dopo la lettura delle copie, il fuoco blocca il Magazzino. Resta il percorso dal Mercato verso il Cortile e poi, al momento previsto, la strada per Ingrid.
- **Regia e verifica** · Dal riconoscimento nel vetro all’abbraccio con Astrid (`c09s1–3`) sospendere le deviazioni. Una visita precoce non rivela il bambino né attribuisce consensi a Leif. Verificare che dopo l’incendio si possa proseguire e che la copia del Caithness arrivi a Fionn solo dopo il salto temporale di `c16s3`.

#### `birsay` · I pascoli di Birsay · capitolo 4

- **Tracciato** · Arni, Confine, Thorstein, Canale, Sorgente, Muro.
- **Intervento** · Lasciare a Sigurd la scelta del primo testimone. Conservare separatamente gli otto passi di Arni e i dodici di Thorstein. Seguire le impronte delle due mandrie lungo il canale fino all’acqua. Riportare ad Aila l’accesso condiviso. Dopo il patto tornare al varco del muro per distinguere le due piste fresche da quelle iniziali (`c04s0–5`).
- **Regia e verifica** · Conservare lo stacco di quattro giorni e il peso della decisione sulla quota della barca. Invertire i testimoni, visitare la fonte per prima e ricaricare il patto. La media di dieci passi non prova il confine e le nuove tracce compaiono solo dopo `c04s4`.

#### `flotta` · Prima della partenza · capitoli 17–18

- **Tracciato** · Consiglio, Banco dei ruoli, Segnali, Prima nave, Passerelle, Seconda nave.
- **Intervento** · Confrontare sulla passerella i 26 iscritti con i 28 imbarcati. Dopo l’ordine di Sigurd mostrare a terra i due ragazzi con i sacchi e alle vele due uomini già iscritti. Confrontare la copia di Torfi e l’accordo firmato sul banco del cantiere per controllare la clausola aggiunta (`c18s0–4`). Distinguere il conto degli uomini da quello delle navi.
- **Regia e verifica** · Preservare la decisione sulle tre navi e la partenza all’alba. Provare il percorso interno se il capitano chiede il ruolo. Riaprire prima e dopo l’ordine, verificare 28 e poi 26 a bordo. La copia non autorizza automaticamente la riserva.

#### `mare` · In rotta per Egilsay · epilogo «Otto navi» (`c19`)

- **Tracciato** · Prua, Albero, Poppa, Cassa, Timone, Bandiere. Rendere questi punti parti dello stesso ponte.
- **Intervento** · Far muovere Leif lungo la fiancata. La sovrapposizione delle vele al promontorio cambia con il punto di osservazione. Il giocatore confronta i cinque scafi visibili da prua con gli otto distinguibili da poppa e porta le bandiere ad Arni (`c19s1–4`). Usare barche illustrate e mantenere la sacca di Lifolf alla Cassa.
- **Regia e verifica** · Lasciare uniti la risposta della nave laterale, i movimenti dalla nave di Sigurd e la scelta della rotta (`c19s5`). Ripetere il tragitto in senso inverso. Il conteggio cambia con la visuale, gli scafi non si sommano per visita e la segnalazione parte una volta sola.

### VI · Il martire delle isole

Quattro aree e 27 punti di osservazione. Il prologo, il viaggio del capitolo 14 e l’epilogo restano fuori dall’atlante. Le distanze appartengono alla ricostruzione di Einar. Non dimostrano la durata di un tragitto o la provenienza di una voce.

#### `egilsay` · Egilsay · due strade alla sala

- **Oggi** · Capitoli 1, 2, 3 dopo `c03s2`, 5, 7 e 8. Approdo, Fonte, Siepe, Piazzale, Sala lunga, Casa sorvegliata, Chiesa, Cucina e Retro. I richiami `c03s0` e `c03s1` precedono l’apertura dell’area nel capitolo 3.
- **Intervento** · Nei capitoli 1–2 far conoscere il passaggio dalla Fonte e quello dal Piazzale camminando verso la Sala lunga. Nel 3 aprire subito il tratto verso Hrafn, usare il telo della cesta di Lifolf e lasciare la cesta scoperta. Nel 5 far osservare l’imposta, nel 7 ascoltare dalla cucina. Nell’8 usare quei luoghi come ricostruzione esplicitamente attribuita alle deposizioni. Accostare le versioni di Vestar e Páll prima o dopo le misure di `c08s3`.
- **Proteggere** · Dall’uso del telo fino alla morte di Hrafn nessuna deviazione o richiesta di compilare il registro.
- **Verifica** · Riprendere dopo il soccorso. Il telo non ricompare. Le misure dalla soglia danno 47 passi alla cucina, 79 alla sala e 132 alla chiesa. In entrambi gli ordini di indagine si conserva il rifiuto di Vestar e si attribuisce a Páll la parola «vivo» riferita da Vestar.

#### `custodia` · Dentro la casa sorvegliata

- **Oggi** · Capitoli 4 e 6. Finestra, Stanza, Soglia, Tavolo, Sgabello e Parete.
- **Intervento** · Rendere i sei punti parti della stessa stanza. Leif raccoglie il coltello sul tavolo, gira lo sgabello, rifà il piolo e lo inserisce nel giunto. Avvicinandosi a parete o soglia avverte la presenza degli uomini. Al ritorno, nell’alba del 6, quella conoscenza permette di gridare direttamente dalla stanza con `c06s2`.
- **Proteggere** · Dopo lo sguardo a Tomas, `c06s4` conserva la sequenza continua di ingresso di Einar, colpo e ultime parole di Leif.
- **Verifica** · Nel 6 lo sgabello è riparato e non genera un altro piolo. Il grido tiene gli uomini fuori. Riprendere dopo il colpo conserva il punto di vista corretto e non ripete l’azione.

#### `birsay` · Birsay · chi ascolta da fuori

- **Oggi** · Capitoli 9–11. Recinto, Navata, Davanzale, Finestra, Tomba e Sentiero.
- **Intervento** · Far riconoscere a Yrsa la tavola della barca per posare l’arpa. Dopo `c09s3` lasciare che raggiunga Lifolf dal recinto, guidata dal respiro udibile presso il davanzale. Solo dopo averlo ascoltato può correggere la strofa. Nel 10 orientare Einar dalla porta a sud e dal mare a ovest. Nell’11 mostrare le offerte che obbligano a passare dal recinto.
- **Proteggere** · Tenere uniti il canto, la reazione della folla e il confronto con Einar. Alla tomba preservare l’Eco e il ritorno al presente attraverso il respiro.
- **Verifica** · Prima della fine delle esequie non si può uscire né ottenere la testimonianza. Al rientro la folla non ricomincia a cantare. È possibile raggiungere la tomba anche col passaggio diretto chiuso.

#### `cantiere` · Kirkwall · il cantiere

- **Oggi** · Capitoli 12–13 e 15–18. Consiglio, Deposito, Rimessa, Chiatte, Argano e Piazzale.
- **Intervento** · Seguire il trasporto della pietra. Nel 12 Runa soppesa il sacco, nel 13 Aila confronta razioni e trasporti con il costo dei materiali. Nel 15 verificare al consiglio l’autorizzazione di Vestar, nel 16 controllare in rimessa il fasciame della barca di Leif. Nel 17 la cima bagnata all’argano suggerisce di bagnare i cunei già inseriti nella fenditura in cava. Separare cava e cantiere con un raccordo di viaggio. Nel 18 aprire il tragitto dalla rimessa quando passa la processione.
- **Proteggere** · Sigurd ripiega il discorso e parla di Leif. Solo dopo Arnald prende il foglio e Tomas conserva entrambe le versioni.
- **Verifica** · Confrontare prima le chiatte oppure il deposito produce lo stesso conto senza doppie spese. Nel 17 il secchio agisce sui cunei. Nel 18 il collegamento fra argano e piazzale è chiuso ma si arriva alla pietra dalla rimessa.

### VII · L’ultimo giuramento

Quattro aree e 30 punti di osservazione. Le prime due condividono la geografia di Kirkwall in due momenti diversi. Dal capitolo 15 all’epilogo mantenere il ritmo dei ritorni, della concordanza e del muretto con il ragazzo.

#### `porto` · Kirkwall · prima della crisi

- **Oggi** · Dal prologo al capitolo 10. Cattedrale, Mercato, Via di Finstown, Archivio, Molo, Catena, Depositi, Pontile e Vicolo. La pista del ritaglio si apre solo nel 9.
- **Intervento** · Aprire soltanto gli spostamenti plausibili per quel capitolo. Imparare il cambio dei cavalli sulla strada e osservare la marea dal molo. Conservare le osservazioni nel diario con l’autore. Nel 9 staccare il ritaglio dalla porta del mercato e confrontare i due tempi. Nel 10 portare la variante al banco di Aila per cercare «consolidato» nelle copie.
- **Proteggere** · Il confronto con Edric e la ricostruzione di Fionn delle cinque versioni restano consecutivi dopo `c10s3`.
- **Verifica** · Chi ha esplorato prima del 9 non vede il ritaglio in anticipo. Chi arriva direttamente al 9 può ancora verificare entrambe le vie. Il vantaggio del cavaliere apre una pista senza provare chi ha inviato il testo.

#### `evacuazione` · Kirkwall · la via dei civili

- **Oggi** · Capitoli 11–12 fino alla consegna del ragazzo in `c12s5`. Sala, Mercato, Via di Finstown, Camere, Molo, Catena, Depositi, Pontile e Vicolo.
- **Intervento** · Aila deve poter toccare le strisce, segnare gli arrivi, fissare la corda attraverso i depositi e guidare la fila fino al pontile. Mostrare la catena bloccata. Passare a Svan conservando l’elenco. Imbarcare sulla terza barca agendo su casse, passeggeri e linea di carico dello stesso scafo.
- **Proteggere** · Nel vicolo restano uniti l’affidamento del ragazzo a Einar, lo scudo impigliato, il gesto di Svan e l’arrivo di Runa. Nessun ritorno al molo dopo la consegna.
- **Verifica** · Riprendere con 60 a bordo e quattro a terra, poi a metà carico. Due casse a terra e gli ultimi quattro imbarcati portano il totale a 64, identico su tavola, diario e pontile.

#### `vallo` · Il Vallo · la via nella pietra

- **Oggi** · Capitolo 13 fino al crollo nella prova `c13s4`. Cortile, Porta sud, Sala delle casse, Parete, Angolo e Stanza bassa.
- **Intervento** · Posare la cassa IV libera le mani. Il fumo chiude la scorciatoia. Seguire la pietra a sinistra dal cortile, riconoscere all’angolo la corrente d’aria e spingere la porta verso l’interno. Rendere leggibili i segni anche senza audio e con movimento ridotto.
- **Proteggere** · Conservare il gesto di Shen, la ferita di Lucius e l’ordine di uscita. Entrambi mantengono la zoppia. Prima far uscire i due copisti, poi bloccare il rientro. Il crollo chiude la via anche uscendo dalla prova.
- **Verifica** · Salvare all’angolo e dopo il crollo. Solo nel primo caso si può proseguire verso la stanza bassa. Dopo l’ordine di Lucius non è possibile tornare a prendere le undici casse.

#### `mulino` · Il mulino · ciò che resta

- **Oggi** · Capitolo 14. Strada, Casa del mugnaio, Casse salve, Macina, Lista e Tavolo.
- **Intervento** · Dalla casa mostrare la strada chiusa. Usare la macina come riferimento visivo e sonoro del luogo. Lasciare che Einar confronti al tavolo le marcature delle casse con l’elenco, iniziando da una delle due fonti. Conservare la perdita del quaderno di Aelfric. Portare ad Astrid il registro aperto dopo XVII.
- **Proteggere** · La proposta di Lucius XVIII, il rifiuto di Einar e la risposta di Lin Yue sulla concordanza mantengono il loro ordine. Dopo le ultime parole di Lucius non è più possibile parlargli. Lasciare spazio al mantello ripiegato.
- **Verifica** · Il numero di una cassa non incrementa il totale. Entrambi i percorsi danno nove casse salve e undici perdute. La riga vuota consente di motivare l’assenza con testimoni, senza dichiarare già attiva la nuova custodia.

<a id="primo"></a>

## 8.8 · Tornare alla Casa delle Maree

Il I è il riferimento di movimento già dalla 8.0. Si interviene sul suo codice per ultimo. Usare [la rete della Casa](../../books/01-house-of-tides/story/25-house.js), [le vie di mare](../../books/01-house-of-tides/story/31-sea.js), [l’isola](../../books/01-house-of-tides/story/32-island.js) e [il patto](../../books/01-house-of-tides/story/33-pact.js) per verificare gli adattamenti ai volumi successivi. Non convertire le 107 scene in 107 stanze nuove.

| Passo e sequenza | Intervento circoscritto | Momento da conservare e prova |
|---|---|---|
| 8.8.1 · Prologo, sbarco e Casa, 0–2 | Mantenere il percorso guidato facoltativo. Dallo sbarco far riconoscere sala, dormitorio e passaggi usando soglie e visuali comuni. La cassa segue Einar fino alla posa. | Non interrompere la visione nel tumulo. Tornare dalla cena e controllare che nessun attore presente sia indicato altrove sulla pianta. |
| 8.8.2 · Indagine domestica, 3–5 | Rendere riconoscibili le relazioni fra candela, stipite, lampo, misura e reperti. Lasciare un’alternativa a chi torna tardi a esaminare la luce sotto la porta. | Il confronto sugli Echi rispetta ciò che Einar sa di Astrid in quel momento. Verificare che un secondo tocco non ricominci l’incontro e che la misura resti disponibile nel 18. |
| 8.8.3 · Prova delle maree, 6 | Usare prua, costa e corrente come riferimenti. Lasciare scegliere battigia o cornice alta. Far riconoscere al ritorno la fenditura osservata dall’alto. | Conservare la perdita di visibilità, il rischio contro la parete e l’accoglienza al porto. Confrontare i due giri e il rientro diretto. Tutti i piedi restano sulle assi. |
| 8.8.4 · Esplorazione sociale e cantiere, 7–10 | Collegare le parole udite a panche e stalle. Permettere campi o muro verso la cappella. Al cantiere far capire con i ribattini cosa è più antico dell’asse. Ritrovare il ragionamento nel diario. | Nessuna deviazione fra il canto di Yrsa e la risposta della folla. Provare entrambi i sentieri, non mostrare Leif in due luoghi e non anticipare il segno sulla barca. |
| 8.8.5 · Preparare la spedizione, 11 | Reti, costa e rimessa permettono di verificare dotazione, vento e partecipazione. Ogni compagno conserva una ragione personale per partire. Riunire il gruppo al molo e imbarcarsi toccando la barca. | Salvare dopo ciascuna visita. L’accordo a tornare insieme e la partenza avvengono una volta sola. |
| 8.8.6 · Isola, 12 | Conservare più ordini fra conca, muro, cappella, riparo e gradoni. I segni locali riportano alla soglia anche senza usare la mappa. Legare la nicchia al filo azzurro e al mantello con la stessa informazione in IT/EN. | Proteggere la soglia e il ritorno dall’Eco. Provare un giro dalla spiaggia e uno dall’alto. Nessun doppio gancio. |
| 8.8.7 · Cala e attacco, 13 | Nella burrasca permettere di individuare la cima di prua, la via d’uscita e il canale mentre c’è tempo per agire. Chiudere le deviazioni all’inizio dello scontro. | Tenere unite ferita, colpo di Sigurd e silenzio. Rispettare spada, mano ancora stretta e volti visibili della 7.5.2. Dopo un caricamento il pensiero sul morto non copre l’indizio di Aila. |
| 8.8.8 · Ritorno e giuramento, 14–17 | Consentire di ritrovare Sigurd attraverso le testimonianze o la strada già nota. Collegare le deposizioni al luogo da cui ciascuno poteva vedere. Far confluire sul muro una cosa che ciascuno dei cinque decide di affidare agli altri. | Il lutto e il giuramento rimangono scene continue. Nessuna raccolta di cinque gettoni. Coperta, pane e lanterna compaiono solo al patto. Dopo la posa, l’involto resta sul davanzale. |
| 8.8.9 · Indagine finale ed epilogo, 18–19 | Richiamare la misura del corridoio se già ottenuta. Altrimenti Aila può verificarla sul posto. Guidare dalla giunzione alla leva e dalla lucerna ai nove segni. | Mantenere il crollo, l’Eco, il nome di Lucius e lo stacco su Fionn. Verificare le lettere visibili all’ingresso, la luce libera, la coppia seduta e l’ultima lettera. |
| 8.8.10 · Armonizzazione | Uniformare solo comandi, confronti del diario, mappa e accessibilità che hanno funzionato nei piloti. Documentare ciò che resta specifico di ciascun libro. | Ripetere i test della [7.5.2](../BETA752.md) e confrontare lo stesso itinerario prima e dopo. Nessun passaggio aggiuntivo obbligato per raggiungere un luogo già aperto. |

### Il patto come prova narrativa

Prima di tornare sul muro verificare nella scena o nel diario cosa ciascuno mette in gioco. Mantenere i cinque pegni e le varianti di [15-patto.js](../../books/01-house-of-tides/story/15-patto.js). I gesti nascono dalle esperienze già vissute. Evitare una nuova raccolta di oggetti.

| Personaggio | Esperienza che prepara il gesto | Come verificarne il peso |
|---|---|---|
| Einar | Il filo del mantello e il rischio fatto correre agli altri | Posa il sasso piatto della baia raccolto nella nebbia, dopo gli altri quattro pegni |
| Aila | La ricostruzione delle posizioni e ciò che i testimoni non potevano vedere | Con il carbone lascia spazio fra le righe se vale `v9Gap`, altrimenti corregge «incendio» |
| Fionn | La fiducia conquistata o rimasta in sospeso | Con `v10Respect` porge il dado a Einar, altrimenti copre una faccia col pollice |
| Yrsa | Lo scarto fra ciò che è accaduto e la storia che la folla ripete | Depone la spilla della madre. Lasciare possibile il silenzio |
| Sigurd | Il gesto compiuto sull’isola e la reazione di suo padre | Apre la mano sulla moneta data dal padre a otto anni. Un ritorno sul muro non gli fa rivivere la confessione |

<a id="consegna"></a>

## Collaudo, consegna e ripartenza

### Procedura da ripetere per ogni area

1. **Rileggere.** Annotare capitolo e passo, voce narrante, obiettivo privato, fatto del romanzo da preservare, gesto attuale ed eventuale discrepanza. Citare l’edizione e la pagina soltanto se verificate. Se il testo è nuovo o adattato, registrarlo esplicitamente.
2. **Disegnare il percorso.** Elencare ingressi, uscite e ritorni prima, durante e dopo l’evento. Contrassegnare gli oggetti da portare, quelli fissi e le conoscenze. Indicare quale osservazione facoltativa modifica il seguito e come si recupera l’informazione in sua assenza.
3. **Giocare con la grafica provvisoria in sviluppo.** Verificare la logica in entrambi gli ordini. Ogni posizione raggiungibile deve avere una via praticabile verso l’obiettivo o una conclusione esplicita. Un errore deve restituire un’informazione verificabile. Nessun segnaposto nel pacchetto da provare.
4. **Rifinire la regia.** Confrontare fotogramma, testo, bersaglio e punto d’arrivo. Registrare un’immagine prima, durante e dopo l’azione irreversibile. Verificare rientro nel luogo, occlusioni, mani, appoggio, ombre e orientamento. Per una nave toccare lo scafo o la passerella, per una prova la parte visibile dell’oggetto.
5. **Provare in IT/EN.** Guida accesa e spenta, mouse e tocco, tap e trascinamento, testo letto e saltato, movimento normale e ridotto, audio spento, schermo piccolo e grande. Usare anche una partenza da zero senza debug. Verificare che la variante inglese contenga gli stessi indizi.
6. **Interrompere e riprendere.** Uscire durante il cammino, prima della presa, con oggetto selezionato, nel confronto, al cambio di voce e prima e dopo una chiusura. Verificare autosalvataggio e tre slot. Provare il passaggio da una vera partita della versione precedente. Nessuna prova basata sul solo cambio del numero di versione.
7. **Far provare.** Raccogliere log con scena e punto preciso, tempo del primo gesto utile, tocchi sul bersaglio senza risposta, richieste d’aiuto, ritorni involontari e ragione dichiarata della scelta. Separare un inciampo di interfaccia da una deduzione difficile ma comprensibile. Rivedere i casi in cui il giocatore supera la prova senza sapere perché.
8. **Registrare.** Committare il contenuto e le verifiche nello stesso ramo. Aggiornare questo piano con la prova effettiva, conservare il riferimento al commit e distinguere simulatore da dispositivo fisico.

### Controlli automatici da mantenere ed estendere

| Oggetto | Punti di partenza | Cosa aggiungere nella beta 8 |
|---|---|---|
| Raggiungibilità | [Esplora](../../tools/explore6.js) · [Percorsi](../../tools/touch-series.js) · [I](../../books/01-house-of-tides/qa/touch.js) | Cercare percorsi senza azioni successivamente possibili, verificare gli ordini invertiti e il caso senza deviazioni. Conservare le regole del vecchio atlante sulle aree ancora attive. |
| Stato e ripresa | [Migrazioni](../../tools/upgrade74.js) · [Avvii debug](../../tools/review_seeds73.js) · [Commenti](../../tools/review_continuity73.js) | Confrontare oggetto, proprietario, conoscenza, interlocutore, apertura delle uscite e battuta. Una ripresa non crea una seconda copia né ripete un addio. |
| Regia e figure | [Fotogrammi](../../tools/frames72.js) · [Pose](../../tools/performance.js) · [Scala](../../tools/scale72.js) · [Passo iPad](../../tools/pace_ipad74.js) | Controllare i bersagli dopo ogni cambio di posa e le dimensioni in profondità. Verificare l’andatura di Lucius e di Shen nel VII. Confrontare il tempo di attraversamento anche a fotogrammi irregolari. |
| Interazione | [Tablet](../../tools/tablet7.js) · [Percorsi WebKit](../../tools/web_routes.py) · [Note](../../tools/review_web73.py) · [Medaglioni](../../tools/cover_web.py) | Provare almeno 1024 × 768 e 1366 × 1024. Controllare rotazione, tastiera delle note su dispositivo reale, assenza di chiamate esterne, salvataggi e uscita dal debug. |
| Applicazione nativa | [Xcode](../../tools/apple_package.py) · [Simulatore](../../tools/apple.py) · [Campioni bilingui](../../tools/scene_samples74.js) | Compilare il progetto estratto, avviare l’app integra e riprendere almeno una situazione per ciascuna transizione nuova. Aggiungere i due lati di ogni punto di non ritorno ai campioni. |

### Chiusura della serie

- [x] **8.8.11 · Prima candidata.** Preparare il pacchettizzatore della 8 affiancandolo a [quello della 7](../../tools/package_beta7.py). Costruire i sette giochi isolatamente e insieme. Confrontare i file a parità di sorgente. Distribuire per ciascun libro progetto Swift Playgrounds, HTML autonomo e guida IT/EN. Aggiornare versioni, changelog, riferimenti del debug e SHA-256.
- [x] **8.8.12 · Regressione completa.** Registrare almeno 28 percorsi completi, sette volumi per due lingue e due livelli di guida. Aggiungere le varianti delle 24 aree e gli otto casi del prototipo. Verificare tutti gli ingressi di revisione. I 227 attuali sono il riferimento minimo da mappare e preservare anche se si suddivide una scena.
- [x] **8.8.13 · Seconda candidata se necessaria.** Ordinare le segnalazioni per rischio di blocco, perdita dei salvataggi, anticipazione narrativa, errore di gesto e finitura visiva. Correggere, rigiocare i casi segnalati e ripetere le verifiche comuni se cambia il motore. Non considerare conclusa una fase con percorsi senza uscita, indizi irraggiungibili o oggetti duplicati.
- [x] **8.8.14 · Consegna.** Consegnare i sette ZIP verificati, gli esiti con collegamenti alle esecuzioni e le eventuali limitazioni. Aggiornare la guida per proseguire una partita e per esportare le note. Il consolidamento su `main` e la release seguono la decisione di pubblicazione.

<a id="registro"></a>

### Registro da aggiornare a ogni ripresa

Per ogni passo annotare **da fare**, **in corso**, **da provare**, **verificato** o **da correggere**. Un passo si chiude con una prova ripetibile e un collegamento al risultato. Se un intervento modifica una decisione precedente, lasciare nel registro la ragione del cambiamento.

| Passo | Stato | Ultimo riscontro | Prossima azione |
|---|---|---|---|
| Base 7.x | Censita | [a5ad566](https://github.com/popoloni/adventureof9oaths/commit/a5ad566a75b077675cf8746943714727aa0ff274) · [Posizioni e chiavi degli archivi](POSIZIONI_BETA_8.md) | Riferimento per la replica delle migrazioni |
| 8.0.1–8 | Implementato | [60fa8ec](https://github.com/popoloni/adventureof9oaths/commit/60fa8ec26dbfa10987b276a78da7ca5195f5379e) · [b006e9c](https://github.com/popoloni/adventureof9oaths/commit/b006e9ceaeab8e27bfe377af5e62dacd5f5d2c84) · [Movimento, confronti e lettura dei vecchi percorsi](../../engine/world/routes.js) | Ripetere [world8](../../tools/world8.js) dopo ogni modifica di una soglia |
| 8.1.1–8 | Implementato | [bbfefc1](https://github.com/popoloni/adventureof9oaths/commit/bbfefc123b680b5fc612a2c8161f7ec4eb1c4451) · [Casi A–H](../../tools/romano8.js) e [salvataggi della 7.4.6 e della 7.5](../../tools/upgrade74.js) | Raccogliere le motivazioni delle scelte sotto tiro |
| 8.1.9 | Da provare su dispositivo | Il prototipo del II è incluso nella consegna di tutti i volumi richiesta per questo ramo | Due lettori, guida attiva e disattiva, senza spiegare la via |
| 8.2.1–8 | Implementato | [II](../../books/02-the-last-roman/mondo8.js) · [Controlli sui testi del II](../../tools/romano75.js) e [quattro partite](../../tools/partite75.js) | Verificare che ogni punto di vista sia chiaro senza aiuti |
| 8.3.1–5 | Implementato | [29b2e5c](https://github.com/popoloni/adventureof9oaths/commit/29b2e5ccd4a1c286c431265285e05c583b056501) · [III](../../books/03-the-ninth-oath/mondo8.js) · [Due percorsi di soccorso](../../books/03-the-ninth-oath/qa/assedio75.js) | Osservare il primo rientro alle cucine |
| 8.4.1–4 | Implementato | [20a14ec](https://github.com/popoloni/adventureof9oaths/commit/20a14ec4de37d8cad8ab856c405766275747446b) · [IV](../../tools/oriente8.js) · [07fc792](https://github.com/popoloni/adventureof9oaths/commit/07fc7921c8cd37b13f7a6a08d06784a1d141e805) | Controllare se il percorso alternativo è riconoscibile senza la pianta |
| 8.5.1–5 | Implementato | [0408d4a](https://github.com/popoloni/adventureof9oaths/commit/0408d4a4718778912a6d47b32d905ac88316d4ed) · [V](../../books/05-crowns-of-the-cold-sea/mondo8.js) · [a69cacb](https://github.com/popoloni/adventureof9oaths/commit/a69cacbbc916d3ed373dbed0b51728dffa64f1c5) | Confrontare i conteggi dalle due estremità del ponte |
| 8.6.1–5 | Implementato | [VI](../../books/06-the-martyr-of-the-islands/mondo8.js) · [Prove delle isole](../../tools/isole8.js) | Chiedere chi ha sentito e chi ha visto |
| 8.7.1–4 | Implementato | [VII](../../books/07-the-last-oath/mondo8.js) · [Prove delle isole](../../tools/isole8.js) | Provare la lettura del carico e della via chiusa |
| 8.8.1–10 | Implementato | [96713fb](https://github.com/popoloni/adventureof9oaths/commit/96713fbf497a439b461e5e04b08eb02b9dee9129) · [I](../../books/01-house-of-tides/qa/percorsi8.js) · [Varianti finali](../../books/01-house-of-tides/qa/epilogo752.js) | Raccogliere il racconto dei cinque gesti del patto |
| 8.8.11–12 | Verifiche automatiche | [06b9c78](https://github.com/popoloni/adventureof9oaths/commit/06b9c784297f6d03e939d934ae8a35a6e77a35f1) · [Pacchetti](../../tools/package_beta8.py) · [28 percorsi e regressioni](../../tools/check_beta8.sh) · [227 accessi](../../tools/review_seeds73.js) | Ripetere le prove in caso di variazioni |
| 8.8.13 | Correzioni verificate in locale e su GitHub | [1327c5d](https://github.com/popoloni/adventureof9oaths/commit/1327c5d5844eb64aa86f4d0f7ac55d4de2523348) · [07fc792](https://github.com/popoloni/adventureof9oaths/commit/07fc7921c8cd37b13f7a6a08d06784a1d141e805) · [a69cacb](https://github.com/popoloni/adventureof9oaths/commit/a69cacbbc916d3ed373dbed0b51728dffa64f1c5) · [ff35306](https://github.com/popoloni/adventureof9oaths/commit/ff35306e9cb1b1a15f4651f8d058d8a6188031ed) · [43432eb](https://github.com/popoloni/adventureof9oaths/commit/43432ebe55d7a134633548bf90cd0e34a3208080) | [Tre controlli superati su tre](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601) |
| 8.8.14 | Sette pacchetti verificati | [Guida e risultati](../BETA8.md) · [Impronte](https://github.com/popoloni/adventureof9oaths/blob/42ccd0d14880cee5dbcd472ea3fa0b3fec5f1ff2/tools/beta8_release_sha256.txt) | Prove su iPad fisico. Il ramo resta separato da `main` |

**Decisioni di integrazione del 2 gennaio 2027** · I volumi sono distribuiti insieme per questa prova. Il I conserva i propri percorsi, le scene selezionabili e le varianti del patto. Nei seguiti le posizioni preesistenti restano indirizzabili per la compatibilità dei salvataggi. Una prova già aperta nella 7.x deve poter terminare. Le nuove partite seguono le uscite in scena. Le verifiche visive manuali sono a campione. La comprensione dei percorsi e la tenuta emotiva degli intermezzi richiedono riscontri di gioco.

**Modello per un nuovo riscontro** · Numero della fase e data · volume e scena · obiettivo del personaggio · gesto tentato · risultato osservato · collegamento a commit, log e prova · esito su browser, simulatore e, se disponibile, iPad reale · prossimo passo.
