# The Nine Oaths · Beta 8.0.1 · Second review

Work stays on feature/beta8-0-1. Compare against 7bddfba, including its eight dialogue cues, speaker spacing, guest list and restored VII illustrations. Keep the game identifiers, offline packaging, language switching, existing saves and debug access.

## Implementation and acceptance plan

1. Remove the premature amendment rule in III, the repeated sanction in VII and the four quiz interruptions around the wax, the fire and the death. Keep the pauses following Sigurd and Lucius.
2. Stage the garden, the answer in the evidence room, the quay, the two delayed answers, the council and the evening at the grave. For the signing, replay the proofs, Lifolf’s question, the naming, the public reading, both signature orders and the kitchen response. Confirm the three sentences and both names on the sheet.
3. Give the four stages of the knife in II distinct illustrations. Compare the steel, the hands, the table and the inventory against the dialogue.
4. Restore the missing lines in I, IV, VI and VII in both languages. Check the key ring stays in Edric’s hand through the review decision.
5. Present the slab and the two copies before their explanations. Leave six duties in place in the register. Check that the notebook cannot give away a discovery.
6. Review the differences between the two sheets, Hrafn’s scale, the mantle and the embarkation. Check the nine additional speakers of VI and VII and the three new guests of III and IV.
7. Compare painted signs with the playable Marks, replace obsolete drawings and inspect Constantinople across chapters 2, 3, 10, 13, 15, 17 and 18.
8. Give each lasting object three interactions. Verify the Wall copy is third, the map has four surviving signs, the tablet counts 45 and 22, the wax remains blank and the mantle has three darns. Reopen each object from the bag.
9. Gate the prologue notebooks, change board feedback with the active card, test every additional answer and the choices on the jetty, the pledge and the dated copy. Count the last three sails by touch.
10. Check the edition wording, clues, notes, route labels, short headings, both language paths, saved positions and the debug jumps.

## Verification

Record the existing run before updating the engine. Regenerate review checkpoints from actual taps. Exercise wrong answers and retry, save and restore within an interaction, then finish the standalone games in Italian and English in both assistance settings. Verify the packaged bytes, browser behaviour and iPad simulators. Record failures separately from passes. Physical iPad play and timing of human decisions remain manual checks.

## Playing the changes

The revised builds still report 8.0.1. Use the [archive hashes](https://github.com/popoloni/adventureof9oaths/blob/ecb88e651921de57317941100fdeb5c323318ff6/tools/beta8_release_sha256.txt) to distinguish them from the six preliminary fixes. Keep an old copy of the app and export review comments before replacing it. The game never sends comments or recordings. On the title screen, hold the medallion for two seconds and release to enable chapter review.

| Volume | Suggested route | Check |
|---|---|---|
| I | Start a new game, then chapters 4, 8, 12 and 18 | Open Marks before and after the first tracing. The partial curve stays unnamed until the discovery at the mound. Compare the stone before and during the collapse. Listen to Fionn about the oath. |
| II | Prologue, 2–4, 12, 14–16 | Finish both conditions in the 410 pact. Press wax to bronze. Take either side of the jetty decision and listen when Sigurd packs. Fit the wax to the third copy, play joke or silence, follow the knife and compare Lucius’s buckle before sunset. |
| III | 2, 5–6, 11, 16–18 and epilogue | Follow the groove before hearing the conclusion. Answer Aila with a date. Open the bag in the accounts room. Take the House copy, place it with the other readings and finally put it with the amendment. Check the notebook before answering the rule question. |
| IV | Prologue, 2–3, 6, 8, 10, 13, 15–19 | Copy up to the burnt edge. Compare two scales and the changed stroke and turns. Put the fragment on the map of roads. Look for Shen and Yrsa. Choose a statement the witness could support, then try the two different replies at the quay. |
| V | 3, 5–7, 10–12, 15, 17–19 | Check the shipyard and the dry charcoal hint. Deliberately misplace a card in each row. Remember which report you give Sigurd. Cut three rows of fifteen, count twenty-two and place the tablet beside the agreement. Touch sails six to eight beyond the headland. |
| VI | 1–3, 5, 8, 10, 12–13, 15 and 17 | Look for Torstein, Hrafn and Bjarni. Recover the blank tablet, file it and give Runa the sheet. Test the order and its time limit. Advise Sigurd at council, visit the grave that evening and listen to Fionn in chapter 17. |
| VII | Prologue, 1, 3–4, 7–14, 17–19 | Match three duties. Find three darns. Confirm that the review has three readers before Edric releases the keys. Check Svan on the quay. Rescue the mantle, wait through the death and fold it in the next action. Try both orders at the signing and reopen the signed text in the kitchen. |

For a lasting object, touch it and its destination or drag it to the destination. On the wax, the fragment and the mantle, touch the actual rows, signs and repairs. The illustrated pocket in the bag keeps the object across changes of viewpoint. II–IV hide the two inherited notebook pages during their prologues.

### The knife and the grave

The first recollection shows fire, wood, rope and the blade. Einar’s later guesses about a doorway and a child must remain guesses.

![The knife in the fire in Volume II](8.0.1/blade.jpg)

The council hears Armod before the visit. The man with the axe answers Sigurd as a mourner.

![Sigurd and the man with the axe at Leif’s grave](8.0.1/grave.jpg)

### The Last Oath

Lifolf can point to the word he wants explained. The longer gloss stays in the journal. Fionn names the pact at the table. Edric reads its text to the assembly. He signs as copyist, then Runa signs. If he waits for everyone else, his name goes last.

![Lifolf points to the blank provenance line](8.0.1/provenance.jpg)

![The three sentences and the names with Edric signing first](8.0.1/signed.jpg)

### A correction to the speaker list

In VII chapter 1 the previous widow identifies Orm as her deceased husband. Behind the church the text introduces another widow. She is the person who says that she cannot wait a winter. The portrait and bilingual label follow that line. Old saves at that reply use the same correction.

## Regression procedure

Run from the repository root with a fresh trace folder. For the last command, build the previous tip 7bddfba in its own worktree and record its traces with its original touch tools.

```sh
export TRACES="$(mktemp -d)"
python3 tools/package_beta8.py --isolate
diff -u tools/beta8_release_sha256.txt dist/saga-beta8/SHA256SUMS
bash tools/check_beta8.sh
node tools/tablet8.js
node tools/resume801.js "$OLD_DIST" "$OLD_TRACES" dist
```

The previous save check samples distinct checkpoints. It reopens dialogues, pending choices, pages, chapter starts and endings. A retired page resumes at its original exit. The new page format preserves gesture state. Touch tests cover the three proofs, both possible signature orders, every added wrong answer, individual board feedback, tap and drag, reopening the notebook and restoring each illustrated activity.

## Reader test still to run

Recruit three or four people unfamiliar with the novels. Have each try I, III and VII unaided. Keep an anonymous record of volume, chapter, language, device, guide setting, stops over one minute, hints, skipped dialogue and what the player tried next. Ask after play, without showing the answers.

1. What are the nine Marks and who made them?
2. Who decides when the silence of the Ninth Oath ends?
3. What does the Last Oath ask of Edric?

Check especially whether the reader treats the origin of the Marks as unknown and can explain why the Ninth changed. Keep human reactions separate from automated completion results.
