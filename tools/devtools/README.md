# Local playtest tools

Build the seven titles from the repository root, then create the instrumented copies.

```sh
python3 tools/build.py all
python3 tools/devtools/build.py
node tools/devtools/test.js
```

Open any HTML under `dist/dev/` directly in a modern browser. Use `python3 tools/devtools/build.py --book 4` to refresh just one volume. The seven-title test requires all seven copies. Only this extra build adds the inspector, trace recording and the optional attempt log. The shipped HTML and Swift projects stay unmodified. Local saves for these copies use a separate `.dev` namespace. Rebuild the development copies after changing the game.

## Inspect a scene

The toggle shows walkable areas in green, blocked rectangles in red, foreground masks in violet and unreachable cells in pink. Gold boxes mark the engine’s hotspots. Dashed blue lines connect them to their approach positions, and the active route is white. Masks can occlude a part of an actor without hiding its entire box. Check `visible` in Geometry for the centre and test the actual touch through the game.

Move over the stage to read the pointer in the same 1500 × 1000 coordinates used by the game. The panel shows the scene, clocks, selection, inventory, dropped items, evidence, witnesses, inquiry, puzzle state and story flags. Steps lists missing prerequisite flags and objects in books II–VII. The first volume uses custom callbacks, so the inspector shows its tasks, completion flags and current objective. The controls hide the panel or geometry independently.

## Record and verify

1. Release all fingers and press **Record**. You can start on the title screen or during play. The snapshot captures the game save, clocks, UI and a copy of the development slots.
2. Play the section you want to test, including drags, overlapping hotspots, pause or a manual save. Press **Stop**.
3. Press **Replay** to check every frame, pointer event and checkpoint against a fresh game instance using in-memory saves and silent audio. The live game keeps running independently. Replay verifies the captured session without redrawing it onscreen.
4. Use **Export JSON** to retain the trace. **Open saved trace** allows another test using the same offline build. A different book, save version, content revision or release HTML digest is rejected before playback.

Replay reports the first differing zero-based row, field, clock and scene. The trace stores input coordinates, resulting target IDs, chosen answers, delayed actions and a compact frame/state fingerprint. If a gesture changes, inspect its target sequence first. The fingerprint compares renderer commands and logical state. It cannot detect device-specific font or rasterisation differences. Use the screenshot checks separately. At 150,000 rows, recording stops accepting input and marks the session incomplete. Use short recordings to stay below that limit and the 64 MB import limit.

## Review plausible attempts

**Record unhandled attempts** is off by default. When enabled it observes item interactions reaching the generic fallback, grouping scene, object, target, goal, bag, flags, response and repetition count. Use **Export** before closing the tab, or **Clear** to discard them. The log lives in memory. An exported session can contain a complete save and story spoilers, so share only the data needed for a playtest.

## Verifiche in italiano

Dalla radice del progetto esegui i tre comandi iniziali. Apri uno dei file HTML in `dist/dev/`. Le copie di sviluppo funzionano offline e usano salvataggi separati. La mappa evidenzia terreno, ostacoli, maschere, punti di interazione e avvicinamento. Apri **Steps** per capire quali prove o oggetti mancano.

Tocca **Record**, esegui i gesti e poi tocca **Stop** e **Replay**. La verifica si ferma alla prima differenza e indica il numero della riga, a partire da zero. **Export JSON** salva la prova per una replica sulla stessa versione. Attiva **Record unhandled attempts** solo se vuoi raccogliere localmente i tentativi che hanno ricevuto una risposta generica. Durante il collaudo chiedi alla persona che gioca «Che cosa ti aspettavi che accadesse?».
