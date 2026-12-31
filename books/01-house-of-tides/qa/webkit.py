"""Verifica in WebKit mobile. Nessuna chiamata a comandi di gioco o modifica del salvataggio.
Playwright offre tocchi nativi. Per gesti continui e simultanei si inviano PointerEvent
touch al canvas. Il controllo dei testi osserva le stringhe disegnate da fillText.
"""
from pathlib import Path
from time import monotonic
from playwright.sync_api import sync_playwright
import argparse

QA = Path(__file__).resolve().parent
HTML = QA.parents[2] / "dist" / "La_Casa_delle_Maree.html"
LOCAL = QA / "pw_run.sh"
START = monotonic()

def log(*args):
    print(f"{monotonic()-START:5.1f}s", *args, flush=True)

def test(browser, html, screenshots):
    page = browser.new_page(viewport={"width":1180, "height":820},
                            device_scale_factor=1, has_touch=True, is_mobile=True)
    errors, external = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("request", lambda r: external.append(r.url[:96]) if not r.url.startswith(("file:", "data:", "blob:")) else None)
    page.add_init_script("""(() => {
        const c = CanvasRenderingContext2D.prototype, fill = c.fillText;
        const calls = window.qaText = [];
        // The game caches unchanged frames while the menu is open.
        // Observe the last frame actually painted, including paused pages.
        const begin = c.setTransform;
        c.setTransform = function(...args) {
          if(this.canvas.isConnected) calls.length = 0;
          return begin.apply(this,args);
        };
        c.fillText = function(s,...rest) {
          if(this.canvas.isConnected) calls.push(s);
          return fill.call(this,s,...rest);
        };
        window.qaTaps = 0;
        document.addEventListener('pointerdown', e => {
          if(e.isTrusted && e.pointerType==='touch') window.qaTaps++;
        },true);
    })();""")

    def snapshot():
        return page.evaluate("window.adventure ? window.adventure.snapshot() : null")

    def wait(cond, name, seconds=12):
        start = monotonic()
        while monotonic()-start < seconds:
            assert not errors, errors
            s = snapshot()
            if s and cond(s):
                return s
            page.wait_for_timeout(40)
        raise AssertionError("Attesa scaduta: " + name)

    def settle():
        page.evaluate("() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => ok(true))))")

    def picture(name):
        if screenshots:
            page.screenshot(path=str(QA / ("wk-" + name + ".png")))

    def text(*expected):
        settle()
        seen = page.evaluate("qaText.slice()")
        assert all(t in seen for t in expected), (expected, seen[:30])

    def point(x,y):
        return (round(rect["x"]+x*rect["width"]/1500),
                round(rect["y"]+y*rect["height"]/1000))

    def tap(x,y):
        count = page.evaluate("qaTaps")
        page.touchscreen.tap(*point(x,y))
        settle()
        assert page.evaluate("qaTaps") == count+1, "Tocco reale non ricevuto"

    def btn(name):
        s=wait(lambda s:any(q["id"]==name for q in s["targets"]), name)
        q=next(q for q in s["targets"] if q["id"]==name)
        tap(q["x"]+q["w"]/2, q["y"]+q["h"]/2)

    def hotspot(name):
        q=next(q for q in snapshot()["places"] if q["id"]==name)
        tap(q["mx"],q["my"])

    def pointer(kind,x,y,i=0):
        a,b = point(x,y)
        page.dispatch_event("canvas","pointer"+kind,
          {"pointerId":81+i,"pointerType":"touch","button":0,"buttons":0 if kind=="up" else 1,
           "clientX":a,"clientY":b,"isPrimary":not i, "bubbles":True,"cancelable":True})

    def pair(kind,y):
        for i,x in enumerate((680,825)):
            pointer(kind,x,y,i)
        settle()

    def skip():
        assert snapshot()["ui"]["talk"]
        pair("down",355)
        pair("move",618)
        pair("up",618)

    def quiet():
        for _ in range(8):
            if not snapshot()["ui"]["talk"]:
                return
            skip()
        raise AssertionError("Battute rimaste in corso")

    def drag(x,y,u,v,hover=None):
        pointer("down",x,y)
        for i in range(1,6):
            pointer("move",x+(u-x)*i/5,y+(v-y)*i/5)
        if hover:
            text(hover)
        pointer("up",u,v)
        settle()

    def action(name, choice=None):
        hotspot(name)
        if choice is not None:
            btn("pick:"+str(choice))
        wait(lambda s:s["ui"]["talk"], "risposta a "+name)
        quiet()

    def scene(name):
        s=wait(lambda s:s["story"]["id"]==name,name)
        log("Scena",name,"·",s["items"])

    def ready():
        s=wait(lambda s:s["ui"]["mode"]=="title","titolo",45)
        r=page.locator("canvas").bounding_box()
        assert r and abs(r["width"]/r["height"]-1.5)<.002
        return s,r

    try:
        page.goto(html.resolve().as_uri(),timeout=90000)
        s,rect=ready()
        assert s["story"]["lang"]=="it"
        log("WebKit",browser.version,rect)
        text("LA CASA","Inizia")
        picture("titolo")
        btn("en")
        text("THE HOUSE","OF TIDES","Begin","Controls")
        btn("help")
        text("How to play","Tap the ground")
        drag(1040,427,468,427)
        assert snapshot()["ui"]["page"]==1
        drag(660,320,660,648)
        assert snapshot()["ui"]["page"]==0
        btn("back")
        btn("play")
        wait(lambda s:s["ui"]["talk"],"prologo")
        text("Get up.")
        btn("next")
        text("It’s still dark.")
        btn("menu")
        text("Paused","Resume","Journal and hints")
        btn("it")
        text("In pausa","Torna al gioco","Taccuino e indizi")
        btn("music")
        btn("speed")
        text("Musica spenta","Passo veloce")
        btn("back")
        text("È ancora notte.")
        log("IT → EN nel titolo, aiuto, scorrimenti, pausa EN → IT nella battuta, musica e velocità OK")
        skip()
        text("Prepara la partenza")
        tap(795,812)
        wait(lambda s:abs(s["story"]["x"]-795)<3 and not s["ui"]["walk"], "cammino")
        pointer("down",645,731)
        wait(lambda s:s["hand"] and s["hand"]["held"], "pressione prolungata")
        picture("punti")
        pointer("up",645,731)
        assert snapshot()["ui"]["reveal"]>0
        drag(715,727,1036,473,"Lampada spenta")
        wait(lambda s:s["items"]==["lume"],"lampada")
        btn("next")
        s=snapshot()
        assert s["ui"]["talk"]["index"]==1
        before=s["story"]
        log("Cammino, evidenziazione, trascinamento sull’oggetto, raccolta e avanzamento OK")
        page.reload(timeout=90000)
        s,rect=ready()
        for k in ("id","room","bag","lang","music","fast","talk","flags","memory","log","x","y"):
            assert s["story"][k]==before[k], k
        text("Continua")
        btn("play")
        assert snapshot()["ui"]["talk"]==before["talk"]
        quiet()
        pair("down",449)
        wait(lambda s:s["ui"]["panel"]=="log","due dita ferme")
        pair("up",449)
        assert snapshot()["ui"]["logPage"]>0
        drag(437,357,437,665)
        assert snapshot()["ui"]["logPage"]==0
        btn("back")
        btn("bag")
        btn("item:diario")
        btn("hint")
        assert snapshot()["ui"]["hint"]
        drag(1062,450,476,450)
        text("I volti della Casa")
        btn("back")
        assert snapshot()["ui"]["panel"]=="bag"
        btn("back")
        log("Ricarica locale in battuta, ripresa, cronologia a due dita, inventario, diario e indizio OK")
        action("porta")
        scene("salita")
        action("ingresso")
        scene("tumulo")
        action("crepa")
        action("pietra")
        scene("visione")
        action("mano",0)
        assert not snapshot()["story"]["flags"].get("qui")
        action("mano",1)
        action("mano",1)
        scene("ritorno")
        btn("bag")
        assert snapshot()["items"]==["disco","lana"]
        picture("borsa")
        drag(500,282,312,282)
        assert snapshot()["items"]==["fardello"]
        quiet()
        action("uscita")
        scene("tracce0")
        action("astrid")
        scene("domani")
        btn("bag")
        btn("item:fardello")
        assert snapshot()["ui"]["selected"]=="fardello"
        action("pavimento")
        assert snapshot()["items"]==[]
        action("astrid")
        action("astrid",0)
        scene("assenza")
        action("finestra")
        action("porta",0)
        scene("stivali")
        action("baule")
        btn("bag")
        drag(500,282,905,606)
        wait(lambda s:s["ui"]["choices"],"scelta di Sigurd")
        picture("scelta")
        btn("pick:1")
        quiet()
        assert snapshot()["story"]["flags"]["battuta"]
        action("costa")
        scene("sbarco")
        action("runa")
        picture("pier-chest")
        action("cassa6")
        assert "cassa6" in snapshot()["items"]
        btn("bag")
        text("Cassa di Einar")
        picture("chest-in-bag")
        btn("back")
        action("vai_salita")
        for place in ["cortile","ala"]:
            hotspot("vai_"+place)
            wait(lambda s:s["story"]["walk6"]["where"]==place, place)
        bed=next(q for q in snapshot()["places"] if q["id"]=="lettoOvest")
        btn("bag")
        bagged=next(q for q in snapshot()["targets"] if q["id"]=="item:cassa6")
        drag(bagged["x"]+80,bagged["y"]+69,bed["mx"],bed["my"])
        wait(lambda s:s["story"]["flags"].get("letto6"),"cassa ai piedi del letto")
        quiet()
        assert "cassa6" not in snapshot()["items"]
        picture("west-wing-chest")
        hotspot("vai_sala")
        wait(lambda s:s["story"]["room"]=="sala","dinner")
        action("runa",0)
        scene("cena6")
        action("haldor")
        action("sigurd")
        scene("vela")
        btn("menu")
        btn("en")
        btn("back")
        text("How long will the sail last?")
        log("Prologo, errore recuperabile, combinazione, uso a due tocchi e trascinamento su Sigurd OK")
        # Stop the actors before the lifecycle checkpoint so the snapshots
        # describe exactly the same instant, including the saved stage clock.
        btn("menu")
        page.evaluate("window.adventure.checkpoint()")
        before=snapshot()["story"]
        log(page.evaluate("qaTaps"),"tocchi nativi dopo la prima ricarica")
        page.reload(timeout=90000)
        s,rect=ready()
        text("Continue")
        assert s["story"]==before
        btn("play")
        text("How long will the sail last?")
        btn("menu")
        btn("chapters")
        btn("ch:1")
        btn("back")
        assert snapshot()["ui"]["panel"]=="chapters"
        assert snapshot()["story"]["id"]=="vela"
        btn("ch:1")
        btn("rewind")
        scene("stivali")
        assert "2" in snapshot()["story"]["memory"]
        assert not errors and not external, (errors,external)
        log("Ripristino EN, annullamento e ripresa del capitolo. Nessun errore o richiesta esterna.")
    except Exception:
        picture("errore")
        current=snapshot()
        if current:
            print("Scena",current["story"]["id"],"stato",current["ui"], "errori", errors,flush=True)
        raise
    finally:
        page.close()

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--html",type=Path,default=HTML)
    parser.add_argument("--browser",type=Path,default=LOCAL if LOCAL.exists() else None)
    parser.add_argument("--screenshots",action="store_true")
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.webkit.launch(executable_path=str(args.browser) if args.browser else None)
        try:
            test(browser,args.html,args.screenshots)
        finally:
            browser.close()
