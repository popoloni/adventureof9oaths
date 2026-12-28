# Adventure of the Nine Oaths

A bilingual point-and-click adventure series based on Enrico Papalini’s *I nove giuramenti / The Nine Oaths*. Each volume is a separate game built with the same touch controls, rendering and save system.

| Path | Responsibility |
| --- | --- |
| `engine/` | Shared runtime, interactions, journal, save slots and rendering |
| `platforms/` | Native iPad and offline browser players |
| `books/01-house-of-tides/` | Book I, *La Casa delle Maree / The House of Tides*. Script, artwork, puzzles, tutorial, translations and tests |
| `tools/` | Build and verification scripts |

Book I follows the prologue, all eighteen chapters and the epilogue. Its guided prologue is optional. Players can switch between Italian and English without starting over.

Each subsequent book has its own manifest, opening scene, cast, assets, translations and save namespace. No source manuscripts are stored in this repository.

