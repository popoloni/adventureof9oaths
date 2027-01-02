"""Replay the 167 optional observations on the extracted offline HTML games.

SAGA8_SITES=/tmp/sites node tools/world8.js "$TRACES" dist
python3 tools/web_sites8.py dist /tmp/sites
"""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright
from expansion_web6 import CANVAS

EXPECTED = {2: 38, 3: 21, 4: 24, 5: 27, 6: 27, 7: 30}


def inspect(page, path, samples, size):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: errors.append(r.url[:100])
            if not r.url.startswith(("file:", "data:", "blob:")) else None)
    page.add_init_script(CANVAS)
    page.set_viewport_size(dict(width=size[0], height=size[1]))
    page.goto(path.resolve().as_uri(), timeout=120000)
    page.wait_for_function("() => !!window.adventure", timeout=90000)

    def read():
        view = page.evaluate("""() => new Promise(resolve => requestAnimationFrame(() =>
                   requestAnimationFrame(() => resolve(webQA.read()))))""")
        assert not errors and not view["errors"], (errors, view["errors"])
        assert not view["clipped"], (sample.name, size, view["clipped"])
        return view

    def tap(key, view):
        points = {p[0]: p[1:] for p in view["targets"]}
        assert key in points, (sample.name, size, key, list(points))
        page.touchscreen.tap(*(round(v) for v in points[key]))
        now = read()
        assert now["taps"] == view["taps"] + 1, (sample.name, size, key)
        return now

    for sample in samples:
        raw = sample.read_text(encoding="utf-8")
        _, area, index = sample.stem.split(".")
        initial = json.loads(raw)["explore6"]["paths"][area]["at"]
        assert page.evaluate("raw => adventure.boot(raw)", raw)
        current = tap("play", read())
        assert current["mode"] == "play" and current["painted"]
        assert current["paths"][area]["at"] == initial
        tap("w8:see:" + index, current)
        page.wait_for_function("""() => adventure.snapshot().targets.some(t => t.id==='w8:done')""",
                               timeout=20000)
        observed = read()
        assert int(index) in observed["paths"][area]["seen"], sample.name
        current = tap("w8:done", observed)
        assert current["paths"][area]["at"] == initial
        assert any(p[0] == "w8:map" for p in current["targets"]), sample.name
    print("PASS", size, path.name, len(samples), "observations, reload, open, close", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist", type=Path)
    parser.add_argument("samples", type=Path)
    parser.add_argument("volumes", nargs="*", type=int)
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = p.webkit.launch()
        for v in args.volumes or EXPECTED:
            path, = args.dist.glob(f"{v:02d}_*.html")
            saved = sorted(args.samples.glob(f"{v}.*.json"))
            assert len(saved) == EXPECTED[v], (v, len(saved))
            for size in [(1024, 768), (1366, 1024)]:
                page = browser.new_page(has_touch=True)
                try:
                    inspect(page, path, saved, size)
                finally:
                    page.close()
        browser.close()
