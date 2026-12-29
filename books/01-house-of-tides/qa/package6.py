"""Rebuild, package and verify only the standalone first volume."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys
import zipfile

src = Path(__file__).resolve().parents[1]
root = src.parents[1]
out = root / 'dist'
meta = json.loads((src / 'book.json').read_bytes())
if (src.name, meta['package'], meta['volume'], meta['beta']) != ('01-house-of-tides', 'Maree', 1, 6):
    raise ValueError('This packager is specific to Book I Beta 6')
subprocess.run([sys.executable, 'tools/build.py', src.name], cwd=root, check=True)
dest = out / 'beta6' / '01_La_Casa_delle_Maree_Beta6.zip'
dest.parent.mkdir(exist_ok=True)
native = out / 'Maree.swiftpm'
web = out / 'La_Casa_delle_Maree.html'
guide = src / 'Inizia_qui_Start_here.txt'
resources = {p.name for p in (src / 'assets').glob('*.webp')}
resources.update(stem+'.webp' for stem in meta['assets'])
resources.update(k+'.wav' for k in ('wind','sea','step','stone','rope','hollow','echo'))
resources.update(['gioco.js', 'book.json', meta['music']+'.mp3'])
swift = {'Package.swift','App.swift','Disegnatore.swift','Motore.swift','Palcoscenico.swift'}
required = swift | {'Resources/'+name for name in resources}
actual = {p.relative_to(native).as_posix() for p in native.rglob('*') if p.is_file()}
if actual != required:
    raise ValueError('Unexpected or missing program files: '+str(actual ^ required))
files = {guide.name: guide}
files.update({'Maree.swiftpm/'+name: native/name for name in sorted(required)})
files[web.name] = web
temp = dest.with_suffix('.partial')
with zipfile.ZipFile(temp,'w') as archive:
    for name, file in files.items():
        entry = zipfile.ZipInfo(name, (2026,12,29,12,0,0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, file.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)
with zipfile.ZipFile(temp) as archive:
    if archive.namelist() != list(files) or archive.testzip() is not None:
        raise ValueError('Bad ZIP structure or CRC')
    for name, file in files.items():
        if not file.stat().st_size or archive.read(name) != file.read_bytes():
            raise ValueError('Damaged or empty file '+name)
temp.replace(dest)
print(dest.name, len(files), 'files', dest.stat().st_size, 'bytes', hashlib.sha256(dest.read_bytes()).hexdigest())
