# Adventure of the Nine Oaths

An illustrated point-and-click adventure series based on Enrico Papalini’s *I nove giuramenti / The Nine Oaths*. Each novel is a separate game built with the same touch controls, interface and save system.

**Book I · La Casa delle Maree / The House of Tides** covers the prologue, all eighteen chapters and the epilogue in 33 scenes. Italian and English can be switched in mid-conversation. The prologue teaches movement, exploration, dialogue and inventory through the story. You can turn the guide off at the title or in the pause menu.

![The islands in Book I](books/01-house-of-tides/assets/titolo.webp)

## Play / Gioca

Build the game with Python 3 and Node.js. The standard build needs no third-party packages.

```sh
python3 tools/build.py
```

- **iPad** — Open the entire generated `dist/Maree.swiftpm` with Swift Playground and tap ▶. The project targets iPadOS 17 and later. Use landscape for a larger play area.
- **Browser** — Open `dist/La_Casa_delle_Maree.html` in a JavaScript-enabled browser. The file embeds the game, illustrations and music. It works offline. A file preview may block scripts or local storage.

Su iPad apri il progetto generato `Maree.swiftpm` con Swift Playground e tocca ▶. Scegli **IT**, lascia attivo **Prologo guidato** e premi **Inizia**. Per giocare bastano le dita. Nel menu di pausa puoi cambiare lingua, regolare il passo, spegnere la musica o consultare gli indizi.

The Swift sources have been syntax-checked. Apple SDK compilation and physical iPad testing remain outstanding. Automated playthroughs cover both languages, with the tutorial on and off.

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
| `tools/` | Build and cross-volume regression tests |
| `dist/` | Generated files, excluded from version control |

The story and artwork are designed for this adaptation. Source manuscripts are not included. See [Adding a volume](BOOKS.md) to work on the next six books.

## Test

After building, run these from the repository root. The test route contains spoilers.

```sh
node books/01-house-of-tides/qa/percorso.js
node books/01-house-of-tides/qa/scelta.js
node books/01-house-of-tides/qa/touch.js
python3 tools/test_volumes.py
```

Optional tests use JavaScriptCoreGTK 4.1 on Linux and Playwright for Python with WebKit installed.

```sh
python3 books/01-house-of-tides/qa/jscore.py
python3 books/01-house-of-tides/qa/webkit.py
python3 books/01-house-of-tides/qa/websave.py
```

