"""Build the seven standalone Beta 2 archives from a clean tools/build.py all."""
from pathlib import Path
import hashlib
import json
import zipfile

root=Path(__file__).resolve().parents[1]
out=root/'dist'
dest=out/'beta2'
dest.mkdir(exist_ok=True)
names=[
    "01_La_Casa_delle_Maree.zip",
    "02_L_Ultimo_Romano.zip",
    "03_Il_Nono_Giuramento.zip",
    "04_La_Mappa_oltre_il_Mare.zip",
    "05_Corone_del_Mare_Freddo.zip",
    "06_Il_Martire_delle_Isole.zip",
    "07_L_Ultimo_Giuramento.zip",
]

def add(archive, name, data):
    # Stable order, permissions and timestamps for reproducible downloads.
    entry=zipfile.ZipInfo(name,(2026,12,29,8,0,0))
    entry.create_system=3
    entry.external_attr=0o100644<<16
    archive.writestr(entry,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=2)

hashes=[]
for name,p in zip(names,sorted((root/'books').glob('*/book.json')),strict=True):
 stem=Path(name).stem
 meta=json.loads(p.read_text(encoding="utf-8"))
 native=out/(meta['package']+'.swiftpm')
 web=out/(meta['html']+'.html')
 readme=f"""{meta['name']}  ·  {meta['edition']}
Enrico Papalini  |  I nove giuramenti  |  The Nine Oaths
{stem[:2]} / 07   ·   Beta 2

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
Trascina un oggetto dalla borsa su un punto libero del terreno per lasciarlo.
Puoi anche selezionarlo e toccare il terreno. Toccalo per riprenderlo.
Quando lasci la scena recuperi gli oggetti ancora utili.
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
and hints. Drag an item from the bag to open ground to put it down, or
select it and tap the ground. Tap it to pick it up again. Loose gear is
packed when you move to the next scene. Hold two fingers still for the dialogue history or swipe down
with two fingers to skip lines. You make all the decisions.

Continue restores your latest autosave. Pause → Saved games offers three
manual slots. Saves are local to each book and player. Keep the same
project or browser and file location. Clearing data can erase progress.

v1.0.0-beta.2  ·  https://github.com/popoloni/adventureof9oaths
Questa beta include il progetto iPad da avviare in Swift Playground.
This beta includes the iPad project for Swift Playground.
"""
 archive_path=dest/name
 with zipfile.ZipFile(archive_path,'w') as archive:
  add(archive,'Inizia_qui_Start_here.txt',readme.encode('utf-8'))
  for file in sorted(native.rglob('*')):
   if file.is_file():
    add(archive,file.relative_to(out).as_posix(),file.read_bytes())
  add(archive,web.name,web.read_bytes())
 actual=hashlib.sha256(archive_path.read_bytes()).hexdigest()
 with zipfile.ZipFile(archive_path) as z:
  files=z.namelist()
  if len(files)!=len(set(files)) or z.testzip() is not None:
   raise ValueError(f"{name}: damaged or ambiguous archive")
  if {f.split('/')[0] for f in files}!={native.name,web.name,'Inizia_qui_Start_here.txt'}:
   raise ValueError(f"{name}: unexpected contents")
  for key in ['gioco.js','book.json','emblema.webp']+[k+'.webp' for k in meta['assets']]:
   file=native/'Resources'/key
   if z.read(file.relative_to(out).as_posix())!=file.read_bytes():
    raise ValueError(f"{name}: {key} mismatch")
  if z.read(web.name)!=web.read_bytes() or z.read(native.name+'/Package.swift')!=(native/'Package.swift').read_bytes():
   raise ValueError(f"{name}: application mismatch")
 hashes.append(f"{actual}  {name}")
 print(hashes[-1])
if sorted(p.name for p in dest.glob('*.zip'))!=names:
 raise ValueError("Unexpected ZIPs in dist/beta2")
(dest/'SHA256SUMS').write_text('\n'.join(hashes)+'\n',encoding='ascii')
