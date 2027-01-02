"""Render isolated Marks checkpoints in extracted HTML games.

node tools/marks801.js dist /tmp/marks-states
python3 tools/marks801-web.py dist /tmp/marks-states /tmp/marks-images
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from expansion_web6 import CANVAS

def inspect(page, game, states, dest):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script(CANVAS)
    page.goto(game.resolve().as_uri(), timeout=120000)
    page.wait_for_function("() => !!window.adventure", timeout=90000)

    def read():
        view = page.evaluate("""() => new Promise(resolve => requestAnimationFrame(() =>
                   requestAnimationFrame(() => resolve(webQA.read()))))""")
        assert not errors and not view["errors"], (errors, view["errors"])
        assert not view["clipped"], (sample.name, view["clipped"])
        return view

    for sample in sorted(states):
        case = json.loads(sample.read_text(encoding="utf-8"))
        assert page.evaluate("raw => adventure.boot(raw)", case["save"]), sample
        view = read()
        for key in ["play", *case.get("actions", [])]:
            button = {q[0]: q[1:] for q in view["targets"]}
            assert key in button, (sample.name, key, button)
            page.touchscreen.tap(*(round(v) for v in button[key]))
            view = read()
        if json.loads(case["save"]).get("leaf801"):
            assert view["panel"] == "work801", (sample, view["panel"])
            assert all(t[0].startswith("m801:") for t in view["targets"])
        page.wait_for_timeout(240)
        view = read()
        page.locator("canvas").screenshot(path=dest/(sample.stem+".png"))
    print(game.name, len(states), "screens", flush=True)


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    for arg in ("dist", "states", "dest"):
        cli.add_argument(arg, type=Path)
    cli.add_argument("--chromium")
    args = cli.parse_args()
    args.dest.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = (pw.chromium.launch(executable_path=args.chromium)
                   if args.chromium else pw.webkit.launch())
        for game in sorted(args.dist.glob("*.html")):
            number = str(int(game.name[:2])) if game.name[0] == "0" else "1"
            states = list(args.states.glob(number+"-*.json"))
            if not states:
                continue
            page = browser.new_page(viewport={"width": 1194, "height": 834}, has_touch=True)
            inspect(page, game, states, args.dest)
            page.close()
        browser.close()
