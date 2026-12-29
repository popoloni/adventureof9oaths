# La Casa delle Maree · Beta 6

**Solo volume I** · Italiano e inglese · [Avvio, comandi e salvataggi / Start here](Inizia_qui_Start_here.txt)

Questa beta parte dal [main della Beta 5](https://github.com/popoloni/adventureof9oaths/commit/4b3d159aa377f7d8f3537e294a521b201ba689b0). I volumi II–VII restano alla versione precedente. Il pacchetto contiene il gioco HTML offline e il progetto completo per Swift Playgrounds su iPadOS 17 o successivo.

## Per chi ha già giocato

Conviene ricominciare dal prologo. Al molo Runa aspetta i ragazzi e una cassa da consegnare dà il primo motivo per capire come si attraversa la Casa. A seconda del capitolo si aprono fino a quattordici luoghi collegati. Sul mare il giocatore sale a bordo, sceglie la rotta, osserva la deriva e decide quando imboccare il porto. Sull’isola si può tornare sui propri passi, finché la marea non cambia i passaggi disponibili. Il tempo passato a leggere non alza la marea.

Dei cinque Echi, ciascuno ha una scena propria. Apri **Taccuino → Confronta** e affianca due testimonianze. Chi ha visto un fatto può ricordarlo diversamente da chi ne ha sentito cantare la storia. Anche Fionn, quando prende la parola, dispone solo delle informazioni che può conoscere.

La ferita, il canto nella sala affollata, la morte sull’isola e il cedimento del muro hanno tavole illustrate e azioni giocabili. Le azioni e le conversazioni preparano i cinque pegni. Nella scena a due che segue il giuramento, ora conta anche chi ha chiesto scusa.

In pausa, **Movimento** attiva **Moto ridotto**. Si arriva subito a destinazione e si stabilizzano nebbia, stendardi, polvere e altri effetti. Restano le immagini decisive, gli enigmi e i dialoghi.

**Partite Beta 5.** Conserva la versione precedente e salva in uno spazio manuale libero. Su 1.083 istanti del percorso precedente è stato possibile ricaricare la scena. In 15 delle 40 domande lasciate in sospeso bisogna selezionare di nuovo l’interlocutore o l’indizio. La prova copre il percorso registrato, senza garantire ogni possibile stato di una vecchia partita. Copie del progetto e browser diversi possono usare archivi separati.

## Costruzione e prove

Dalla radice del repository, con Python 3 e Node.js recente, esegui questi comandi. Il primo ricostruisce solo il volume I. Riapre lo ZIP, controlla il CRC e confronta gli 80 file con la build. La cartella di prova deve essere nuova.

```bash
qa=books/01-house-of-tides/qa
python3 "$qa/package6.py"
tmp=$(mktemp -d)
unzip -q dist/beta6/01_La_Casa_delle_Maree_Beta6.zip -d "$tmp"
for test in percorso scelta sea6 island6 pact6 house6; do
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
| Gestione degli errori | 769 stati locali degli enigmi e 4.657 transizioni. Rotta sbagliata, approdo mancato e ricerca di una via di ritorno sull’isola. |
| Luoghi e memoria | 21 punti di partenza e 240 viaggi di andata e ritorno per lingua, con caricamento. Quattro confronti di indizi per lingua e controllo delle informazioni accessibili a Fionn. |
| Giuramento | Sei varianti per lingua, con salvataggi prima e dopo gli snodi, tentativi di saltare i pegni e due modi di affrontare le scuse. |
| Riproduzione di una partita | IT ed EN, con guida e movimento normale oppure senza guida e con moto ridotto. Ripresa dopo una ricarica. |
| Immagini | 107 scene × due lingue × due momenti. Controllo di testi, ritagli e confronto fra due serie di 428 fotogrammi. |

Per ripetere la prova dei vecchi salvataggi, passa a `node books/01-house-of-tides/qa/migrate6.js` il percorso del file `Maree.swiftpm/Resources/gioco.js` estratto dalla Beta 5. Serve una copia Git che comprenda il commit di partenza.

[GitHub Actions per questo pacchetto](https://github.com/popoloni/adventureof9oaths/actions/runs/52610947361) esegue le partite in Chrome. Su macOS, con Xcode e un simulatore iPad, il controllo delle scene usa una copia strumentata. Una seconda prova apre il progetto originale compilato e controlla che l’app resti attiva e mostri la grafica. Una terza compila per dispositivo senza firma. I risultati sono separati nel registro. La verifica su un iPad fisico e una valutazione con giocatori restano fuori dalle prove automatiche.

```bash
python3 "$qa/apple6.py" scenes
python3 "$qa/apple6.py" simulator
python3 "$qa/apple6.py" device
```

Il codice di gioco della build corrisponde al commit [c463373](https://github.com/popoloni/adventureof9oaths/commit/c463373cef500454a2e27517938c0286f2781ffc). I controlli estesi sul giuramento e gli script di confronto e confezionamento sono separati dal gioco. Per ripetere la verifica di questa beta usa i comandi qui sopra. Alcuni test storici per l’intera serie si riferiscono ancora alle 33 scene del volume I nella Beta 5.
