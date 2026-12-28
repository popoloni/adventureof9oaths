"""Verify every game builds without the files of any other game.
Run after tools/build.py all. Temporary copies are removed on exit.
"""
from pathlib import Path
import tempfile, shutil, json, filecmp
import build as builder

def same_tree(a,b):
    files=lambda tree:sorted(p.relative_to(tree) for p in tree.rglob('*') if p.is_file())
    assert files(a)==files(b)
    for p in files(a):
        assert filecmp.cmp(a/p,b/p,shallow=False),p

def test():
    repo=builder.ROOT
    with tempfile.TemporaryDirectory() as tmp:
        target=Path(tmp)
        for folder in ('engine','platforms','art'):
            shutil.copytree(repo/folder,target/folder)
        builder.ROOT=target
        try:
            names,keys,marks=set(),set(),set()
            for src in sorted((repo/'books').glob('*/book.json')):
                info=json.loads(src.read_text())
                volume=src.parent.name
                path=target/'books'/volume
                assert info['storage'] not in keys
                keys.add(info['storage'])
                shutil.copytree(src.parent,path)
                assert [*path.parent.iterdir()]==[path]
                builder.build(volume)
                package=info['package']+'.swiftpm'
                web=info['html']+'.html'
                assert not {package,web}&names
                names.update((package,web))
                same_tree(repo/'dist'/package,target/'dist'/package)
                assert filecmp.cmp(repo/'dist'/web,target/'dist'/web,shallow=False)
                for f in ('book.json','gioco.js',info['music']+'.mp3','emblema.webp'):
                    assert (target/'dist'/package/'Resources'/f).stat().st_size>0
                symbol=(path/'assets'/'emblema.webp').read_bytes()
                assert symbol not in marks
                marks.add(symbol)
                assert symbol==(target/'dist'/package/'Resources'/'emblema.webp').read_bytes()
                shutil.rmtree(path)
                shutil.rmtree(target/'dist')
            assert len(keys)==len(marks)==7
        finally:
            builder.ROOT=repo
    print('PASS: 7 isolated builds match the full builds byte for byte, 7 distinct cover symbols.')

if __name__=='__main__':
    test()

