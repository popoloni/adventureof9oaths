#!/usr/bin/env python3
"""Turn built games into instrumented, offline HTML copies under dist/dev/."""
from hashlib import sha256
import argparse
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
DIST = HERE.parents[1] / 'dist'


def once(text, key, value):
    if text.count(key) != 1:
        raise ValueError(f'Unexpected player template near {key[:50]!r}')
    return text.replace(key, value, 1)


def build(manifest):
    meta = json.loads(manifest.read_text())
    name = meta['html'] + '.html'
    release = (DIST / name).read_text()
    source = (manifest.parent / 'gioco.js').read_text()
    # The release template quotes closing script tags for inline HTML.
    source = re.sub('</script', lambda m: '<\\/' + m[0][2:], source, flags=re.I)
    probe = (HERE / 'probe.js').read_text()
    ui = (HERE / 'panel.js').read_text()
    html = (HERE / 'panel.html').read_text()
    if '</script' in (probe + ui).lower():
        raise ValueError('Unsafe inline script delimiter')
    release_hash = sha256(release.encode()).hexdigest()
    result = once(release, 'const chiave = ' + json.dumps(meta['storage']) + ';',
                  'const chiave = ' + json.dumps(meta['storage'] + '.dev') + ';')
    result = once(result, '<title>', '<title>[DEV] ')
    result = once(result, '<body>', '<body>\n' + html)
    result = once(result, 'const gioco = (function (persist, writeSlot, readSlot) {',
                  '// BEGIN NINE OATHS DEV FACTORY\n'
                  'const makeDevGame = (function (persist, writeSlot, readSlot, audioBus) {')
    result = once(result, source, source.replace('Date.now()', 'devDate()') + '\n' +
                  probe.replace('__RELEASE__', release_hash) + '\n')
    result = once(result, '      boot, event, frame,',
                  '      boot, event:devProbe.event, frame:devProbe.frame, dev:devProbe,')
    result = once(result, "checkpoint: () => typeof checkpoint === 'function' && checkpoint(),",
                  'checkpoint: devProbe.checkpoint,')
    result = once(result, '})(window.persist, window.writeSlot, window.readSlot);',
                  '});\n// END NINE OATHS DEV FACTORY\n'
                  '  const gioco = makeDevGame(window.persist, window.writeSlot, window.readSlot, audioBus);')
    result = once(result, 'window.adventure = gioco;', 'window.adventure = gioco;\n' + ui)
    destination = DIST / 'dev' / name
    destination.parent.mkdir(exist_ok=True)
    destination.write_text(result)
    print(destination.relative_to(DIST.parent), release_hash[:12])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--book', type=int, choices=range(1, 8))
    args = parser.parse_args()
    matches = [p for p in sorted(DIST.glob('*.swiftpm/Resources/book.json'))
               if not args.book or json.loads(p.read_text())['volume'] == args.book]
    if len(matches) != (1 if args.book else 7):
        raise SystemExit('Run python3 tools/build.py all first.')
    for manifest in matches:
        build(manifest)
