# Editing the seven games

Run `python3 tools/build.py all` for the whole series or give the directory name of a single game, for instance `python3 tools/build.py 07-the-last-oath`. Each output runs on its own. The first book has custom scene scripts. The other six use the bilingual format below.

## Bilingual scripts for Books II–VII

Each `adventure.story` contains 20 sections. In a header such as `@01 nave einar sigurd yrsa fionn`, the fields are the chapter index, background, playable character and up to three visible NPCs. Section 00 is the tutorial and 19 is the epilogue. Match the chapter names in `titoli.json`, the cast and translated names in `characters.json`, and the sprite coordinates in `cast.json` and `props.json`.

Each pair of visible strings uses `Italian~English`. Separate speech lines with `^` and start a line with a speaker identifier and a colon for spoken dialogue. A leading `>` introduces the scene. The remaining lines define actions, with a vertical bar between fields. See [the second volume](books/02-the-last-roman/adventure.story) for examples and [the compiler](tools/episode.py) for validation.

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

An action may supply a custom goal and hint as the last two fields. Inventory belongs to the current chapter. The compiler assigns flags by chapter and step number. Preserve existing mandatory step indices when editing a released game or migrate the saves. Optional details have their own index sequence. Use `art/` for reusable sheets and `books/<id>/assets/emblema.webp` for the unique medallion of a volume. The `assets` array in each manifest selects the shared images to embed.

## Custom scene scripting for Book I

## 1. Set the identity

Create `books/<id>/book.json` using [Book I](books/01-house-of-tides/book.json) as a structural example. Use a unique directory name, `id`, `package`, `html` and `storage`. Keep the storage key stable between releases of the same volume. Changing a title must not strand existing saves. The builder rejects duplicate storage keys.

The `opening` field identifies the first scene. `closeups` lists backgrounds where a tap triggers an action directly. `bottomDialogue` moves the dialogue box below a focal point. `sheets` contains sprite sheet names without extensions. `music` is the basename of the optional instrumental MP3.

## 2. Supply story and art

The builder loads `story/00-characters.js`, then the shared engine, then the remaining JavaScript files under `story/` in name order. All run inside the same local game context. Keep story IDs stable across translations and releases.

| Book-owned code | Contract |
| --- | --- |
| Character data | Provide `names`, `labels`, `bio`, `heroId()`, `floorY()`, `actorHeight(id,y)`, `biography(entry)` and the portrait data. |
| Interaction rules | Provide `combine(a,b)`, `unusable(item)`, `onAnswer(index)`, `onDrag(hand,x,y)`, `directAction()` and `keepBagOpen()`. |
| Presentation | Provide `cover()`, `scenery()`, `finale()`, `icon()`, `sprite()`, `faces` and `portraitSheet()`. Use the engine’s drawing primitives and touch zones. |
| Tutorial | Provide `guided()`, `learned(key)`, `tutorial()` and `guideSwitch(x,y)`. Keep guidance optional and independent of puzzle completion. |
| Chapters | Register scenes via `scene(id, chapterIndex, background, startX, introduction, tasks, setup, initialInventory)`. Use zero-based indices into `titoli.json`. The built-in end transition is `fin`. |

Use `h()` for points of interest and `n()` for people. The setup function should only register current targets. Put changes to inventory, objectives and dialogue in action callbacks. An `ask()` choice is reconstructed from its originating action when a game is restored. Keep that action deterministic. A save contains data, without executable callbacks.

Use a 1500 × 1000 logical coordinate system. Put WebP images and optional MP3 audio under `assets/`. The builder embeds them in both players. Supply the sprite bounds in `cast.json` and `props.json`. For archival PNGs in the iPad build, pass `--originals /path/to/matching-png-files` to the builder.

## 3. Translate, build and test

Italian strings in the script are the source keys. Place book translations in `books/<id>/locales/en.json` and shared UI translations in `engine/locales/en.json`. Additional languages need matching two-letter catalogues in both folders. The selector enumerates the translations at build time.

```sh
python3 tools/build.py <id>
python3 tools/test_volumes.py
```

The second command builds two temporary test volumes with different starting scenes. It checks that an automatic save and a manual slot from one game stay separate from the other. The fixtures are technical tests and contain no material from future novels.

Add a solution route and tests under the new book’s `qa/`. Include alternate answers, incompatible items, resuming in a dialogue, pending choices, movement, language switching, manual overwrite and storage failure. Re-run the earlier books’ tests after shared engine changes.

Keep engine changes, book content and art in separate commits when possible. Check the branch head before updating the remote. Leave generated packages, local saves, working manuscripts and development captures out of Git.


## Directing a scene

Keep the story and its art direction in the same book folder. These optional files are embedded at build time. Other books never need them at run time.

- `direction.json` maps each scene ID to a camera setup (`open`, `crossing`, `council`, `near` or `close`) and a default mood (`intent`, `alert`, `firm`, `uneasy`, `warm`, `dread` or `grief`). Set individual reactions in `cast`. Apply a new mood at a permanent story flag with `after`. Later matching cues take priority. For example, the storm in Book I changes from danger to grief at `i_lancio`.
- `players.json` assigns the alternate full-body pose (`still`) and three dialogue portraits (`steady`, `sad`, `warm`). Coordinates are pixels in the original WebP, in sheet, x, y, width, height order. Portraits use a square and omit height. Use `sign: -1` for left-facing standing poses. Include every referenced atlas in both `sheets` and `assets` of the manifest. Movement keeps the walking sheet from `cast.json`.
- `weather.json` selects effects by scene ID. The room identifies the surface of the water, windows, fire and other features of the painting. Set a signed wind strength. Apply changes to any subset of settings using the same flag keys in `after`. A level of zero turns an effect off. Keep effects behind the speakers unless they pass in front of the camera.

Leave collectible objects out of background paintings. Book I uses `pickup` for physical props. In the later books the `+` step supplies the item and its hotspot. Only that discovery flag controls its original appearance. Use `drop` to consume or hand over an item in the story. The player can set down an item with `leaveItem` and retrieve it with a tap. The saved `loose` array retains its exact coordinates in that scene.

Run `node tools/performance.js`, `node tools/weather.js` and `node tools/objects.js` after rebuilding. They cover atlas bounds, pose and portrait changes, perspective, hit testing, display order, lighting changes, manual placement and recovery across saves.
