"""Verify the seven published archives and extract the original Swift projects."""
import argparse
import hashlib
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def verify(folder, compare):
    manifest = (ROOT / 'tools/beta2_sha256.txt').read_text().splitlines()
    expected = {name: sha for sha, name in (line.split() for line in manifest)}
    if len(expected) != 7 or {p.name for p in folder.glob('*.zip')} != expected.keys():
        raise ValueError('Expected exactly seven Beta 2 archives')
    dist = ROOT / 'dist'
    for name, digest in expected.items():
        path = folder / name
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise ValueError('Unexpected SHA-256 for ' + name)
        with ZipFile(path) as archive:
            members = [n for n in archive.namelist() if '.swiftpm/' in n]
            packages = {n.split('/')[0] for n in members}
            if len(packages) != 1 or len(members) != len(set(members)):
                raise ValueError('Expected one Swift project in ' + name)
            pkg = dist / packages.pop()
            if compare:
                local = {str(f.relative_to(dist)) for f in pkg.rglob('*') if f.is_file()}
                if set(members) != local:
                    raise ValueError('Project file list differs in ' + name)
                for n in members:
                    if (dist / n).read_bytes() != archive.read(n):
                        raise ValueError('Source or resource differs at ' + n)
            elif pkg.exists():
                raise FileExistsError('Refusing to overwrite ' + str(pkg))
            else:
                archive.extractall(dist, members)
            print('PASS', name, pkg.name, len(members), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--compare', action='store_true', help='Compare with built projects instead of extracting')
    args = parser.parse_args()
    verify(args.folder, args.compare)
