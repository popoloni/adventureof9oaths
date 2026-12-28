"""Verifica in WebKit mobile le tre partite salvate e la ripresa del dialogo.

Eseguire con Python e Playwright. Ogni sessione usa un contesto WebKit vuoto.
Nessuna chiamata diretta ai comandi del gioco o modifica dei dati salvati.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

QA = Path(__file__).resolve().parent
HTML = QA.parents[2] / "dist" / "La_Casa_delle_Maree.html"
LOCAL = QA / "pw_run.sh"


def run(browser, html, blocked=False):
    page = browser.new_page(viewport={"width": 1180, "height": 820},
                            device_scale_factor=1, has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("""
        window.qaTaps = 0;
        document.addEventListener('pointerdown', e => {
            if (e.isTrusted && e.pointerType === 'touch') window.qaTaps++;
        }, true);
    """)
    if blocked:
        # Simula l'accesso negato a localStorage in un contesto isolato.
        page.add_init_script("""
            Object.defineProperty(window, 'localStorage', {
                get() {throw new DOMException('Access denied', 'SecurityError');}
            });
        """)

    def state():
        assert not errors, errors
        return page.evaluate("adventure.snapshot()")

    def ready():
        page.wait_for_function("() => !!window.adventure", timeout=60000)
        assert state()["ui"]["mode"] == "title"
        assert page.evaluate("typeof readSlot === 'function' && typeof writeSlot === 'function'")

    def slots():
        return page.evaluate("[1,2,3].map(i => readSlot(i))")

    def tap(key):
        before = state()
        target = next((q for q in before["targets"] if q["id"] == key), None)
        assert target, (key, before["ui"]["panel"], [q["id"] for q in before["targets"]])
        box = page.locator("canvas").bounding_box()
        x = box["x"] + (target["x"] + target["w"]/2) * box["width"]/1500
        y = box["y"] + (target["y"] + target["h"]/2) * box["height"]/1000
        count = page.evaluate("qaTaps")
        page.touchscreen.tap(round(x), round(y))
        page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))")
        assert page.evaluate("qaTaps") == count + 1
        assert not errors, errors

    def close_panels():
        for _ in range(4):
            if not state()["ui"]["panel"]:
                return
            tap("back")
        raise AssertionError("Pannello non chiuso")

    def menu():
        tap("menu")
        tap("saves")

    try:
        page.goto(html.resolve().as_uri(), timeout=90000)
        ready()
        assert slots() == ["", "", ""]
        tap("play")
        if blocked:
            menu()
            tap("save:1")
            assert slots() == ["", "", ""]
            close_panels()
            tap("next")
            assert state()["ui"]["talk"]["index"] == 1
            print("Archivio non disponibile. La partita resta giocabile.")
            return

        snapshots = []
        for slot in (1, 2, 3):
            snapshots.append(state()["ui"]["talk"])
            menu()
            old = slots()
            tap(f"save:{slot}")
            new = slots()
            assert new[slot-1] and new[:slot-1] == old[:slot-1] and new[slot:] == old[slot:]
            close_panels()
            tap("next")
        assert len(set(slots())) == 3
        previous = slots()
        replacement = state()["ui"]["talk"]
        menu()
        tap("save:2")
        tap("back")
        assert slots() == previous, "Annullamento della sovrascrittura"
        tap("save:2")
        tap("doSave")
        close_panels()
        updated = slots()
        assert updated[1] != previous[1] and updated[::2] == previous[::2]
        snapshots[1] = replacement
        tap("next")
        auto = state()["ui"]["talk"]
        page.reload(timeout=90000)
        ready()
        assert slots() == updated
        tap("play")
        assert state()["ui"]["talk"] == auto, "Ripresa automatica in battuta"
        tap("menu")
        tap("home")
        tap("saves")
        tap("load:1")
        tap("back")
        assert slots() == updated and state()["ui"]["mode"] == "title"
        for slot in (1, 2, 3):
            if slot > 1:
                menu()
            tap(f"load:{slot}")
            tap("doLoad")
            now = state()
            assert now["ui"]["mode"] == "play" and not now["ui"]["panel"]
            assert now["ui"]["talk"] == snapshots[slot-1], (slot, now["ui"]["talk"])
            assert slots() == updated
        page.reload(timeout=90000)
        ready()
        tap("play")
        assert state()["ui"]["talk"] == snapshots[2]
        assert slots() == updated
        print("WebKit", browser.version, "· Tre partite indipendenti, annullamento, sovrascrittura, titolo, pausa e due ricariche verificati.")
    finally:
        page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--html", type=Path, default=HTML)
    parser.add_argument("--browser", type=Path, default=LOCAL if LOCAL.exists() else None)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.webkit.launch(executable_path=str(args.browser) if args.browser else None)
        try:
            run(browser, args.html)
            run(browser, args.html, blocked=True)
        finally:
            browser.close()
