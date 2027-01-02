# Il nono giuramento · Beta 7.5

Il medaglione riproduce il nodo con il numero IX della copertina. La revisione riguarda il volume III in italiano e inglese. I numeri seguono l’ordine dei 19 commenti sulla 7.4.4. Per rivedere le scene, tieni premuto il medaglione del titolo per due secondi, rilascia e scegli **Attiva debug**.

| Note | Capitoli | Cosa verificare |
|---|---|---|
| 1 | Prologo | Edwin resta ad ascoltare Lucius e poi corre verso l’uscita. |
| 2–4 | 1, 3, 4 | Einar e Halli sono più grandi sulla barca. Sigurd è in scala con la Porta bassa anche in Esplora. Yrsa è davanti all’arpa sul fondo della sala. |
| 5–6 | 5 | Niall ha figura e ritratto propri. Fionn mantiene le distanze da Runa e Niall. |
| 7–8 | 6 | Sul tavolo si distinguono lettere e sacca, senza fiamma sovrapposta. Seleziona la pedina e tocca la cucitura col segno a sei raggi. |
| 9–10 | 7 | Fionn è in scala col dormitorio. La partenza prosegue nel cortile. Mostrare il nastro o avviarsi da soli cambia il momento prima del saluto a Yrsa. |
| 11 | 9 | Nel cifrario di Astrid si confrontano la pagina, gli oggetti e i due corsi d’acqua illustrati. Sulla mappa si verifica il secondo indizio, l’incrocio dei tre sentieri. Restano disponibili tocco e trascinamento. |
| 12–13 | 11–12 | Aila confronta le formule e Runa spiega le conseguenze per i patti, con l’esempio del pascolo. Sigurd porta il testo allo jarl. Haldor, invecchiato, siede sul letto anche nella scena giocabile. |
| 14 | 13 | La fasciatura di Fionn si vede al porto e lo segue quando cammina. |
| 15–17 | 14 | L’incendio distrae i difensori mentre gli assalitori risalgono dalla baia. Cambiano le proporzioni alla porta e l’appoggio dei piedi. Yrsa si scosta dallo stipite. |
| 18–19 | 15, 18 | Il gruppo è sul pavimento sotto la scala. L’ultima scena al molo ha personaggi più grandi. |

## Build and verification

Run `python3 tools/package_beta7.py --nono` for the standalone Swift Playgrounds project, offline HTML and bilingual guide in `dist/nono-beta7-5/03_Il_Nono_Giuramento_Beta7_5.zip`. Keep your previous copy and saves when trying the beta. Review stays off by default. Hold the title medallion for two seconds, release and choose **Enable debug**.

The four touch routes cover 20 chapters in Italian and English with guidance on and off. The regression check loaded 2,429 saves from the 7.4.4 routes, including dialogue, decisions and trials. The 20 review starts were regenerated from a completed route.

```sh
export TRACES="$(mktemp -d)"
node tools/touch-series.js 3
node tools/review_seeds73.js "$TRACES" dist --nono --check
node tools/scene_samples74.js "$TRACES" dist "$TRACES/samples" 3
for test in books/03-the-ninth-oath/qa/*.js; do node "$test"; done
node tools/terzo744.js
```
