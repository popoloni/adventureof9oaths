# Adventure of the Nine Oaths · I nove giuramenti

**[Beta 8 · Piano di evoluzione](docs/PIANO_BETA_8.md)** · Fasi 8.0–8.8, 24 aree, verifiche e registro dei lavori / Development plan and acceptance tests

**Versioni dei sorgenti / Source versions** · I 7.5.2 · II e III 7.5 · IV–VII 7.4.4

**[I sette medaglioni delle copertine / Seven cover emblems](SIMBOLI.md)** · [Verifiche / Checks](.github/workflows/nono75.yml)

**Volume III · Beta 7.5** · [Il nono giuramento · 19 interventi / The Ninth Oath · 19 changes](BETA75_III.md)

**Volume I · Beta 7.5.2** · [La tempesta, il patto e la lettera di Fionn](BETA752.md) · [7.5.1 · Revisione dei testi / Text revision](BETA751.md) · [7.5 · Correzioni di continuità / Continuity fixes](BETA75.md)

**Volume II · Beta 7.5** · [Parole, immagini e taccuino / Words, pictures and notebook](BETA75_II.md) · [Tutte le frasi / Every line](docs/Testi_Romano_75.md) · [Otto scene a confronto / Eight scenes compared · spoiler](docs/Anteprima_Romano_75.jpg) · [Test](.github/workflows/romano75.yml) · [7.4.6 · Funerale di Ketil e tastiera iPad / Ketil’s funeral and iPad keyboard](BETA746.md) · [Scarica la 7.4.6 / Download 7.4.6](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7.4.6)

**[Raccolta precedente / Previous collection](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7.4-passo-ipad)** · [I · 7.4](BETA74.md) · [II · 7.4.5](BETA745.md) · [III–VII · 7.4.4](BETA744_SERIE.md) · [Dodici schermate del II · spoiler](docs/Anteprima_Romano_745.jpg)

**Passo iPad** · Tutti e sette i giochi recuperano il tempo di camminata quando un fotogramma tarda ad arrivare. Nei volumi II–VII i personaggi camminano il 25% più velocemente in Storia ed Esplora. Nel prologo del IV, Lin Yue e Shen sono più grandi e i punti attivi seguono le nuove posizioni. / All seven games compensate for delayed frames while walking. Books II–VII also increase walking speed by 25% in Story and Explore. Book IV adjusts character scale and touch targets in the prologue.

[Dettagli e misure / Timing tests](BETA74_SERIE.md#passo-ipad--seconda-verifica-sui-sette-volumi) · [Test iPad e WebKit / iPad and WebKit checks](https://github.com/popoloni/adventureof9oaths/actions/runs/53061959401) · [Prima edizione 7.4 / Previous release](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7.4) · [SHA-256 precedenti / Previous checksums](tools/beta74_original_sha256.txt)

[III–VII · Scene e verifiche 7.4.4](BETA744_SERIE.md) · [Dieci scene](docs/Anteprima_III_VII_Beta7_4_4.jpg) · [II · L’ultimo romano · 7.4.4](BETA744.md) · [II · 7.4.3](BETA743.md) · [II · 7.4.2](BETA742.md) · [III–VII · Il passo dei personaggi](BETA74_SERIE.md#il-passo-dei-personaggi) · [II–VII · 36 sequenze e prove su iPad](BETA74_SERIE.md) · [I · 41 schede](BETA74.md) · [SHA-256 dei sette ZIP](tools/beta74_release_sha256.txt) · [Piano originale](docs/PIANO_74_II_VII.md)

Sette avventure punta e clicca tratte da *I nove giuramenti / The Nine Oaths* di Enrico Papalini. Puoi cominciare da qualsiasi volume. Ogni avventura comprende un prologo, 18 capitoli e un epilogo. Ogni ZIP contiene un progetto per iPad, un gioco HTML offline e la guida bilingue `Inizia_qui_Start_here.txt`.

Seven standalone point-and-click games. Each book includes a prologue with an optional tutorial, 18 chapters, an epilogue and its own saves. You can play the extracted files without building the source.

**Revisione facoltativa** · Tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Seleziona un capitolo e usa **Commenta** o **Indica punto**. Da **Titolo** puoi esportare il log. La revisione è disattivata all’avvio.

**Optional review** · Hold the medallion above the title for two seconds, release and choose **Enable debug**. Choose a chapter and use **Comment** or **Mark a spot**. Return to **Title** to export the log. Review is off at launch.

[Beta 7.3 · Guida e verifiche / Guide and checks](BETA73.md) · [SHA-256 storici della 7.3](tools/beta73_sha256.txt) · [Guida per gli autori / Editing the games](BOOKS.md)

**[Scarica la Beta 7.2 / Download Beta 7.2](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7.2)** · [Risultati dei test / Test report](BETA72_TESTS.md) · [Beta 7 originale / Original Beta 7](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.7)

## Avvio / Start playing

Per il volume III usa `python3 tools/package_beta7.py --nono`. Trovi lo ZIP 7.5 in `dist/nono-beta7-5/`. Per il solo volume II usa `python3 tools/package_beta7.py --romano`. Trovi lo ZIP 7.5 in `dist/romano-beta7-5/`. Per creare tutti i pacchetti usa `python3 tools/package_beta7.py`. I sette ZIP vengono scritti in `dist/saga-beta7-4/`. Per il solo volume I usa `--maree`. Trovi lo ZIP 7.5.2 in `dist/maree-beta7-5-2/`.

For Book III alone, run `python3 tools/package_beta7.py --nono` for the 7.5 ZIP in `dist/nono-beta7-5/`. For Book II alone, run `python3 tools/package_beta7.py --romano`. The 7.5 ZIP is in `dist/romano-beta7-5/`. Build all seven games with `python3 tools/package_beta7.py`. Find the ZIPs in `dist/saga-beta7-4/`. Add `--maree` to build only Book I. The 7.5.2 ZIP is in `dist/maree-beta7-5-2/`.

1. **ZIP** · Estrai l’archivio del volume scelto. Su iPad, toccalo nell’app File. / Extract the archive of your chosen volume. On iPad, tap it in Files.
2. **iPadOS 17+** · Apri il progetto `.swiftpm` in Swift Playground e tocca ▶. Ruota l’iPad in orizzontale per ingrandire la scena. / Open the complete `.swiftpm` project in Swift Playground and tap ▶. Landscape gives you a larger play area.
3. **Browser** · In alternativa, apri il file `.html` in un browser con JavaScript attivo. L’anteprima di un file può bloccare il gioco e i salvataggi. / Alternatively, open the `.html` file in a JavaScript-enabled browser. File previews can block scripts and saves.
4. **IT / EN** · Scegli **IT**, lascia attivo **Prologo guidato** e tocca **Inizia**. / Select **EN**, leave **Guided prologue** on and tap **Begin**.

| Book | Titolo | Title | Swift Playground | Offline browser | Archivio / Previous 7.4 releases |
| --- | --- | --- | --- | --- | --- |
| 01 | [La Casa delle Maree](books/01-house-of-tides) | The House of Tides | `Maree.swiftpm` | `La_Casa_delle_Maree.html` | [01_La_Casa_delle_Maree_Beta7_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/01_La_Casa_delle_Maree_Beta7_4.zip) |
| 02 | [L’ultimo romano](books/02-the-last-roman) | The Last Roman | `UltimoRomano.swiftpm` | `02_UltimoRomano.html` | [02_L_Ultimo_Romano_Beta7_4_6.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4.6/02_L_Ultimo_Romano_Beta7_4_6.zip) |
| 03 | [Il nono giuramento](books/03-the-ninth-oath) | The Ninth Oath | `NonoGiuramento.swiftpm` | `03_NonoGiuramento.html` | [03_Il_Nono_Giuramento_Beta7_4_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/03_Il_Nono_Giuramento_Beta7_4_4.zip) |
| 04 | [La mappa oltre il mare](books/04-the-map-beyond-the-sea) | The Map Beyond the Sea | `MappaOltreIlMare.swiftpm` | `04_MappaOltreIlMare.html` | [04_La_Mappa_oltre_il_Mare_Beta7_4_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/04_La_Mappa_oltre_il_Mare_Beta7_4_4.zip) |
| 05 | [Corone del mare freddo](books/05-crowns-of-the-cold-sea) | Crowns of the Cold Sea | `CoroneDelMareFreddo.swiftpm` | `05_CoroneDelMareFreddo.html` | [05_Corone_del_Mare_Freddo_Beta7_4_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/05_Corone_del_Mare_Freddo_Beta7_4_4.zip) |
| 06 | [Il martire delle isole](books/06-the-martyr-of-the-islands) | The Martyr of the Islands | `MartireDelleIsole.swiftpm` | `06_MartireDelleIsole.html` | [06_Il_Martire_delle_Isole_Beta7_4_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/06_Il_Martire_delle_Isole_Beta7_4_4.zip) |
| 07 | [L’ultimo giuramento](books/07-the-last-oath) | The Last Oath | `UltimoGiuramento.swiftpm` | `07_UltimoGiuramento.html` | [07_L_Ultimo_Giuramento_Beta7_4_4.zip](https://github.com/popoloni/adventureof9oaths/releases/download/v1.0.0-beta.7.4-passo-ipad/07_L_Ultimo_Giuramento_Beta7_4_4.zip) |

![The islands in Book I](books/01-house-of-tides/assets/titolo.webp)

## Come si gioca / Controls

**Mouse** · Usa il pulsante sinistro per fare clic, tenere premuto e trascinare. In **Pausa → Dialoghi** puoi rileggere le battute. / Use the left button to click, hold or drag. Choose **Pause → Dialogue** to read the transcript. The two-finger shortcuts below use a touchscreen.

| Comandi / Controls | Italiano | English |
| --- | --- | --- |
| Movimento / Movement | Tocca il terreno per camminare, un oggetto per esaminarlo o una persona per parlarle. | Tap the ground to walk, an object to inspect it or a person to talk. |
| Azioni / Actions | Tieni premuto su un punto attivo e rilascia. Se compare **Altre azioni**, tocca il pulsante. | Hold on a hotspot and release. If **More actions** appears, tap it. |
| Borsa / Bag | Scegli un oggetto e tocca il bersaglio. Trascina un oggetto su un altro per combinarli o a terra per posarlo. Toccalo per riprenderlo. | Select an item and tap a target. Drag one item onto another to combine them or onto clear ground to set it down. Tap to retrieve it. |
| Dialoghi / Dialogue | Tocca per avanzare. Tieni ferme due dita per rileggere il dialogo, scorri in basso con due dita per saltarlo. Le scelte restano a te. | Tap to advance. Hold two fingers still for the transcript or swipe down with two fingers to skip dialogue. You still make the choices. |
| Enigmi / Puzzles | Puoi trascinare i pezzi o toccare prima il pezzo e poi la destinazione. **Riprova** azzera la tavola. Chiudila con **×** per riprenderla più tardi. Quando hai finito, tocca **Continua**. | Drag pieces or tap a piece and then its destination. **Reset** clears the board. Close it with **×** to pick up later. Tap **Continue** when solved. |
| Audio | In **Pausa → Audio** regola separatamente musica, ambiente, azioni ed eventi. | Use **Pause → Audio** to adjust music, ambience, actions and events separately. |

**Taccuino e indizi** · Apri il taccuino in alto a sinistra, dalla borsa o dalla pausa. Nella prima pagina, il pulsante in basso a sinistra cambia gli aiuti. **Avventura** offre due indizi e poi la soluzione su richiesta. **Narrativa** permette di chiedere subito la soluzione. **Classica** nasconde l’obiettivo. Questa scelta è indipendente dal prologo guidato. In **Prove** distingui ciò che hai osservato, ciò che ti è stato riferito e ciò che resta da dimostrare. Quando disponibili, usa **Cita a** o **I fili di Aila** per condividere una prova o collegare le fonti.

**Journal and hints** · Tap the journal at the top left or open it from the bag or pause menu. Use the bottom-left button on page one to cycle assistance independently of the guided prologue. **Adventure** offers two hints and a solution on request. **Story** offers the solution immediately on request. **Classic** hides the objective. Open **Evidence** to compare observations, reports and inferences. Where available, use **Cite to** to tell someone or **Aila’s threads** to connect sources.

## Cosa cambia / What changed

**II · 7.4.5** · La ricognizione di Fionn e la fuga di Einar hanno prove separate. Il comando **Borsa · Storia** apre l’inventario della partita. Consulta le [modifiche per scena](BETA745.md) per riprovare l’imboscata e la prova dell’Eco. / Fionn’s scouting and Einar’s escape track separate evidence. **Bag · Story** opens the game inventory.

**7.4 · II–VII** · Sei sequenze per libro seguono il gesto, le parole e lo stato degli oggetti. Il debug conserva nel log anche l’azione e il numero della battuta quando disponibili. / Six sequences per book now follow the dialogue and the state of the scene. When available, review logs include the action and current line.

**Partita normale** · Le nuove partite cominciano dal prologo in tutti e sette i volumi. In II e III puoi riprendere una partita della 7.1 o raggiungere le prove della gola e della Casa seguendo il racconto. Da **Pausa → Movimento** puoi attivare **Moto ridotto** per togliere la camminata animata e ridurre gli effetti ambientali. La velocità del passo ha un comando separato.

All seven games start at the prologue. In Books II and III you can resume a 7.1 save or reach the gorge and the House during the story. Use **Pause → Motion** to switch on **Less motion**. This changes walking and environmental animation independently of walking speed.

**I** · Al porto parla con Runa e tocca la cassa. Nella borsa scegli la cassa e tocca il letto dell’ala ovest, oppure trascinala sul letto. Se la posi altrove, cerca la stella sulla mappa. / Speak to Runa, pick up the chest and use it on the bed in the west wing. The map marks its location if you set it down elsewhere.

**II–VII** · Quando compare **Esplora**, scegli un’uscita, cammina sul posto e cerca i dettagli. Puoi tornare tramite **Alla storia**. Nel taccuino, **Piste e ricordi** raccoglie l’intenzione del protagonista, gli indizi e le tavole già incontrate. / Use **Explore** when available to follow local paths. **Story** returns you to the current chapter. In the journal, **Trails & memories** collects your character’s goal, clues and illustrations.

La saga conta 227 scene registrate. I 24 percorsi locali dei seguiti contano 167 tappe, compresi luoghi rivisitati in circostanze diverse. / The 227 scene registrations include 107 scenes in Book I and 20 chapters in each sequel. The sequels feature 24 local routes with 167 stops, including places revisited under different circumstances.

## Salvataggi / Saves

**IT** · **Continua** riprende la copia automatica. Da **Pausa → Salvataggi → Salva** puoi creare tre copie manuali, anche durante un enigma. **Carica** riprende una copia dopo conferma. Una nuova partita conserva gli spazi manuali. Puoi riprendere le partite della Beta 6 e dei due volumi della 7.1 disponibili nello stesso archivio. Conserva una copia del vecchio progetto. Se il salvataggio automatico è sospeso, usa uno spazio manuale libero.

**EN** · **Continue** resumes the autosave. Use **Pause → Saved games → Save** for a manual copy, including during a puzzle. **Load** asks for confirmation. Starting over keeps the three manual slots. Beta 6 and 7.1 saves in the same storage are checked on load. Keep a copy of the old project. If an unreadable autosave suspends automatic saving, use a free manual slot.

**Limiti / Limits** · I salvataggi sono locali e separati per volume. Non si sincronizzano fra iPad e browser. Mantieni lo stesso progetto o lo stesso browser e percorso del file. Eliminare l’app o cancellare i dati del browser può far perdere i progressi. / Each volume has its own local storage. iPad uses Application Support and the browser uses local storage where available. Keep the same installed project or the same browser and file location. Deleting the app or clearing browser data can remove saves. There is no cross-device sync.

Il volume I mantiene il limite della 7.4 originale. Cinque stati della Beta 2 alla partenza, associati a `pezza` e `leif`, non vengono aperti. Il gioco conserva la copia originale. / Book I retains a known limitation. Five Beta 2 departure states referring to `pezza` or `leif` are rejected without overwriting the original save.

## Build from source

Check out `v1.0.0-beta.7.4.6` for Book II 7.4.6 or `v1.0.0-beta.7.4-passo-ipad` for the previous collection. From the repository root, use Python 3.10+ and Node.js. The standard build needs no third-party packages. Open the generated files in `dist/` as described above.

```sh
python3 tools/build.py all
# Or build just one game
python3 tools/build.py 02-the-last-roman
```

To package the seven titles, run `python3 tools/package_beta7.py` with Python 3.10+. The script reopens each archive, checks the file list and CRCs, compares the contained games with the build and writes `dist/saga-beta7-4/SHA256SUMS` alongside the seven numbered ZIPs.

## Repository layout

| Path | Responsibility |
| --- | --- |
| `engine/` | Shared runtime, touch gestures, character movement, journal, choices, save slots, drawing primitives and interface translations |
| `platforms/ipad/` | SwiftUI application, UIKit touch handling, Core Graphics display, JavaScriptCore runtime, audio and storage |
| `platforms/web/` | Offline Canvas player, local storage and lifecycle events |
| `books/01-house-of-tides/` | Book manifest, story, characters, cinematics, puzzles, tutorial, artwork, translations and tests |
| `books/02-*` to `books/07-*` | Bilingual scripts, actor profiles, chapter titles, item definitions and volume emblems |
| `art/` | Shared scenery, portraits, age-specific sprites, props and music |
| `tools/` | Build and cross-volume regression tests |
| `dist/` | Generated files, excluded from version control |

The story and artwork are designed for this adaptation. Source manuscripts are not included. See [Editing the games](BOOKS.md) for the story formats and build instructions.

## Regression tests

Build all seven games first. The routes contain spoilers. The two touch suites generate 28 runs covering each title in both languages with the guide on and off. Set `TRACES` as shown to save input for the optional cross-player checks.

```sh
python3 tools/test_volumes.py
python3 tools/test_logic.py
python3 tools/isolation.py
python3 tools/test_apple_launch.py
node books/01-house-of-tides/qa/percorso.js
node books/01-house-of-tides/qa/scelta.js
for test in sea6 island6 pact6 house6 chest6 continuity75 words751 wall752 tempesta752 staging752 epilogo752; do
  node "books/01-house-of-tides/qa/$test.js" dist/Maree.swiftpm/Resources/gioco.js
done
for test in inizio745 viaggio745 yrsa745 vallo745 romano75; do
  node "tools/$test.js"
done
node tools/stage74_23.js
node tools/stage74_45.js
node tools/stage74_67.js
node tools/floors6.js
node tools/trials6.js
node tools/explore6.js
for test in ground7 continuity7 gorge7 house7 tides7 echoes1 saga23 saga4 saga56 saga7 tablet7 narrative72 scale72 finale72 artwork72; do
  node "tools/$test.js"
done
node tools/motion.js
node tools/pace_ipad74.js
node tools/web_clock.js
node tools/navigation.js
node tools/objects.js
node tools/performance.js
node tools/weather.js
node tools/puzzles.js
node tools/investigation.js
node tools/roadmap.js
node tools/series.js
mkdir -p dist/traces
TRACES=dist/traces node books/01-house-of-tides/qa/touch.js
TRACES=dist/traces node tools/touch-series.js
node tools/frames72.js dist/traces dist
node tools/partite75.js dist/traces
```

To compare old saved games, use separate copies of the previous builds. The Beta 6 root includes the original route tests and its own `dist`. Extract the two 7.1 projects side by side in another directory.

```sh
node tools/upgrade7.js "$BETA6"
node tools/upgrade7.js "$BETA7" 7
node tools/echoes1.js dist/Maree.swiftpm/Resources/gioco.js "$BETA6/dist/Maree.swiftpm/Resources/gioco.js"
node tools/tides7.js dist/Maree.swiftpm/Resources/gioco.js "$BETA6/dist/Maree.swiftpm/Resources/gioco.js"
node tools/resume71.js "$PILOTS"
```

The navigation, puzzle and investigation suites exercise selected scenes, alternate gestures, incorrect attempts and saved progress. The roadmap suite checks alternate orders, hints, manual saves and audio levels in Books IV and VI. The isolation suite rebuilds each title without the other six book directories and compares the output byte for byte. To check migration, run `MAREE_CONTROL=/path/to/frozen/dist node tools/legacy.js /path/to/beta2/dist` with the original Beta 2 projects. The control for Book I must be built from `ef28ead227c93ab5964b207205a3b8760fefeb76`. See [the build and migration checks](.github/workflows/games.yml).

### Other runtimes and visual checks

JavaScriptCore tests on Linux use JavaScriptCoreGTK 4.1. Browser tests require Playwright for Python with WebKit and Chromium installed. The two `*_routes.py` scripts read the JSON input produced above and include a reload during play.

```sh
python3 books/01-house-of-tides/qa/jscore.py
python3 tools/jsc_series.py
python3 tools/jsc_routes.py dist/traces
python3 books/01-house-of-tides/qa/webkit.py
python3 books/01-house-of-tides/qa/websave.py
python3 tools/web_series.py
python3 tools/web_routes.py dist/traces
python3 tools/web_routes.py dist/traces --chromium
python3 tools/expansion_web6.py --dist dist
```

Use [local playtest tools](tools/devtools/README.md) for a scene inspector, opt-in attempt logging and replay with first-difference reporting. These tools run in separate offline development copies. Their recordings and the route files above use different formats.

On a Mac with Xcode and an installed iPad Simulator, run `python3 tools/apple.py` for the native engine checks and `python3 tools/apple_package.py` to build the actual manifests, verify resources and launch the unmodified apps. Each accepts `--only device` for a device build or `--only simulator` for Simulator checks. Add `--romano` to check only Book II. See the [7.4.5 tests](.github/workflows/romano745.yml), the [7.4.4 tests](.github/workflows/romano744.yml), the [7.4 checks for Books II–VII](.github/workflows/saga-beta74.yml), the [main iPad workflow](.github/workflows/ipad.yml) and the [seven-game Beta 7.2 checks](.github/workflows/saga-beta72.yml).

For screenshots, use [visual.py](tools/visual.py) with a fresh destination and a reviewed reference captured on the same renderer, OS and fonts. Pixel comparison requires Pillow. WebKit and the iPad Simulator have separate references.

```sh
python3 tools/visual.py capture dist/run
python3 tools/visual.py compare dist/reference dist/run --platform webkit
# On macOS
python3 tools/apple.py --only simulator --capture dist/run
python3 tools/visual.py compare dist/reference dist/run --platform ipad
```

**Limiti dei test** · I percorsi automatici verificano le azioni previste. Per valutare il movimento e la risposta al tocco serve una prova diretta su iPad con Swift Playground.

**Test limits** · See [Book II · 7.4.5](BETA745.md), [Beta 7.4.4 for Books III–VII](BETA744_SERIE.md), [Beta 7.4 for Books II–VII](BETA74_SERIE.md), [Beta 7.4 for Book I](BETA74.md), the [Beta 7.3 review checks](BETA73.md) and the [Beta 7.2 checks](BETA72.md). The [Beta 7 guide](BETA7.md) and [original verification report](BETA7_TESTS.md) describe the earlier build. Automated routes do not measure branch coverage or determine how the controls and motion feel in Swift Playground on a physical iPad.

## Archivio / Archive

[Beta 2 · Sette ZIP storici / Seven historical ZIPs](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.2) · [Archive checks](.github/workflows/ipad-beta-2.yml)

To reproduce the earlier distribution, check out `v1.0.0-beta.2` in a separate directory and use that revision’s build instructions. The historical workflow checks the published archive digests before testing those projects.
