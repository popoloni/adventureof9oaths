# La Casa delle Maree · Beta 7.5

Questa beta aggiorna solo il volume I e corregge gli errori di continuità trovati nella 7.4. Estrai **01_La_Casa_delle_Maree_Beta7_5.zip** in una nuova cartella e conserva il progetto precedente. Su iPad apri `Maree.swiftpm` in Swift Playground. Su computer apri `La_Casa_delle_Maree.html` nel browser. Prima di cambiare progetto esporta i commenti. I salvataggi sono locali e una nuova copia potrebbe avere uno spazio di archiviazione separato.

## Che cosa cambia

| Cap. | Scena | Nella 7.5 |
|---|---|---|
| 2–18 | Mappa della Casa | Chi partecipa alla scena in corso non si incontra anche in un altro luogo. Nella 7.4 c’erano 49 incontri doppi, in 18 scene. |
| 6, 11, 13 | `v6capo`, `v6bianco`, `v6parete`, `v6ritorno`, `i_imbarco`, `i_mare` | In barca tutti poggiano i piedi sulle assi. Einar parla e osserva dal centro, senza salire sulla cima arrotolata. |
| 8 | `v8scafo` | Leif ripara la barca in cantiere. Le tavole hanno ribattini al posto delle viti. |
| 12 | `i_riparo` | La domanda sui massi non mostra più il marcatore «fionn>» ed è tradotta in inglese. |
| 13 | `i_mare` | La traversata avviene sotto la burrasca. L’insenatura è a destra della prua, come nel romanzo. |
| 13 | `tempesta` | Nelle tre tavole a tutta pagina il dialogo sta in basso e lascia liberi i volti. |
| 13 | `i_silenzio` | Il primo piano arriva al bordo inferiore dello schermo. |
| 17 | `notte17` | È notte. L’involto sta sul davanzale, si può toccare ed entra nella borsa quando Sigurd lo restituisce. |
| 18 | `camera` | La lucerna è libera sul suo ripiano e nessuno copre i nove segni. |

Per rivedere una scena tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Apri il capitolo e tocca la scena.

## Partite della 7.4

Il formato dei salvataggi non cambia. Una partita ferma alla notte del capitolo 17 ritrova l’involto sul davanzale. Una domanda rimasta aperta nel Riparo riprende con il testo corretto.

## Da disegnare

- **Capitolo 13** · In `i_lama` Sigurd impugna un pugnale, mentre il testo e il romanzo parlano di una spada. In `i_silenzio` la mano dovrebbe essere ancora stretta. Le due tavole sono a 750 × 500 pixel. Oltre metà delle altre arriva a 1536 × 1024.
- **Muro sul mare** · Coperta, pane e lanterna del patto sono dipinti nel fondale e si vedono sin dal capitolo 1.

## Verifiche

```sh
python3 tools/package_beta7.py --maree
node books/01-house-of-tides/qa/continuity75.js
```

`continuity75.js` controlla le correzioni in italiano e in inglese. Per riaprire le partite della 7.4, costruisci quella versione in un’altra cartella, registra i percorsi con `touch.js` e passa le due cartelle a `migrate75.js`.

```sh
old=$(mktemp -d)
git archive cb487671de78e92ce405fb03765244b7d01acbff | tar -x -C "$old"
(cd "$old" && python3 tools/build.py 01-house-of-tides && mkdir traces && TRACES="$PWD/traces" node books/01-house-of-tides/qa/touch.js)
node books/01-house-of-tides/qa/migrate75.js "$old/dist" "$old/traces"
```

## The House of Tides · Book I only

Beta 7.5 fixes continuity errors from 7.4. People who belong to the current scene no longer appear elsewhere on the map. Everyone aboard stands on the planks. The Chapter 13 crossing now takes place in the storm, with the inlet to the right of the bow, and the dialogue no longer covers the faces in the three full-page drawings. Leif repairs his boat in the yard. In Chapter 17 the wrapped fragment waits on the sill until Sigurd returns it, and in Chapter 18 the lamp stands clear of Yrsa.

Saves from 7.4 use the same format. Keep your previous copy because saves are local. To replay a scene, hold the title medallion for two seconds, release, enable debug and pick a chapter.
