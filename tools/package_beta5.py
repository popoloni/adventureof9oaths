"""Build the seven standalone Beta 5 archives from a clean tools/build.py all."""
from pathlib import Path
import hashlib
import json
import zipfile

root=Path(__file__).resolve().parents[1]
out=root/'dist'
dest=out/'beta5'
dest.mkdir(exist_ok=True)
names=[
    "01_La_Casa_delle_Maree_Beta5.zip",
    "02_L_Ultimo_Romano_Beta5.zip",
    "03_Il_Nono_Giuramento_Beta5.zip",
    "04_La_Mappa_oltre_il_Mare_Beta5.zip",
    "05_Corone_del_Mare_Freddo_Beta5.zip",
    "06_Il_Martire_delle_Isole_Beta5.zip",
    "07_L_Ultimo_Giuramento_Beta5.zip",
]

def add(archive, name, data):
    # Stable order, permissions and timestamps for reproducible downloads.
    entry=zipfile.ZipInfo(name,(2026,12,29,13,0,0))
    entry.create_system=3
    entry.external_attr=0o100644<<16
    archive.writestr(entry,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=2)

focus=[
("Maree, muro nascosto e, nel cortile, Luoghi per esplorare porto e archivio.",
 "Tides, the hidden wall and Places in the courtyard to visit the port and archive."),
("La corda di Decimus, la lampada di Lucio e il momento della virata nella regata.",
 "Decimus’s rope, Lucius’s lamp and the timing of the turn in the race."),
("Il cifrario di Astrid e i fili di lana per ricostruire i passaggi tra le fonti.",
 "Astrid’s cipher and the threads of wool tracing links between sources."),
("La stanza di Astrid, le carte di Yue e le due testimonianze dell’Eco.",
 "Astrid’s room, Yue’s maps and the two accounts of the Echo."),
("Le due versioni del canto di Yrsa e il consiglio sul grano.",
 "The two versions of Yrsa’s song and the grain council."),
("Lo sgabello di Leif e le testimonianze sulla fibbia. Scegli tu da dove iniziare la riparazione.",
 "Leif’s stool and the accounts of the buckle. Choose where to start the repair."),
("Il messaggio di Astrid e il confronto tra impronte nella cera e documenti.",
 "Astrid’s message and the comparison of wax impressions with documents.")
]
hashes=[]
for name,p in zip(names,sorted((root/'books').glob('*/book.json')),strict=True):
 stem=Path(name).stem
 meta=json.loads(p.read_text(encoding="utf-8"))
 native=out/(meta['package']+'.swiftpm')
 web=out/(meta['html']+'.html')
 it,en=focus[int(stem[:2])-1]
 readme=f"""{meta['name']}  ·  {meta['edition']}
Enrico Papalini  |  I nove giuramenti  |  The Nine Oaths
{stem[:2]} / 07   ·   Beta 5

ITALIANO

Questo volume si gioca da solo. Non occorre aver completato i precedenti.
Per iPad (iPadOS 17 o successivo), estrai lo ZIP in File e apri il progetto
{native.name} in Swift Playground. Tocca ▶ e usa l’iPad in orizzontale.
Per Mac e PC, apri {web.name} in un browser con JavaScript attivo.
Il gioco funziona offline. L’anteprima di File può bloccare gli script.

In questo volume
{it}

Seleziona IT e tocca Inizia. La guida del prologo è facoltativa.
Tocca il terreno per camminare, un oggetto per interagire.
Tieni premuto su un punto attivo. Se appare «Altre azioni», toccalo
per scegliere cosa fare. Trascina un dito sulla scena e rilascialo
per agire. Nella borsa puoi scegliere o combinare gli oggetti.
Trascina un oggetto dalla borsa su un punto libero del terreno per lasciarlo.
Puoi anche selezionarlo e toccare il terreno. Toccalo per riprenderlo.
Nelle scene lineari recuperi il materiale utile all’uscita. Nei luoghi
collegati del primo volume gli oggetti restano dove li hai posati finché
puoi tornare a prenderli.
Apri il taccuino in alto a sinistra. Il pulsante in basso a sinistra
cambia il livello di assistenza. Avventura propone tre indizi su richiesta,
Classica nasconde gli obiettivi e Narrativa offre subito la soluzione.
In Prove puoi confrontare le fonti e rivedere le deduzioni disponibili.
Negli enigmi puoi anche toccare un elemento e poi la destinazione.
In Pausa → Audio regoli musica, ambiente, azioni ed eventi separatamente.
Con due dita ferme rileggi i dialoghi. Scorri in basso con due dita
per saltare le battute. Le decisioni spettano a te.

Continua recupera l’ultimo salvataggio automatico. In Pausa → Salvataggi
hai anche tre spazi manuali. I salvataggi sono locali, distinti per libro
e per versione iPad o browser. Su iPad riapri lo stesso progetto. Sul
computer usa lo stesso browser e lo stesso percorso del file. Alcuni
browser limitano i salvataggi locali. Controlla gli avvisi prima di uscire.
Il gioco converte le partite Beta 2 che trova nello stesso archivio.
Conserva una copia del vecchio progetto. Se la copia
automatica non si può convertire, usa uno spazio manuale libero.

ENGLISH

This is a standalone adventure. No previous game is required.
On iPad (iPadOS 17 or later), unzip in Files, open the entire project
{native.name} in Swift Playground and tap ▶. Landscape works best.
On Mac or PC, open {web.name} in a browser with JavaScript enabled.
No connection is required. File previews may block scripts.

In this volume
{en}

Choose EN and start. The guided prologue is optional. Tap to walk
or interact. Hold on a hotspot. If “More actions” appears, tap it to choose
a different interaction. Drag to explore and release
to act. Select or combine items in the bag. Open the journal for goals
and hints. Drag an item from the bag to open ground to put it down, or
select it and tap the ground. Tap it to pick it up again. Loose gear is
packed when you leave a linear scene. In the linked rooms of Book I,
items stay where you left them while you can still return.
Tap the journal at the top left.
The bottom left button changes assistance. Adventure offers three hints
on request, Classic hides objectives and Story gives direct access to
solutions. In Evidence, compare sources and revisit available deductions.
In puzzles you can also tap an item and then its destination.
Pause → Audio controls music, ambience, actions and events separately.
Hold two fingers still for the dialogue history or swipe down
with two fingers to skip lines. You make all the decisions.

Continue restores your latest autosave. Pause → Saved games offers three
manual slots. Saves are local to each book and player. Keep the same
project or browser and file location. Clearing data can erase progress.

If local files cannot use browser storage, check the warning before quitting.
Beta 2 saves are converted when available in the same storage. Keep a copy
of the original project. Use a free manual slot if autosave is suspended.

Beta 5  ·  https://github.com/popoloni/adventureof9oaths/tree/feature/roadmap-beta5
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
  expected={file.relative_to(out).as_posix() for file in native.rglob('*') if file.is_file()}
  if set(files)!=expected|{web.name,'Inizia_qui_Start_here.txt'}:
   raise ValueError(f"{name}: file list mismatch")
  for key in expected:
   if z.read(key)!=(out/key).read_bytes(): raise ValueError(f"{name}: {key} mismatch")
  for key in [meta['music']+'.mp3']+[k+'.wav' for k in ('wind','sea','step','stone','rope','hollow','echo')]+['gioco.js','book.json','emblema.webp']+[k+'.webp' for k in meta['assets']]:
   file=native/'Resources'/key
   if z.read(file.relative_to(out).as_posix())!=file.read_bytes():
    raise ValueError(f"{name}: {key} mismatch")
  if z.read(web.name)!=web.read_bytes() or z.read(native.name+'/Package.swift')!=(native/'Package.swift').read_bytes():
   raise ValueError(f"{name}: application mismatch")
 hashes.append(f"{actual}  {name}")
 print(hashes[-1])
if sorted(p.name for p in dest.glob('*.zip'))!=names:
 raise ValueError("Unexpected ZIPs in dist/beta5")
(dest/'SHA256SUMS').write_text('\n'.join(hashes)+'\n',encoding='ascii')
