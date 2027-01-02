"""Reproducible, stand-alone Swift Playgrounds + HTML builds of the seven books."""
import argparse
import hashlib
import json
import subprocess
import sys

from package_beta6 import ROOT, OUT, package
from package_beta7 import NAMES as OLD_NAMES, LEADS, check_game


DEST = OUT / 'saga-beta8'
REVISION = '8.0.2'
NAMES = [name.split('_Beta')[0] + '_Beta' + REVISION.replace('.', '_') + '.zip' for name in OLD_NAMES]


def guide(src, book, app, page):
    n = book['volume']
    it, en = LEADS[n]
    pocket_it = pocket_en = ""
    if n == 1:
        journal_it = """Al porto parla con Runa e metti la cassa di Einar nella borsa.
Se la posi, ritrovala sulla mappa. Nel diario confronta due schede.
Anche un percorso facoltativo può cambiare ciò che saprai del patto."""
        journal_en = """At the harbour talk to Runa and put Einar’s chest in the bag.
If you put it down again, find it on the map. Compare two entries in
the journal. A detour can change what you know about the oath."""
    else:
        pocket_it = """

Nella borsa tocca la tasca sotto gli oggetti per rivedere il ricordo
del volume e le osservazioni raccolte, anche se hai cambiato personaggio.
Quando la storia ti chiede di usarlo, trascinalo sul bersaglio oppure
tocca prima l’oggetto e poi il bersaglio. Esamina i dettagli indicati."""
        pocket_en = """

Tap the pocket below the other items in your bag to inspect the keepsake
and your observations, even after a change of character. When asked to
use it, drag it to the target or tap the item and then the target.
Examine individual details when prompted."""
        journal_it = """Le frecce sulla scena portano ai luoghi vicini. Tocca una stella
per osservare un dettaglio. Il segno di spunta indica che lo hai già
esaminato. Puoi tornare sul posto, parlare e usare la stessa borsa.
Tocca il nome del luogo o Pianta per orientarti. Puoi tornare a un
luogo visitato se la strada è libera. Se un passaggio è chiuso,
toccalo per capire perché. Durante le emergenze accompagna il gruppo
a piedi. Nel diario cerca le piste di chi stai guidando. Confronta
due indizi sul posto o nel diario. Durante una prova usa Indizio."""
        journal_en = """Follow an arrow in the scene to a neighbouring place. Tap a star
to observe a detail. A tick means you have examined it. You can go
back, talk to people and use the same bag.
Tap the place name or Map to check your bearings. Revisit a known
place if the route is clear. Tap a blocked exit to learn why it is
closed. During a rescue, lead the group on foot. Look in the journal
for the current character’s leads. Compare two clues there or on
site. Tap Hint during a puzzle."""
    keyboard_it = "  Su iPad, se i tasti non compaiono, tocca Tastiera nella nota.\n" if n == 2 else ""
    keyboard_en = "  On iPad, tap Keyboard in the editor if no keys appear.\n" if n == 2 else ""
    return f"""{book['name']}   /   {book['edition']}
Enrico Papalini · I nove giuramenti · Volume {n} · 1.0.0 Beta {book['revision']}

ITALIANO

1. Prima di aggiornare, salva i progressi in uno spazio manuale libero
   e conserva il vecchio progetto. Estrai lo ZIP in una nuova cartella.
2. Su iPadOS 17 o successivo apri il progetto completo {app}
   in Swift Playgrounds e premi ▶. Usa l’iPad in orizzontale.
   Su Mac o PC apri {page} in un browser con JavaScript
   attivo. L’anteprima di File può bloccare il gioco.
3. Per una nuova partita scegli IT e Inizia. Puoi giocare offline.

REVISIONE DELLE SCENE   ·   DEBUG DISATTIVATO ALL’AVVIO

Nella schermata iniziale tieni premuto per 2 secondi il medaglione
rotondo sopra il titolo, poi rilascia e scegli Attiva debug.
Tocca il capitolo desiderato, dal prologo all’epilogo.
{("Nel volume I puoi poi scegliere la singola scena." if n==1 else "Da qui puoi giocare il capitolo e le sue deviazioni.")}

• Commenta apre una nota sulla scena. Indica punto permette prima
  di toccare un dettaglio. Salva il commento per aggiungerlo al log.
{keyboard_it}• Titolo riapre l’indice. Riprendi torna alla prova in corso.
• Esporta log prepara un file TXT con tutti i commenti del volume.
  Su iPad usa Salva su File. Nel browser controlla i download.
• Disattiva ripristina la partita normale. Le partite di prova sono
  temporanee. I commenti restano in questo progetto o browser.
  Per ritrovarli riattiva il debug. Prima di eliminare o sostituire
  il gioco esporta il log. Nessun dato viene inviato automaticamente.

{it}

Tocca il terreno per muoverti e le persone per parlare. Tieni premuto
per vedere i punti interattivi. Nella borsa scegli un oggetto e tocca
il bersaglio, oppure trascinalo. Tocca per avanzare nei dialoghi.

{journal_it}

Apri il taccuino e tocca Marchi o Giuramenti. Le pagine si aggiornano
con le tue scoperte. Per rigiocare un capitolo usa la revisione.{pocket_it}

Continua riprende la partita salvata automaticamente. Da Pausa puoi
regolare l’audio, ridurre il movimento e aprire Salvataggi per usare
i tre spazi manuali. Riapri lo stesso progetto o lo stesso HTML nel
medesimo browser. Un nuovo progetto potrebbe non vedere i vecchi dati.
I salvataggi su iPad e nel browser sono separati. In caso di problemi
controlla la memoria disponibile e i permessi di archiviazione del
browser ed esci dalla navigazione privata.

ENGLISH

1. Before updating, save your progress in a free manual slot and keep
   the previous project. Extract the ZIP into a new folder.
2. On iPadOS 17 or later open the entire {app} project in
   Swift Playgrounds and tap ▶. Turn the iPad to landscape.
   On Mac or PC open {page} in a browser with JavaScript
   enabled. File previews may block the game.
3. For a new game, select EN and Begin. You can play offline.

SCENE REVIEW   ·   DEBUG IS OFF AT LAUNCH

Hold the round medallion above the title for two seconds. Release it
and tap Enable debug. Choose any chapter from prologue to epilogue.
{("In Book I, choose an individual scene next." if n==1 else "Play the chapter and explore its side paths.")}

• Comment pauses the scene. To flag a detail, tap Mark a spot and
  touch the detail. Save your comment to append it to the log.
{keyboard_en}• Title returns to the index. Resume continues your test game.
• Export log creates a TXT with all comments for this volume. Use
  Save to Files on iPad or check your browser downloads.
• Disable restores your ordinary game. Test games are temporary.
  Comments are local to this project or browser. Re-enable debug to
  export them again. Export before replacing or removing the game.
  The game never sends your comments anywhere automatically.

{en}

Tap the ground to move and people to talk. Hold to reveal hotspots.
In the bag, select an item and tap a target or drag the item to it.
Tap to advance dialogue.

{journal_en}

Open the journal and tap Marks or Oaths. The pages update as you make
discoveries. Use scene review to replay a chapter.{pocket_en}

Continue restores your autosave. Pause to adjust the sound, reduce
motion or open Saved games for three manual slots. Reopen the same
project or the same HTML file in the same browser. A new project
may not have access to earlier saves. Browser and iPad saves are
separate. If saving fails, check available space and browser storage
permissions and leave private browsing.
""".encode('utf-8')


def digest(path):
    return hashlib.sha256(path.read_bytes()).digest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--built', action='store_true', help='Use an existing full build')
    parser.add_argument('--isolate', action='store_true', help='Compare a separate single-book rebuild')
    args = parser.parse_args()
    if not args.built:
        subprocess.run([sys.executable, 'tools/build.py', 'all'], cwd=ROOT, check=True)
    metadata = sorted((ROOT/'books').glob('*/book.json'))
    assert len(metadata) == len(NAMES) == 7
    DEST.mkdir(parents=True, exist_ok=True)
    hashes = []
    for n, (meta, name) in enumerate(zip(metadata, NAMES), 1):
        book, src = json.loads(meta.read_bytes()), meta.parent
        assert book['revision'] == REVISION and book['id'] == src.name
        check_game(n, src, book)
        native = OUT / (book['package'] + '.swiftpm')
        web = OUT / (book['html'] + '.html')
        manifest = (native/'Package.swift').read_text(encoding='utf-8')
        assert 'displayVersion: "1.0.0"' in manifest and 'bundleVersion: "802"' in manifest, name
        extra = src / ('story/47-percorsi8.js' if n == 1 else 'mondo8.js')
        assert extra.read_bytes() in (native/'Resources/gioco.js').read_bytes()

        def fingerprint():
            return {p.relative_to(OUT): digest(p) for p in [web, *native.rglob('*')] if p.is_file()}

        if args.isolate:
            together = fingerprint()
            subprocess.run([sys.executable, 'tools/build.py', src.name], cwd=ROOT, check=True)
            assert fingerprint() == together, name + ': single-volume build differs'
        hashes.append(package(src, n, name, edition=8, guide_factory=guide, destination=DEST))
    assert sorted(p.name for p in DEST.glob('*.zip')) == NAMES
    (DEST / 'SHA256SUMS').write_text('\n'.join(hashes) + '\n', encoding='ascii')


if __name__ == '__main__':
    main()
