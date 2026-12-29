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
("Maree e muro nascosto. Nel cortile del capitolo 18, apri Luoghi per visitare porto e archivio.",
 "Tides and the hidden wall. In the Chapter 18 courtyard, open Places to visit the port and archive."),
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
{stem[:2]} / 07   ·   Beta 5   ·   v1.0.0-beta.5

ITALIANO

Puoi iniziare da questo volume. Estrai lo ZIP prima di giocare.
Su iPad con iPadOS 17 o successivo, apri il progetto completo
{native.name} in Swift Playground. Tocca ▶ e usa l’iPad in orizzontale.
Su Mac o PC apri {web.name} in un browser con JavaScript attivo.
Il gioco funziona offline. L’anteprima di File può bloccare gli script.
Scegli IT e tocca Inizia. La guida del prologo è facoltativa.

In questo volume
{it}

Comandi
Tocca il terreno per camminare, un oggetto per esaminarlo o una persona
per parlarle. Con il mouse usa il pulsante sinistro.
Tieni premuto su un punto attivo e rilascia. Se compare «Altre azioni»,
tocca il pulsante per scegliere cosa fare.
Nella borsa scegli un oggetto e tocca il bersaglio per usarlo. Trascinalo
su un altro oggetto per combinarli o sul terreno libero per posarlo.
Tocca l’oggetto a terra per riprenderlo. Nelle scene lineari recuperi il
materiale utile all’uscita. Nei luoghi collegati del primo volume gli
oggetti restano dove li hai posati finché puoi tornare a prenderli.
Negli enigmi puoi anche toccare un elemento e poi la destinazione.

Apri il taccuino in alto a sinistra. Il pulsante in basso a sinistra
cambia il livello di assistenza. Avventura offre due indizi e poi la
soluzione su richiesta. Classica nasconde gli obiettivi e Narrativa
permette di chiedere subito la soluzione. In Prove puoi confrontare le
fonti e rivedere le deduzioni disponibili.
In Pausa → Audio regoli musica, ambiente, azioni ed eventi separatamente.
Tocca o fai clic per avanzare. In Pausa → Dialoghi rileggi le battute.
Su schermo tattile tieni ferme due dita per aprire la cronologia o
scorri in basso con due dita per saltare le battute. Le scelte restano a te.

Salvataggi
Continua riprende la copia automatica. Pausa → Salvataggi offre anche
tre spazi manuali. Il gioco conserva i progressi sul dispositivo, separati
per volume e piattaforma. Riapri lo stesso progetto o usa lo stesso
browser e lo stesso percorso del file. Alcuni browser limitano i
salvataggi locali. Controlla gli avvisi prima di uscire.
Il gioco converte le partite Beta 2 che trova nello stesso archivio.
Conserva una copia del vecchio progetto. Se la copia automatica non si
può convertire, usa uno spazio manuale libero.

ENGLISH

You can start with this volume. Extract the ZIP before playing.
On iPadOS 17 or later, open the entire {native.name} project in
Swift Playground and tap ▶. Landscape gives you a larger play area.
On Mac or PC, open {web.name} in a browser with JavaScript enabled.
No connection is required. File previews may block scripts.
Choose EN and tap Begin. The guided prologue is optional.

In this volume
{en}

Controls
Tap the ground to walk, an object to inspect it or a person to talk.
With a mouse, use the left button. Hold on a hotspot and release.
If “More actions” appears, tap it to choose a different interaction.
Select an item in the bag and tap a target to use it. Drag the item onto
another to combine them or onto clear ground to set it down. Tap to pick
it up again. Loose gear is packed when you leave a linear scene. In the
linked rooms of Book I, items stay where you left them while you can return.
In puzzles you can also tap an item and then its destination.

Tap the journal at the top left. The bottom left button changes assistance.
Adventure offers two hints and then the solution on request. Classic hides
objectives and Story lets you request the solution right away. In Evidence,
compare sources and revisit available deductions.
Pause → Audio controls music, ambience, actions and events separately.
Tap or click to advance. Open Pause → Dialogue for the transcript.
On a touchscreen, hold two fingers still for the transcript or swipe down
with two fingers to skip lines. You make all the decisions.

Saves
Continue restores your latest autosave. Pause → Saved games offers three
manual slots. Saves are local to each book and player. Keep the same
project or browser and file location. Some browsers limit local storage.
Check for warnings before quitting.
Beta 2 saves are converted when available in the same storage. Keep a copy
of the original project. Use a free manual slot if autosave is suspended.

Download · https://github.com/popoloni/adventureof9oaths/releases/tag/v1.0.0-beta.5
Guida / Guide · https://github.com/popoloni/adventureof9oaths/tree/v1.0.0-beta.5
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
