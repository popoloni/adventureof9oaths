# I nove giuramenti · Beta 8.0

I sette giochi sono indipendenti. Le fasi **8.0–8.8** del [piano](docs/PIANO_BETA_8.md) sono riunite nella stessa build, sul branch [feature/beta8-saga](https://github.com/popoloni/adventureof9oaths/tree/feature/beta8-saga). La numerazione delle fasi indica l’ordine dei lavori. Sul titolo di ciascun gioco si legge **8.0**.

## Prima di cominciare

1. Salva la vecchia partita in uno spazio manuale libero ed esporta eventuali commenti. Conserva la versione precedente.
2. Estrai lo ZIP del libro che vuoi provare. Su iPadOS 17 o successivo apri il progetto completo `.swiftpm` in Swift Playgrounds, ruota l’iPad in orizzontale e premi ▶. Su Mac o PC apri il file `.html` in un browser con JavaScript attivo.
3. Scegli la lingua. **Inizia** apre il prologo. **Continua** riprende la partita automatica. Se hai già imparato i comandi, puoi disattivare il prologo guidato.
4. Su iPad o nel browser puoi giocare senza rete. Ogni ZIP contiene anche la guida bilingue `Inizia_qui_Start_here.txt`.

### Muoversi, osservare e tornare

Nei libri II–VII, nelle aree aperte, tocca la **freccia sul passaggio**. Se una via è sbarrata, toccala per capire perché. La **stella** permette di esaminare un dettaglio. La **spunta** ti ricorda che lo hai già guardato. Puoi tornare sul posto, parlare con qualcuno o usare un oggetto della stessa borsa. Se il lavoro richiede un banco, l’oggetto deve arrivare al banco.

Tocca **il nome del luogo** o **Pianta**. Puoi tornare a un luogo noto quando conosci una strada praticabile. La pianta rispetta fumo, crolli e altri ostacoli. Per accompagnare qualcuno in salvo percorri la strada insieme al gruppo. Durante un intermezzo attendi che torni il controllo del personaggio.

Nel taccuino, **Piste e ricordi** raccoglie le osservazioni. Controlla chi ha visto il particolare e dove. Confronta due indizi nel diario o sul posto. Quando un altro personaggio prende la parola, può sapere meno di te. Il livello di aiuto si cambia indipendentemente dal prologo guidato. **Classica** nasconde l’obiettivo, **Avventura** lascia chiedere indizi progressivi e **Narrativa** permette di chiedere subito la soluzione.

Nel I puoi continuare a muoverti fra le stanze e sull’isola con le uscite e la mappa della Casa. Puoi lasciare la cassa, rintracciarla sulla mappa e riprenderla. Nelle nove sequenze riviste le deviazioni aggiungono informazioni ai gesti successivi.

## Dove si vede la differenza

La tabella anticipa alcuni passaggi. Per un primo giro senza anticipazioni, comincia dal II, capitolo 7, e prosegui nella stessa partita fino alla fine dell’8. Aprire direttamente l’8 dal debug usa la storia registrata nel punto di controllo.

| Libro | Prova sul campo | Che cosa osservare |
|---|---|---|
| I · La Casa delle Maree | Prendi due strade diverse sull’isola. Ritorna con i cinque sul muro. | Le osservazioni cambiano ciò che capisci del gesto di ciascuno. Restano i cinque pegni e le varianti della lettera finale. |
| II · L’ultimo romano | Lascia il banco con la pedina aperta, torna, poi decidi cosa raccontare a Einar della ricognizione. | La pedina resta sul banco. All’imboscata Einar può usare quanto gli è stato riferito. Se Fionn tace, restano le tracce sul terreno. L’arpa chiude il funerale. |
| III · Il nono giuramento | Impara il percorso delle cucine e del cancello. Riprovalo durante l’incendio. | Gli accessi cambiano. Raggiungi Lifolf e accompagna i sei. Il conteggio dei dispersi rimane distinto. La carta dei tumuli e il sopralluogo rispondono a domande diverse. |
| IV · La mappa oltre il mare | Ritrova il retro del deposito con Yue, seguendo la luce o i rivetti. Salva dopo il secondo colpo. | Il quartiere è riconoscibile anche quando cambiano gli accessi. Al ritorno basta l’ultimo colpo sul perno. Al Thing fai spazio alla madre di Tovi. |
| V · Corone del mare freddo | Segui le due piste ai pascoli. Confronta il ruolo con chi è effettivamente a bordo. Conta gli scafi da prua e da poppa. | Il punto di osservazione spiega i numeri diversi. Le stesse navi viste da due posti non vanno sommate. |
| VI · Il martire delle isole | Raggiungi la sala di Egilsay dai due lati. A Birsay ascolta dalla soglia. Torna poi al cantiere di Kirkwall. | Distingui quello che un testimone vede da ciò che può soltanto udire. Nel cantiere ritrovi gli effetti delle azioni già compiute. |
| VII · L’ultimo giuramento | Esamina il porto prima della crisi. Durante l’evacuazione modifica il carico e ricarica una partita. | Contano chi è a bordo e chi resta a terra. Dopo il crollo la mappa rispetta la via chiusa. Al mulino si confrontano le casse con il registro. |

## Salvataggi e commenti

I salvataggi restano locali e separati per libro. Il gioco legge le partite precedenti che trova nello stesso archivio. Quando viene scritto il primo aggiornamento di una vecchia partita viene conservata una copia `.before8` per quello spazio. Cambiare progetto, dispositivo, browser o percorso del file può dare accesso a un archivio diverso. Conserva il progetto di partenza anche dopo aver provato **Continua**. Per una copia manuale usa **Pausa → Salvataggi → Salva**.

Il debug è disattivato all’avvio. Tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Apri un capitolo. Nel I puoi scegliere anche la scena. Tocca **Commenta** o **Indica punto**, seleziona il dettaglio e salva la nota. Se serve, nel modulo su iPad tocca **Tastiera**. Con **Titolo → Esporta log** ottieni un file TXT per il volume. **Disattiva** ripristina la partita normale. Le prove sono temporanee. Esporta i log prima di sostituire il progetto.

Per una segnalazione utile indica chi stavi guidando, cosa ti aspettavi dal tocco e cosa è successo. Se hai fatto un giro diverso, annota da quale luogo arrivavi e se avevi caricato una partita della 7.x.

<a id="verifiche"></a>

## Verifiche tecniche e riproduzione

- [Codice dei giochi verificati](https://github.com/popoloni/adventureof9oaths/tree/43432ebe55d7a134633548bf90cd0e34a3208080) · [GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601) · [Impronte dei sette ZIP](https://github.com/popoloni/adventureof9oaths/blob/42ccd0d14880cee5dbcd472ea3fa0b3fec5f1ff2/tools/beta8_release_sha256.txt)
- [Stato iniziale](https://github.com/popoloni/adventureof9oaths/tree/a5ad566a75b077675cf8746943714727aa0ff274) · [Corrispondenza delle posizioni e degli archivi](docs/POSIZIONI_BETA_8.md) · [Registro delle fasi](docs/PIANO_BETA_8.md#consegna)

### Esito del 2 gennaio 2027

[GitHub Actions 53264285601](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601) si è conclusa con tre controlli superati su tre. Le aggiunte successive a `43432eb` riguardano strumenti di verifica e documentazione. I sorgenti distribuiti e le impronte dei sette pacchetti sono invariati.

| Esecuzione | Riscontro |
|---|---|
| [Pacchetti e regressioni](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601/job/164950099228) | Sette ZIP riproducibili, 28 percorsi completi, 227 accessi di revisione, 24 aree dei seguiti e 167 posizioni. |
| [WebKit](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601/job/164950099246) | 28 percorsi conclusi, 72 punti di ripresa resi in 144 viste ruotate, 14 note e sette esportazioni di prova. |
| [iPad e JavaScriptCore](https://github.com/popoloni/adventureof9oaths/actions/runs/53264285601/job/164950098958) | Compilazione arm64 e sette avvii riusciti sul simulatore iPad A16, runtime 26.5. Nei seguiti 72 riprese bilingui e 48 verifiche delle piante. Nel II anche l’editor nativo delle note. JavaScriptCore ha controllato 454 ingressi di revisione, comprese le due lingue. |
| [Prova locale aggiuntiva in WebKit](../tools/web_sites8.py) | 334 osservazioni aperte e richiuse con il tocco partendo dagli HTML estratti. Ogni posizione è stata provata a 1024 × 768 e 1366 × 1024. |

Con Python 3.10+ e Node.js, dalla radice del repository, usa una cartella di lavoro pulita per ogni revisione.

```sh
set -e
python3 tools/package_beta8.py --isolate
diff -u tools/beta8_release_sha256.txt dist/saga-beta8/SHA256SUMS
export TRACES="$(mktemp -d)"
bash tools/check_beta8.sh
```

La prova dei pacchetti confronta le build singole con la build della serie e rilegge gli archivi. Le tracce coprono i sette libri in IT e EN, con e senza guida. In più, [world8.js](../tools/world8.js) raggiunge i 167 punti delle 24 aree dei seguiti e ne verifica le osservazioni. Sono versioni dei luoghi in fasi diverse, dettagli e ricostruzioni compresi. Nel I si controllano separatamente [i percorsi e il patto](../books/01-house-of-tides/qa/percorsi8.js).

Per ripetere anche le misurazioni geometriche con tocco arrotondato e la lettura delle osservazioni in WebKit, genera i salvataggi prima del tocco sulla stella. La prova in browser richiede Playwright e WebKit. Il percorso `dist` può essere sostituito con una cartella contenente i giochi estratti dagli ZIP nelle ultime due righe.

```sh
node tools/tablet8.js
export SAGA8_SITES="$(mktemp -d)"
node tools/world8.js "$TRACES" dist
python3 tools/web_sites8.py dist "$SAGA8_SITES"
```

Il [workflow](../.github/workflows/beta8.yml) descrive le dipendenze per WebKit, Xcode e JavaScriptCore. La compilazione arm64 verifica che i progetti si possano costruire per iPad. Il simulatore esegue copie strumentate. Restano da valutare su iPad fisico la tastiera, la precisione del tocco nei punti affollati e la leggibilità dei percorsi con giocatori che non conoscono la soluzione.

### Controlli mirati

| Prova | Risultato locale |
|---|---|
| I · Rete degli enigmi | 1.027 stati, 7.807 transizioni, almeno un’uscita per stato visitato. Provate anche le otto varianti della lettera. |
| II · Ricognizione, imboscata e Vallo | Controllati i casi A–H, compresa la conoscenza privata di Fionn. In ogni partita completa, 120 stati e 917 tocchi nelle verifiche di continuità. |
| III · Regia e punti attivi | In due lingue, 228 azioni, 238 campioni sulle immagini, 66 riprese. La prova dell’assedio percorre le stanze e verifica separatamente il recupero del vecchio enigma. |
| II–VII · Rientri | 1.319 andate e ritorni. Corrette 116 sovrapposizioni fra protagonista e punto attivo. Gli otto rientri con la moneta alla cintura nel II controllano invece che il borsello segua chi lo porta e sia toccabile. |
| I–VII · Comandi | [Simulazione geometrica](../tools/tablet8.js) in IT/EN a 1024 × 768 e 1366 × 1024 punti. 22.116 tocchi. Tutti i comandi verificati conservano un quadrato utile di almeno 44 punti. |
| I–VII · Disegno | Le 28 tracce hanno prodotto 62.012 fotogrammi. Il [controllo automatico](../tools/frames72.js) verifica i comandi grafici. La valutazione visiva è a campione. In questa versione abbiamo lavorato con le illustrazioni esistenti, cambiando la composizione e la posizione dei punti attivi. |
| I–VII · Movimento | 840 camminate su 140 inizi di capitolo. Incluse le velocità di Lucius e di Shen e la ripresa dopo una pausa. |
| I–VII · Revisione | 107 ingressi nel I e 20 per ciascun seguito. Il controllo dei percorsi di revisione esporta 134 commenti in 14 partite IT/EN. |

### Migrazioni

I salvataggi vengono generati dal motore di partenza durante le partite e poi aperti con il codice estratto dagli ZIP. Per riprodurre le prove, costruisci la revisione `a5ad566` in `../base8` con `python3 tools/build.py all`. In quella copia crea `traces`, imposta `export TRACES="$PWD/traces"` ed esegui `node books/01-house-of-tides/qa/touch.js` e `node tools/touch-series.js`. Nella copia `../base746` del tag `v1.0.0-beta.7.4.6` ripeti la preparazione con `python3 tools/build.py 02-the-last-roman` e `node tools/touch-series.js 2`. Torna alla radice della Beta 8.

```sh
set -e
games="$(mktemp -d)"
for zip in dist/saga-beta8/*.zip
do
  unzip -qo "$zip" -d "$games"
done
node tools/upgrade74.js ../base8/dist ../base8/traces "$games" --from75
node tools/upgrade74.js ../base746/dist ../base746/traces "$games" 2 --from746
```

| Origine | I | II | III | IV | V | VI | VII | Totale |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Revisione di partenza della saga | 4.606 | 2.928 | 2.444 | 2.312 | 2.362 | 2.292 | 2.558 | 19.502 |
| II dalla 7.4.6 | — | 2.913 | — | — | — | — | — | 2.913 |

Le 22.415 riprese sono stati registrati lungo i percorsi. Nel V una vecchia scelta sovrapposta tra Arni e le vele si riapre anche dopo aver salvato di nuovo. Il test esegue i due gesti e l’annullamento. Nel II sono inclusi gli stati della regata e del messo e il recupero del gesto in corso.
