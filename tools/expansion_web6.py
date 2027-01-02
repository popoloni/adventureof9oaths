"""Verifica in Playwright le espansioni dei sei HTML, anche estratti in sottocartelle.

Esempio: python tools/expansion_web6.py --dist dist --engine both
Usa i browser installati da Playwright o --browser per WebKit e --chromium
per Chromium. --screens salva le tavole, i taccuini, le mappe e gli enigmi.

Una seconda istanza del codice contenuto in ogni HTML produce i salvataggi
di partenza senza impostare indizi, inventario o immagini. L'istanza visibile
li apre con boot. I comandi usano tocchi Playwright, salvo lo scorrimento a
due dita che usa PointerEvent sul canvas. Nessun server o sorgente del gioco.
"""
import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright
from web_series import OBSERVER, ROOT, check_pictures, embedded


# Trace actual canvas calls, including the scale used to fit a text label.
# Bounds are measured in device pixels, independently of viewport orientation.
CANVAS = OBSERVER + """
(() => {
    const qa = webQA, ctx = CanvasRenderingContext2D.prototype;
    const {setTransform, drawImage, fillText} = ctx;
    Object.assign(qa, {painted: [], clipped: []});
    ctx.setTransform = function(...args) {
        if (this.canvas.isConnected) qa.painted.length = qa.clipped.length = 0;
        return setTransform.apply(this, args);
    };
    ctx.drawImage = function(img, ...args) {
        if (this.canvas.isConnected) {
            const id = qa.images.indexOf(img);
            if (id < 0 || !img.complete || !img.naturalWidth) qa.errors.push('asset ' + id);
            if (args.length === 8) {
                const [x,y,w,h] = args;
                if (Math.min(x,y) < 0 || x+w > img.naturalWidth || y+h > img.naturalHeight)
                    qa.errors.push(['crop', id, ...args]);
            }
            qa.painted.push([id, ...args.slice(-4)]);
        }
        return drawImage.call(this, img, ...args);
    };
    ctx.fillText = function(text,x,y,...args) {
        if (this.canvas.isConnected) {
            const m = this.measureText(text), t = this.getTransform();
            for (const u of [x-m.actualBoundingBoxLeft, x+m.actualBoundingBoxRight]) {
                for (const v of [y-m.actualBoundingBoxAscent, y+m.actualBoundingBoxDescent]) {
                    const a = t.a*u+t.c*v+t.e, b = t.b*u+t.d*v+t.f;
                    if (!(a>=-1 && a<=this.canvas.width+1 && b>=-1 && b<=this.canvas.height+1))
                        qa.clipped.push([text, a, b]);
                }
            }
        }
        return fillText.call(this, text,x,y,...args);
    };
    qa.read = () => {
        const {ui,story,targets} = adventure.snapshot();
        const r = document.querySelector('canvas').getBoundingClientRect();
        return {
            panel:ui.panel, mode:ui.mode, talk:ui.talk, trial:ui.trial6,
            targets:targets.map(q=>[q.id, r.x+(q.x+q.w/2)*r.width/1500, r.y+(q.y+q.h/2)*r.height/1000]),
            lang:story.lang, album:story.album6||[], paths:story.explore6?.paths, boards:story.trials6,
            words:qa.words, painted:qa.painted, clipped:qa.clipped, errors:qa.errors, taps:qa.touches
        };
    };
})();
"""

# Generate checkpoints through normal story actions. Use the same solution
# fixture as the complete playthroughs but no definitions from the source books.
CHECKPOINTS = """
const out = {english:translations.en,plates:plates6, wishes:wishes6, speeches:[], trials:[], walk:null};
const used = new Set();
function speech() {
    const d = U.talk;
    if (!d) return;
    if (d.storyKey6) {
        const ids = plates6.map((p,i)=>p.at.includes(d.storyKey6) ? i : -1).filter(i=>i>=0);
        if (ids.some(i=>!used.has(i))) {
            out.speeches.push({raw, ids, key:d.storyKey6});
            ids.forEach(i=>used.add(i));
        }
    }
    advance(true);
}
boot(''); play();
for (const c of storyData) {
    if (S.id!==c.id) throw Error('chapter '+c.id);
    speech();
    let funeral;
    if (U.panel==='trial6' && U.trial6==='c09s0' && book.volume===2) {
        funeral=raw;
        click('t6:strings'); click('t6:ok');
        if(!U.talk || U.panel || f('c09s0')) throw Error('missing Wall transition');
        speech();
    }
    const area = walkingAtlas6.area();
    if (!out.walk && area) {
        // Copy dynamic locations while their own chapter is still active.
        // Deferring access until JSON serialization would use epilogue flags.
        const sites=area.sites.map((row,i)=>{
            const site=Array.from(row);
            if(['7.4.4','7.4.5','7.4.6','7.5'].includes(book.revision) && area.description7)
                site[3]=area.description7(i,page().ch)||site[3];
            return site;
        });
        out.walk={raw,sites,id:area.id};
    }
    for (const step of c.steps) {
        if (step.pair) combine(...step.pair);
        else performStep(step,step.need||'');
        if (U.panel==='trial6') {
            const flag = step.flag, spec = trialsByStep6[flag];
            const route = trialRoutes6[book.volume+'/'+flag].split(' ');
            const pages = spec.pages.map(p=>({title:p.title||spec.title, prompt:p.question}));
            out.trials.push({raw,flag,pages,route,funeral:flag==='c09s0'?funeral:null});
            route.forEach(id=>click('t6:'+id));
        }
        if (U.choices) decision(step.right);
        if (!f(step.flag)) throw Error('step '+step.flag);
        speech();
    }
}
// A single board can have mutually exclusive entry points (Yue, chapter 9).
if (!S.won || used.size!==5 || !out.walk || out.trials.length!==new Set(Object.values(trialsByStep6)).size)
    throw Error('incomplete playthrough');
return out;
"""


def checkpoints(page, path):
    with path.open(encoding="utf-8") as source:
        for line in source:
            if "const gioco = (function (persist, writeSlot, readSlot)" in line:
                break
        else:
            raise ValueError(f"{path} motore assente")
        lines = []
        for line in source:
            if "})(window.persist, window.writeSlot, window.readSlot)" in line:
                break
            lines.append(line)
    engine, end, _ = "".join(lines).rpartition("    return {\n      boot, event, frame,")
    assert end, path
    routes = Path(__file__).with_name("puzzle-route.js").read_text(encoding="utf-8")
    return page.evaluate("() => {let raw='';const persist=s=>{raw=s;return true};\n"
                         + engine + routes + CHECKPOINTS + "}")


# Two fingers down, slide, release. The pointer handlers, gesture detector
# and line-skipping logic are those of the delivered HTML.
SKIP = """
() => {
    const canvas=document.querySelector('canvas'), r=canvas.getBoundingClientRect();
    for (const type of ['down','move','up']) for (const id of [1,2]) {
        canvas.dispatchEvent(new PointerEvent('pointer'+type,{
            pointerId:id, pointerType:'touch', button:0, buttons:type==='up'?0:1,
            clientX:r.x+r.width*(.3+.12*id), clientY:r.y+r.height*(type==='down' ? .28 : .65),
            cancelable:true, bubbles:true, isPrimary:id===1
        }));
    }
}
"""


def normal(text):
    return " ".join(text.split())


# 7.4 retains the original memories in the journal and replaces selected
# live shots. Check the actual sheet used by the canvas, including on resume.
STAGED = {
    (2, "c13s3"): ["famiglia74"] * 2,
    (2, "c13s4"): ["famiglia74", "romano74", "romano74"],
    (3, "c15s2"): ["patto74", "lembo74"],
    (3, "c18s4"): [None, "promessa74"],
    (4, "c00s0"): [None, "lin74"],
    (4, "c13s4"): [None, "indizi74"],
    (5, "c09s3"): ["birsay74"] * 5,
    (5, "c10s3"): [None, "birsay74"],
    (5, "c15s4"): [None, "birsay74"],
    (6, "c03s3"): ["mantelli74"],
    (6, "c06s4"): [None, None, None, "isole74"],
    (7, "c12s5"): ["giuramento74"] * 4,
}


class Probe:
    def __init__(self, page, path, number, screens):
        self.page, self.screens = page, screens
        self.errors = []
        self.data = embedded(path)
        assert self.data["book"]["volume"] == number, path
        self.key = self.data["book"]["storage"]
        self.indices = {self.data["images"].index(f"scena6_{j}"): j for j in range(5)}
        page.on("pageerror", lambda e: self.errors.append(str(e)[:240]))
        page.on("console", lambda m: self.errors.append(m.text[:240]) if m.type == 'error' else None)
        page.on("request", lambda r: self.errors.append(r.url[:100])
                if not r.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http*://**", lambda route: route.abort())
        page.add_init_script(CANVAS)
        page.goto(path.resolve().as_uri(), timeout=90000)
        self.ready()
        self.cases = checkpoints(page, path)

    def ready(self):
        self.page.wait_for_function("() => window.adventure || webQA.errors.length", timeout=60000)
        check_pictures(self.page, self.data)
        self.read()
        assert self.state["mode"] == "title"

    def read(self):
        self.state = s = self.page.evaluate("""() => new Promise(resolve =>
            requestAnimationFrame(() => resolve(webQA.read())))""")
        assert not self.errors and not s["errors"], (self.errors, s["errors"])
        assert not s["clipped"], (s["panel"], s["clipped"])
        self.targets = {t[0]: t[1:] for t in s["targets"]}
        self.words = normal(" ".join(s["words"]))
        self.images = [(self.indices[op[0]], op[1:]) for op in s["painted"] if op[0] in self.indices]

    def tap(self, *buttons):
        for button in buttons:
            assert button in self.targets, (button, list(self.targets), self.words)
            count = self.state["taps"]
            x, y = self.targets[button]
            self.page.touchscreen.tap(round(x), round(y))
            self.read()
            assert self.state["taps"] == count + 1, button

    def open(self, raw, resume=False):
        assert self.page.evaluate("s => adventure.boot(s)", raw)
        self.read()
        # A restore has to bring back the correct language by itself.
        if not resume:
            self.tap(self.lang)
        self.tap("play")
        assert self.state["mode"] == "play" and self.state["lang"] == self.lang

    def saved(self):
        return self.page.evaluate("key => localStorage.getItem(key)", self.key)

    def visible(self, text):
        if isinstance(text, list):
            text = text[int(self.lang == "en")]
        assert normal(text) and normal(text) in self.words, (text, self.words)

    def capture(self, name):
        if self.screens:
            self.screens.mkdir(parents=True, exist_ok=True)
            self.page.screenshot(path=self.screens / (self.lang + "-" + name + ".png"))

    def journal(self):
        title = ["Piste e ricordi", "Trails & memories"]
        self.tap("book")
        self.visible(title)
        self.tap("field6")
        assert self.state["panel"] == "field6"
        self.visible(title)

    def repainted(self):
        # II 7.5 shows two memories with the faces of the story.
        book = self.data["book"]
        return {2: "addio745", 3: "famiglia74"} if book["volume"] == 2 and book.get("revision") == "7.5" else {}

    def speeches(self):
        plates = self.cases["plates"]
        visited = set()
        for speech in self.cases["speeches"]:
            self.open(speech["raw"])
            old = self.state["album"]
            lines = self.state["talk"]["lines"]
            for index, (_, text) in enumerate(lines):
                d = self.state["talk"]
                assert d["index"] == index and d["storyKey6"] == speech["key"]
                active = [j for j in speech["ids"] if plates[j].get("from", 0) <= index <= plates[j].get("to", 999)]
                assert len(active) <= 1
                expected = [(j, [0, 0, 1500, 750]) for j in active]
                # At the gorge the cover shot precedes a separately staged strike.
                # The raised hand is the next plate, never the first frame.
                if self.data["book"]["volume"] == 2 and self.data["book"]["beta"] == 7 and speech["key"] == "c08s4":
                    if index == 0:
                        expected = [(1, [0, 0, 1500, 750])]
                    elif index == 1:
                        assert not active and text == "Una lama lo raggiunge."
                        strike = {"7.4.5": "addio745", "7.4.6": "addio745", "7.5": "lotta745"}.get(self.data["book"].get("revision"), "luogo6a")
                        assert any(op[0] == self.data["images"].index(strike) for op in self.state["painted"])
                        self.visible(text if self.lang == "it" else self.cases["english"][text])
                        self.capture("strike")
                        self.open(self.saved(), resume=True)
                        assert self.state["talk"] == d
                    elif index == 2:
                        assert active == [2]
                book = self.data["book"]
                custom = STAGED.get((book["volume"], speech["key"]), [])
                shot = custom[index] if book.get("revision") in ("7.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.5") and index < len(custom) else None
                if book["volume"] == 2 and book.get("revision") == "7.4.4":
                    # The close-up of the key opens the offer. The album
                    # still records the original full-size scene.
                    shot = {
                        ("c16s2", 0): "offerta744",
                        ("c08s4", 4): "luogo6a",
                        ("c08s4", 5): "rifugio744",
                        ("c08s4", 6): "luoghi742",
                    }.get((speech["key"], index), shot)
                if book["volume"] == 2 and book.get("revision") in ("7.4.5","7.4.6","7.5"):
                    panels = {
                        "c08s3": ["varco745", "cintura745", "ordine745"],
                        "c08s4": ["lotta745", "addio745", None, "dolore745", "dolore745", "luttoCasa745", "guaina745"],
                        "c16s2": ["offerta_f745"] * 3, "c16s3": ["rifiuto_f745"] * 2,
                    }
                    if book["revision"] == "7.5":
                        # The blades, then the raised hand. Fionn stays behind.
                        panels["c08s3"][2] = "ordine75"
                        panels["c08s4"] = ["lotta745", "lotta745", "addio745", "dolore745", "dolore745", "luttoCasa745"] + ["bivio744"] * 4 + ["guaina745"]
                    if speech["key"] in panels:
                        shot = panels[speech["key"]][index]
                if active and not shot:
                    shot = self.repainted().get(active[0])
                if book["volume"] == 5 and book.get("revision") == "7.4.4" and (speech["key"], index) == ("c19s1", 0):
                    # From the stern we count sails in the distance. The
                    # original plate still has to unlock in the album.
                    assert active == [4]
                    shot = "poppa744"
                    assert any(self.data["images"][op[0]] == "utensili744" for op in self.state["painted"])
                if shot:
                    expected = []
                    names = [self.data["images"][op[0]] for op in self.state["painted"]]
                    assert shot in names, (speech["key"], index, names)
                assert self.images == expected, (speech["key"], index, self.images, expected)
                if active:
                    j = active[0]
                    spoken = text if self.lang == "it" else self.cases["english"][text]
                    self.visible(spoken)
                    assert self.state["album"].count(j) == 1
                    if j not in visited:
                        visited.add(j)
                        if self.screens:
                            self.page.wait_for_timeout(240)  # let the chapter fade finish
                            self.capture(f"scene-{j}")
                        self.open(self.saved(), resume=True)
                        assert self.state["talk"] == d and self.images == expected
                        if shot:
                            assert any(self.data["images"][op[0]] == shot for op in self.state["painted"])
                        self.visible(spoken)
                self.tap("next")
            after = self.state
            self.open(speech["raw"])
            assert self.state["album"] == old
            self.page.evaluate(SKIP)
            self.read()
            assert self.state["talk"] == after["talk"] and self.state["mode"] == after["mode"]
            assert self.state["album"] == after["album"]
            assert set(speech["ids"]).issubset(self.state["album"])
        assert visited == set(range(5))
        # Open the journal on the last illustrated line, before the final
        # chapter can end, then review each memory and return to that line.
        d = self.cases["speeches"][-1]
        self.open(d["raw"])
        while len(self.state["album"]) < 5:
            assert self.state["talk"] and self.state["talk"]["storyKey6"] == d["key"]
            self.tap("next")
        current = self.state["talk"]
        self.tap("menu")
        self.journal()
        self.visible(self.cases["wishes"][int(d["key"][1:3])])
        self.capture("journal")
        for j, plate in enumerate(plates):
            art = self.repainted()
            assert [i for i, rect in self.images if rect[2:] == [256, 128]] == [i for i in self.state["album"] if i not in art]
            thumbs = [self.data["images"][op[0]] for op in self.state["painted"] if op[3:5] == [256, 128]]
            assert all(name in thumbs for i, name in art.items() if i in self.state["album"]), thumbs
            self.visible(plate["title"])
            self.tap(f"view6:{j}")
            if j == 4 and self.data["book"]["volume"] == 2 and self.data["book"].get("revision") in ("7.4.5","7.4.6","7.5"):
                assert self.data["book"]["volume"] == 2
                assert not self.images
                assert any(self.data["images"][op[0]] == "offerta_f745" and op[1:5] == [0, 0, 1500, 750]
                           for op in self.state["painted"])
            elif j in art:
                assert not self.images
                assert any(self.data["images"][op[0]] == art[j] and op[1:5] == [0, 0, 1500, 750] for op in self.state["painted"])
            else:
                assert self.images == [(j, [0, 0, 1500, 750])]
            self.visible(plate["title"])
            self.visible(plate["note"])
            self.tap("return6")
        self.tap("back", "back", "back")
        assert self.state["talk"] == current and not self.state["panel"]

    def trials(self):
        count = 0
        for trial in self.cases["trials"]:
            flag = trial["flag"]
            seen = set()
            if trial.get("funeral"):
                self.open(trial["funeral"])
                self.visible(trial["pages"][0]["title"])
                self.visible(trial["pages"][0]["prompt"])
                self.capture("trial-c09s0-0")
                self.tap("t6:hint", "t6:strings", "t6:ok")
                assert self.state["talk"] and not self.state["panel"]
                assert not self.state["boards"][flag]["done"]
                seen.add(0)
            self.open(trial["raw"])
            for step in trial["route"]:
                assert self.state["panel"] == "trial6" and self.state["trial"] == flag
                i = self.state["boards"][flag]["index"]
                if i not in seen:
                    seen.add(i)
                    if flag == "c02s0" and self.data["book"]["volume"] == 2 and self.data["book"].get("revision") in ("7.4.3", "7.4.4","7.4.5","7.4.6","7.5"):
                        # The three custom screens use time and place headers
                        # with individual prompts for each phase.
                        heading, prompt = [
                            (["La sera · Stanza del messo", "Evening · Messenger’s room"],
                             ["Aila si ferma accanto alla porta.", "Aila stops by the door."]),
                            (["Mattino · Eco della fibbia", "Morning · Buckle Echo"],
                             ["La fibbia scivola dal panno.", "The buckle slips off the cloth."]),
                            (["Stalle · I ferri del cavallo", "Stables · The horseshoes"],
                             ["Sigurd mi presta il guanto.", "Sigurd lends me his glove."])
                        ][i]
                        if i == 2 and self.data["book"].get("revision") in ("7.4.5","7.4.6","7.5"):
                            prompt = ["Se il messo è venuto da lontano, i ferri saranno consumati.", "If the messenger came a long way, the shoes will be worn."]
                        self.visible(heading)
                        self.visible(prompt)
                    else:
                        self.visible(trial["pages"][i]["title"])
                        self.visible(trial["pages"][i]["prompt"])
                    self.capture(f"trial-{flag}-{i}")
                    self.tap("t6:hint")
                self.tap("t6:" + step)
            assert len(seen) == len(trial["pages"])
            assert self.state["boards"][flag]["done"] and not self.state["panel"]
            count += len(seen)
        return count

    def walk(self):
        walk = self.cases["walk"]
        self.open(walk["raw"])
        self.tap("explore6", "x6map")
        self.capture("map")
        assert self.state["paths"][walk["id"]]["map"]
        if self.lang == "it":
            paths = self.state["paths"]
            self.page.reload(timeout=90000)
            self.ready()
            self.tap("play")
            assert self.state["panel"] == "explore6" and self.state["paths"] == paths
        self.tap("x6map")
        visited = []
        for _ in range(3):
            site = self.state["paths"][walk["id"]]["at"]
            assert site not in visited
            visited.append(site)
            self.tap("x6find")
            self.visible(walk["sites"][site][3].split("~"))
            self.tap("x6dismiss")
            if len(visited) < 3:
                for key in self.targets:
                    if key.startswith("x6to:") and int(key[5:]) not in visited:
                        self.tap(key)
                        if self.state["paths"][walk["id"]]["at"] != site:
                            break
                        self.tap("x6dismiss")
                else:
                    raise AssertionError(("no exit", walk["id"], site))
        self.tap("x6exit")
        self.journal()
        for j in visited[:0:-1]:
            self.visible(walk["sites"][j][3].split("~"))
        self.tap("later6")
        self.visible(walk["sites"][visited[0]][3].split("~"))
        self.tap("earlier6", "back", "back", "explore6")
        assert self.state["paths"][walk["id"]]["at"] == visited[-1]
        self.tap("x6map", "x6again:" + str(visited[0]))
        assert self.state["paths"][walk["id"]]["at"] == visited[0]
        self.tap("x6exit")

    def run(self):
        # Count the main route independently per book and per language.
        # Optional branches are exercised separately in tools/trials6.js.
        expected = {2: 21, 3: 10, 4: 10, 5: 12, 6: 12, 7: 15}
        book = self.data["book"]
        for self.lang in ("it", "en"):
            self.speeches()
            count = self.trials()
            if book.get("revision") in ("7.4.4","7.4.5","7.4.6","7.5"):
                assert count == expected[book["volume"]], (book["volume"], self.lang, count)
            self.walk()
        return count


def run(browser, options, engine):
    total = 0
    current_roman = False
    size = (1180, 820) if engine == "webkit" else (820, 1180)
    for book in options.books:
        pattern = f"{book:02d}_*.html"
        files = list(options.dist.glob(pattern)) or list(options.dist.rglob(pattern))
        assert len(files) == 1, (options.dist, book, files)
        path = files[0]
        page = browser.new_page(viewport=dict(zip(("width", "height"), size)),
                                is_mobile=True, has_touch=True)
        try:
            screens = options.screens / engine / str(book) if options.screens else None
            probe = Probe(page, path, book, screens)
            if book == 2:
                current_roman = probe.data["book"].get("revision") in ("7.4.3", "7.4.4","7.4.5","7.4.6","7.5")
            count = probe.run()
            total += count
            print(f"PASS {engine} {path.name} IT/EN · 5 scene, {count} schermate di prova, "
                  "esplorazione, taccuino e ripresa", flush=True)
        except Exception:
            print("FAIL", engine, path.name, flush=True)
            raise
        finally:
            page.close()
    if sorted(options.books) == list(range(2, 8)):
        # Three additional phases of the Roman investigation at c02s0.
        assert total == (80 if current_roman else 77), total
    print(f"PASS {engine} {browser.version} · {len(options.books)*5} scene e {total} schermate di prova in entrambe le lingue")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=ROOT / "dist")
    parser.add_argument("--books", type=int, nargs="+", choices=range(2, 8), default=range(2, 8))
    parser.add_argument("--engine", choices=("both", "webkit", "chromium"), default="both")
    parser.add_argument("--browser", type=Path, help="Percorso dell’eseguibile WebKit")
    parser.add_argument("--chromium", type=Path, help="Percorso dell’eseguibile Chromium")
    parser.add_argument("--screens", type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        for name, executable in (("webkit", args.browser), ("chromium", args.chromium)):
            if args.engine in ("both", name):
                instance = getattr(pw, name).launch(executable_path=str(executable.resolve()) if executable else None)
                try:
                    run(instance, args, name)
                finally:
                    instance.close()
