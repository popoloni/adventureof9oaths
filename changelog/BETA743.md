# L’ultimo romano · Beta 7.4.3

Il volume II riparte dalla [7.4.2](BETA742.md). Questa versione interviene sulle undici osservazioni nuove, dalla 4 alla 14. Le prime tre risalivano alla 7.4. I pacchetti dei volumi I e III–VII conservano le impronte della 7.4.

## Prova su iPad

Estrai lo ZIP in una cartella separata. Conserva il vecchio progetto e il suo log. Apri **UltimoRomano.swiftpm** in Swift Playgrounds e tocca ▶. Per vedere tutti i raccordi scegli **Inizia** e lascia scorrere i dialoghi. Una partita già oltre la regata conserva i progressi. Due copie del progetto possono avere archivi locali separati.

Per rivedere un solo capitolo, tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. La revisione è disattivata all’avvio. Entra nel prologo o nei capitoli 1 e 2. Usa **Commenta** o **Indica punto**, poi **Titolo → Esporta log**. Su computer puoi usare anche il gioco HTML offline incluso nello ZIP.

## Cosa osservare

| Note | Scena | Verifica |
| --- | --- | --- |
| 4–5 | Prologo · Il Vallo, 410 | Lucius e Decimus sono più grandi e a destra dello scrittoio. Nella scena della trave i piedi dei due uomini poggiano sul pavimento in primo piano. Verifica anche dopo una ripresa. |
| 6–7 | 1 · Due anni più grandi | I cinque siedono ai remi. Osserva le barche e lo scoglio a destra, poi la schiuma in mare. Il punto segnalato a 1405 × 555 risponde a entrambe le azioni successive. |
| 8 | La regata | Tre vedute dello stesso scoglio mostrano la cresta, la discesa e il cavo. Puoi provare una virata in anticipo e poi correggerti. Il segnale va dato a Sigurd. |
| 9–10 | Rientro | Dopo il segnale, tocca la Casa delle Maree o la rimessa. La barca dei ragazzi taglia il traguardo davanti alle altre. Controlla il pontile al centro della passerella, nel punto 744 × 457. |
| 11–12 | 2 · Il messaggero morto | Il giorno dopo la gara, Aila ed Einar sono in archivio. Si sentono gli zoccoli. Si vedono il cavaliere, il soccorso davanti alla cucina, la consegna della busta a Runa e il passaggio a Haldor. |
| 13–14 | Dal cortile alle stalle | Usa la porta sotto la scala o la mappa. Esamina il corpo e la fibbia nell’ordine che preferisci. Puoi uscire e rientrare senza perdere le osservazioni. La consegna della lettera avviene una sola volta. |

## L’indagine e il romanzo

A pagina 29 il messaggero smonta, fa cinque passi e cede davanti alla cucina. Le due nuove tavole seguono questa dinamica. La sera Einar copia i segni. La mattina seguente la fibbia scivola mentre libera il tavolo. Afferrarla fa scattare l’Eco.

Per questa prova l’Eco precede la visita alle stalle. Nel gioco i tre frammenti danno a Einar una ragione per controllare i ferri. Nella stalla osserva le redini. La sinistra del cavallo è alla tua destra. Se sbagli, puoi ritentare. Il primo piano mostra l’usura del ferro anteriore sinistro. Einar riferisce a Runa che il viaggio è stato lungo. I chiodi sono insoliti nelle isole, ma da soli non rivelano da dove sia partito il messo. Puoi rileggere la deduzione nel diario del capitolo.

## Verifiche ripetibili

Dalla radice del repository, con Python 3 e Node.js, ricostruisci e prova il pacchetto estratto.

```sh
python3 tools/package_beta7.py --romano
d=dist/romano-beta7-4-3
(cd "$d" && shasum -a 256 -c SHA256SUMS && unzip -oq 02_*.zip)
node tools/prologo741.js "$d"
node tools/regata743.js "$d"
node tools/stanza74.js "$d"
node tools/stride74.js "$d"
node tools/romano742_panels.js "$d"
```

- Prologo in italiano e inglese, con corda manuale e percorso guidato.
- Regata su due punti del mare, tre livelli di assistenza e due lingue. Le 12 prove includono 372 tocchi e 36 riprese.
- Messo con i due ordini di osservazione, tre livelli di assistenza e due lingue. Le 12 prove includono 663 tocchi e 120 riprese.
- Compatibilità verificata su 2.430 stati della 7.4, 2.460 della 7.4.1 e 2.929 della 7.4.2. Fra questi ultimi ci sono 16 regate in corso e 40 prove del messo.
- [GitHub Actions · WebKit, compilazione iPadOS e simulatore iPad](https://github.com/popoloni/adventureof9oaths/actions/runs/52960293626) · [Impronte SHA-256](../tools/beta743_series_sha256.txt). La compilazione per dispositivo non comprende una prova su iPad fisico.
