# I nove giuramenti · Beta 5

[Scarica i sette giochi / Download the seven games](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.5) · [Sorgenti / Source](https://github.com/popoloni/adventureof9oaths/tree/v1.0.0-beta.5)

I sette archivi sono indipendenti. Ogni ZIP contiene un progetto Swift Playground per iPad, un file HTML autonomo e una guida in italiano e inglese. I nomi e le impronte delle copie consegnate sono in [beta5_sha256.txt](../tools/beta5_sha256.txt). Le istruzioni per giocare e ripetere i test si trovano nel [README](README_8_0_1.md).

## Movimento

I personaggi tengono i piedi fermi durante le attese. Un cambio di direzione, uno sguardo o uno spostamento possono ancora far parte della scena. Nella camminata il passo segue la distanza percorsa. Nella cattedrale il personaggio aggira il carretto. Quando si tocca un interlocutore, la sua posizione rimane stabile durante l’avvicinamento. Il prologo del secondo volume permette di osservare la sincronizzazione fra Lucio, Decimus, la corda e la lampada.

## Le 13 scene pilota e la stanza di Astrid

| Volume | Cosa provare |
| --- | --- |
| I | Prima prova delle maree e muro nascosto. Dal cortile del capitolo 18 si può visitare il porto e tornare in archivio. I quattro modi di entrare lasciano conseguenze diverse. |
| II | Regata. Rivedi il ciclo della schiuma e scegli quando virare. |
| III | Cifrario di Astrid e fili di lana. Distingui le fonti indirette dai passaggi ancora ignoti. |
| IV | Carte di Yue ed Eco sbagliato. Nella prova aggiuntiva della stanza di Astrid si può indagare sulla parete prima di interrogare gli altri. |
| V | Canto di Yrsa e consiglio sul grano. Confronta le strofe e prova a distribuire le risorse. |
| VI | Sgabello di Leif e indagine di Tomas. Prova a invertire le raccolte, ad agire senza il suggerimento di Lifolf e a distinguere oggetto, racconto e attribuzione. |
| VII | Messaggio di Astrid e impronte dei sigilli. Ricostruisci i passaggi tra corrieri e verifica le date. |

Le nuove regole di ordine libero, persistenza tra stanze, conoscenza dei personaggi e conseguenze sono attive nelle scene che le dichiarano. Le altre conservano il percorso narrativo originario. Le 11 tavole interattive sono una parte delle scene pilota. Altre prove usano il diario, le conversazioni o la borsa.

## Collaudo della Beta 5

La [suite generale](https://github.com/popoloni/adventureof9oaths/actions/runs/52532456434) e le [prove iPad](https://github.com/popoloni/adventureof9oaths/actions/runs/52532456492) riguardano la revisione [b9d6fcf](https://github.com/popoloni/adventureof9oaths/commit/b9d6fcfa3031fe1215cbc0267924fa86ec4a4654). Negli archivi della release è cambiata soltanto la guida bilingue. I 306 file dei progetti Swift e i sette HTML coincidono byte per byte con le copie collaudate. Per verificare gli ZIP pubblicati usa le impronte del tag Beta 5.

| Prova | Risultato osservato |
| --- | --- |
| Archivi | 7 ZIP con CRC verificati, nomi univoci e tutti i file del progetto confrontati. Le 7 build isolate coincidono con la build di serie. |
| Percorsi completi | 7 volumi × 2 lingue × guida attiva o disattiva. Tutti i 28 percorsi hanno raggiunto il finale in WebKit 26.5 in locale e 27.2 su GitHub Actions. Tutti i 28 percorsi sono arrivati al finale anche in JavaScriptCore su Linux, con ripresa durante la partita. |
| Compilazione per iPad | Xcode 26.6 ha compilato tutti e sette i progetti per ARM64 con destinazione minima iPadOS 17. Risorse e impronte dei progetti verificate. |
| Simulatore iPad | La copia con strumenti di test ha verificato 153 scene su iPad A16, sistema 26.5. Avvio tramite tocco, salvataggio automatico, ripresa in un nuovo contesto e salvataggio manuale riusciti in tutti i volumi. |
| Movimento | Controllate le pose di 317 presenze nelle scene, 153 scene e 3.200 percorsi, inclusi ostacoli e depositi. |
| Confronto grafico | 612 coppie di PNG WebKit ripetute con lo stesso orologio, all’ingresso e in gioco, nelle due lingue. Nessuna differenza tra le due esecuzioni. Nessun testo oltre il canvas o ritaglio oltre il foglio degli sprite rilevato dai controlli. |
| Salvataggi Beta 2 | 2.630 caricamenti su copie, inclusi 104 con scelta in sospeso e 202 con oggetti a terra. Verificata anche la protezione di una copia illeggibile e la disponibilità degli spazi manuali. |
| Enigmi | 44 completamenti di 11 tavole, 68 trascinamenti, 88 riprese, 44 salvataggi manuali e 308 controlli degli aiuti. Da entrambe le impugnature è possibile allineare i cucchiai di Yue. |
| Indagine | In ciascuna lingua, 8 configurazioni delle fonti, 3 percorsi del consiglio e 4 accessi all’archivio. Provati deposito, ritorno e ripristino del capitolo. |
| Regole e audio | 8 test del validatore. In IV e VI verificati indizi, cambi di assistenza, ordini alternativi, strumenti conservati, errori ripetuti, silenzio e ripristino dei livelli. La sospensione del browser ferma anche la sequenza della lampada. |
| Strumenti di sviluppo | 913 bersagli ispezionati, 28 registrazioni riprodotte e 7 divergenze intenzionali individuate. Registratore e ispettore sono esclusi dagli ZIP. |

## Cosa resta da verificare

Il controllo separato che avvia le sette app senza strumenti di test e verifica la schermata iniziale è stato annullato senza assegnazione di un Mac. Per questo la verifica Apple complessiva risulta fallita, anche se la compilazione e la prova delle 153 scene sono riuscite.

Il confronto grafico misura la ripetibilità nello stesso ambiente. L’aspetto, la precisione del tocco e il suono su iPad fisico richiedono una prova diretta. Serve inoltre una sessione con un nuovo giocatore per valutare la comprensibilità degli enigmi.

## Rebuild and verification

Follow the [build and test instructions](README_8_0_1.md) at tag `v1.0.0-beta.5`. Run the following in a directory with the seven delivered ZIPs to check the original files. Change the path to point to your checkout.

```sh
shasum -a 256 -c /path/to/adventureof9oaths/tools/beta5_sha256.txt
```

The digests identify the delivered ZIPs. A different compression library can produce a different archive from identical game files. The [packaging script](../tools/package_beta5.py) checks every application file against the build. The [CI suite](../.github/workflows/games.yml) also extracts and replays the games.
