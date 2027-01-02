# L’ultimo romano · Beta 7.4.1

Il prologo **Il Vallo, 410** segue Lucius e Decimus attraverso il comando, il deposito e la stanza asciutta. La revisione riguarda solo il volume II. Il [manifesto SHA-256](../tools/beta741_series_sha256.txt) conserva le impronte della 7.4 per i volumi I e III–VII.

## Prova su iPad

Estrai `02_L_Ultimo_Romano_Beta7_4_1.zip` in una cartella separata. Conserva il progetto precedente e il suo log. Apri **UltimoRomano.swiftpm** in Swift Playgrounds e premi ▶. Sul computer apri **02_UltimoRomano.html** nel browser. I due formati usano lo stesso copione e le stesse illustrazioni.

Una nuova partita comincia direttamente al Vallo. Per rivederlo senza cambiare la partita, dalla copertina tieni premuto il medaglione per due secondi, rilascialo e scegli **Attiva debug → Prologo**. Usa **Commenta** o **Indica punto**, poi **Titolo → Esporta log**. La modalità di revisione è disattivata all’avvio. Il [manuale di revisione](BETA73.md) descrive anche l’esportazione su File.

## Tre verifiche da fare giocando

Il confronto segue il prologo del romanzo *L’ultimo romano*, pagine 1 e 9–13 dell’edizione italiana. La scena comprime la cronologia per mantenere sei azioni e conservare la compatibilità con i salvataggi.

| Momento | Cosa provare | Cosa deve succedere |
| --- | --- | --- |
| Al comando | Apri il cofano sul tavolo a sinistra. | Lucius solleva il coperchio. Ci sono fogli, sigilli rotti e trasferimenti, ma manca la paga. La moneta paterna è un ricordo separato. |
| Nel deposito | Raccogli la lampada a destra. Selezionala nella borsa e tocca la pietra a sinistra. | La mensola resta vuota. La luce mostra nove incisioni sulla pietra. Un solco attraversa una scheggiatura, un altro si perde sotto la malta. Il diario distingue le osservazioni dalle ipotesi. |
| Davanti alla trave | Dopo il colloquio con Decimus, raccogli la corda a sinistra e tocca la trave. | La raccolta mette la corda nella borsa. Solo il tocco sulla trave fa tendere la corda a Decimus. Anche la selezione manuale funziona. Se la lasci a terra devi prima recuperarla. |

Prosegui le battute con tocchi singoli per vedere l’intermezzo. Lucius misura lo scarto di due dita. La pietra è ormai al sicuro e il patto assegna turni e responsabilità. I personaggi del 410 ignorano chi abbia inciso i nove segni. Il nome dato in seguito al patto appartiene alla memoria di chi verrà dopo. La scena successiva si apre con Einar e la regata.

## Build and verification

Book II keeps the existing chapter identifiers, storage namespace and debug shortcut. The six other archives retain their previous SHA-256 values. The opening review transcript is derived from the bilingual story at build time. The review test compares the compiled checkpoints to a fresh touch journey. No player comment files are required.

Run these commands from the repository root with Python 3.10+ and Node.js. The smoke test compares the extracted Swift and HTML scripts and illustrations, then plays the prologue in both languages with and without guidance.

```sh
python3 tools/package_beta7.py --romano
game=dist/romano-beta7-4-1
(cd "$game" && shasum -a 256 -c SHA256SUMS && unzip -oq 02_*.zip)
node tools/prologo741.js "$game"
node tools/stride74.js "$game"
node tools/stanza74.js "$game"
export TRACES="$(mktemp -d)"
export SAGA74_SAMPLES="$(mktemp -d)"
node tools/touch-series.js 2
ROMANO741=1 node tools/scene_samples74.js "$TRACES" "$game" "$SAGA74_SAMPLES" 2
```

On macOS with Xcode and an installed iPad runtime, use the same shell for the native checks. The samples are six story moments per language, including the chest, stone, measurement and interlude. The device build checks compilation without signing. The simulator check launches the app. Neither test covers installation through Swift Playgrounds on a physical iPad.

```sh
python3 tools/apple.py --romano --only simulator
python3 tools/apple_package.py --romano --only simulator
python3 tools/apple_package.py --romano --only device
```

The [dedicated GitHub Actions workflow](../.github/workflows/romano741.yml) also runs the four complete WebKit journeys. The [build check](https://github.com/popoloni/adventureof9oaths/actions/runs/52945622516) identifies the tested source tree.
