# L’ultimo romano · Beta 7.4.5

Questa revisione riguarda soltanto il volume II. Il [piano](PIANO_ROMANO_745.md) parte da 96 schede cumulative. Le prime 42 risalgono a versioni anteriori alla 7.4.4. Ho ricontrollato anche quelle perché un cambio di fondale o di inquadratura può spostare un bersaglio già corretto. Le altre 54 riguardano la partita completata sulla 7.4.4.

[Scarica il II · Passo iPad](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/02_L_Ultimo_Romano_Beta7_4_5.zip) · [Archivio originale della release 7.4](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4/02_L_Ultimo_Romano_Beta7_4_5.zip) · [Dodici schermate, con anticipazioni](docs/Anteprima_Romano_745.jpg) · [Verifiche iPad e WebKit](https://github.com/popoloni/adventureof9oaths/actions/runs/53018287441)

## Revisione Passo iPad

Il ramo `fix/romano-745-passo-ipad` conserva la versione 7.4.5 del volume II e il formato dei salvataggi. Per provarlo, apri il progetto `UltimoRomano.swiftpm` della nuova copia in una cartella separata. Il link sopra conserva la prima edizione.

La velocità di cammino in Storia ed Esplora aumenta del 25% sia a passo normale sia a passo veloce. In Storia una schermata lenta ora può far avanzare il cammino fino a 360 ms per fotogramma, con intervalli interni di massimo 20 ms per l’accelerazione e la frenata. Pause e interruzioni lunghe non si accumulano. Il tempo dei dialoghi e le pose non cambiano. Su iPad il disegno riutilizza i ritagli degli arti e li libera quando il sistema richiede memoria.

Il controllo di riferimento fa camminare Einar nel cortile del capitolo 2 da (718, 866) a (1186, 866) e ritorno. Il test locale usa `python3 tools/package_beta7.py --romano` e `node tools/stride74.js`. Il simulatore ripete il percorso a 30 Hz e con fotogrammi ogni 330 ms. Questi tempi simulati misurano il comportamento del gioco e non la frequenza effettiva di uno specifico iPad.

## Come orientarsi

**Storia** permette di completare il capitolo, parlare con i personaggi e usare gli oggetti. **Esplora** resta facoltativo. Apre il percorso locale del personaggio, con uscite e dettagli da osservare. **Alla storia** torna all’azione in corso. **Borsa · Storia** apre l’inventario della partita. Alcune azioni si possono fare anche sul posto quando si vede il bersaglio, per esempio sul banco della stalla.

La prova più utile riguarda i capitoli 7 e 8. Con Fionn visita il sentiero e prendi nota dei luoghi. Torna nella locanda e completa la sequenza della pedina. All’imboscata passa a Einar e apri nuovamente **Esplora**. Ora devi capire come mettere al riparo un ferito. I ricordi di Fionn non risolvono questo nuovo problema. Puoi interrompere l’esplorazione, salvare e riprendere.

## Dal diario alle scene

La tabella contiene anticipazioni. Alcuni passaggi già corretti nella 7.4.4 sono qui inclusi fra le verifiche di continuità.

| Schede | Che cosa controllare nel gioco |
| --- | --- |
| 1–5 | Lucius apre il cofano della paga. La luce sul muro rivela il deposito. Corda e trave seguono il gesto di chi le usa. Lucius e Decimus sono davanti agli arredi. |
| 6–16 | La decisione della regata si prende in mare. All’arrivo distingui barca, molo e persone sulla riva. La consegna della lettera precede l’esame degli indizi. Il percorso fino alla stalla passa dal cortile. |
| 17–31 | L’equipaggio è visibile quando si prepara la partenza. Timone, pontile, nave e tratto di mare aperto corrispondono alla fase del viaggio. Il racconto di Svan non richiede un altro imbarco nel porto di partenza. |
| 32–42 | In Caithness la fattoria, il muro caduto, la casa e il carro hanno riferimenti distinti. Cerca la stecca lontano dal fuoco. Scegli l’argento e tocca l’amministratore. Verifica la presenza del ferito. |
| 43–44 | La pedina è sul tavolo accanto alla scacchiera. Il mercante resta nella locanda. Nella stalla il banco e le braci servono a leggere e poi distruggere il messaggio. |
| 45–49 | All’imboscata si vedono il coltello di Yrsa, il ferito, Fionn che lo fascia e la guaina. La croce sulla pietra spiega perché Einar cerca un Eco. La quercia colpita dai dardi apre una nuova lettura della gola. |
| 50–58 | Ketil copre la fuga e resta dall’altra parte. Al gesto di Ketil seguono la reazione di Yrsa, l’intervento di Svan e il ritorno al rifugio. Lo scontro usa più illustrazioni con un breve avvicinamento della camera. Non è un combattimento animato in tempo reale. |
| 59–65 | Il funerale e la tomba introducono il capitolo successivo. L’Eco mostra dettagli illustrati. Nello scavo puoi toccare la svolta del corso d’acqua e poi la lama, oppure usare i comandi laterali. |
| 66–69 | All’arrivo al presidio si vedono i cappucci. La pioggia parte dalla gronda. Le pozze restano al loro posto, come richiesto nella rettifica 69. |
| 70–75 | Mara e Lucius sono proporzionati al leggio. Gli interlocutori hanno spazio per i gesti. Einar e Sigurd siedono al canale. La scrittura di Sigurd lascia il segno sul foglio. |
| 76–80 | Aila chiede un ciottolo per ogni rapporto prima della raccolta. La tavoletta di cera è il punto da esaminare. Il confronto con le tre incisioni già viste sulla guaina permette di riconoscere il segno sulla pedina. Da solo non identifica il mandante. |
| 81–85 | Nell’archivio Einar resta sul pavimento. La lama sul banco e il dettaglio hanno proporzioni coerenti. La prova distingue il racconto di Yrsa, ciò che aggiunge il testo più tardo e ciò che Einar percepisce tramite l’Eco. |
| 86–89 | La chiave ha dimensioni ridotte. Lucius siede nella torre. La posizione di Sigurd consente di parlare senza sovrapporre volti e mani o scendere involontariamente la scala. |
| 90–96 | Al commiato Mara tiene il panno. Negli scali orientali Astrid e il bambino in verde mantengono le proporzioni. Alla battuta sulla scrittura corrisponde il particolare della glossa. |

## Ripetere le prove

Dal titolo tieni premuto il medaglione per due secondi, rilascia e scegli **Attiva debug**. Apri un capitolo, usa **Commenta** o **Indica punto**, poi **Titolo** per esportare il diario. La revisione è disattivata all’avvio.

Il volume II aggiunge 100 risorse WebP, fra fondali, tavole, dettagli e figure. Il collaudo ha percorso il prologo, i 18 capitoli e l’epilogo in italiano e inglese con e senza guida. Ogni percorso comprende 109 azioni e otto scelte. Quando due bersagli sono sovrapposti il gioco può chiedere di scegliere quale usare.

Il controllo della ripresa ha caricato 2.891 stati distinti provenienti da quattro partite della 7.4.4. Ha completato anche 16 riprese della regata e 40 dell’indagine sul messo e verificato 56 azioni interrotte durante l’avvicinamento. Questi sono stati di prova, non partite complete separate. Il nuovo progetto deve avere accesso agli stessi salvataggi locali. Conserva il vecchio progetto.

Per ricostruire il solo volume ed eseguire le prove di scena dalla radice del repository usa i seguenti comandi.

```sh
python3 tools/package_beta7.py --romano
for test in inizio745 viaggio745 yrsa745 vallo745; do
  node "tools/$test.js"
done
```

Il simulatore controlla l’avvio e la logica su iPadOS. La precisione percepita dei tocchi e il ritmo delle scene restano da valutare su un iPad fisico.
