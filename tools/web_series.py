"""Esercita i volumi II–VII in un solo contesto WebKit mobile.

Dopo il build dei sei HTML, eseguire python tools/web_series.py.
Richiede Playwright per Python e WebKit. --browser indica un eseguibile locale.
Le navigazioni usano la medesima origine virtuale. Solo Playwright serve i file
dal disco. Ogni richiesta di rete supplementare viene bloccata e segnalata.
"""
import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
LOCAL = ROOT.parent / "webdev/.browser/webkit-2336/pw_run.sh"
ORIGIN = "http://127.0.0.1:8731/"
VOLUMES = range(2, 8)

# Osserva il testo effettivamente dipinto e le immagini decodificate da WebKit.
# Il gioco riceve solo tocchi reali. Nessun comando né salvataggio viene iniettato.
OBSERVER = """
(() => {
    const qa = window.webQA = { touches: 0, images: [], words: [], errors: [] };
    document.addEventListener("pointerdown", e => {
        if (e.isTrusted && e.pointerType === "touch") qa.touches++;
    }, true);
    document.addEventListener("securitypolicyviolation", e => {
        qa.errors.push(e.violatedDirective + " " + e.blockedURI.slice(0, 100));
    });
    window.Image = new Proxy(window.Image, {
        construct(ImageClass, args) {
            const img = Reflect.construct(ImageClass, args);
            const id = qa.images.push(img) - 1;
            img.addEventListener("error", () => qa.errors.push("image " + id));
            return img;
        }
    });
    const proto = CanvasRenderingContext2D.prototype;
    const setTransform = proto.setTransform, fillText = proto.fillText;
    proto.setTransform = function (...args) {
        if (this.canvas.isConnected) qa.words.length = 0;
        return setTransform.apply(this, args);
    };
    proto.fillText = function (...args) {
        if (this.canvas.isConnected) qa.words.push(String(args[0]));
        return fillText.apply(this, args);
    };
})();
"""


def embedded(path):
    """I dati sono quelli del gioco compilato, anche se mancano i sorgenti."""
    fields = {"book", "translations", "props", "cast", "roomAtlas", "storyData", "storyIcons"}
    data = {}
    with path.open(encoding="utf-8") as source:
        for line in source:
            line = line.strip()
            if line.startswith("var "):
                key, _, value = line[4:].partition("=")
                if key in fields and key not in data:
                    data[key] = json.loads(value.rstrip(";"))
            elif line.startswith("const dati = {"):
                pictures = json.loads(line[len("const dati = "):].rstrip(";"))
                assert pictures and all(pictures.values()), path
                data["images"] = list(pictures)
                del pictures
            elif line.startswith("const traccia = "):
                data["audio"] = line.startswith('const traccia = "data:audio/mpeg;base64,') and len(line) > 100
    assert not fields.difference(data), (path, fields.difference(data))
    assert data.get("audio"), (path, "audio incorporato assente")
    return data


def check_pictures(page, data):
    # Il caricatore crea un Image per ogni WebP, in ordine di chiave.
    sizes = page.evaluate("""
        () => webQA.images.map(img => [
            img.complete && img.src.startsWith('data:image/webp;base64,'),
            img.naturalWidth, img.naturalHeight
        ])
    """)
    names = data["images"]
    assert len(sizes) == len(names), (len(sizes), len(names))
    images = dict(zip(names, sizes))
    for name in data["book"]["assets"]:
        ready, w, h = images[name]
        assert ready and w and h, (name, images[name])

    def crop(label, area):
        sheet, x, y, w, h = area
        _, width, height = images[sheet]
        assert min(x, y) >= 0 and min(w, h) > 0 and x + w <= width and y + h <= height, (label, area, width, height)

    for label, area in data["cast"].items():
        crop(label, area)
    for item in {*data["storyIcons"].values(), "sacca"}:
        crop(item, data["props"][item])
    assert len(data["storyData"]) == 20
    for scene in data["storyData"]:
        room = scene["room"]
        # Starting with 7.2, the sequels keep the logical room for old
        # walks and saves. They ship only the repaired version of the pier.
        if room == "passerella" and data["book"].get("revision") in ("7.2","7.3","7.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.5") and data["book"]["volume"] > 1:
            assert room not in images, "Race-only art in a sequel"
            room = "pontile72"
            assert room in data["book"]["assets"] and images[room][0]
        if room in data["roomAtlas"]:
            crop(room, data["roomAtlas"][room])
        else:
            assert room in images, room
        for speaker in [scene["hero"], *scene["npc"]]:
            assert speaker in data["cast"], speaker
        for action in scene["steps"] + scene["extras"]:
            if action["take"]:
                assert action["take"] in data["storyIcons"], action["take"]
    assert "titolo" + str(data["book"]["volume"]) in images


def storage(page):
    return page.evaluate("() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)]))")


def test_book(page, url, data, earlier, errors):
    meta = data["book"]
    key = meta["storage"]
    slot = key + ".slot.1"
    assert key not in earlier and slot not in earlier, ("chiave riutilizzata", key)
    page.on("pageerror", lambda error: errors.append(str(error)[:350]))

    def state():
        assert not errors, errors
        return page.evaluate("adventure.snapshot()")

    def ready():
        page.wait_for_function(
            "() => !!window.adventure || webQA.errors.length || document.getElementById('attesa')?.textContent.includes('Riapri')",
            timeout=60000,
        )
        assert page.evaluate("webQA.errors") == [], page.evaluate("webQA.errors")
        assert page.evaluate("!!window.adventure && !document.getElementById('attesa')"), "avvio WebKit fallito"
        snap = state()
        assert snap["ui"]["mode"] == "title"
        assert page.evaluate("location.origin") == ORIGIN.rstrip("/")
        assert page.evaluate("""() => [...document.querySelectorAll('[src],[href]')].every(
            e => (e.getAttribute('src') || e.getAttribute('href') || '').startsWith('data:'))""")
        return snap["story"]

    def tap(*actions):
        for action in actions:
            snap = state()
            targets = {t["id"]: t for t in snap["targets"]}
            assert action in targets, (action, snap["ui"]["panel"], list(targets))
            target = targets[action]
            box = page.locator("canvas").bounding_box()
            assert box and box["width"] > 0 and box["height"] > 0
            x = box["x"] + (target["x"] + target["w"] / 2) * box["width"] / 1500
            y = box["y"] + (target["y"] + target["h"] / 2) * box["height"] / 1000
            count = page.evaluate("webQA.touches")
            page.touchscreen.tap(round(x), round(y))
            page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))")
            assert page.evaluate("webQA.touches") == count + 1, action

    def speech(lang):
        snap = state()
        talk = snap["ui"]["talk"]
        assert snap["story"]["lang"] == lang and snap["ui"]["mode"] == "play"
        assert talk and talk["index"] == 0
        text = talk["lines"][0][1]
        assert text == data["storyData"][0]["intro"].split("|")[0].split(">", 1)[1]
        if lang == "en":
            text = data["translations"]["en"][text]
        # Le righe di una battuta possono essere spezzate sul canvas.
        painted = " ".join(page.evaluate("webQA.words"))
        assert " ".join(text.split()) in " ".join(painted.split()), (lang, text, painted)
        return talk

    def slots():
        return page.evaluate("[1, 2, 3].map(i => readSlot(i))")

    page.goto(url, timeout=90000)
    start = ready()
    assert start["lang"] == "it" and not start["started"]
    assert storage(page) == earlier and slots() == ["", "", ""]
    check_pictures(page, data)

    tap("it", "play")
    original = speech("it")
    tap("menu", "en", "back")
    assert speech("en") == original
    tap("menu", "saves", "save:1")
    manual = slots()
    assert manual[0] and not any(manual[1:])
    assert json.loads(manual[0])["talk"] == original
    tap("back", "back", "next")
    progress = state()["ui"]["talk"]
    if len(original["lines"]) > 1:
        assert progress and progress["index"] == 1
    else:
        assert progress is None
        tap("bag", "back")
    assert json.loads(storage(page)[key])["talk"] == progress

    page.reload(timeout=90000)
    resumed = ready()
    assert resumed["lang"] == "en" and resumed["started"]
    assert slots() == manual
    tap("play")
    assert state()["ui"]["talk"] == progress
    tap("menu", "home", "reset", "fresh")
    assert speech("en") == original
    tap("next", "menu", "home", "saves", "load:1", "doLoad")
    assert speech("en") == original and slots() == manual
    assert page.evaluate("webQA.errors") == []
    assert not errors, errors
    # Una pagina attiva aggiorna il tempo della scena su pagehide. Ferma
    # prima il gioco in pausa e confronta i byte esatti del salvataggio.
    tap("menu")
    paused = state()["ui"]
    assert paused["panel"] == "menu"
    current = storage(page)
    assert json.loads(current[key])["perform"] == paused["perform"]
    assert json.loads(current[key])["stage"] == paused["stage"]
    assert set(current) == set(earlier) | {key, slot}, set(current)
    assert all(current[k] == v for k, v in earlier.items()), "modificati i dati di un altro volume"
    assert current[slot] == manual[0] and json.loads(current[key])["talk"] == original
    return current


def run(browser, dist):
    files = {}
    for number in VOLUMES:
        matches = list(dist.glob(f"{number:02d}_*.html"))
        assert len(matches) == 1, (dist, number, matches)
        files[ORIGIN + matches[0].name] = matches[0]
    context = browser.new_context(viewport={"width": 1180, "height": 820},
                                  has_touch=True, is_mobile=True, device_scale_factor=1,
                                  service_workers="block")
    errors = []
    previous = {}

    def intercept(route):
        req = route.request
        if req.url in files and req.is_navigation_request() and req.resource_type == "document":
            route.fulfill(path=files[req.url], content_type="text/html; charset=utf-8",
                          headers={"Cache-Control": "no-store"})
        elif req.url.startswith(("data:", "blob:")):
            route.continue_()
        else:
            errors.append(f"{req.resource_type} {req.url[:150]}")
            route.abort()

    try:
        context.route("**/*", intercept)
        context.add_init_script(OBSERVER)
        for number, (url, path) in zip(VOLUMES, files.items()):
            data = embedded(path)
            assert data["book"]["volume"] == number, path
            page = context.new_page()
            try:
                previous = test_book(page, url, data, previous, errors)
            except Exception:
                print("Errore", path.name, errors, flush=True)
                raise
            finally:
                page.close()
            print("OK", path.name, len(data["images"]), "WebP, IT/EN, nuova partita, dialogo, slot e ricarica", flush=True)
        assert not errors, errors
        assert len(previous) == 2 * len(VOLUMES)
        print("WebKit", browser.version, "· Volumi II–VII isolati sulla stessa origine. Nessuna risorsa esterna.")
    finally:
        context.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", type=Path, default=LOCAL if LOCAL.is_file() else None)
    parser.add_argument("--dist", type=Path, default=ROOT / "dist")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.webkit.launch(executable_path=str(args.browser) if args.browser else None)
        try:
            run(browser, args.dist)
        finally:
            browser.close()
