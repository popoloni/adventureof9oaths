"""Read-only WebKit smoke test for the seven jacket emblems, debug hold, index and return.
Example: python3 tools/cover_web.py dist --volumes 1 3
"""
from pathlib import Path
import argparse, base64, json, hashlib
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("dist",nargs="?",type=Path,default=base/"dist")
parser.add_argument("--out",type=Path,default=base/"cover_views")
parser.add_argument("--volumes",nargs="+",type=int,default=list(range(1,8)))
args=parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
dist=args.dist.resolve()

# Observe actual canvas draws without touching game state or drawing any test images.
spy="""(() => {
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  window.__checkMedal={};
  CanvasRenderingContext2D.prototype.drawImage=function(image,...rest) {
    const result=draw.call(this,image,...rest);
    if(this.canvas===document.querySelector('canvas') && rest.length===4) {
      const [x,y,w,h]=rest, cx=x+w/2, cy=y+h/2;
      if(w>50 && w===h)
        window.__checkMedal[Math.round(cx)+','+Math.round(cy)]={src:image.src,diameter:w,size:[image.naturalWidth,image.naturalHeight]};
    }
    return result;
  };
})();"""

def run(browser,volume):
    source,=base.glob(f'books/{volume:02d}-*/assets/emblema.webp')
    expected=source.read_bytes()
    meta=json.loads((source.parents[1]/'book.json').read_text())
    path=dist/(meta["html"]+'.html')
    swift=dist/(meta["package"]+'.swiftpm')/'Resources/emblema.webp'
    if swift.exists():assert swift.read_bytes()==expected,swift
    page=browser.new_page(viewport={"width":1024,"height":768},has_touch=True,is_mobile=True,device_scale_factor=2)
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("request",lambda r: errors.append(r.url[:100]) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script(spy)
    x,y=(326,168) if volume==1 else (360,171)

    def settle():
        page.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))")
        assert not errors,errors

    def targets():
        return {q['id']:q for q in page.evaluate("adventure.snapshot().targets")}

    def title():
        settle()
        buttons=targets()
        assert 'play' in buttons and all(not b.startswith('r73-') for b in buttons),buttons

    def check(cx,cy):
        m=page.evaluate("key=>window.__checkMedal[key]",f"{cx},{cy}")
        assert m is not None, (volume,cx,cy,page.evaluate('Object.keys(window.__checkMedal)'))
        assert m["size"][0]==m["size"][1]>0,m["size"]
        assert m["src"].startswith("data:image/webp;base64,")
        assert base64.b64decode(m["src"].split(',',1)[1],validate=True)==expected, f"wrong symbol {volume} at {cx},{cy}"
        return m["diameter"],m["size"][0]

    def position(x,y):
        rect=page.locator('canvas').bounding_box()
        return round(rect["x"]+x*rect['width']/1500), round(rect["y"]+y*rect['height']/1000)

    def tap_button(key):
        button=targets()[key]
        page.touchscreen.tap(*position(button["x"]+button["w"]/2,button["y"]+button["h"]/2))
        settle()

    def screenshot(label):
        page.screenshot(path=args.out/f"{volume:02d}_{label}.png",timeout=12000)

    try:
        page.goto(path.as_uri(),timeout=90000)
        page.wait_for_function("() => !!window.adventure",timeout=60000)
        title()
        diameter,size=check(x,y)
        screenshot("title")
        pos=position(x,y)
        page.touchscreen.tap(*pos)
        title()
        # Playwright's touchscreen API offers tap only. Send touch PointerEvents
        # through the canvas listener, using elapsed browser time for the hold.
        def pointer(event):
            page.locator("canvas").dispatch_event(event,{"clientX":pos[0],"clientY":pos[1],"bubbles":True,
                "cancelable":True,"pointerType":"touch","isPrimary":True,"pointerId":92,"button":0,
                "buttons":1 if event=="pointerdown" else 0})
        pointer('pointerdown')
        page.wait_for_timeout(2250)
        pointer('pointerup')
        settle()
        assert "r73-enable" in targets() and "r73-cancel" in targets(),targets()
        check(750,271)
        screenshot("confirm")
        tap_button("r73-enable")
        assert all(f"r73-ch-{i}" in targets() for i in [0,1,15,19])
        check(218,136)
        screenshot("index")
        page.evaluate('window.__checkMedal={}')
        tap_button("r73-off")
        title()
        check(x,y)
        print(f"PASS {volume:02d} {size}px art / {diameter} title units, title + confirm + chapter index + disable, {hashlib.sha256(expected).hexdigest()[:16]}",flush=True)
        return expected
    finally:
        page.close()

with sync_playwright() as pw:
    browser=pw.webkit.launch()
    try:
        seen={run(browser,v) for v in args.volumes}
        assert len(seen)==len(args.volumes), 'duplicate volume artwork'
        print(f'PASS WebKit {browser.version} · {len(seen)} distinct emblems · 1024×768 @2× · {args.out}',flush=True)
    finally:
        browser.close()
