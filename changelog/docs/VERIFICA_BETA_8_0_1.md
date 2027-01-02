# Beta 8.0.1 · First review and preliminary fixes

For the current games, see the [second review, implementation and screenshots](BETA_8_0_1_REVIEW_2.md). This page records earlier builds.

[Fix plan](PIANO_BETA_8_0_1.md) · [Chapter guide](BETA_8_0_1.md) · [Archive checksums](https://github.com/popoloni/adventureof9oaths/blob/7bddfba16e89f4d4e3dc40c55fca42e50dbb4961/tools/beta8_release_sha256.txt)

These frames come from the games' canvas renderer at 966 × 644. They show the location or page to look for. The Italian and English games share the artwork. The first two examples reveal part of the ending.

### VII · Chapter 17 · The Last Oath

At Aila’s table, place the dated file, the two ships’ keys and Edric’s threads. Each has a reason to be there. After the second sentence, resume from the automatic save. The third line should still be blank. Read the page to Lifolf and listen to Fionn, Runa and Edric. Check that the signed text can still be read in the kitchen.

![Two sentences written on Aila’s sheet and a third line waiting for evidence](8.0.1/giuramento.jpg)

To see what changed across the story, start the prologue of III. Read to the closing words, then compare the other hand. In VII chapter 3, try to match the Ninth to a duty in the oldest register. The unmatched clause matters.

### VII · Chapter 2 · The catalogue

Pick any nine from the last sheet. On another visit, leave out a different pair. Both selections should be accepted. Open the Marks page again to see which forms this catalogue kept. The shapes have their own history, independent of the promises.

![Seven, five and eleven forms laid out for comparison in the English game](8.0.1/marchi.jpg)

### VI · Chapter 3 · Hrafn

Look for Lifolf’s cloth on the right, with Hrafn and the hands in the same close-up. The cloth itself is the touch target. No standing figures should appear on the foreground rocks.

![Hrafn on the shore beside the folded cloth](8.0.1/hrafn.jpg)

### IV · Chapter 3 · Constantinople

Check the dome through the arch. Revisit the city in chapters 13, 15 and 18, where the view changes. In the street, follow the passages on the edges of the scene. When a map fills the screen, the exits should disappear.

![Dome over the water and the warehouse street in the foreground](8.0.1/costantinopoli.jpg)

### Editorial decisions to review

The game uses the report’s proposed wording for I–VIII and the close, and the novel’s wording for IX. The fork for Mark VII and the closed diamond for Mark IX are working drawings. Volumes II and III retain first-person narration. The games use *lo jarl* and place the farmer’s question at clause IX in both languages. These are adaptation decisions for this branch. No novel was edited.

### Verification record

The [game build](https://github.com/popoloni/adventureof9oaths/commit/e2eaa64a365126b044976d4286617c7233340ad8) starts from [the reviewed 8.0 build](https://github.com/popoloni/adventureof9oaths/commit/42ccd0d14880cee5dbcd472ea3fa0b3fec5f1ff2). Documentation is kept separate from the ZIPs. [GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081) rebuilt each game on its own and then all seven together, and matched the seven published checksums.

| Test | Result on the game build |
|---|---|
| Full engine routes | 28 endings across seven volumes, IT and EN, with and without guidance. The image and crop checks covered 63,087 frames. |
| Debug and scenes | All 227 review starts opened in both languages. The route tests visited 167 positions in 24 areas. |
| Oaths | 210 page states resumed. All 90 readings of the clauses passed across III–VII and the two languages. |
| Marks | 514 touch actions including retries and reloads. All 55 ways of selecting nine out of eleven were accepted in each language. |
| Text and evidence | Checked 668 story steps, 242 discoveries and 63 rewritten cards in both languages. |
| Earlier saves | Loaded 20,261 checkpoints from the 28 original 8.0 runs. An old chooser closes when the corrected layout leaves a single target. The game waits for a new tap. An old save taken after a new scene keeps the player’s progress. Replay that chapter to see the addition. |
| Touch and movement | Tested the two language versions at 1024 × 768 and 1366 × 1024. The primary controls met the 44 pt target. The movement suite checked 840 walks, including altered gaits. |

[WebKit 27.2](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081/job/165112856439) completed all 28 browser routes. It rendered 72 checkpoints in 144 rotated views, reopened 102 illustrated test screens for the Marks and tested the seven emblems, 14 notes and seven UTF-8 downloads.

### iPad and the Wick close-up

The [initial run](https://github.com/popoloni/adventureof9oaths/actions/runs/53312510003/job/165102668021) asked Fionn to walk across a close-up of the grazing rights letter in VI chapter 14. The simulator correctly drew no walking frames over the letter. The revised test verifies both views of the letter, picks it up and uses it, checks that Fionn and Domnall reappear, then requires all three walking frames in the same chapter. [This check passed](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081/job/165112856438), including all 60 walking frames for VI. The [test changes](https://github.com/popoloni/adventureof9oaths/compare/e2eaa64a365126b044976d4286617c7233340ad8...e8ab240fae8c53524af7aba710f1b24b4381aa19) did not change the games or the archives.

[Volumes I and II](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081/job/165112856460) also passed the simulator run, including the native editor check in II. JavaScriptCore checked all 454 review entries across both languages.

[Volumes III–V](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081/job/165112856535) and [VI–VII](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081/job/165112856438) completed the remaining checks. All five jobs in [run 53315761081](https://github.com/popoloni/adventureof9oaths/actions/runs/53315761081) passed. All seven games compiled for arm64 and launched on the iPad A16 simulator with runtime 26.5. The six sequels restored 72 scene checkpoints and exercised 48 map openings.

A physical iPad remains the place to judge the touch feel, keyboard and sound. No physical device was used in this round.

### Preliminary fixes through 7bddfba

Four staging faults were corrected after the record above. No story text, image file, chapter ID or save key changed. The [checksums at 7bddfba](https://github.com/popoloni/adventureof9oaths/blob/7bddfba16e89f4d4e3dc40c55fca42e50dbb4961/tools/beta8_release_sha256.txt) identify that build. Those of the recorded run are in [c4405cb](https://github.com/popoloni/adventureof9oaths/blob/c4405cbf75452939d016278bc1f4d391af0ef6d4/tools/beta8_release_sha256.txt).

**Some pages opened after their scene had ended.** They now open before the line that follows them in the story, as VII c17s5 already did. The other eight are II c00s3 and c16s0, V c00s4 and c12s4, VI c13s5 and c19s4, VII c03s5 and c18s4. The list is `CUE` in [09-binding.js](../../engine/oaths801/09-binding.js). A player who skips the dialogue still meets the pages after it.

**In VI and VII people stood inside each other.** Where the figures are drawn large, two speakers now keep four tenths of their height between them instead of a fixed 160 units. The rule is `speakGap` in [00-runtime.js](../../engine/00-runtime.js). Some places are set by hand: VI chapters 2, 3, 6, 11, 13 and 15 in its `scena801.js`, VII chapter 13 in `giuramento744.js` and chapter 14 in `scena801.js`. In VI chapter 13 Aila and Einar now have the size they have in the other rooms. In chapter 15 Vestar stays in the hall until he has answered.

**In VII some pictures had slipped to another line.** They were tied to a position in the dialogue, and the dialogue had grown. In chapter 10 the crowd with the banner appeared at “How long for?” and the keys disappeared. The keys now stay until “By whom?”, and the banner comes with its words. In chapter 11 the harbour chain is back on the fight. In chapter 15 the sixth man stays in view on the line added after him. In chapter 18 the boy asks his question in the kitchen, not in an empty house.

**Some people were heard and not seen.** Haldor at the Thing (III), Svan (IV), Leif, Arni and Fionn (VI), Arnald, Lucius, Fionn, Einar, Sigurd and Astrid (VII) now stand in the room while they speak. The list is `GUESTS` in [08-guests.js](../../engine/oaths801/08-guests.js). Vestar in VI chapter 1 is in its `scena801.js`. Nine speakers still have no drawing: Torstein and Bjarni in VI, Tomas, Orm, Donnchad, the porter, Elin, Sigrid and Mara in VII. Letters and remembered answers stay without a figure.

| Check | Result on the corrected games |
|---|---|
| `bash tools/check_beta8.sh` | Passed. Each recorded game meets as many overlapping touch targets as before. |
| [staging801.js](../../tools/staging801.js) | Every page opens before its line. In 7,476 lines drawn from the recorded games of II to VII, whoever speaks in a wide scene and has a drawing is on stage. In 2,521 still frames of VI and VII the closest pair stands 0.34 of its height apart. The limit is 0.30. |
| Earlier saves | 27,032 saves written by the recorded 8.0.1 games open in the same state. Saves taken inside the nine scenes reach the end and meet each page once. |
| Volumes I to V | At every line of the recorded games the player’s character stands where it stood before. |
