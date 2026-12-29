# La Casa delle Maree · Beta 6

**Volume I** · Italiano e inglese · [Avvio, comandi e salvataggi / Start here](Inizia_qui_Start_here.txt)

Questa beta parte dal [main della Beta 5](https://github.com/popoloni/adventureof9oaths/commit/4b3d159aa377f7d8f3537e294a521b201ba689b0). Il volume I si può giocare separatamente dagli altri sei volumi della Beta 6. Il pacchetto contiene il gioco HTML offline e il progetto completo per Swift Playgrounds su iPadOS 17 o successivo.

## Per chi ha già giocato

Conviene ricominciare dal prologo. Al molo parla con Runa e tocca la **cassa di Einar**. L’oggetto illustrato entra nella borsa e rimane con te mentre attraversi la Casa. Nell’ala ovest tocca il letto, seleziona la cassa e tocca il letto oppure trascinala dalla borsa al giaciglio. Se la posi in un’altra stanza, la stella sulla mappa indica dove riprenderla. Runa può farla riportare al porto. Una partita salvata con la cassa già in mano la ritrova nella borsa.

Nel dormitorio Sigurd e Fionn hanno spazio per appoggiare i piedi sul pavimento. Einar passa davanti ai bauli e al pilastro. A seconda del capitolo si aprono fino a quattordici luoghi collegati. Sul mare il giocatore sale a bordo, sceglie la rotta, osserva la deriva e decide quando imboccare il porto. Sull’isola si può tornare sui propri passi, finché la marea non cambia i passaggi disponibili. Il tempo passato a leggere non alza la marea.

Dei cinque Echi, ciascuno ha una scena propria. Apri **Taccuino → Confronta** e affianca due testimonianze. Chi ha visto un fatto può ricordarlo diversamente da chi ne ha sentito cantare la storia. Anche Fionn, quando prende la parola, dispone solo delle informazioni che può conoscere.

La ferita, il canto nella sala affollata, la morte sull’isola e il cedimento del muro hanno tavole illustrate e azioni giocabili. Le azioni e le conversazioni preparano i cinque pegni. Nella scena a due che segue il giuramento, ora conta anche chi ha chiesto scusa.

In pausa, **Movimento** attiva **Moto ridotto**. Si arriva subito a destinazione e si stabilizzano nebbia, stendardi, polvere e altri effetti. Restano le immagini decisive, gli enigmi e i dialoghi.

**Partite Beta 5.** Conserva la versione precedente e salva in uno spazio manuale libero. Su 1.083 istanti del percorso precedente è stato possibile ricaricare la scena. In 15 delle 40 domande lasciate in sospeso bisogna selezionare di nuovo l’interlocutore o l’indizio. La prova copre il percorso registrato, senza garantire ogni possibile stato di una vecchia partita. Copie del progetto e browser diversi possono usare archivi separati.

## Costruzione e prove

Dalla radice del repository, con Python 3 e Node.js recente, esegui questi comandi. Il primo ricostruisce solo il volume I. Riapre lo ZIP, controlla il CRC e confronta gli 81 file con la build. La cartella di prova deve essere nuova.

```bash
qa=books/01-house-of-tides/qa
python3 "$qa/package6.py"
tmp=$(mktemp -d)
unzip -q dist/beta6/01_La_Casa_delle_Maree_Beta6.zip -d "$tmp"
for test in percorso scelta sea6 island6 pact6 house6 chest6; do
  node "$qa/$test.js" "$tmp/Maree.swiftpm/Resources/gioco.js" || exit 1
done
mkdir "$tmp/traces"
TRACES="$tmp/traces" node "$qa/touch.js"
```

Per ripetere i gesti servono JavaScriptCore e Playwright per Python con WebKit. Il confronto grafico richiede anche Pillow. Su Linux il test aggiuntivo jscore.py usa JavaScriptCoreGTK 4.1.

```bash
python3 tools/jsc_routes.py "$tmp/traces" "$tmp"
python3 "$qa/browsers6.py" "$tmp/traces" --dist "$tmp"
python3 "$qa/webkit.py" --html "$tmp/La_Casa_delle_Maree.html"
python3 "$qa/websave.py" --html "$tmp/La_Casa_delle_Maree.html"
python3 "$qa/visual6.py" "$tmp/reference"
python3 "$qa/visual6.py" "$tmp/extracted" --dist "$tmp" --reference "$tmp/reference"
```

| Controllo | Copertura |
| --- | --- |
| Percorso principale | 20 sezioni, 105 scene su 107, 272 azioni, 79 scelte e 197 risposte. Le altre due scene si visitano nella variante di sea6.js. |
| Gestione degli errori | 769 stati locali degli enigmi e 4.681 transizioni. Rotta sbagliata, approdo mancato e ricerca di una via di ritorno sull’isola. |
| Luoghi e memoria | 21 punti di partenza e 240 viaggi di andata e ritorno per lingua, con caricamento. Quattro confronti di indizi per lingua e controllo delle informazioni accessibili a Fionn. |
| Cassa di Einar | Per lingua, sei modalità di consegna e 24 ricariche. Controlli su raccolta, deposito, annullamento del gesto, recupero, vecchi salvataggi e riavvio del capitolo. |
| Giuramento | Sei varianti per lingua, con salvataggi prima e dopo gli snodi, tentativi di saltare i pegni e due modi di affrontare le scuse. |
| Riproduzione di una partita | IT ed EN, con guida e movimento normale oppure senza guida e con moto ridotto. Ripresa dopo una ricarica. |
| Immagini | 107 scene × due lingue × due momenti. Controllo di testi, ritagli e confronto fra due serie di 428 fotogrammi. |

Per ripetere la prova dei vecchi salvataggi, passa a `node books/01-house-of-tides/qa/migrate6.js` il percorso del file `Maree.swiftpm/Resources/gioco.js` estratto dalla Beta 5. Serve una copia Git che comprenda il commit di partenza.

## Verifiche della versione con la cassa in inventario

I quattro percorsi di `touch.js` in italiano e inglese raggiungono il finale. Con WebKit 26.5 e viewport tattile 1180 × 820, `webkit.py` verifica la raccolta sul pontile, il nome nella borsa, il trascinamento al letto e il passaggio alla cena. Il controllo prosegue fino al cambio di lingua e alla ripresa del capitolo. La prova della cassa usa anche lo script estratto dallo ZIP.

## Archivio delle prove sulla prima Beta 6

Le verifiche Apple e le impronte riportate di seguito si riferiscono alla prima distribuzione del solo volume I, precedente agli aggiornamenti del dormitorio e della cassa.

Le quattro partite hanno raggiunto il finale in [Chrome](https://github.com/popoloni/adventureof9oaths/actions/runs/52610947361/job/162800735817), WebKit 26.5 e JavaScriptCore. Ho confrontato le 428 immagini di WebKit ottenute dopo aver estratto l’archivio con le corrispondenti immagini della build. Tutte le coppie coincidono.

Sul [simulatore iPad A16 con sistema 26.5](https://github.com/popoloni/adventureof9oaths/actions/runs/52610947361/job/162800736600) Xcode 26.6 ha superato due verifiche separate.

1. La copia strumentata ha iniziato la partita in inglese con input nativo, ripristinato il salvataggio automatico in un nuovo contesto, verificato un salvataggio manuale e disegnato 107 scene su 107, alternando le lingue.
2. Il progetto originale compilato ha superato il controllo delle risorse e l’avvio sul simulatore. La verifica dello schermo ha rilevato la grafica mentre il processo era attivo.

Il registro complessivo indica l’annullamento perché la terza fase, destinata al dispositivo, ha raggiunto il limite di tempo del processo condiviso. La [compilazione ARM64 senza firma](https://github.com/popoloni/adventureof9oaths/actions/runs/52616390057) è riuscita su un Mac separato. Xcode ha verificato tutte le risorse. L’impronta del progetto nei due registri coincide con quella dei file estratti dallo ZIP. Le prove non includono installazione su un iPad fisico o sessioni con giocatori.

| Impronta SHA-256 | Valore |
| --- | --- |
| ZIP, 46.984.587 byte | `0fac0a4b35ea7545ed0d1a8e3f679b9e60f3ef22cb2b80cb338572d8d2f361e1` |
| Contenuto del progetto Swift, calcolato con `tools/apple.py` | `bf26ad94b68a481269dc4e76bc2a67f2c41c2b718e97dcc47244d916a65629a5` |

Per ripetere le verifiche Apple su macOS con Xcode e simulatore iPad installati, esegui le tre fasi dopo la build.

```bash
python3 "$qa/apple6.py" scenes
python3 "$qa/apple6.py" simulator
python3 "$qa/apple6.py" device
```

Il codice di gioco della prima distribuzione corrisponde al commit [c463373](https://github.com/popoloni/adventureof9oaths/commit/c463373cef500454a2e27517938c0286f2781ffc). I controlli estesi sul giuramento e gli script di confronto e confezionamento sono separati dal gioco. Per ripetere la verifica di questa beta usa i comandi qui sopra. Alcuni test storici per l’intera serie si riferiscono ancora alle 33 scene del volume I nella Beta 5.
