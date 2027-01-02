# I nove giuramenti · Beta 7.4 dei volumi II–VII

Questa candidata estende ai sei seguiti il lavoro di regia iniziato con [La Casa delle Maree](BETA74.md). Si può cominciare da qualsiasi volume. Il [piano di partenza](docs/PIANO_74_II_VII.md) rimane come riferimento storico. Le sei schede per libro hanno tutte un intervento nel gioco e una prova ripetibile. Rimane aperta la valutazione di chi gioca, in particolare la comprensibilità dei gesti senza aver letto i romanzi.

[Codice della prima 7.4](https://github.com/popoloni/adventureof9oaths/tree/564e78790b751005f2ef58973b68cfb5e7d05108) · [SHA-256 degli archivi di questo ramo](../tools/beta74_series_sha256.txt) · [GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779)

## Il passo dei personaggi

[Modifiche della 7.4 Passo](https://github.com/popoloni/adventureof9oaths/compare/c14872c196a4bd79d71efa6249d7eecf66709c2d...b73e4eba6273b8028bf8b7ffd627a49a285eae23) · [Test su iPad simulato e WebKit](https://github.com/popoloni/adventureof9oaths/actions/runs/52928669179)

Nei volumi III–VII, per vedere la camminata lascia attivo **Movimento** e tocca un punto lontano del pavimento. Prova anche il ritorno. In **Esplora** il personaggio mantiene l’andatura che ha in **Storia**. Le ricostruzioni senza protagonista restano tali. I personaggi fermi mantengono la posa prevista dalla scena.

| Volume | Dove provare | Che cosa osservare |
|---|---|---|
| III · Il nono giuramento | Prologo, poi ingresso nell’archivio al capitolo 16 | Lucius poggia per meno tempo sulla gamba sinistra e la solleva meno. Il passo è più corto in entrambe le direzioni. |
| IV · La mappa oltre il mare | Prologo e capitolo 8 | Yue bambina e Yue adulta hanno stature e abiti distinti. Shen ha ancora un passo regolare. |
| V · Corone del mare freddo | Capitoli 5 e 16 | L’orlo della veste di Yrsa segue il passo. Quando il controllo passa da Aila a Fionn cambia anche la figura in movimento. |
| VI · Il martire delle isole | Prologo e capitolo 7 | Prova Leif e Svan. Il mantello copre la spalla durante l’oscillazione del braccio. |
| VII · L’ultimo giuramento | Inizio del capitolo 13 | Lascia scorrere la prima battuta al Vallo. Lucius e Shen si avvicinano con tempi diversi. Shen pianta il bastone e lo sposta quando scarica il peso. |

Nel III e nel VII gli ingressi sono brevi e si possono interrompere avanzando nel dialogo. **Moto ridotto** conserva la posizione finale. Nel VII il marinaio del capitolo 15 compie un solo passo dietro all’albero della barca. Il punto sensibile rimane disponibile soltanto dopo la battuta prevista.

### Verifiche della camminata

I pacchetti distribuiti con il suffisso `_Passo.zip` corrispondono agli archivi `_Beta7_4.zip` prodotti dal comando di preparazione, con il solo nome esterno cambiato. I pacchetti I e II hanno le stesse impronte della [versione con il passo del II](https://github.com/popoloni/adventureof9oaths/blob/c14872c196a4bd79d71efa6249d7eecf66709c2d/tools/beta74_series_sha256.txt).

Il motore usa gli stessi calcoli del II per accelerazione, ginocchio, caviglia e contatto al suolo. Ogni volume carica solo i profili delle proprie illustrazioni. I controlli coprono 64 presenze nel cast, comprese le diverse età e i ruoli secondari, per 11.520 pose. I 100 capitoli hanno 32 combinazioni di volume e personaggio giocabile. Il controllo di Esplora verifica 82 percorsi con una figura visibile. Il simulatore iPad disegna tre fotogrammi di camminata per capitolo sulla copia di prova. Una seconda verifica compila con Xcode i progetti originali per Swift Playgrounds e li avvia nel simulatore.

Per ripetere il confronto con la 7.4 precedente dopo avere estratto gli archivi come descritto in fondo a questa pagina, usa le partite della versione di partenza.

```sh
node tools/stride74.js dist/extracted
node tools/stride_saga74.js dist/extracted
node tools/navigation.js
git worktree add --detach ../base74-passo c14872c196a4bd79d71efa6249d7eecf66709c2d
(cd ../base74-passo && python3 tools/build.py all && mkdir -p dist/traces && TRACES="$PWD/dist/traces" node tools/touch-series.js)
node tools/upgrade74.js ../base74-passo/dist ../base74-passo/dist/traces dist/extracted 3 4 5 6 7 --from74
```

## Volume II · Revisione della camminata e del capitolo 2

Nel ramo [feature/beta7-4-passo-ii](https://github.com/popoloni/adventureof9oaths/tree/feature/beta7-4-passo-ii) cambia solo il gioco del secondo volume. La copia consegnata come `02_L_Ultimo_Romano_Beta7_4_Passo.zip` è lo stesso archivio che il comando di preparazione chiama `02_L_Ultimo_Romano_Beta7_4.zip`. Le altre sei impronte restano identiche alla 7.4 precedente.

[Codice della correzione](https://github.com/popoloni/adventureof9oaths/commit/ca2d899ad9117ef780ff431109e73013a2521711) · [Controlli iPad e WebKit](https://github.com/popoloni/adventureof9oaths/actions/runs/52860645468) · [Ripetizione del test delle scene della 7.4 precedente](https://github.com/popoloni/adventureof9oaths/actions/runs/52858521187)

### Come orientarsi durante la prova

In **Storia** si parla con i personaggi e si raccolgono e usano gli oggetti. Il pulsante **Esplora** apre una visita facoltativa per osservare dettagli e collegare indizi. Il comando **Alla storia** riporta alla scena attiva. **Borsa · Storia** rientra direttamente nell’inventario di quella scena. Le osservazioni rimangono nel taccuino. Un oggetto selezionato resta selezionato al rientro, anche dopo aver riaperto il gioco. Un’azione avviata con **Segui la pista** ha invece il proprio bersaglio.

Nel capitolo 2 controlla che il panno appeso al ferro risponda lungo tutta la sagoma. La stanza del messo ha lo stesso sfondo e gli stessi oggetti principali in entrambe le viste. La posizione dei personaggi e le interazioni continuano a dipendere dalla vista. Il collegamento alla borsa aggiorna la navigazione, mentre la raccolta e l’uso restano in Storia.

<details>
<summary>Soluzione del capitolo 2 nella revisione</summary>

1. Finita l’introduzione, tocca il panno accanto alla mano di Einar. Nel cortile scegli **Segui Haldor** e **Aiuta Runa**, nell’ordine che preferisci. Conferma con **Afferra la fibbia**.
2. Osserva la redine, il fermaglio e la soglia. Tocca **Verifica alle stalle**, **Prova la redine**, **Guanto a sinistra** e **Torna da Runa**.
3. Chiudi il racconto dell’Eco, parla con Runa e prendi l’ago nel tratto illuminato del pavimento. Sceglilo nella borsa e tocca la cucitura blu sul tavolo a destra di Aila.
4. Parla con Aila, termina il dialogo e tocca la porta a sinistra di Runa. Alla fine del colloquio con Haldor si apre il capitolo 3.

</details>

### Come valutare la camminata

Con il movimento normale attivo, tocca il pavimento lontano dal personaggio e poi cambia direzione. Ripeti in Esplora e con il passo veloce. Osserva il contatto fra suola e terreno, la flessione del ginocchio e il cambio di posa all’arrivo. Einar, Fionn, Sigurd, Aila, Lucio e Anna usano articolazioni animate sulle illustrazioni esistenti. I personaggi fermi mantengono la loro posa. L’opzione di movimento ridotto resta separata.

### Controlli ripetibili

Dalla radice del progetto si possono eseguire le prove mirate sui file prodotti per iPad.

```sh
python3 tools/build.py 02-the-last-roman
node tools/stanza74.js
node tools/stride74.js
node tools/series.js 2
node tools/touch-series.js 2
```

Le prime due prove accettano anche il percorso della cartella contenente il progetto estratto. La prima verifica i tocchi sui disegni, gli errori, la ripresa, le due modalità di uso dell’ago e il rientro dalla borsa. La seconda misura l’appoggio del piede, verifica i comandi grafici nelle due direzioni e controlla che la preferenza di accessibilità funzioni ancora. La naturalezza percepita va giudicata in movimento sul dispositivo.

## Prova su iPad

1. Conserva la versione precedente e salva la partita in uno spazio manuale. Estrai lo ZIP in File e apri il progetto completo `.swiftpm` in Swift Playgrounds su iPadOS 17 o successivo. Premi ▶. Su computer puoi usare l’HTML offline.
2. Il debug è spento all’avvio. Tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Tocca uno dei 20 ingressi, dal prologo all’epilogo. In II–VII ogni ingresso apre il capitolo. Gli eventi successivi si raggiungono giocando.
3. **Commenta** apre una nota. **Indica punto** aggiunge la posizione del tocco. Salva il commento quando è ancora visibile la battuta a cui si riferisce. Per esempio, «Il panno è già nelle mani di Einar mentre parla ancora Sigurd» è più utile di «panno sbagliato».
4. Torna a **Titolo** e scegli **Esporta log**. Salva il TXT in File prima di cambiare o eliminare il progetto. Ogni volume ha il proprio log. **Disattiva** ripristina la partita normale. Le prove sono temporanee. I commenti rimangono in locale.

La 7.4 aggiunge al commento il codice del passaggio e il numero della battuta quando disponibili, oltre a guida e movimento ridotto. Il riferimento segue il dialogo a schermo anche se l’obiettivo è già avanzato. Un vecchio salvataggio può non avere l’identificatore dell’azione. Gli archivi non trasferiscono salvataggi o commenti fra copie dell’app, dispositivi o browser.

## Le 36 sequenze

Le tavole sono illustrazioni sincronizzate con le battute e le azioni. Alcuni passaggi mostrano il risultato del gesto in un solo fotogramma. Ad esempio, nella stiva di Westray le corde sono già sollevate e sul tavolo di Astrid pane, tazza ed elenco compaiono insieme. Le immagini del diario possono conservare il ricordo generale mentre la scena mostra un dettaglio.

### II · L’ultimo romano

| Capitolo | Che cosa verificare |
|---|---|
| 1 | La gara finisce in mare. Haldor entra in scena al ritorno a terra, prima della risposta di Sigurd. |
| 3 | Due sassi sul piano e uno sul pavimento. La correzione di Svan sposta soltanto il porto di Muirenn. La mappa rispecchia la disposizione. |
| 6 | Pagamento, carro, stecca e lettera seguono il racconto. Anche alla prima visita tardiva il carro e la casa di Muirenn distinguono fra debito, pagamento e cura. |
| 7 e 14 | Brucia il messaggio. Fionn conserva la pedina, la mostra ad Aila e la ripone. Il cambio di protagonista conserva la proprietà. |
| 11 e 12 | Il ragazzo trova posto presso la cassa, Edwin libera la grata e restano visibili i segni della piena. |
| 13 | La sequenza segue il panno da Mara ai due fratelli e distingue le due ferite. |

### III · Il nono giuramento

| Capitolo | Che cosa verificare |
|---|---|
| 3 | Nella stiva si vedono i sacchi sotto le corde e poi la vela rattoppata. Il dialogo distingue le quantità e la versione del capitano. |
| 6 | La pedina del II e la sacca sono affiancate. Il diario conserva il confronto senza attribuire l’ordine dell’agguato. |
| 7 e 18 | La coppa e il pane richiamano due momenti del rapporto di Yrsa e Fionn. Il gesto finale varia con la scelta. |
| 10 | Prima il fascicolo coperto, poi la figura sulla soglia e il riconoscimento di Sigurd. |
| 13 | Fionn raggiunge il molo delle Orcadi con il braccio fasciato. La consegna della lista è distinta dal furto a Dublino. |
| 14 e 15 | Il battente aperto e il fumo basso spiegano il cambio di via. Il lembo si tende verso la scala anche tornando in Esplora. |

### IV · La mappa oltre il mare

| Capitolo | Che cosa verificare |
|---|---|
| Prologo | Dopo le braci e il salto di tre giorni, la mano del padre e l’asse sotto cui è nascosta la mappa diventano punti da toccare. |
| 7 | Si può prendere subito la lama. Prima di usarla occorre individuare il punto con la misura di Yue o con un Eco. Nelle vecchie partite una parete già aperta rimane aperta. |
| 9 | Seme e cera distinguono le ricevute. Voltare un foglio rivela solo la sua firma. Il diario conserva l’associazione con i materiali. |
| 10 | Dal cortile si passa al colloquio privato sul tetto con la lettera in mano a Sigurd. |
| 11 e 12 | I giorni 1, 8 e 17 compaiono progressivamente sulla tavoletta. Si passa alla carta di Yue, poi allo stesso foglio in archivio. |
| 13 | Il ferro registra i colpi. La lama e il sollevamento della trave seguono due momenti distinti. Resta la via dei rivetti. |

### V · Corone del mare freddo

| Capitolo | Che cosa verificare |
|---|---|
| 2 | Le 17 tacche per la farina disponibile sono distinte dagli otto pezzi ancora in attesa. Si possono controllare i pezzi prima o dopo l’uso del ruolo. |
| 4 | Il varco di Birsay e le due piste cambiano dopo lo sconfinamento, anche alla prima visita tardiva. |
| 9 | Dal pollice sulla cicatrice si passa all’esitazione di Astrid e poi alla stretta sul mantello. |
| 10 | Al molo resta il bacio. La battuta del giorno dopo apre il tavolo di Astrid. L’album conserva il ricordo della sera. |
| 15 | Si vede il magazzino bruciato prima dello stacco di undici giorni e della soglia di Ingrid. |
| 18 | I due ragazzi scendono. Il ruolo conta 26 persone, compresi i due alle vele. Diario e mappa separano il primo conteggio dalla correzione. |

### VI · Il martire delle isole

| Capitolo | Che cosa verificare |
|---|---|
| Prologo | Si contano prima cinque navi, poi sei e infine otto. I segnali delle tre riserve si distinguono dalla risposta di Sigurd. |
| 1 | Alla consegna della cima Vestar abbassa i colori. Si passa alle cinture e alle copie sul tavolo di Tomas. |
| 3 | La caduta precede il soccorso. Il telo è raggiungibile accanto a Lifolf. Le tre viste della lancia distinguono la raccolta dal lancio. |
| 6 | Tomas ascolta Leif. Si seguono la porta, l’arrivo di Einar e il controcampo su Lifolf, anche riprendendo la sequenza. |
| 9 | La finestra lega il canto all’incontro esterno con Lifolf. Provare la ricerca anche senza audio. |
| 14 | Wick, Kirkwall e il ritorno in nave hanno interlocutori distinti. La copia privata per Einar è riconoscibile nella scena, senza creare un altro oggetto in borsa. |

### VII · L’ultimo giuramento

| Capitolo | Che cosa verificare |
|---|---|
| 11 | Le strisce si distinguono per le punte. Alle indicazioni dello scrivano e della famiglia segue la corda quando finisce la stoffa. |
| 12 | A 60, 62 e 64 persone, il pontile, la prova e la mappa concordano su passeggeri e casse. Restano la passerella riparata e il passaggio dalle pentole ai secchi. |
| 12 | La consegna del ragazzo e lo scudo precedono la mano di Runa e la posa finale di Svan. |
| 13 | La cassa IV è riconoscibile alla porta e nel diario. I copisti sono fuori quando Shen sostiene Lucius. Il varco resta chiuso. |
| 14 | La riga sotto XVII rimane vuota. Il foro di brace identifica il mantello e la piega della nota prima della pietra senza Marchi. |
| 18 ed epilogo | Cucina, rimessa e muro accompagnano il passaggio ai ragazzi. L’epilogo richiama gli otto scafi del VI e distingue ascolto e disegno. |

## Verifiche

Le partite web su GitHub si possono verificare nei tre rapporti per [II e III, con esportazione del log](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593947333), [IV e V](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593947448) e [VI e VII](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593947351). Le due dimensioni simulate da WebKit sono 1024 × 768 e 1366 × 1024.

| Controllo | Esito |
|---|---|
| Partite dei sei seguiti | 24 percorsi fino all’epilogo, quattro per volume. Italiano e inglese, con e senza guida. Replay in JavaScriptCore, Chromium e WebKit 27.2 sugli archivi estratti. |
| Azioni e riprese | 668 azioni per lingua nei sei giochi. 604 riprese mirate delle tre suite di regia, comprese le scelte alternative. |
| Aggiornamento dalle 7.2 e 7.3 | 14.603 stati per ciascuna versione di partenza. Controllati capitolo, lingua, inventario, avanzamento, indice delle 4.596 battute in corso e opzioni delle 403 scelte pendenti per versione. Nuovo salvataggio e seconda apertura. |
| Debug | 120 ingressi per lingua nei sei libri. Prove di puntamento, blocco del tempo durante la scrittura, annullamento, errori di scrittura ed esportazione. I 227 ingressi della serie includono anche i 107 del primo libro. In ciascun browser sono stati scaricati sette log con 14 commenti di prova. |
| Immagini | 72 battute riprese dal percorso senza guida e controllate in Chromium a 820 × 1180 e 1180 × 820. Test di testo a schermo, limiti del canvas, immagini e avanzamento tramite tocco. |
| Esplorazione | In Chromium, 30 ricordi e 77 pagine di prova dei sei seguiti in entrambe le lingue, con mappe e diario. |
| Regressioni sull’intera serie | 60.928 fotogrammi e 369.630 ritagli verificati sui 28 percorsi. Sette compilazioni isolate identiche ai rispettivi progetti. Stesso SHA-256 per il volume I già distribuito. |

### iPad e riproducibilità

Xcode 26.6 ha [compilato senza firma i sei progetti per iPad e controllato le risorse](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593947321). I due rapporti separati documentano [l’avvio delle app originali](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593947156) e [il disegno delle scene con ripresa dei dialoghi e verifica dei controlli di revisione](https://github.com/popoloni/adventureof9oaths/actions/runs/52845964779/job/163593946972). Il secondo usa una copia strumentata solo per il simulatore. In una nuova estrazione del commit verificato i sette ZIP ricostruiti coincidono byte per byte con quelli consegnati.

Su iPad fisico restano da valutare leggibilità, precisione dei gesti, fluidità e condivisione tramite Salva su File. Per la prima prova suggerisco II, capitolo 14, poi III, capitolo 6. Confronta la pedina prima di aprire il diario e annota che cosa hai dedotto. Per verificare la continuità in caso di interruzione, prova VII, capitolo 12, con 62 persone a bordo.

### Ripetere le verifiche

Dalla radice del repository, con Python 3.10+, Node e Playwright. I test su Chromium richiedono il relativo browser. I comandi per Apple sono nel [workflow della candidata](../.github/workflows/saga-beta74.yml).

```sh
set -eu
python3 tools/package_beta7.py
(cd dist/saga-beta7-4 && shasum -a 256 -c ../../tools/beta74_series_sha256.txt)
mkdir -p dist/traces dist/extracted
for z in dist/saga-beta7-4/*.zip; do unzip -oq "$z" -d dist/extracted; done
export TRACES="$PWD/dist/traces"
node books/01-house-of-tides/qa/touch.js
node tools/touch-series.js
node tools/review_seeds73.js "$TRACES" dist/extracted --check
node tools/scene_samples74.js "$TRACES" dist/extracted dist/checkpoints
node tools/frames72.js "$TRACES" dist/extracted
for group in 23 45 67; do node "tools/stage74_$group.js"; done
python3 tools/web_staging74.py dist/extracted dist/checkpoints --chromium
python3 tools/expansion_web6.py --dist dist/extracted --engine chromium
python3 tools/review_web73.py --dist dist/extracted --chromium
```

Per ripetere la migrazione, crea in una cartella separata gli eseguibili 7.3 e le relative tracce con la revisione iniziale della 7.4 del primo volume. Il test confronta due motori distinti.

```sh
set -eu
git worktree add --detach ../base73-serie 90d3fc9b93fe60ae289e09033839655662f2ce58
(cd ../base73-serie && python3 tools/build.py all && mkdir -p dist/traces && TRACES="$PWD/dist/traces" node tools/touch-series.js)
node tools/upgrade74.js ../base73-serie/dist ../base73-serie/dist/traces dist/extracted
git worktree add --detach ../base72-serie v1.0.0-beta.7.2
(cd ../base72-serie && python3 tools/build.py all && mkdir -p dist/traces && TRACES="$PWD/dist/traces" node tools/touch-series.js)
node tools/upgrade74.js ../base72-serie/dist ../base72-serie/dist/traces dist/extracted --from72
```

## Passo iPad · seconda verifica sui sette volumi

Il ramo `fix/passo-ipad-serie-74` deriva dalla [correzione del volume II](https://github.com/popoloni/adventureof9oaths/commit/4f2d66383260abd25a264bb1f843b2629170c85c). I nomi delle edizioni e il formato dei salvataggi restano gli stessi. L’archivio del II coincide con quello della correzione precedente. Le [impronte dei sette ZIP di questa revisione](../tools/beta74_release_sha256.txt) si riferiscono a questo ramo.

Il motore limitava a 90 ms anche il tempo trascorso camminando. Con un fotogramma ogni 330 ms si perdevano 240 ms a ogni aggiornamento. Il cammino ora recupera fino a 360 ms per fotogramma. Quando un blocco dura più di 600 ms, il personaggio compie solo un breve passo. L’apertura del menu e la ripresa da un salvataggio non accumulano distanza.

| Volumi | Tratto di 468 unità con fotogrammi ogni 330 ms, prima | Dopo | A 30 Hz, dopo |
| --- | ---: | ---: | ---: |
| I | 4,29 s | 1,32 s | 1,17 s |
| II già corretto | 1,32 s | 1,32 s | 1,27 s |
| III–VII | 5,94 s | 1,32 s | 1,27 s |

Si tratta di tempi del gioco con intervalli simulati. Il primo volume mantiene la sua velocità di crociera e le sue pose. Nei volumi III–VII il passo normale e quello veloce aumentano del 25% in Storia ed Esplora. Come nel II, su iPad si riutilizzano i ritagli degli arti e si svuota la cache quando occorre memoria. La zoppia di Lucius e quella di Shen nel VII conservano le differenze di appoggio. Gli ingressi di Lucius in archivio e di entrambi sul Vallo recuperano il tempo dei fotogrammi lenti senza accelerare il dialogo.

Nel prologo del IV, Lin Yue e Shen sono proporzionati al braciere e allo scrittoio. La ciotola, il foglio e il punto di conversazione seguono l’inquadratura. Terminata la copia, Yue si volta verso Shen. Le due illustrazioni a pieno schermo sono invariate.

Nel capitolo 2 del V il banco ha due gruppi di otto e diciassette tessere. Il renderer iPad prepara una volta sola il ritaglio dal foglio degli oggetti e lo riutilizza nelle 25 posizioni. Il controllo registra il fotogramma raggiunto durante le camminate lunghe e mantiene le stesse soglie di arrivo per tutti i libri.

Per verificare le copie dopo l’estrazione, conserva le cartelle dei progetti in una directory comune. Il test di cadenza copre 140 capitoli, due velocità e tre frequenze di aggiornamento. La prova iPad attraversa la scena in entrambe le direzioni svuotando la cache prima del ritorno. Per ripetere i controlli locali dalla radice del repository usa i seguenti comandi.

```sh
python3 tools/package_beta7.py
(cd dist/saga-beta7-4 && shasum -a 256 -c ../../tools/beta74_release_sha256.txt && for f in *.zip; do unzip -oq "$f"; done)
node tools/pace_ipad74.js dist/saga-beta7-4
node tools/stride_saga74.js dist/saga-beta7-4
node tools/quarto744.js
node tools/navigation.js
```
