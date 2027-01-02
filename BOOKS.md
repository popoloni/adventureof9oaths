# Building and editing The Nine Oaths

**1.0.0 Beta 8.0.2** · [Player guide and downloads](README.md) · [Release notes](changelog/1.0.0-beta.8.0.2.md) · [Earlier editions](changelog/README.md)

All seven books use `beta: 8`, `revision: "8.0.2"` and the same release tag, `v1.0.0-beta.8.0.2`. The iPad project reports version `1.0.0` and build `802`. The game scripts, illustrations and audio match the [reviewed build](https://github.com/popoloni/adventureof9oaths/commit/ecb88e651921de57317941100fdeb5c323318ff6). Each volume owns its saves and can be built independently.

## Build a playable copy

Run the commands from the repository root with Python 3 and Node.js. The Python build uses the standard library. The release packages already contain everything a player needs.

```sh
python3 tools/build.py 02-the-last-roman
```

This writes `dist/UltimoRomano.swiftpm` and `dist/02_UltimoRomano.html`. Use the directory name under [books](books) for a different volume. Use `python3 tools/build.py all` for the whole saga. Edit the sources, as a rebuild replaces generated files.

To reproduce the published ZIPs, use a clean checkout of the tag. Keep earlier ZIPs outside `dist/saga-beta8/`. The packager rejects unexpected archives in that folder.

```sh
python3 tools/package_beta8.py --isolate
diff -u tools/beta8_release_sha256.txt dist/saga-beta8/SHA256SUMS
(cd dist/saga-beta8 && sha256sum --strict -c SHA256SUMS)
```

On macOS, use `shasum -a 256 -c SHA256SUMS` from the archive directory. The [packager](tools/package_beta8.py) compares independent builds with the full build, writes a bilingual guide and produces one ZIP per volume. Changes to the guide also change the ZIP digest.

## Where to make a change

| Area | Source | Check before shipping |
|---|---|---|
| Identity and saves | Each book’s `book.json`, [builder](tools/build.py), [native template](platforms/ipad/Package.swift) | Keep the book ID, package, HTML name, bundle identity and storage key stable. Check debug exports as well as the title. |
| Book I | [Scene scripts](books/01-house-of-tides/story), [route definitions](books/01-house-of-tides/story/47-percorsi8.js) and [tests](books/01-house-of-tides/qa) | Check both dialogue languages, optional observations, room changes, dropped items and the exact scene chosen from the review index. |
| Books II–VII | Per-book `adventure.story`, `rules.json`, `explore.js`, `mondo8.js`, [compiler](tools/episode.py) and [routes](engine/world/routes.js) | Check the approach, the action from the correct place, a blocked attempt, the way back and the next required step. |
| Illustrated encounters | [Marks](engine/marks801), [Oaths](engine/oaths801) and book-specific `testi801.js` or `scena801.js` where present | Play the scene from the previous exchange. Check speaker, action, reveal and return to dialogue in order. |
| Review mode | [Review controls](engine/review), [decoder](engine/compatibility/review-seeds73.js), per-book `review73.json` | Check review starts, a pinned comment, export, return to title and recovery of the regular save. |
| Distribution | [Bilingual ZIP guide](tools/package_beta8.py), [checksums](tools/beta8_release_sha256.txt) and [workflow](.github/workflows/beta8.yml) | Extract every ZIP in a fresh directory and check both runtimes. |

### Preserve story state

Book I has custom scene callbacks. The sequels compile a prologue, 18 chapters and an epilogue. Keep bracketed action IDs attached to their events. A story field uses `Italian~English` and a caret separates successive lines of dialogue. See [Book II](books/02-the-last-roman/adventure.story) for examples. The [older authoring reference](changelog/BOOKS_8_0_1.md#bilingual-scripts-for-books-iivii) describes the action syntax in detail.

The [logic validator](tools/logic.py) checks prerequisites, consumed items and reachability. A normal pickup belongs to a chapter. The [keepsake](engine/oaths801/03-keepsakes.js) in each sequel has three uses and survives changes of viewpoint. Try both tapping and dragging. The [binding code](engine/oaths801/09-binding.js) controls when a page opens and where it returns. If a cue quotes an Italian line, update the cue when editing the line. Save and reload during the action as well as before and after it.

The sequels have 24 local routes and 167 positions. Preserve area and site indices when changing a background or moving an exit. The [position register](changelog/docs/POSIZIONI_BETA_8.md) records the original mapping. Observe how the scene looks before adding a hotspot. Check feet, floor, props and speech boxes in the same frame.

## Regression tests

Build all seven games first. Use a fresh trace folder so the same inputs can drive the checks that follow.

```sh
set -e
export TRACES="$(mktemp -d)"
python3 tools/test_logic.py
python3 tools/test_volumes.py
python3 tools/isolation.py
python3 tools/test_apple_launch.py
bash tools/check_beta8.sh
node tools/tablet8.js
```

The [suite](tools/check_beta8.sh) plays 28 touch routes across seven books, two languages and two guidance settings. It checks the review entries, movement, dialogue timing, maps, wrong answers, illustrated pages, collected objects and scene staging. The tablet script checks two simulated screen sizes. [Local playtest tools](tools/devtools/README.md) add a scene inspector and gesture recording to separate development copies.

After an intentional change to a review starting point, generate new traces with `node books/01-house-of-tides/qa/touch.js` and `node tools/touch-series.js` using the exported folder. Run `node tools/review_seeds73.js "$TRACES" dist`, inspect the changed review files, rebuild and rerun the suite with a fresh folder. For save compatibility, use a separate checkout built at the previous revision. Generate its traces using its own tools. In the new checkout run the following command with absolute paths to those two directories.

```sh
node tools/resume801.js "$OLD_DIST" "$OLD_TRACES" dist
```

The [GitHub Actions workflow](.github/workflows/beta8.yml) also runs WebKit, compiles for arm64, checks JavaScriptCore and exercises native saves in three iPad Simulator groups. The publication job runs only on a designated release push to `main` after the checks pass. It rebuilds the packages, verifies the tag, downloads the release assets and compares each ZIP byte for byte. Check touch comfort, keyboard behaviour and sound separately on a physical iPad.
