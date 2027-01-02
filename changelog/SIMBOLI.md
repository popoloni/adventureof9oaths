# I simboli delle copertine · Cover emblems

I sette giochi usano le incisioni del fronte delle copertine KDP fornite dall’autore. Il motore disegna il medaglione del libro in uso sul titolo, sul diario, nell’indice, nella revisione e nelle prove che lo prevedono. In ogni archivio la stessa immagine è inclusa nel progetto Swift Playgrounds e nel file HTML offline.

| Volume | Simbolo | Lato in pixel | Beta |
|---|---|---:|---|
| I | [Onda](../books/01-house-of-tides/assets/emblema.webp) | 400 | 7.5.2 |
| II | [Aquila con SPQR](../books/02-the-last-roman/assets/emblema.webp) | 648 | 7.5 |
| III | [Nodo con IX](../books/03-the-ninth-oath/assets/emblema.webp) | 462 | 7.5 |
| IV | [Nave](../books/04-the-map-beyond-the-sea/assets/emblema.webp) | 430 | 7.4.4 |
| V | [Corona](../books/05-crowns-of-the-cold-sea/assets/emblema.webp) | 440 | 7.4.4 |
| VI | [Croce intrecciata](../books/06-the-martyr-of-the-islands/assets/emblema.webp) | 504 | 7.4.4 |
| VII | [Rosa dei venti](../books/07-the-last-oath/assets/emblema.webp) | 424 | 7.4.4 |

Il ritaglio mantiene la carta originale, rossa, blu o gialla secondo il ciclo. Solo per l’aquila sono ripetute due strisce di carta rossa sopra e sotto il disegno per conservare le estremità delle ali. Il ritaglio circolare avviene a schermo. Nel I il medaglione è più grande, la versione è letta dal libro e il registro di revisione del capitolo 14 contiene il testo aggiornato.

Tieni premuto per due secondi il medaglione sopra il titolo, rilascia e scegli **Attiva debug**. La revisione resta disattivata all’avvio. Esporta i commenti prima di cambiare progetto.

## Reproduction and checks

The game needs no external files. To reproduce the artwork from the author's seven original wrap JPEGs, use ImageMagick 7 and run `bash tools/extract-covers.sh /path/to/covers /tmp/marks`. Each lossless WebP is checked pixel by pixel against the decoded source region. The originals are not redistributed. The renderer clips each square tile to a disk.

To build and verify the collection, use Python, Node and Playwright WebKit.

```sh
python3 tools/package_beta7.py
(cd dist/saga-beta7-4 && sha256sum -c ../../tools/beta74_release_sha256.txt)
python3 tools/isolation.py
python3 tools/cover_web.py dist --out /tmp/cover-tests
```

The browser check compares the actual canvas image to the project's source and native resource. It tests short taps, a two-second hold, confirmation, the chapter index and leaving debug mode. [Volume III details](BETA75_III.md) · [SHA-256](../tools/beta74_release_sha256.txt)
