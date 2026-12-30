"""Build and validate the seven independent bilingual Beta 6 downloads."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist'
DEST = OUT / 'saga-beta6'
NAMES = [
    '01_La_Casa_delle_Maree_Beta6_Rev2.zip',
    '02_L_Ultimo_Romano_Beta6.zip',
    '03_Il_Nono_Giuramento_Beta6.zip',
    '04_La_Mappa_oltre_il_Mare_Beta6.zip',
    '05_Corone_del_Mare_Freddo_Beta6.zip',
    '06_Il_Martire_delle_Isole_Beta6.zip',
    '07_L_Ultimo_Giuramento_Beta6.zip',
]
LEADS = {
    2: ('Nella gola guarda la piena da entrambe le rive prima di scegliere dove passare.',
        'In the gorge, study the flood from both banks before choosing a crossing.'),
    3: ('Nella Casa cerca la scala dietro la dispensa. Quali segni riconosceresti nel fumo?',
        'Look for the stairs behind the pantry. Which signs would you recognise in the smoke?'),
    4: ('A Costantinopoli segui il bordo della tenda e cerca il vicolo che manca sulla carta.',
        'In Constantinople, follow the edge of the awning and look for the alley missing from the map.'),
    5: ('Scegli una copia da seguire. Che cosa sa già chi la riceve?',
        'Follow one copy. What does its recipient already know?'),
    6: ('Prova a ricostruire il campo visivo di Lifolf. Che cosa poteva soltanto sentire?',
        'Reconstruct Lifolf’s view from the window. What could he only hear?'),
    7: ('Torna al porto quando cambia la via di fuga. Confronta la copia con il testo di Aila.',
        'Revisit the harbour when the escape route changes. Compare the copy with Aila’s text.'),
}


def guide(src, book, app, page):
    if book['volume'] == 1:
        return (src / 'Inizia_qui_Start_here.txt').read_bytes()
    it, en = LEADS[book['volume']]
    return f"""{book['name']}   /   {book['edition']}
Enrico Papalini · I nove giuramenti · Volume {book['volume']} · Beta 6

ITALIANO

1. Estrai questo ZIP in una nuova cartella. Conserva la versione precedente.
2. Su iPadOS 17 o successivo apri il progetto completo {app}
   in Swift Playgrounds e premi ▶. Usa l’iPad in orizzontale.
   Su Mac o PC apri {page} in un browser con JavaScript
   attivo. L’anteprima di File può bloccare il gioco.
3. Scegli IT e Inizia. Il gioco funziona offline.

{it}

• Tocca il terreno per muoverti e le persone per parlare. Tieni premuto
  per vedere i punti interattivi. Nella borsa scegli un oggetto e tocca
  il bersaglio, oppure trascinalo. Tocca per avanzare nei dialoghi.
• Quando compare Esplora, puoi lasciare per un momento la storia, seguire
  le uscite e tornare sui tuoi passi. Tocca i particolari, raccogli due
  osservazioni e confrontale. La mappa mostra dove sei stato. Alcune
  strade si chiudono con il progredire del capitolo.
• Alla storia ti riporta al punto in cui eri. Segui la pista compare
  quando la tua scoperta si collega a un’azione già disponibile.
• Nel taccuino apri Piste e ricordi per vedere cosa vuole il protagonista,
  sfogliare gli indizi e rivedere le illustrazioni già incontrate.
  Nelle prove usa Indizio se ti blocchi. Puoi correggere un collegamento.
• Da Pausa puoi rileggere i dialoghi, ridurre il movimento e regolare
  l’audio. Le decisioni spettano a te anche se salti una conversazione.

Continua riprende la partita automatica. Da Pausa apri Salvataggi per
usare i tre spazi manuali. Prima di ricominciare conserva i progressi
in uno spazio libero. Per vedere tutte le novità riparti dal prologo.
Riapri lo stesso progetto o lo stesso HTML nel medesimo browser.
I salvataggi su iPad e nel browser sono separati. Se compare un avviso
controlla la memoria locale e lascia la navigazione privata.

ENGLISH

1. Extract the ZIP into a new folder. Keep your previous version.
2. On iPadOS 17 or later open the entire {app}
   project in Swift Playgrounds and tap ▶. Turn your iPad to landscape.
   On Mac or PC open {page} in a browser with JavaScript
   enabled. File previews may block the game.
3. Select EN and Begin. You can play offline.

{en}

• Tap the ground to move and people to talk. Hold to reveal hotspots.
  In the bag, pick an item and tap a target or drag the item to it.
  Tap to advance dialogue.
• When Explore appears, follow the exits and retrace your steps. Examine
  details and compare two observations. The map shows where you have
  been. Some routes close as events unfold.
• Story returns to the point where you left off. Follow up appears when
  your discovery relates to an available story action.
• In the journal choose Trails & memories to see the character’s goal,
  review clues and revisit illustrations. Tap Hint if you are stuck on
  a puzzle. You can change a connection before confirming.
• Pause to review dialogue, reduce motion or adjust volume. Decisions
  still wait for you when you skip a conversation.

Continue restores your autosave. Pause and open Saved games for three
manual slots. Save your progress in a free slot before restarting.
Begin at the prologue to see all the new content. Reopen the same
project or file in the same browser. iPad and browser saves are separate.
If you see a warning, check storage permissions and exit private browsing.
""".encode('utf-8')


def package(src, number, name, *, edition=6, guide_factory=guide, destination=DEST):
    book = json.loads((src / 'book.json').read_bytes())
    if (book['volume'], book['beta']) != (number, edition):
        raise ValueError(f'Wrong book or edition in {src}')
    native = OUT / (book['package'] + '.swiftpm')
    web = OUT / (book['html'] + '.html')
    images = {p.name for p in (src / 'assets').glob('*.webp')}
    if number == 1:
        assert 'cassa6.webp' in images
    else:
        assert all('luogo6'+i+'.webp' in images for i in 'abcd')
        assert all(f'scena6_{i}.webp' in images for i in range(5))
    resources = images | {s+'.webp' for s in book['assets']}
    resources.update(s+'.wav' for s in ('wind','sea','step','stone','rope','hollow','echo'))
    resources.update(['gioco.js', 'book.json', book['music']+'.mp3'])
    swift = {'Package.swift','App.swift','Disegnatore.swift','Motore.swift','Palcoscenico.swift'}
    expected = swift | {'Resources/'+key for key in resources}
    actual = {f.relative_to(native).as_posix() for f in native.rglob('*') if f.is_file()}
    if expected != actual:
        raise ValueError(f'{native.name} resource mismatch {actual ^ expected}')
    if (native/'Resources/book.json').read_bytes() != (src/'book.json').read_bytes():
        raise ValueError('Stale build')
    files = {'Inizia_qui_Start_here.txt': guide_factory(src, book, native.name, web.name)}
    files.update({native.name+'/'+n: (native/n).read_bytes() for n in sorted(expected)})
    files[web.name] = web.read_bytes()
    dest = destination / name
    temp = dest.with_suffix('.partial')
    with zipfile.ZipFile(temp,'w') as archive:
        for key, data in files.items():
            entry = zipfile.ZipInfo(key, (2026,12,30 if edition==7 else 29,12,0,0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)
    with zipfile.ZipFile(temp) as archive:
        if archive.namelist() != list(files) or archive.testzip() is not None:
            raise ValueError('Bad ZIP structure or CRC')
        for key, data in files.items():
            if not data or archive.read(key) != data:
                raise ValueError('Damaged or empty file '+key)
    temp.replace(dest)
    print(name, len(files), 'files', dest.stat().st_size, 'bytes', flush=True)
    return hashlib.sha256(dest.read_bytes()).hexdigest()+'  '+name


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--built', action='store_true', help='Use a just completed tools/build.py all')
    args = parser.parse_args()
    if not args.built:
        subprocess.run([sys.executable,'tools/build.py','all'], cwd=ROOT, check=True)
    DEST.mkdir(exist_ok=True)
    books = sorted((ROOT/'books').glob('*/book.json'))
    if len(books) != len(NAMES):
        raise ValueError('Expected seven books')
    hashes = [package(p.parent, i+1, NAMES[i]) for i,p in enumerate(books)]
    if sorted(p.name for p in DEST.glob('*.zip')) != NAMES:
        raise ValueError('Unexpected ZIPs in dist/saga-beta6')
    (DEST/'SHA256SUMS').write_text('\n'.join(hashes)+'\n', encoding='ascii')


if __name__ == '__main__':
    main()
