"""Rotate and tap all 72 bilingual story checkpoints in the delivered offline HTML.

Generate the checkpoints with scene_samples74.js. The browser loads the
unmodified files and receives ordinary game saves, never injected flags.
"""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright
from expansion_web6 import CANVAS, normal
from web_series import embedded


def inspect(page, path, samples):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: errors.append(r.url[:100])
            if not r.url.startswith(("file:", "data:", "blob:")) else None)
    page.add_init_script(CANVAS)
    page.goto(path.resolve().as_uri(), timeout=90000)
    page.wait_for_function("() => !!window.adventure", timeout=60000)
    data = embedded(path)
    book = data["book"]
    captions = json.loads((samples / (book["package"] + ".captions.json")).read_text(encoding="utf-8"))
    records = json.loads((samples / (book["package"] + ".json")).read_text(encoding="utf-8"))
    assert len(records) == len(captions) == 12

    def read():
        view = page.evaluate("""() => new Promise(resolve => requestAnimationFrame(() =>
                   requestAnimationFrame(() => resolve(webQA.read()))))""")
        assert not errors and not view["errors"], (errors, view["errors"])
        assert not view["clipped"], (path.name, view["clipped"])
        return view

    def tap(key, view):
        x, y = next(p[1:] for p in view["targets"] if p[0] == key)
        page.touchscreen.tap(round(x), round(y))
        now = read()
        assert now["taps"] == view["taps"] + 1
        return now

    for j, raw in enumerate(records):
        s = json.loads(raw)
        assert page.evaluate("raw => adventure.boot(raw)", raw)
        current = tap("play", read())
        line = s["talk"]
        spoken = captions[j]
        for width, height in [(820, 1180), (1180, 820)]:
            page.set_viewport_size(dict(width=width, height=height))
            current = read()
            assert current["mode"] == "play" and current["lang"] == s["lang"]
            assert current["talk"]["step74"] == line["step74"]
            assert current["talk"]["index"] == line["index"]
            assert current["painted"], (book["package"], j)
            assert normal(spoken) in normal(" ".join(current["words"])), (j, spoken, current["words"])
        after = tap("next", current)
        assert after["talk"] != current["talk"]
    print("PASS", book["volume"], "12 cues, 24 rotated views", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist", type=Path)
    parser.add_argument("samples", type=Path)
    parser.add_argument("--chromium", action="store_true")
    parser.add_argument("--browser", type=Path)
    args = parser.parse_args()
    files = sorted(args.dist.glob("0[2-7]_*.html"))
    assert len(files) == 6
    with sync_playwright() as pw:
        browser = (pw.chromium if args.chromium else pw.webkit).launch(
            executable_path=str(args.browser.resolve()) if args.browser else None)
        for html in files:
            p = browser.new_page(viewport=dict(width=1180, height=820), has_touch=True, is_mobile=True)
            try:
                inspect(p, html, args.samples)
            finally:
                p.close()
        browser.close()
