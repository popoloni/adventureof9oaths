# Adding a volume

The seven novels share a runtime. Only Book I currently contains an adaptation. Each future volume gets its own directory, release package and storage namespace.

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

