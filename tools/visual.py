"""Lossless scene checks, with separate baselines per renderer.

After 'python3 tools/build.py all', record a fresh run in an empty directory.
    python3 tools/visual.py capture run [--browser /path/to/pw_run.sh]
    python3 tools/apple.py --only simulator --capture run  # macOS + Xcode
Review the PNGs before keeping a run as the reference. On subsequent builds:
    python3 tools/visual.py compare reference run --platform webkit
    python3 tools/visual.py compare reference run --platform ipad
Use the same OS, renderer and fonts for repeated captures. Python Playwright
and WebKit are required to capture web scenes. Comparison requires Pillow.
"""
import argparse
import base64
import json
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parents[1]
# This interface exists only in temporary test copies of the generated HTML.
# Match the simulator's frame clock. Render the dialogue and the room in turn.
PROBE = """
      qaScenes: () => buildList,
      qaFrame(i, lang, mode) {
        if (mode === "intro") {
          boot('');S.lang=lang;
          U.mode='play';enter(buildList[i]);U.entered=-500;
          frame(0);
        } else {
          U.talk=null;U.choices=null;
          frame(75);frame(157);
        }
        if (S.lang !== lang || S.id !== buildList[i]) throw Error('Wrong scene');
        const text=[], warnings=[];
        for (const c of commands) {
          if (c[0]==='img') {
            const img=figure[c[1]];
            if (!img || !img.naturalWidth) throw Error('Missing artwork: '+c[1]);
            if (c.length>=10 && (c[6]<0 || c[7]<0 ||
                c[6]+c[8]>img.naturalWidth || c[7]+c[9]>img.naturalHeight))
              throw Error('Crop outside image: '+c.join(' '));
          }
        }
        const paintText=ctx.fillText;
        ctx.fillText=function(s,x,y) {
          const m=ctx.measureText(s), t=ctx.getTransform();
          const x0=t.a*(x-m.actualBoundingBoxLeft)+t.e;
          const x1=t.a*(x+m.actualBoundingBoxRight)+t.e;
          const y0=t.d*(y-m.actualBoundingBoxAscent)+t.f;
          const y1=t.d*(y+m.actualBoundingBoxDescent)+t.f;
          if (x0 < -1 || x1>tela.width+1 || y0 < -1 || y1>tela.height+1)
            warnings.push([s,x0,y0,x1,y1]);
          text.push(s);
          paintText.call(ctx,s,x,y);
        };
        try {disegna(commands);} finally {ctx.fillText=paintText;}
        if (tela.width!==720 || tela.height!==480) throw Error('Wrong viewport');
        return {text,warnings,png:tela.toDataURL('image/png').split(',')[1]};
      },
"""


def volumes():
    books = [json.loads(p.read_bytes()) for p in sorted((ROOT/"books").glob("*/book.json"))]
    if len(books) != 7:
        raise ValueError("Expected seven volumes")
    for book in books:
        yield book, 20 if book.get("series") else 33


def capture(args):
    from playwright.sync_api import sync_playwright
    out = args.dest/"webkit"
    out.mkdir(parents=True, exist_ok=False)
    problems = {}
    with sync_playwright() as pw, tempfile.TemporaryDirectory() as temp:
        browser = pw.webkit.launch(executable_path=str(args.browser) if args.browser else None)
        try:
            print("WebKit", browser.version, flush=True)
            for book, count in volumes():
                name = book["package"]
                folder = out/name
                folder.mkdir()
                source = (args.dist/(book["html"]+".html")).read_text(encoding="utf-8")
                anchor = "boot, event, frame,"
                timer = "requestAnimationFrame(fotogramma);"
                if source.count(anchor) != 1 or source.count(timer) != 1:
                    raise RuntimeError("Unknown web player")
                instrumented = Path(temp)/(name+".html")
                instrumented.write_text(source.replace(anchor, anchor+PROBE).replace(timer, ""), encoding="utf-8")
                page = browser.new_page(viewport={"width": 720, "height": 480}, device_scale_factor=1)
                page.goto(instrumented.as_uri(), timeout=90000)
                page.wait_for_function("() => !!window.adventure", timeout=60000)
                scenes = page.evaluate("adventure.qaScenes()")
                if len(scenes) != count:
                    raise ValueError(f"{name} has {len(scenes)} scenes")
                captions = {}
                for i, scene in enumerate(scenes):
                    for lang in ("it", "en"):
                        for phase in ("intro", "play"):
                            key = f"{i:02}-{lang}-{phase}"
                            frame = page.evaluate("args => adventure.qaFrame(...args)", [i, lang, phase])
                            (folder/(key+".png")).write_bytes(base64.b64decode(frame["png"], validate=True))
                            captions[key] = {"scene": scene, "text": frame["text"]}
                            if not frame["text"] or (lang == "en" and
                                    frame["text"] == captions[f"{i:02}-it-{phase}"]["text"]):
                                raise RuntimeError(f"Untranslated or missing text in {name}/{key}")
                            if frame["warnings"]:
                                problems[f"{name}/{key}"] = frame["warnings"]
                page.close()
                (folder/"text.json").write_text(json.dumps(captions, ensure_ascii=False, indent=2), encoding="utf-8")
                print(name, count*4, "frames", flush=True)
        finally:
            browser.close()
    if problems:
        (out/"clipping.json").write_text(json.dumps(problems, ensure_ascii=False, indent=2), encoding="utf-8")
        raise SystemExit(f"Text outside canvas in {len(problems)} frames, see {out}/clipping.json")


def compare(args):
    from PIL import Image, ImageChops
    expected = {Path(book["package"])/f"{i:02}-{lang}-{phase}.png"
                for book, count in volumes() for i in range(count)
                for lang in ("it", "en") for phase in ("intro", "play")}
    a, b = args.reference/args.platform, args.dest/args.platform
    for target in (a, b):
        found = {p.relative_to(target) for p in target.glob("*/*.png")}
        if expected != found:
            raise SystemExit(f"Incomplete or unexpected frames in {target}: {sorted(expected ^ found)[:5]}")
    changed = {}
    size = (720, 480 if args.platform == "webkit" else 540)
    for name in sorted(expected):
        with Image.open(a/name) as old, Image.open(b/name) as new:
            if old.size != size or new.size != size:
                raise ValueError(f"Incorrect size for {name}")
            delta = ImageChops.difference(old.convert("RGB"), new.convert("RGB"))
            if delta.getbbox():
                changed[str(name)] = delta.getbbox()
    print(args.platform, len(expected), "compared,", len(changed), "changed")
    if changed:
        print(json.dumps(changed, indent=2))
        raise SystemExit(1)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    modes = cli.add_subparsers(required=True)
    record = modes.add_parser("capture")
    record.add_argument("dest", type=Path)
    record.add_argument("--browser", type=Path)
    record.add_argument("--dist", type=Path, default=ROOT/"dist")
    record.set_defaults(run=capture)
    check = modes.add_parser("compare")
    check.add_argument("reference", type=Path)
    check.add_argument("dest", type=Path)
    check.add_argument("--platform", required=True, choices=["webkit", "ipad"])
    check.set_defaults(run=compare)
    args = cli.parse_args()
    args.run(args)
