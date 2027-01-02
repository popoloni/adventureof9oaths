# Editing the seven games · Beta 8.0

## Beta 8.0

The seven manifests use `beta: 8` and `revision: "8.0"`. Build one game with `python3 tools/build.py 02-the-last-roman` or all seven archives with `python3 tools/package_beta8.py --isolate`. Keep the old storage keys, scene IDs, story flags and the [area and site indices](docs/POSIZIONI_BETA_8.md). The sections below this one document earlier releases.

- Book I keeps its own room layout, journal and scene selection. See [47-percorsi8.js](../books/01-house-of-tides/story/47-percorsi8.js) and [the route tests](../books/01-house-of-tides/qa/percorsi8.js).
- For II–VII, start with the book’s `explore.js` definitions and `mondo8.js` rules. [routes.js](../engine/world/routes.js) handles movement, observations, barriers, the map and returns. A home site is the location of the current narrative action. Match it to the floor and the background at this step. An optional observation must keep the mandatory step available.
- When editing an exit, test the reverse direction, a blocked attempt, the position after a reload and the return to the next action. When moving a character, retry any overlapping choices from the earlier build. Keep the objects, the speakers and the path to each interaction in sync.
- After changing the route, capture fresh traces from the built games and run `node tools/review_seeds73.js "$TRACES" dist` to refresh chapter entries. Rebuild, run `bash tools/check_beta8.sh`, then compare the ZIP digests. Update `tools/beta8_release_sha256.txt` only from tested archives. See [the reproduction notes](BETA8.md#verifiche).

## Beta 7.2

The seven manifests use `beta: 7` and `revision: "7.2"`. Keep save keys stable. The room ID `passerella` still identifies the walkable area. The damaged artwork and pennant belong to the race in Book I. Later appearances use the repaired pier. See [the changes by volume](BETA72.md) and [the test report](BETA72_TESTS.md).

## Beta 6 additions

Book I supplies its own scene scripts. The chest has a single owner at any instant. Update its state via `chestMove6` in [24-chest.js](../books/01-house-of-tides/story/24-chest.js) and use the floor lanes in that file to keep it clear of furniture. Inventory ownership and the saved room must agree. Check the original Beta 6 in-hand state and the older gesture mappings in [23-legacy.js](../books/01-house-of-tides/story/23-legacy.js). Run `chest6.js` and `house6.js` after editing the route.

In Books II–VII, start with [Book II](../books/02-the-last-roman). Root-level book scripts are appended after the episode engine. Each file has a separate role.

| File | Editing rule | Test after rebuilding |
| --- | --- | --- |
| `chronicle.js` | Keep one bilingual goal per chapter. The array index of an illustration is also its saved album ID. Append new entries without reordering existing ones. Use a scene or action key for the speech that opens it. | `node tools/performance.js` |
| `explore.js` | Keep route IDs and site indices stable. Declare safe left/right walking limits, foot height and observation point for each custom background. Check both directions after a road closes. | `node tools/explore6.js` |
| `trials.js` | Keep action flags stable. Define valid intermediate states and test wrong connections, reset and save/reload. Keep `tools/puzzle-route.js` up to date. IV allows two encounter orders for the same comparison. | `node tools/trials6.js` and `node tools/roadmap.js` |
| `assets/*.webp` | Assets are copied into this book’s Swift project and embedded in its HTML. Verify the backdrops, cutaways and touch targets in both languages. | `python3 tools/expansion_web6.py --dist dist` |

The on-disk save format remains revision 2 with content revision 5. Optional fields carry the album, route notes and trials. Use the book manifest’s `beta` field for the distribution number.


Run `python3 tools/build.py all` for the whole series or give the directory name of a single game, for instance `python3 tools/build.py 07-the-last-oath`. Each output runs on its own. The first book has custom scene scripts. The other six use the bilingual format below. See [the player guide and test commands](README_8_0_1.md) and [Beta 5 notes](BETA5.md) for the scope of the changes in [`v1.0.0-beta.5`](https://github.com/popoloni/adventureof9oaths/tree/v1.0.0-beta.5).

## Bilingual scripts for Books II–VII

Each `adventure.story` contains 20 sections. In a header such as `@01 nave einar sigurd yrsa fionn`, the fields are the chapter index, background, playable character and up to three visible NPCs. Section 00 is the tutorial and 19 is the epilogue. Match the chapter names in `titoli.json`, the cast and translated names in `characters.json`, and the sprite coordinates in `cast.json` and `props.json`.

Each pair of visible strings uses `Italian~English`. Separate speech lines with `^` and start a line with a speaker identifier and a colon for spoken dialogue. A leading `>` introduces the scene. Each action starts with a prefix, a stable ID in brackets and a space. Separate the remaining fields with a vertical bar. The ID must be unique within the book and match `[a-z][a-z0-9_-]+`. Keep the IDs used in Beta 2 saves, including optional actions, when adding, reordering or translating lines.

```text
@00 vallo lucio decimus
>Britannia, 410. Sul Vallo sono cinque mesi che aspettiamo la paga.~Britain, 410. We’ve been waiting five months for our pay on the Wall.
+[c00s1] fuoco Lampada~Lamp|lucio:Piove anche nel vecchio deposito. Fammi luce laggiù, vicino al pavimento.~It’s raining in the old store too. Give me some light down there by the floor.
```

This excerpt omits the surrounding actions. See [the second volume](../books/02-the-last-roman/adventure.story) for examples and [the compiler](../tools/episode.py) for validation.

| Prefix | Action |
| --- | --- |
| `.` | Inspect an object or perform an action |
| `:` | Talk to a visible character |
| `+` | Pick up an item |
| `!` | Use an item on an object or give it to a character |
| `&` | Combine two items into one in the bag |
| `=` | Ask a question with two possible replies, feedback on error and a successful outcome |
| `-` | Take an exit |
| `?` or `*` | Optional conversation or scenery detail |

A main action may supply a custom goal and hint as the last two fields. For a choice, put the correct reply before the distractor in the script. The compiler decides their display order from the ID and volume. A talk action uses the actor ID as its touch target and retains the bracketed ID as its completion flag.

### Prerequisites and reusable tools

Inventory belongs to the current chapter. Write pickups before their uses in the script so the compiler can resolve icon names. A pickup or combination creates an item named `item` followed by its stable flag. For example, `+[c04s0] lama` creates `itemc04s0`. Use `![id] icon @actor` for a handover and `&[id] first+second=result` for a combination. Supply a bilingual label after the recipe, followed by the dialogue field.

By default, each main action requires the previous main flag. The last main action ends the chapter. Override individual dependencies in the book’s optional `rules.json`. This example from [Book VI](../books/06-the-martyr-of-the-islands/rules.json) lets Leif pick up the knife and peg in either order. The combination needs both and leaves the knife in his bag.

```json
{
  "c04": {
    "c04s1": {"requires": []},
    "c04s2": {"requires": ["c04s0", "c04s1"], "keep": ["itemc04s0"]}
  }
}
```

- `requires` replaces the default prerequisite list. The runtime also checks that the player holds each ingredient.
- `keep` names input items to retain after an action. Other inputs are consumed, transformed or delivered.
- `bypass` lists steps that become unavailable without being marked as seen. See [Astrid’s room in Book IV](../books/04-the-map-beyond-the-sea/rules.json).

The [logic validator](../tools/logic.py) explores reachable pairs of completed flags and held items for each compiled chapter. It rejects missing prerequisites, unknown rules, unreachable main actions, bags exceeding four items and paths that stall before the final flag. This model covers the compiled chapter rules. Test puzzle gestures, optional conversations, dropped items and Book I’s custom callbacks separately.

Use `art/` for reusable sheets and `books/<id>/assets/emblema.webp` for the unique medallion. The `assets` array in each manifest selects the shared images to embed.

## Custom scene scripting for Book I

### 1. Set the identity

Create `books/<id>/book.json` using [Book I](../books/01-house-of-tides/book.json) as a structural example. Use a unique directory name, `id`, `package`, `html` and `storage`. Keep the storage key stable between releases of the same volume. Changing a title must not strand existing saves. The builder rejects duplicate storage keys.

The `opening` field identifies the first scene. `closeups` lists backgrounds where a tap triggers an action directly. `bottomDialogue` moves the dialogue box below a focal point. `sheets` contains sprite sheet names without extensions. The required `music` field is the file name without the `.mp3` extension. The builder looks in the book’s `assets/` and then in `art/shared/`. A development build can run without this file. The Beta 5 packager requires it in each project.

### 2. Supply story and art

The builder loads `story/00-characters.js`, then the shared engine, then the remaining JavaScript files under `story/` in name order. All run inside the same local game context. Keep story IDs stable across translations and releases.

| Book-owned code | Contract |
| --- | --- |
| Character data | Provide `names`, `labels`, `bio`, `heroId()`, `floorY()`, `actorHeight(id,y)`, `biography(entry)` and the portrait data. |
| Interaction rules | Provide `combine(a,b)`, `unusable(item)`, `onAnswer(index)`, `onDrag(hand,x,y)`, `directAction()` and `keepBagOpen()`. |
| Presentation | Provide `cover()`, `scenery()`, `finale()`, `icon()`, `sprite()`, `faces` and `portraitSheet()`. Use the engine’s drawing primitives and touch zones. |
| Tutorial | Provide `guided()`, `learned(key)`, `tutorial()` and `guideSwitch(x,y)`. Keep guidance optional and independent of puzzle completion. |
| Chapters | Register scenes via `scene(id, chapterIndex, background, startX, introduction, tasks, setup, initialInventory)`. Use zero-based indices into `titoli.json`. The built-in end transition is `fin`. |

Use `h()` for points of interest and `n()` for people. The setup function should only register current targets. Put changes to inventory, objectives and dialogue in action callbacks. An `ask()` choice is reconstructed from its originating action when a game is restored. Keep that action deterministic. A save contains data, without executable callbacks.

Use a 1500 × 1000 logical coordinate system. Put WebP images and any book-specific MP3 under `assets/`. The builder embeds them in both players. Supply the sprite bounds in `cast.json` and `props.json`. For archival PNGs in the iPad build, pass `--originals /path/to/matching-png-files` to the builder.

### 3. Translate, build and test

Italian strings in the script are the source keys. Place book translations in `books/<id>/locales/en.json` and shared UI translations in `engine/locales/en.json`. The builder reads two-letter catalogues from both folders. Several Beta 5 panels also use inline Italian and English pairs. Port those panels before adding another language.

```sh
python3 tools/build.py 01-house-of-tides
python3 tools/test_volumes.py
```

The second command builds two temporary test volumes with different starting scenes. It checks that an automatic save and a manual slot from one game stay separate from the other. The fixtures are technical tests and contain no material from future novels.

Add a solution route and tests under the new book’s `qa/`. Include alternate answers, incompatible items, resuming in a dialogue, pending choices, movement, language switching, manual overwrite and storage failure. Re-run the earlier books’ tests after shared engine changes.

Keep engine changes, book content and art in separate commits when possible. Check the branch head before updating the remote. Leave generated packages, local saves, working manuscripts and development captures out of Git.

## Directing a scene in any book

Keep the story and its art direction in the same book folder. These optional files are embedded at build time. Other books never need them at run time.

- `direction.json` maps each scene ID to a camera setup (`open`, `crossing`, `council`, `near` or `close`) and a default mood (`intent`, `alert`, `firm`, `uneasy`, `warm`, `dread` or `grief`). Set individual reactions in `cast`. Apply a new mood at a permanent story flag with `after`. Later matching cues take priority. For example, the storm in Book I changes from danger to grief at `i_lancio`.
- `players.json` assigns the alternate full-body pose (`still`) and three dialogue portraits (`steady`, `sad`, `warm`). Coordinates are pixels in the original WebP, in sheet, x, y, width, height order. Portraits use a square and omit height. Use `sign: -1` for left-facing standing poses. Include every referenced atlas in both `sheets` and `assets` of the manifest. Movement keeps the walking sheet from `cast.json`.
- `weather.json` selects effects by scene ID. The room identifies the surface of the water, windows, fire and other features of the painting. Set a signed wind strength. Apply changes to any subset of settings using the same flag keys in `after`. A level of zero turns an effect off. Keep effects behind the speakers unless they pass in front of the camera.

Keep idle poses fixed. Add deliberate movement to [the scene cues](../engine/07-direction.js) using a volume and stable action ID. A skippable sequence delays the action until the reach finishes. Put mutations in the action callback so both normal playback and skipping apply them once. For walkable areas, obstacles and foreground masks, edit [navigationMesh](../engine/06-navigation.js). Check pointer hits at the occluded edge and the approach point on each side.

Leave collectible objects out of background paintings. Book I uses `pickup` for physical props. In the later books the `+` step supplies the item and its hotspot. Only that discovery flag controls its original appearance. Use `drop` to consume or hand over an item in the story. The player can set down an item with `leaveItem` and retrieve it with a tap. The saved `loose` array retains its exact coordinates in that scene.

Run `node tools/performance.js`, `node tools/weather.js` and `node tools/objects.js` after rebuilding. They cover atlas bounds, pose and portrait changes, perspective, hit testing, display order, lighting changes, manual placement and recovery across saves.

## Puzzles, evidence and retained progress

- [Visual puzzles](../engine/15-puzzles.js) register a unique board key, volume, scene, hotspot, bilingual title, renderer and accepted data ranges. Keep drawing free of state changes. A successful **Continue** invokes the underlying action once. Add the gesture route to [puzzle-route.js](../tools/puzzle-route.js) and exercise both taps and drags with `node tools/puzzles.js`. Direct story calls alone skip the puzzle interface.
- [Evidence](../books/03-the-ninth-oath/evidence.json) uses the flag passed to `mark` as a key. Give each record a bilingual `title`, `source` and three `columns` in observed, reported and inferred order. Each string pair is an array in Italian, English order. An optional `board` describes a source comparison. Its `solution` maps each token to a zero-based target index. Test the order of discoveries and who has heard a claim with `node tools/investigation.js`.
- [Book I’s courtyard](../engine/17-side-rooms.js) keeps the same scene ID while `S.room` changes. Trips and waiting advance the patrol. A room stores its abandoned items, position and clocks until the player returns. On a permanent exit, recover outstanding items before applying the story’s inventory changes.
- [Save compatibility](../engine/01-compatibility.js) uses save revision 2 and content revision 5. Beta 2 revision 1 saves retain the original identifiers. Keep an existing action or evidence key attached to the same event. When changing a saved structure, update validation, migration and chapter snapshots together. Test against a separate historical build with `node tools/legacy.js /path/to/beta2/dist` before packaging.

## Reviewing an edit

Rebuild all seven games when changing the shared engine. Run the [regression commands](README_8_0_1.md#regression-tests), including the navigation, puzzle and investigation suites. Run the touch paths even if direct story checks pass. The [local playtest tools](../tools/devtools/README.md) can inspect goals, geometry and inventory, record gestures and locate the first replay difference. Build them separately after the games.

```sh
python3 tools/build.py all
python3 tools/devtools/build.py
node tools/devtools/test.js
```

Keep these offline development copies under `dist/dev/`. They use their own saves and can export traces containing a full game state. Package the production files with `python3 tools/package_beta7.py` using Python 3.10 or later. For a release, compare `dist/saga-beta7-2/SHA256SUMS` to [the published manifest](../tools/beta72_sha256.txt). Changes to the bilingual text in the ZIP affect its digest even when both games are unchanged. Compare screenshots only against an approved reference for the same renderer. Check the physical iPad separately for motion, finger reach, text size and audio.
