# L’ultimo romano · Beta 7.5

Il volume II riparte dalla [7.4.6](BETA746.md). Trama, enigmi, soluzioni, ordine delle scene e comandi non cambiano. Le correzioni nascono da una rilettura del gioco con il romanzo accanto: parole e immagini ora coincidono, tutti rispondono, il taccuino dice che cosa si è scoperto. Nella raccolta integrata, la nuova [aquila SPQR](SIMBOLI.md) è inclusa anche nel II. Rispetto alla revisione `7cf068f` dei medaglioni cambiano solo i contenuti del pacchetto del II.

[Tutte le frasi, prima e ora](docs/Testi_Romano_75.md) · [Otto scene a confronto](docs/Anteprima_Romano_75.jpg)

## Come provarla

Estrai `02_L_Ultimo_Romano_Beta7_5.zip` in una nuova cartella. Su iPad apri `UltimoRomano.swiftpm` in Swift Playgrounds. Su Mac o PC apri `02_UltimoRomano.html` nel browser. Conserva la copia precedente ed esporta i commenti prima di sostituirla. Le partite della 7.4.6 si riaprono anche nel mezzo di un dialogo, di una prova o di una domanda. Il formato dei salvataggi non cambia, ma una nuova copia potrebbe avere uno spazio di archiviazione separato.

Per raggiungere una scena tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Apri il capitolo e seleziona la scena.

## Cosa controllare in gioco

| Capitolo e scena | Che cosa guardare | Risultato atteso |
| --- | --- | --- |
| 2 · fine dell’arrivo del messo | Primo indizio su Fionn | «Fionn guarda il morto, la busta, la fibbia. Troppo in fretta.» |
| 3 · rimessa | I tre sassolini | Ognuno tiene il suo colore. Svan non copre quello del Vallo. |
| 4 · camera e partenza | Luce, Runa, secondo indizio | È sera. Runa entra con la sua battuta. Sulla nave Aila chiede a Fionn quando ha preparato il sacco. |
| 5 · timone | Maniche | Sono quelle di Einar. |
| 6 · casa di Muirenn | La lettera di Astrid | È aperta mentre la leggono. Muirenn si vede quando parla. |
| 8 · gola e notte | Sequenza di Ketil, chiusura | Prima lo scontro, poi la mano alzata. Einar vede la pedina senza capirla. Il confronto fra i due segni resta a Fionn. |
| 9 · funerale e Vallo | Arpa, tavoletta, lucerna, cenere | Oggetti posati, non sospesi. La cenere è in un cerchio di sassi. |
| 10 · cena e cortile | Striscia, luce | La copia è una striscia. Dopo cena è sera e piove piano. Pozze, secchio e grondaia restano al loro posto. |
| 11 · piena | Sigurd | Passa le casse dalla scala. |
| 13 · sigillo e pozzo | Sigillo di Haldor, Mara | Un solo sigillo tondo. Mara posa il panno accanto al pozzo. Non piove più. |
| 16 · fibbia e pozzo | Chi racconta | La prova è raccontata da Sigurd. Al pozzo è sera. |
| 17 · mercato | Moneta, Lucius | Fionn paga dal borsello. Lucius si vede quando parla. |
| 18 · partenza | Cima del Vallo | È l’alba. |
| Epilogo | Le due vedute dal mare | Il porto di partenza non ha cupole. Santa Sofia non ha minareti. |
| Ogni capitolo | Tocca due o tre volte una persona che non è il prossimo passo | Prima risponde, poi indica che cosa fare. Nessun messaggio di sistema. |
| Taccuino | «Quello che sappiamo» | Note complete. I segreti di Fionn e di Sigurd si leggono solo con chi li conosce. Lucius compare fra i volti dal capitolo 10. |

## Che cosa è cambiato

- **Chi racconta.** Il narratore non parla più di sé in terza persona, in storia, prove, Esplora e taccuino. Ogni indizio di «Piste e ricordi» usa le parole di chi lo ha firmato.
- **Chi risponde.** 80 risposte nuove per 190 battute, in gran parte dal romanzo. Chi non era il prossimo passo prima rispondeva «Mi manca ancora un elemento».
- **Taccuino e suggerimenti.** 23 note riscritte, 26 suggerimenti che dicono dove andare, 10 obiettivi. Il colloquio privato di Sigurd occupa una sola riga del registro dei dialoghi, non undici.
- **Immagini.** 16 disegni ritoccati o ridipinti in un’altra ora del giorno, in `assets/*75.webp`. Gli originali restano.
- **Inglese.** Custodian, bolt, scabbard, religious house e jetty, come in *The Last Roman*.

Le aggiunte stanno in `edizione75.js` (scene e immagini) e `testi75.js` (risposte, taccuino, suggerimenti, salvataggi). Il motore comune non è stato modificato.

## Verifiche ripetibili

```sh
python3 tools/package_beta7.py --romano
node tools/romano75.js
mkdir -p dist/traces
TRACES=dist/traces node tools/touch-series.js 2
node tools/partite75.js dist/traces
```

`romano75.js` controlla voce, note, segreti, suggerimenti, luce e dialoghi aperti della 7.4.6. `partite75.js` ripercorre quattro partite complete: confronta 58 battute con la loro immagine, prima e dopo un salvataggio, e tocca tre volte ogni persona e ogni oggetto. Per riaprire le partite della 7.4.6 genera le tracce nella copia precedente e usa `tools/upgrade74.js` con `--from746`. Il [workflow del volume II](../.github/workflows/romano75.yml) ripete i controlli su iPad simulato e WebKit.

## Risultati sul pacchetto

- Quattro partite complete in italiano e in inglese, con e senza guida: 20 capitoli, 109 azioni e 8 scelte ciascuna, fino all’ultima scena dell’epilogo. Ripetute anche in Chromium sul file HTML estratto dallo ZIP.
- Riaperti 2.913 salvataggi della 7.4.6, compresi 1.164 dialoghi, 47 domande e 348 stati di prova aperti. Riaperti anche 2.891 salvataggi della 7.4.4 e 355 della Beta 2. Nessuno è andato perso.
- 919 tocchi per partita su persone e oggetti: nessun messaggio di sistema e nessuna battuta ripetuta di fila.
- 87 controlli superati su Linux sui sette volumi, con i 28 percorsi completi della serie. Il [controllo su GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/53221100019) li ripete e rigioca i 28 percorsi in WebKit dagli ZIP estratti.
- Sul ramo della [PR 3](https://github.com/popoloni/adventureof9oaths/pull/3), prima del cambio di medaglione, Xcode 26.6 ha [compilato il progetto per iPad](https://github.com/popoloni/adventureof9oaths/actions/runs/53221015426/job/164811405621) e lo ha [avviato sul simulatore](https://github.com/popoloni/adventureof9oaths/actions/runs/53221015426/job/164811405514), con tutte le risorse e la prima schermata disegnata.
- La [prova nativa sul simulatore](https://github.com/popoloni/adventureof9oaths/actions/runs/53221015426/job/164811405551) ha aperto i 20 capitoli e 12 scene salvate, ha misurato la camminata e ha usato la tastiera dei commenti.
- Nella raccolta con i medaglioni il file `02_L_Ultimo_Romano_Beta7_5.zip` contiene 257 file e occupa 97.793.300 byte. SHA-256 `2ec33d71518febd2227354bd5623d64413954e44669fbb8e759207bf196c3c1c`.
- Non è stato eseguito un collaudo su un iPad vero.

## The Last Roman · Book II

Beta 7.5 starts from 7.4.6 and keeps the plot, puzzles, solutions, scene order and controls. Words and pictures now agree: evening light in Sigurd’s room and in the yard after supper, dawn on the Wall before the departure, an open letter on Muirenn’s table, one seal for Haldor, no minarets in the Epilogue. Anyone you tap has an answer, mostly in the words of the novel. The notebook records what you found out instead of the last line of a scene, and secrets stay with those who know them. Two short hints about Fionn come from Chapters 2 and 4 of the book. Names follow the printed edition: Custodian, bolt, scabbard, religious house, jetty.

Saves from 7.4.6 open in the middle of a dialogue, a puzzle or a question. Extract the ZIP into a new folder and keep your previous copy. To inspect a scene, hold the title medallion for two seconds, release it and select **Enable debug**.
