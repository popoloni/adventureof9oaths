"""Exercise the review UI, offline storage and browser download in each game.

Use after building the HTML games or extracting the seven archives together.
The snapshot is read only. The game receives a held pointer on its emblem,
real touch taps and typed comments. No save data or game commands are injected.
"""
import argparse
import json
import re
from pathlib import Path

from playwright.sync_api import sync_playwright


def exercise(browser, path, volume):
    page = browser.new_page(viewport={"width": 1024, "height": 768},
                            has_touch=True, is_mobile=True, accept_downloads=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: errors.append(r.url[:120]) if r.url.startswith(("http:", "https:")) else None)
    scene = "deposizioni15" if volume == 1 else "c15"
    note = f"Rivedere la vela {volume} e la scala.\n«Perché qui?» → <molo> ⚓"
    pin = f"Questa figura copre l’indizio {volume}."
    emblem = (326, 168) if volume == 1 else (360, 171)

    def state():
        assert not errors, errors
        return page.evaluate("adventure.snapshot()")

    def targets():
        return {q["id"]: q for q in state()["targets"]}

    def settle():
        page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))")

    def normal_title():
        page.wait_for_function("() => !!window.adventure", timeout=60000)
        settle()
        buttons = targets()
        assert state()["ui"]["mode"] == "title" and "play" in buttons
        assert not {"r73-enable", "r73-ch-15", "r73-export", "r73-note"} & buttons.keys()

    def position(x, y):
        box = page.locator("canvas").bounding_box()
        return (round(box["x"] + x * box["width"] / 1500),
                round(box["y"] + y * box["height"] / 1000))

    def tap(*actions):
        for action in actions:
            buttons = targets()
            assert action in buttons, (volume, action, list(buttons))
            q = buttons[action]
            page.touchscreen.tap(*position(q["x"]+q["w"]/2, q["y"]+q["h"]/2))
            settle()

    def enable():
        # Playwright has no long-press API on touchscreen. A mouse press
        # exercises the same pointer handlers and real elapsed game time.
        page.mouse.move(*position(*emblem))
        page.mouse.down()
        page.wait_for_timeout(2250)
        page.mouse.up()
        settle()
        tap("r73-enable")
        assert "r73-ch-15" in targets()

    def storage():
        return page.evaluate("Object.fromEntries(Object.entries(localStorage))")

    def save_comment(text):
        field = page.locator("#review-text")
        field.wait_for(state="visible", timeout=4000)
        field.fill(text)
        page.locator("#review-save").tap()
        field.wait_for(state="hidden", timeout=4000)
        settle()

    try:
        page.goto(path.as_uri(), timeout=90000)
        normal_title()
        page.touchscreen.tap(*position(*emblem))
        normal_title()  # a short tap must not switch modes
        if volume % 2 == 0:
            tap("en")
        tap("play", "menu", "saves", "save:1", "back", "home")
        normal_title()
        original = storage()
        key, = [k[:-len(".slot.1")] for k in original if k.endswith(".slot.1")]
        assert set(original) == {key, key+".slot.1"}
        story = json.loads(original[key])
        assert story["started"] and story["id"] != scene

        def check_saves():
            current = storage()
            assert current.pop(key+".review73"), "Missing review diary"
            assert current == original, "Review changed a normal save or created a new slot"

        enable()
        tap("r73-ch-15")
        if volume == 1:
            tap("r73-scene-deposizioni15")
        assert state()["story"]["id"] == scene
        tap("r73-note")
        page.locator("#review-text").fill("   ")
        assert page.locator("#review-save").is_disabled()
        page.locator("#review-text").fill("OMIT-CANCELLED")
        page.locator("#review-cancel").tap()
        settle()
        tap("r73-note")
        save_comment(note)
        tap("r73-pin")
        page.touchscreen.tap(*position(750, 453))  # center of the 906-high scene above the toolbar
        save_comment(pin)
        check_saves()
        tap("r73-home")
        assert "r73-export" in targets()
        check_saves()

        page.reload(timeout=90000)
        normal_title()
        check_saves()
        enable()
        with page.expect_download(timeout=10000) as download:
            tap("r73-export")
        file = download.value
        revision = "7.4.6" if volume == 2 else "7.5" if volume == 3 else "7.4.4" if volume >= 4 else "7.5.2"
        tag = revision.replace(".", "_")
        assert re.fullmatch(rf"Giuramenti_{volume:02d}_Beta{tag}_\d{{8}}_\d{{6}}\.txt", file.suggested_filename)
        log = file.path().read_text(encoding="utf-8-sig")
        assert f"Volume {volume}" in log and scene in log and log.splitlines()[0].endswith(f"Beta {revision}")
        if volume > 1:
            assert f"{revision} / {volume:02d} / c15" in log
        assert log.count(note) == log.count(pin) == 1 and "OMIT-CANCELLED" not in log
        coords = re.findall(r"x=(\d+), y=(\d+)", log)
        assert any(abs(int(x)-750) <= 3 and abs(int(y)-500) <= 3 for x, y in coords), coords
        tap("r73-off")
        normal_title()
        check_saves()
        tap("play")
        resumed = state()["story"]
        for field in ("id", "flags", "bag", "talk", "lang"):
            assert resumed[field] == story[field], (volume, field)
        assert not errors, errors
        print("PASS", volume, story["lang"], scene, file.suggested_filename, flush=True)
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=Path("dist"))
    parser.add_argument("--chromium", action="store_true")
    parser.add_argument("--browser", type=Path)
    args = parser.parse_args()
    dist = args.dist.resolve()
    with sync_playwright() as pw:
        engine = pw.chromium if args.chromium else pw.webkit
        browser = engine.launch(executable_path=str(args.browser.resolve()) if args.browser else None)
        try:
            for volume in range(1, 8):
                pattern = "La_Casa_delle_Maree.html" if volume == 1 else f"{volume:02d}_*.html"
                path, = dist.glob(pattern)
                exercise(browser, path, volume)
            print("PASS", engine.name, browser.version, "7 review diaries, 14 notes, 7 UTF-8 downloads")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
