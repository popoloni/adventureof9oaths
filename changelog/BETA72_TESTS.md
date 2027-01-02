# Beta 7.2 · Risultati delle prove

Le [impronte SHA-256](../tools/beta72_sha256.txt) identificano i sette ZIP della release. Rispetto alla [prima distribuzione della Beta 7.2](https://github.com/popoloni/adventureof9oaths/tree/2e66bf297e3d5e989a3c46907036dc5efc943890) sono cambiati i volumi III, VI e VII per la ripresa da tre domande della Beta 2. Gli archivi I, II, IV e V sono identici. La [guida](BETA72.md) indica le scene da osservare e contiene anticipazioni.

## Verifiche ripetute sui giochi

| Controllo | Esito |
| --- | --- |
| Archivi | 7 ZIP estratti. Controllo CRC, confronto del progetto Swift e del gioco HTML con la compilazione. Sette compilazioni isolate identiche a quella della serie. |
| Percorsi completi | 28/28 in Chromium 151 e 28/28 in JavaScriptCore sui file estratti. Per ogni volume italiano e inglese, prologo guidato attivo e disattivo, ricaricamento e finale. |
| Ritagli delle immagini | In 61.690 fotogrammi dei percorsi sono state esaminate 453.612 operazioni di disegno di immagini, di cui 357.463 con ritaglio. Le coordinate rientrano nei rispettivi WebP. |
| Interfaccia nei volumi II–VII | 30 scene illustrate e 77 schermate di prova in entrambe le lingue su Chromium. Anche prove di cambio formato a enigma aperto e ricarica nei volumi II e III. |
| Movimento e comandi | 227 scene e 3.200 percorsi. Controllo delle zone di tocco nelle due lingue, con area disponibile di 1024 × 768 e 1366 × 1024. |
| Prospettiva | 27 scene allo scrittoio, 169 avvicinamenti, 18 prove di scala nelle escursioni. Ulteriori controlli nei seguiti su 388 posizioni e 763 avvicinamenti. I campioni possono sovrapporsi. |
| Volumi II, IV, V e VI | 86 passaggi, 286 tocchi, 72 riprese nelle prove dedicate ai raccordi. Nella gola la prova e la mappa seguono gli stessi collegamenti. |
| Volume III | 186 tocchi e 112 riprese nel soccorso. Le due guardie sono distinte dai sei bambini. Gli otto ritagli restano distinti in cucina, sulle scale e al cancello. |
| Volume VII | Tutti i 24 ordini di riscontro verificati in ciascuna lingua. 124 ricaricamenti mirati per lingua su Edric, vicolo, crollo e mulino. Cinque stati della nave confrontati con Esplora. |
| Aggiornamento | Su II–VII importati, aperti, risalvati e riaperti 3.840 stati Beta 6 e 4.210 Beta 7, inclusi 846 con una prova in corso. Controlli separati sui due piloti 7.1 e sugli Echi, le maree e il patto del I. |

## Riscontri che hanno cambiato la build

La prima verifica del pontile ha individuato la traccia rossa ancora disegnata in Esplora. Ora le due viste del porto condividono scafo e posizione di persone e casse. La verifica su schermo ha poi mostrato il contatore sotto il testo dell’obiettivo e due figure troppo vicine nel vicolo. Il controllo dei ritagli ha trovato due campioni del riflesso oltre l’immagine dello scafo dopo lo sbarco delle casse. Il pescaggio corretto mantiene lo scafo a contatto con l’acqua e conserva il segno rosso sul fasciame.

## GitHub Actions

I [controlli di integrazione della release](https://github.com/popoloni/adventureof9oaths/pull/1/checks) ricompilano i sette giochi e verificano le impronte, il caricamento dei salvataggi Beta 2 e i percorsi nelle copie estratte dagli ZIP. Nel III la vecchia domanda sulle guardie ritorna alla scena del soccorso. Nel VI si riparte davanti alla deposizione di Tomas e nel VII prima della prova della linea di carico. Il gioco conserva l’inventario e gli indizi e lascia la prova da completare. Il test controlla anche il rifiuto delle domande alterate.

### Verifiche precedenti alla correzione dei salvataggi

[Prima distribuzione della Beta 7.2](https://github.com/popoloni/adventureof9oaths/actions/runs/52738764555)

Il [job dei percorsi](https://github.com/popoloni/adventureof9oaths/actions/runs/52738764555/job/163226396588) ha riprodotto i sette ZIP con le impronte SHA-256 di quella versione e ha completato 28 percorsi su 28 in WebKit 27.2. In Chromium sono state verificate anche le tre partite indipendenti del I, il ripristino durante un dialogo e la separazione fra i sei seguiti aperti sulla stessa origine.

Per i [tre job Apple della prima build](https://github.com/popoloni/adventureof9oaths/actions/runs/52737824764), GitHub ha segnalato la mancata assegnazione di una macchina dopo più tentativi. I controlli sono stati richiesti di nuovo sulla versione finale, sia con [macOS 26](https://github.com/popoloni/adventureof9oaths/actions/runs/52738764555) sia con [macOS 15](https://github.com/popoloni/adventureof9oaths/actions/runs/52741235504).

**Verifica nativa ancora aperta.** Nelle due esecuzioni finali tutti e tre i job Apple risultano annullati, senza passaggi eseguiti. La compilazione per iPad, l’avvio dei progetti e il collaudo con simulatore non hanno prodotto esiti. WebKit prova i giochi HTML. JavaScriptCore prova il motore JavaScript del progetto, mentre l’avvio dell’app e il disegno Swift richiedono Xcode.

Le verifiche automatiche coprono i percorsi indicati. Un confronto sulla leggibilità del tocco, sulla sensazione del movimento e sulla conservazione dei dati fra progetti aperti in Swift Playgrounds richiede ancora un iPad fisico.

## Riproduzione

Segui i [comandi per generare le tracce](README_8_0_1.md#regression-tests). Per esaminare le immagini delle copie estratte, riunisci le sette cartelle `.swiftpm` in una directory e passa quel percorso come secondo argomento a `node tools/frames72.js dist/traces DIRECTORY`. Il controllo legge le dimensioni direttamente dalle intestazioni dei WebP del progetto. Ogni registrazione deve arrivare al finale nella lingua e nella modalità previste.
