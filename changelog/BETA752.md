# La Casa delle Maree · Beta 7.5.2

Il volume I riparte dalla [7.5.1 su main](https://github.com/popoloni/adventureof9oaths/commit/20db14233e1544c804f79c55b0636bdf2d308c1b). Le modifiche riguardano le due tavole della tempesta, il muro sul mare e le dieci note di revisione dal n. 56 al n. 65. Gli altri sei pacchetti conservano la stessa impronta SHA-256.

## Come provarla

Estrai `01_La_Casa_delle_Maree_Beta7_5_2.zip`. Su iPad apri `Maree.swiftpm` in Swift Playground. Su Mac o PC apri `La_Casa_delle_Maree.html` nel browser. Prima di aggiornare conserva la copia precedente e salva la partita in uno spazio libero. La compatibilità del formato dei salvataggi non trasferisce automaticamente i dati tra app o cartelle diverse.

Per raggiungere una scena tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. Apri il capitolo e seleziona la scena. Dal titolo puoi esportare le note. La revisione resta facoltativa.

## Cosa controllare in gioco

| Capitolo e scena | Riferimento | Risultato atteso |
| --- | --- | --- |
| 1 · `sbarco` e visite successive | Muro sul mare | Dal porto raggiungi il muro. Le pietre sono nude. Nel 14 compare la sola coperta umida da esaminare. Nella notte del 17 il muro è ancora vuoto finché i cinque si riuniscono per il patto. Pane, lanterna e coperta del patto restano nelle due scene dell'incontro. Anche l'anteprima di una partita salvata mostra il momento giusto. |
| 13 · `i_lama`, `i_silenzio` | Tavole e n. 57 | Sigurd impugna una spada. Il coltello che cade è quello di Arvid. Nella tavola successiva Sigurd stringe ancora l'elsa e tiene chiusa anche l'altra mano. |
| 13 · `tempesta` | N. 56 e 58 | Aila, Fionn e Yrsa sono alla barca. Sigurd è in ginocchio sulla riva. Dopo che Einar lo aiuta, tutti e cinque sono a bordo. Per leggere il canale osserva la schiuma a destra della prua. |
| 15 · `deposizioni15`, `consiglio15` | N. 59–61 | Nomi, posizioni e date restano leggibili sotto il dialogo. |
| 16 · `prima16` | N. 62 | Sigurd attraversa la passerella a passi alternati. Prova a salvare e a riprendere durante il passaggio. |
| 18 · `nome` | N. 63 | Einar resta seduto accanto a Sigurd anche mentre riferisce quanto ha sentito. |
| Epilogo · `scrivano` | N. 64–65 | Fionn scrive a Niall. Le tre scelte cambiano il foglio davanti a lui. Al termine ripiega e sigilla il rapporto, che passa nella borsa. La lettera di Brigid resta distinta. Uscendo incontra Aila sulla strada del porto. |

## Verifiche ripetibili

Il [workflow del volume I](../.github/workflows/maree752.yml) ricrea il pacchetto, ne controlla l'impronta e confronta il progetto estratto con quello compilato. Per ripetere localmente i controlli sulla storia e sulle scene servono Python 3 e Node.js.

```sh
python3 tools/package_beta7.py --maree
for test in percorso scelta touch sea6 island6 pact6 house6 chest6 continuity75 words751 wall752 tempesta752 staging752 epilogo752; do
  node "books/01-house-of-tides/qa/$test.js" dist/Maree.swiftpm/Resources/gioco.js
done
```

Per verificare le partite della 7.5.1, genera le quattro tracce di tocco nella copia precedente con la variabile `TRACES` impostata su una cartella vuota. Esegui `migrate75.js` nella nuova copia passando la vecchia cartella `dist`, la cartella delle tracce e la cartella contenente il nuovo progetto. Il controllo riapre anche domande in sospeso e dialoghi interrotti.

## Risultati sul pacchetto

- Il [controllo su GitHub Actions](https://github.com/popoloni/adventureof9oaths/actions/runs/53208171553) usa il [codice di gioco verificato](https://github.com/popoloni/adventureof9oaths/commit/0a131c74f61230f64316910f3df7b6a2e6ef7a3d). L’impronta del progetto iPad estratto dallo ZIP coincide con quella del progetto compilato da Xcode 26.6.
- Sul [simulatore iPad A16 con sistema 26.5](https://github.com/popoloni/adventureof9oaths/actions/runs/53208171553/job/164770623047) Xcode ha installato e avviato il progetto. Il controllo dello schermo ha verificato che il gioco disegnasse la prima schermata. La [compilazione per iPad](https://github.com/popoloni/adventureof9oaths/actions/runs/53208171553/job/164770623216) ha verificato anche le risorse. Non è stato eseguito un collaudo su dispositivo fisico.
- La [prova nativa delle scene](https://github.com/popoloni/adventureof9oaths/actions/runs/53208171553/job/164770622924) ha controllato le 107 scene registrate dal motore, i salvataggi manuali e automatici e la camminata nella scena `chiave`. Il conteggio comprende anche le scene che il singolo percorso automatico non attraversa.
- Quattro percorsi WebKit completati, con 105 scene e 281 azioni ciascuno, nelle due lingue con e senza guida. Verificati anche la ripresa della partita, i tre spazi di salvataggio, i commenti e l’esportazione delle note.
- Riaperti nel motore estratto dallo ZIP 4.638 stati della 7.5.1 e 4.650 della 7.4. Ciascuna serie comprende 328 domande in sospeso. I test storici sulla Beta 2 confermano gli stessi cinque casi già incompatibili nella 7.4.
- Il controllo degli enigmi ha esplorato 945 stati e 6.282 transizioni, con almeno una via d’uscita da ogni stato visitato. Il controllo della lettera copre le otto combinazioni delle tre decisioni in entrambe le lingue, anche saltando il dialogo.
- Il file `01_La_Casa_delle_Maree_Beta7_5_2.zip` contiene 111 file e occupa 68.090.687 byte. SHA-256 `8659b8ccba058ced0ecfb69b647230fc19b200e9f458bc2de3c6661c44cd5e30`.

## The House of Tides · Book I

Beta 7.5.2 builds on 7.5.1. The sea wall changes as the story progresses. Sigurd keeps hold of his sword, and all five friends board the skiff before you read the channel. The evidence panels stay clear of the dialogue. Sigurd crosses the planks on foot, and Einar sits beside him in the chamber. In the epilogue, Fionn revises his report to Niall on screen, seals it and puts it in his bag before meeting Aila on the way to the harbour.

To inspect a scene, hold the medallion above the title for two seconds, release it and select **Enable debug**. Choose a chapter, then a scene. Return to the title to export your notes.
