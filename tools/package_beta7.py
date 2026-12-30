"""Rebuild the two offline Beta 7.1 pilots and verify their complete ZIPs."""
from package_beta6 import ROOT, OUT, package
import argparse
import subprocess
import sys

DEST = OUT / 'saga-beta7'
BOOKS = [
    (2, '02-the-last-roman', '02_L_Ultimo_Romano_Beta7_1.zip'),
    (3, '03-the-ninth-oath', '03_Il_Nono_Giuramento_Beta7_1.zip'),
]


def guide(src, book, app, page):
    if book['volume'] == 2:
        it = """«Prova la gola · 7» apre il capitolo 7. Se preferisci, usa Inizia dal prologo.
Nei capitoli 7–9 prova a cambiare strada, ascolta Sigurd e osserva la fila.
Riapri la partita quando il ferito è al varco. Alla sepoltura guida Yrsa."""
        en = """“Try the gorge · 7” opens chapter 7. Begin starts at the prologue.
In chapters 7–9 change course, listen to Sigurd and watch the column.
Resume at the bottleneck. Guide Yrsa at the burial."""
    else:
        it = """«Prova la Casa · 14» apre il capitolo 14. Con Inizia puoi anche esplorare
la Casa al capitolo 1. Nei capitoli 14–15 confronta le vie prima e dopo il fumo,
valuta due schieramenti e torna al diario dopo aver incontrato la madre."""
        en = """“Try the House · 14” opens chapter 14. Begin also lets you explore the House
in chapter 1. In chapters 14–15 compare routes before and after the smoke,
weigh two deployments and return to the journal after meeting the mother."""
    return f"""{book['name']}   /   {book['edition']}
Enrico Papalini · I nove giuramenti · Volume {book['volume']} · Beta 7.1

ITALIANO

1. Conserva il progetto Beta 6. Prima di aggiornare salva la partita anche in uno
   spazio manuale. Estrai questo ZIP in una nuova cartella nell’app File.
2. Su iPadOS 17 o successivo apri il progetto completo {app}
   in Swift Playgrounds e premi ▶. Ti consiglio l’orientamento orizzontale.
   Su Mac o PC apri {page} in un browser con JavaScript attivo.
   Entrambe le versioni funzionano offline.
3. Scegli IT. L’accesso rapido compare solo senza una partita in corso.

{it}

Con Continua riprendi il salvataggio automatico. Se hai già raggiunto il
capitolo desiderato, salva in uno spazio libero prima di usare Capitoli.
L’accesso rapido inizia una partita dal capitolo indicato e lascia chiusi i
capitoli saltati. Ricomincia azzera la partita corrente. Usa sempre lo stesso
progetto per riprendere. Un progetto separato può non vedere i dati della
Beta 6. I salvataggi nel browser e quelli su iPad sono indipendenti.

Tocca il terreno per spostarti e i personaggi per parlare. Una pressione
prolungata mostra le zone attive. Nella borsa scegli un oggetto, poi tocca
la destinazione, oppure trascinalo. Dal diario rivedi le piste e i ricordi.
Pausa permette di salvare, regolare il volume e ridurre il movimento.

ENGLISH

1. Keep the Beta 6 project and save your game in a manual slot before
   updating. Extract this ZIP into a new folder in Files.
2. On iPadOS 17 or later open the entire {app} project in
   Swift Playgrounds and tap ▶. Landscape is recommended.
   On Mac or PC open {page} in a browser with JavaScript enabled.
   Both versions work offline.
3. Select EN. Quick start appears only when no game is in progress.

{en}

Continue restores your autosave. Save to a free slot before revisiting an
unlocked chapter. Quick start begins a new game at the named chapter and
leaves earlier chapters locked. Restart clears your current progress.
Reopen the same project to resume. A separate project may not have access
to your Beta 6 data. Browser and iPad saves are independent.

Tap the ground to move and people to talk. Hold to reveal hotspots. Select
an item in the bag, then tap a target or drag the item. Review clues and
memories in the journal. Pause to save, adjust volume or reduce motion.
""".encode('utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--built', action='store_true', help='Use a just completed build')
    opts = parser.parse_args()
    DEST.mkdir(parents=True, exist_ok=True)
    hashes = []
    for n, folder, name in BOOKS:
        if not opts.built:
            subprocess.run([sys.executable,'tools/build.py',folder], cwd=ROOT, check=True)
        hashes.append(package(ROOT/'books'/folder, n, name, edition=7,
                              guide_factory=guide, destination=DEST))
    if {p.name for p in DEST.glob('*.zip')} != {b[2] for b in BOOKS}:
        raise ValueError('Unexpected ZIPs in dist/saga-beta7')
    (DEST/'SHA256SUMS').write_text('\n'.join(hashes)+'\n', encoding='ascii')


if __name__ == '__main__':
    main()
