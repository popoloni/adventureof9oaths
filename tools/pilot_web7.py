"""Reproduce pilot entrances, orientation changes, mistakes and reloads in offline HTML."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
from expansion_web6 import Probe, ROOT

paths = {
    2: {
        'c08s2': 'stable go2 go1 go4 go3 go4 go5 ok',
        'c08s3': 'guide out guide return cross hold cross ok',
        'c09s0': 'wrap knife ok p2 p1 p0 ok',
    },
    3: {
        'c15s1': 'crew0 crew1 ok crew1 ok',
        'c15s3': 'room4 room7 room5 room8 room2 ok',
        'c15s5': 'gate dorm actual ok',
    },
}
sizes = [(1133,744),(820,1180),(1024,768),(1366,1024)]
focus = {'c08s2':2, 'c08s3':2, 'c15s3':8, 'c15s5':1}


def audit(browser, options, volume, lang):
    path, = options.dist.rglob(f'{volume:02d}_*.html')
    page = browser.new_page(viewport={'width':1180,'height':820}, is_mobile=True,has_touch=True)
    screens = options.screens / str(volume) if options.screens else None
    try:
        g = Probe(page,path,volume,screens)
        g.lang = lang
        g.tap(lang)
        g.capture('title')
        assert 'pilot7' not in g.targets
        g.tap('play')
        start = 'c00'
        assert page.evaluate('adventure.snapshot().story.id') == start
        page.reload()
        g.ready()
        assert 'pilot7' not in g.targets
        g.tap('play')
        assert page.evaluate('adventure.snapshot().story.id') == start
        taps, saves = 0, 0
        for flag, moves in paths[volume].items():
            trial = next(c for c in g.cases['trials'] if c['flag']==flag)
            g.open(trial.get('funeral') or trial['raw'])
            restored = False
            for key in moves.split():
                width,height = sizes[taps % len(sizes)]
                page.set_viewport_size({'width':width,'height':height})
                page.wait_for_timeout(100)
                g.read()
                assert g.state['trial'] == flag
                assert all(0<=x<width and 0<=y<height for x,y in g.targets.values())
                g.tap('t6:'+key)
                taps += 1
                saved = g.state['boards'][flag]
                if trial.get('funeral') and key=='ok' and not saved['done']:
                    assert g.state['talk'] and saved['index']==1
                    g.open(trial['raw'])
                    continue
                if not saved['open']:
                    assert saved['done'] and key=='ok'
                    continue
                if not restored and (flag not in focus or saved['focus']==focus[flag]):
                    g.capture(flag+'-detour')
                    page.reload()
                    g.ready()
                    g.tap('play')
                    assert g.state['boards'][flag] == saved
                    assert g.state['lang']==lang and g.state['trial']==flag
                    saves += 1
                    restored = True
            assert g.state['boards'][flag]['done'] and restored, flag
        print('PASS', volume, lang, taps, 'taps with viewport changes,',saves,'mid-trial reloads',flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', type=Path, default=ROOT/'dist')
    parser.add_argument('--engine', choices=['chromium','webkit'], default='webkit')
    parser.add_argument('--browser',type=Path)
    parser.add_argument('--screens',type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = getattr(pw,args.engine).launch(executable_path=args.browser)
        for v in (2,3):
            for locale in ('it','en'):
                audit(browser,args,v,locale)
        browser.close()
