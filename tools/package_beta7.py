"""Build the bilingual Beta 7 releases and verify every ZIP member."""
import argparse
import json
import re
import subprocess
import sys

from package_beta6 import ROOT, OUT, package


DEST = OUT / 'saga-beta7-4'
NAMES = [
    '01_La_Casa_delle_Maree_Beta7_5_2.zip',
    '02_L_Ultimo_Romano_Beta7_4_6.zip',
    '03_Il_Nono_Giuramento_Beta7_5.zip',
    '04_La_Mappa_oltre_il_Mare_Beta7_4_4.zip',
    '05_Corone_del_Mare_Freddo_Beta7_4_4.zip',
    '06_Il_Martire_delle_Isole_Beta7_4_4.zip',
    '07_L_Ultimo_Giuramento_Beta7_4_4.zip',
]

# Each lead points to a new scene without disclosing its solution.
LEADS = {
    1: (
        'Sull’isola osserva la baia da più punti. Dove si trovava ciascuno\n'
        'dei ragazzi? Prova a ricostruire cosa poteva vedere da lì.',
        'On the island, study the bay from different angles. Where was each\n'
        'of your friends standing? Work out what they could see from there.',
    ),
    2: (
        'Il prologo è ambientato sul Vallo, in Britannia. Apri il cofano\n'
        'con Lucius e osserva che cosa rivela la luce nel deposito.\n'
        'Per rigiocare solo il prologo usa la revisione delle scene.',
        'The prologue takes place on the Wall in Britain. Open the pay chest\n'
        'with Lucius and see what the light reveals in the storehouse.\n'
        'To replay just the prologue, use scene review.',
    ),
    3: (
        'Nella Casa prendi nota dei percorsi tra le stanze. Quando si alza il\n'
        'fumo, quali punti di riferimento riesci ancora a distinguere?',
        'In the House, note how the rooms connect. Which landmarks can you\n'
        'still recognise once the smoke rises?',
    ),
    4: (
        'A Costantinopoli osserva la tenda e le porte del deposito. Confronta\n'
        'ciò che vedi con i vicoli tracciati sulla carta.',
        'In Constantinople, study the awning and the storehouse doors. Compare\n'
        'what you see with the alleys drawn on the map.',
    ),
    5: (
        'Segui il viaggio delle dodici copie. Undici giorni dopo, chi può\n'
        'aiutare Einar a capire che cosa è successo sulla strada?',
        'Follow the twelve copies as they travel. Eleven days later, who can\n'
        'help Einar understand what happened on the road?',
    ),
    6: (
        'A Birsay accompagna Yrsa oltre la soglia. Che cosa cambia se ascolti\n'
        'dall’altro lato del muro? Considera la fonte di ogni verso.',
        'In Birsay, follow Yrsa across the threshold. What changes if you\n'
        'listen from the other side of the wall? Trace the source of each line.',
    ),
    7: (
        'Ricostruisci il viaggio del foglio a Kirkwall. Chi poteva averlo\n'
        'in mano a mezzogiorno? Al porto osserva la linea sull’acqua.',
        'Trace the sheet’s journey through Kirkwall. Who could have held it\n'
        'at noon? At the harbour, watch the waterline.',
    ),
}


def guide(src, book, app, page):
    n = book['volume']
    it, en = LEADS[n]
    if n == 1:
        journal_it = """Al porto parla con Runa e tocca la cassa di Einar per metterla nella
borsa. Se la posi, cercala sulla mappa. Nel taccuino scegli Confronta
e seleziona due schede per verificare se gli indizi concordano."""
        journal_en = """At the harbour, talk to Runa and tap Einar’s chest to put it in your
bag. If you put it down, find it on the map. In the notebook, choose
Compare and select two cards to see if the clues agree."""
    else:
        journal_it = """Quando compare Esplora, segui le uscite e confronta le osservazioni.
Tocca Alla storia per tornare alla scena. Nel taccuino apri Piste e
ricordi per rivedere obiettivi, indizi e immagini. Se ti blocchi
durante una prova, tocca Indizio."""
        journal_en = """When Explore appears, follow the exits and compare observations.
Tap Story to return to the scene. In the journal, open Trails &
memories to review goals, clues and illustrations. If you get stuck
on a puzzle, tap Hint."""
    keyboard_it = "  Su iPad, se i tasti non compaiono, tocca Tastiera nella nota.\n" if n == 2 else ""
    keyboard_en = "  On iPad, tap Keyboard in the editor if no keys appear.\n" if n == 2 else ""
    return f"""{book['name']}   /   {book['edition']}
Enrico Papalini · I nove giuramenti · Volume {n} · Beta {book['revision']}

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

Continue restores your autosave. Pause to adjust the sound, reduce
motion or open Saved games for three manual slots. Reopen the same
project or the same HTML file in the same browser. A new project
may not have access to earlier saves. Browser and iPad saves are
separate. If saving fails, check available space and browser storage
permissions and leave private browsing.
""".encode('utf-8')


def books():
    sources = sorted((ROOT / 'books').glob('*/book.json'))
    if len(sources) != len(NAMES):
        raise ValueError('Expected seven books')
    for n, (meta, name) in enumerate(zip(sources, NAMES), 1):
        book = json.loads(meta.read_bytes())
        revision = {1: '7.5.2', 2: '7.4.6', 3: '7.5'}.get(n, '7.4.4')
        if book.get('revision') != revision or (book['volume'], book['beta'], book['id']) != (n, 7, meta.parent.name):
            raise ValueError(f'Wrong book or edition in {meta}')
        yield n, meta.parent, name, book


def check_game(n, src, book):
    # The beta number alone cannot distinguish an early build from a final one.
    game = (OUT / (book['package'] + '.swiftpm') / 'Resources/gioco.js').read_bytes()
    if b'function reviewSubmit73(' not in game or (src/'review73.json').stat().st_size==0:
        raise ValueError(f'Missing scene reviewer in {src.name}')
    chapter = src / ('story/38-saga7.js' if n == 1 else 'saga7.js')
    if chapter.read_text(encoding='utf-8').encode('utf-8') not in game:
        raise ValueError(f'Outdated game script for {src.name}')
    if n > 1:
        stage = (src / 'stage74.js').read_text(encoding="utf-8").encode("utf-8")
        if not stage.strip() or stage not in game:
            raise ValueError(f'Stale 7.4 stage or missing dialogue ID in {src.name}')
    embedded = re.sub(b'</script', lambda match: b'<\\/' + match[0][2:], game, flags=re.I)
    if embedded not in (OUT / (book['html'] + '.html')).read_bytes():
        raise ValueError(f'Web and Swift versions differ for {src.name}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--built', action='store_true', help='Use a just completed tools/build.py all')
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument('--maree', action='store_true', help='Build and package only Volume I 7.5.2')
    scope.add_argument('--romano', action='store_true', help='Build and package only Volume II 7.4.6')
    scope.add_argument('--nono', action='store_true', help='Build and package only Volume III 7.5')
    args = parser.parse_args()
    releases = list(books())
    dest = DEST
    if args.maree:
        releases, dest = releases[:1], OUT / 'maree-beta7-5-2'
    elif args.romano:
        releases, dest = releases[1:2], OUT / 'romano-beta7-4-6'
    elif args.nono:
        releases, dest = releases[2:3], OUT / 'nono-beta7-5'
    if not args.built:
        source = releases[0][1].name if len(releases) == 1 else 'all'
        subprocess.run([sys.executable, 'tools/build.py', source], cwd=ROOT, check=True)
    for n, src, name, book in releases:
        check_game(n, src, book)
    dest.mkdir(parents=True, exist_ok=True)
    hashes = [package(src, n, name, edition=7, guide_factory=guide, destination=dest)
              for n, src, name, book in releases]
    if sorted(p.name for p in dest.glob('*.zip')) != [release[2] for release in releases]:
        raise ValueError(f'Unexpected ZIPs in {dest}')
    (dest / 'SHA256SUMS').write_text('\n'.join(hashes) + '\n', encoding='ascii')


if __name__ == '__main__':
    main()
