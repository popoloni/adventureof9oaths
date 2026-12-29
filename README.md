# Adventure of the Nine Oaths

An illustrated point-and-click adventure series based on Enrico Papalini’s *I nove giuramenti / The Nine Oaths*. Each novel is a separate game built with the same touch controls, interface and save system.

[Beta 2 · Seven downloads / Sette ZIP](https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.2)

**Seven standalone games / Sette avventure indipendenti**
Start with any book. Each game contains its own prologue, 18 chapters and epilogue, plus Italian and English text, an optional touch tutorial, an automatic save and three manual slots. Each game carries the original medallion from its book cover.

| Book | Titolo | Title | Swift Playground | Offline browser |
| --- | --- | --- | --- | --- |
| 01 | [La Casa delle Maree](books/01-house-of-tides) | The House of Tides | `Maree.swiftpm` | `La_Casa_delle_Maree.html` |
| 02 | [L’ultimo romano](books/02-the-last-roman) | The Last Roman | `UltimoRomano.swiftpm` | `02_UltimoRomano.html` |
| 03 | [Il nono giuramento](books/03-the-ninth-oath) | The Ninth Oath | `NonoGiuramento.swiftpm` | `03_NonoGiuramento.html` |
| 04 | [La mappa oltre il mare](books/04-the-map-beyond-the-sea) | The Map Beyond the Sea | `MappaOltreIlMare.swiftpm` | `04_MappaOltreIlMare.html` |
| 05 | [Corone del mare freddo](books/05-crowns-of-the-cold-sea) | Crowns of the Cold Sea | `CoroneDelMareFreddo.swiftpm` | `05_CoroneDelMareFreddo.html` |
| 06 | [Il martire delle isole](books/06-the-martyr-of-the-islands) | The Martyr of the Islands | `MartireDelleIsole.swiftpm` | `06_MartireDelleIsole.html` |
| 07 | [L’ultimo giuramento](books/07-the-last-oath) | The Last Oath | `UltimoGiuramento.swiftpm` | `07_UltimoGiuramento.html` |

Book I uses 33 scenes. Books II–VII condense each narrative section into one playable scene, with core actions and optional exchanges drawn from that book. The six new games contain 668 required actions and 132 optional interactions across 120 scenes. The cast ages across volumes. NPCs move independently until a gesture, conversation or approach starts, so a moving target remains tappable.

![The islands in Book I](books/01-house-of-tides/assets/titolo.webp)

## Play / Gioca

Build the game with Python 3 and Node.js. The standard build needs no third-party packages.

```sh
python3 tools/build.py all
# Or build just one game
python3 tools/build.py 02-the-last-roman
```

- **iPad** — Open the chosen `.swiftpm` project from `dist/` with Swift Playground and tap ▶. The project targets iPadOS 17 and later. Use landscape for a larger play area.
- **Browser** — Open the corresponding HTML file in `dist/` in a JavaScript-enabled browser. The file embeds the game, illustrations and music. It works offline. A file preview may block scripts or local storage.

Su iPad apri il progetto `.swiftpm` del volume scelto con Swift Playground e tocca ▶. Scegli **IT**, lascia attivo **Prologo guidato** e premi **Inizia**. Per giocare bastano le dita. Nel menu di pausa puoi cambiare lingua, regolare il passo, spegnere la musica o consultare gli indizi.

## Beta 2

**IT** · Gli oggetti raccolti spariscono dalla scena. Trascina un oggetto dalla borsa su un punto libero del terreno oppure selezionalo e tocca il terreno. Toccalo per riprenderlo. Quando non puoi più tornare nella scena, gli oggetti lasciati a terra rientrano nella borsa prima degli eventuali cambi di equipaggiamento previsti dalla storia. Un oggetto consegnato a qualcuno o consumato da una combinazione rimane usato.

**EN** · Pickups disappear when collected. Drag an item out of the bag to open ground or select it and tap the ground. Tap it to pick it up again. Loose gear travels with you when you leave a scene, before any scripted inventory change. Items given away or used in a recipe stay consumed.

Each scene has its own direction. Characters turn towards the speaker, react to decisions and change size with distance. Weather, surf, firelight and smoke respond to events. The performance and movement clocks stop in menus and resume from a saved game.

See [automated game checks](https://github.com/popoloni/adventureof9oaths/actions/workflows/games.yml) and [iPad builds](https://github.com/popoloni/adventureof9oaths/actions/workflows/ipad.yml) for the status of each revision. The device build and iPad Simulator checks require a macOS runner. Testing in Swift Playground on a physical iPad remains a separate step.

## Stop and resume / Salvataggi

**Continue / Continua** restores the latest automatic save. Progress is captured during play, on pause and when leaving the app. Open **Pause → Saved games → Save** to make a separate copy. Three manual slots survive starting over. Tap **Load** at the title or in the pause menu and confirm to resume from a slot. The current language and control preferences are retained.

**Pausa → Salvataggi → Salva** crea una copia manuale in uno dei tre spazi. **Continua** riparte dal salvataggio automatico, anche da una scelta in sospeso. **Carica** permette di tornare a un salvataggio manuale. Sovrascrittura e caricamento richiedono conferma. Una nuova partita conserva le copie manuali.

Each book has a separate local storage key. iPad saves live in Application Support, with an atomic write and a backup for each slot. Browser saves use local storage if available. Deleting the app or clearing browser data can remove saves. Keep using the same installed project or the same browser and file location. There is no cross-device or cross-player sync.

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

## Test

After building all seven games, run these from the repository root. The test route contains spoilers.

```sh
node books/01-house-of-tides/qa/percorso.js
node books/01-house-of-tides/qa/scelta.js
node books/01-house-of-tides/qa/touch.js
python3 tools/test_volumes.py
python3 tools/isolation.py
node tools/motion.js
node tools/objects.js
node tools/performance.js
node tools/weather.js
node tools/series.js
node tools/touch-series.js
```

Optional tests use JavaScriptCoreGTK 4.1 on Linux and Playwright for Python with WebKit installed.

```sh
python3 tools/jsc_series.py
python3 books/01-house-of-tides/qa/jscore.py
python3 books/01-house-of-tides/qa/webkit.py
python3 books/01-house-of-tides/qa/websave.py
python3 tools/web_series.py
```


The two touch suites play to the ending in each language with the guide both on and off, giving 28 simulated runs. The series suite also checks skipped dialogue, incorrect replies, inventory mistakes, overlapping targets and reloading pending decisions. The isolation suite rebuilds each title with the other six book directories removed and compares the outputs byte for byte. These checks cover gameplay routes. They do not measure line or branch coverage or replace a physical iPad test.


On a Mac with Xcode and an installed iPad Simulator, run `python3 tools/apple.py` after the build. It links the production Swift files for arm64, then launches separately instrumented copies in the simulator. The simulator checks first launch, language selection, control events at the engine boundary, persistence and UIKit rendering of all 153 scenes. It records progress separately from the launch timeout.

Run `python3 tools/apple_package.py` to build the actual Swift Playground manifests with Xcode for iPad and Simulator, check the bundled resources, then launch the unmodified apps and sample the screen for visible artwork. Both Apple scripts accept `--only device` or `--only simulator`. The [Beta 2 archive workflow](https://github.com/popoloni/adventureof9oaths/actions/workflows/ipad-beta-2.yml) checks the SHA-256 digests of the published ZIPs before extracting and testing their original projects.

To recreate the distribution, start with a clean build and run `python3 tools/package_beta2.py` with Python 3.10 or later. Each numbered ZIP under `dist/beta2/` contains a Swift Playground project, a standalone HTML game and bilingual first-run instructions. The script reopens each archive, checks the CRCs and writes `SHA256SUMS`.
