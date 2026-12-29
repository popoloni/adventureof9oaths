"""Rebuild the exact Beta 1 archives and verify them against the approved downloads."""
from pathlib import Path
import hashlib
import json
import zipfile

root=Path(__file__).resolve().parents[1]
out=root/'dist'
dest=out/'beta1'
dest.mkdir(exist_ok=True)
# Member timestamps, permissions and order are part of the archive digest.
expected={
    "01_La_Casa_delle_Maree.zip": (16, "d4ffe55a0709956810333e6bb47ca84185192fe7743ebbe76de5732c2c3a5c79"),
    "02_L_Ultimo_Romano.zip": (18, "3bfc4c3bbf8d9428f8a7d96ecc14a30077deee89a56158019b37a566606996a1"),
    "03_Il_Nono_Giuramento.zip": (20, "c3fd3474235ba749d05c989d0c1f457d672d910af18eea4d60b27682b206aa6d"),
    "04_La_Mappa_oltre_il_Mare.zip": (20, "4e846f06772893ad334d8b86c0dd64a3a1eaffedcbfa2ac64482b230f66347d8"),
    "05_Corone_del_Mare_Freddo.zip": (20, "dfa17aa250a23d76e6ae3fc1f5b2ed3dcb95129145486f80e39fedef23fe653e"),
    "06_Il_Martire_delle_Isole.zip": (22, "38aa0f3ca230080bda8cb15bed753547783b44d95d495e492c927c691a17520d"),
    "07_L_Ultimo_Giuramento.zip": (22, "2e153ab511c8fa9a6e857ced75cc9bdd902f42c7ac237f35067dfb474894d2c5"),
}

def add(archive, name, data, guide=False):
    dt=(2026,12,29,6,52,expected[Path(archive.filename).name][0]) if guide else (2026,12,29,6,51,40)
    entry=zipfile.ZipInfo(name,dt)
    entry.create_system=3
    entry.external_attr=(0o600 if guide else 0o100644)<<16
    archive.writestr(entry,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=2)

for name,p in zip(expected,sorted((root/'books').glob('*/book.json')),strict=True):
 stem=Path(name).stem
 meta=json.loads(p.read_text(encoding="utf-8"))
 native=out/(meta['package']+'.swiftpm')
 web=out/(meta['html']+'.html')
 readme=f"""{meta['name']}  ·  {meta['edition']}
Enrico Papalini  |  I nove giuramenti  |  The Nine Oaths
{stem[:2]} / 07

ITALIANO

Questo volume si gioca da solo. Non occorre aver completato i precedenti.
Per iPad (iPadOS 17 o successivo), estrai lo ZIP in File e apri il progetto
{native.name} in Swift Playground. Tocca ▶ e usa l’iPad in orizzontale.
Per Mac e PC, apri {web.name} in un browser con JavaScript attivo.
Il gioco funziona offline. L’anteprima di File può bloccare gli script.

Seleziona IT, lascia attivo il prologo guidato e tocca Inizia.
Tocca il terreno per camminare, un oggetto per interagire.
Tieni premuto per mostrare i punti attivi. Trascina un dito e rilascialo
per agire. Nella borsa puoi scegliere o combinare gli oggetti.
Il taccuino mostra obiettivi e indizi. Con due dita ferme rileggi i dialoghi,
con due dita verso il basso salti le battute. Le decisioni spettano a te.

Continua recupera l’ultimo salvataggio automatico. In Pausa → Salvataggi
hai anche tre spazi manuali. I salvataggi sono locali, distinti per libro
e per versione iPad o browser. Conserva lo stesso progetto o lo stesso
file e browser. Non cancellare i dati dell’app o del browser.

ENGLISH

This is a standalone adventure. No previous game is required.
On iPad (iPadOS 17 or later), unzip in Files, open the entire project
{native.name} in Swift Playground and tap ▶. Landscape works best.
On Mac or PC, open {web.name} in a browser with JavaScript enabled.
No connection is required. File previews may block scripts.

Choose EN, leave the guided prologue on and start the game. Tap to walk
or interact. Press and hold to reveal hotspots. Drag to explore and release
to act. Select or combine items in the bag. Open the journal for goals
and hints. Hold two fingers still for the dialogue history or swipe down
with two fingers to skip lines. You make all the decisions.

Continue restores your latest autosave. Pause → Saved games offers three
manual slots. Saves are local to each book and player. Keep the same
project or browser and file location. Clearing data can erase progress.

Build 6f96db1  ·  https://github.com/popoloni/adventureof9oaths
Prototipo giocabile. Compilazione Apple e prova su iPad fisico da verificare.
Playable prototype. Apple SDK compilation and device testing are pending.
"""
 archive_path=dest/name
 with zipfile.ZipFile(archive_path,'w') as archive:
  add(archive,'Inizia_qui_Start_here.txt',readme.encode('utf-8'),True)
  for file in sorted(native.rglob('*')):
   if file.is_file():
    add(archive,file.relative_to(out).as_posix(),file.read_bytes())
  add(archive,web.name,web.read_bytes())
 actual=hashlib.sha256(archive_path.read_bytes()).hexdigest()
 if actual!=expected[name][1]:
  raise ValueError(f"{name} checksum mismatch, got {actual}")
 print(actual, name)
