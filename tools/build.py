#!/usr/bin/env python3
"""Build a self-contained iPad app project and HTML game from a book folder."""
from pathlib import Path
from base64 import b64encode
from html import escape
import argparse, json, shutil, subprocess, re
ROOT=Path(__file__).resolve().parents[1]
def read(p):
    return p.read_text(encoding="utf-8")
def data(p):
    return json.loads(read(p))
def encode(p):
    return b64encode(p.read_bytes()).decode("ascii")
def walk_profiles(engine,meta,cast):
    """Select by illustration, not character name. People age across books."""
    table={}
    for path in sorted((engine/"stride").glob("*.json")):
        entries=data(path)
        if table.keys() & entries.keys():
            raise ValueError(f"{path}: duplicated walk profile")
        table.update(entries)
    result={}
    if meta["volume"]==7:
        # The sixth man emerging from the mast borrows a crew illustration.
        # He is not Shen, even though he uses a tile from book IV.
        cast={**cast,"sailor74":["roles1",512,0,512,512]}
    for actor,(sheet,x,y,w,h,*_) in cast.items():
        col,row=int((x+w/2)//512),int((y+h/2)//(768 if sheet=="ospiti" else 512))
        key=f"{sheet}:{col}:{row}"
        if key not in table or sheet not in meta["sheets"]:
            raise ValueError(f"{meta['id']}: missing walk profile for {actor} ({key})")
        profile=table[key]
        for part in ("body","arm","hand","cane","lining","over"):
            if part!="body" and part not in profile: continue
            points=profile[part]
            if len(points)<6 or len(points)%2 or not all(0<=n<=512 for n in points):
                raise ValueError(f"{key}: invalid {part} polygon")
        result[actor]=dict(sheet=sheet,col=col,row=row,**profile)
    return result

def prologue_review(payload):
    """Derive the opening transcript entirely from authored game dialogue.

    The synthetic review journey tries the wrong reply once, then succeeds.
    All chapter and inventory data still come from the original checkpoints.
    """
    rows = payload['reviewSeeds73']
    prologue = payload['storyData'][0]
    intro = prologue['intro'].split('>', 1)[1]
    opening = rows['c00'][0]
    opening['talk']['lines'][0][1] = opening['log'][1][1] = intro
    history, notes = [], []
    for step in prologue['steps']:
        for block in (step.get('wrong'), step['after']):
            if not block:
                continue
            for line in block.split('|'):
                speaker, words = line.split('>', 1)
                history.append([payload['names'][speaker], words])
        if step['kind'] == '=' or step is prologue['steps'][-1]:
            notes.append(history[-1][1])
    chapter, snapshot = rows['c01'][:2]
    chapter['log']['+'][:-2] = history
    chapter['notes'] = notes
    snapshot['notes'] = notes.copy()


def build(volume,originals=None):
    if not re.fullmatch(r"[a-z0-9-]+",volume):
        raise ValueError("Invalid book folder")
    src=ROOT/"books"/volume
    engine=ROOT/"engine"
    web=ROOT/"platforms/web"
    app=ROOT/"platforms/ipad"
    meta=data(src/"book.json")
    assert meta["id"]==volume and meta["storage"]
    # Optional articulated actors use polygon clips on both backends. Omit
    # their hooks from older books so their published archives stay identical.
    def runtime_source(p):
        text = read(p)
        # The delayed-frame clock is shared. Only articulated books need
        # the transparent body-part cache introduced by the Roman edition.
        if not meta.get("stride") and p.suffix == ".swift":
            text = re.sub(r"(?ms)^ *// BEGIN romano745\n.*?^ *// END romano745\n", "", text)
        if p.suffix == ".swift" and meta.get("volume") != 5:
            text = re.sub(r"(?ms)^ *// BEGIN counters744\n.*?^ *// END counters744\n", "", text)
        if "// BEGIN editor746" in text:
            def choose_editor(match):
                current, _, original = match[1].partition("        // ELSE editor746\n")
                return current if volume == "02-the-last-roman" else original
            text = re.sub(r"(?ms)^ *// BEGIN editor746\n(.*?)^ *// END editor746\n", choose_editor, text)
        if "// BEGIN stride" in text:
            def choose_stride(match):
                active, _, classic = match[1].partition("    // ELSE stride\n")
                if not meta.get("stride"):
                    return classic
                return match[0].replace("    // ELSE stride\n" + classic, "")
            text = re.sub(r"(?ms)^ *// BEGIN stride\n(.*?)^ *// END stride\n", choose_stride, text)
        if "// BEGIN atlas" in text:
            def choose(match):
                extended,_,legacy=match[1].partition("      // ELSE atlas\n")
                return extended if meta.get("walkAtlas74") else legacy
            text=re.sub(r"(?ms)^ *// BEGIN atlas\n(.*?)^ *// END atlas\n",choose,text)
        if "// @stride " in text:
            # One implementation of travel and leg IK. Inline at build time
            # to preserve the approved volume II byte for byte.
            for name in ("travel","joints","pace"):
                text=text.replace("  // @stride "+name+"\n",read(engine/"stride"/(name+".js")))
        # Book III paints its routing board with the same input controls as
        # the standard puzzle. Keep earlier standalone releases byte-stable.
        if meta.get("volume") == 3 and p.name == "15-puzzles.js":
            hook = "var result=board.draw();"
            if text.count(hook) != 1:
                raise ValueError("Missing puzzle renderer hook")
            text = text.replace(hook, "var result=board.draw({button:button,source:source,sink:sink,feedback:feedback});")
        return text
    keys=[data(p)["storage"] for p in (ROOT/"books").glob("*/book.json")]
    if len(set(keys))!=len(keys):
        raise ValueError("Every volume needs a unique save namespace")
    translations={}
    for path in sorted((src/"locales").glob("*.json")):
        code=path.stem
        if not re.fullmatch("[a-z]{2}",code) or code=="it":
            raise ValueError("Translation files use a two-letter code other than it")
        translations[code]={**data(engine/"locales"/path.name),**data(path)}
    for code,values in translations.items():
        missing=set(translations["en"])-set(values)
        if missing or not all(values.values()):
            raise ValueError(f"{code}: incomplete translation catalogue")
    payload={"book":meta,"translations":translations,"titles":data(src/"titoli.json"),
             "cast":data(src/"cast.json"),"props":data(src/"props.json")}
    for key, filename in (("weather","weather.json"), ("directionData","direction.json"),
                          ("players","players.json")):
        path=src/filename
        payload[key]=data(path) if path.exists() else {}
    payload["caseFiles"]=data(src/"evidence.json") if (src/"evidence.json").exists() else {}
    if meta.get('series'):
        from episode import compile_story
        translations["en"].update(data(engine/'episodes/en.json'))
        payload.update(compile_story(src,meta,payload['props'],data(src/'characters.json'),translations["en"]))
    for code,values in translations.items():
        missing=set(translations["en"])-set(values)
        if missing:raise ValueError(f"{code}: incomplete dialogue catalogue")
    if meta.get('series'):
        sources=sorted(engine.glob("*.js"))+sorted((engine/"episodes").glob("*.js"))
        # Pilot sequences extend the existing trial and exploration registrations.
        tail=sorted(src.glob("parte*_742.js")) + sorted(src.glob("*743.js")) + sorted(src.glob("*744.js")) + sorted(src.glob("*745*.js")) + sorted(src.glob("*75.js"))
        sources.extend(sorted((p for p in src.glob("*.js") if p.name not in ("stage74.js","mondo8.js") and not p.name.endswith("801.js") and p not in tail),
                              key=lambda p:(p.name=="saga7.js",p.name=="pilot7.js",p.name)))
        if meta["volume"] in (3,6,7):
            sources.append(engine/"compatibility"/"retired-choices72.js")
        if (src/"stage74.js").exists():
            sources.append(src/"stage74.js")
        if meta["volume"] in (6,7) and meta["revision"] in ("7.4.4","8.0","8.0.1","8.0.2"):
            sources.append(engine/"compatibility"/"staging744.js")
        sources.extend(tail)
    else:
        story=src/"story"
        sources=[story/"00-characters.js", *sorted(engine.glob("*.js"))]
        sources.extend(p for p in sorted(story.glob("*.js")) if p.name!="00-characters.js" and not p.name.endswith("801.js"))
    if meta.get("walkAtlas74"):
        if not meta.get("stride") or "einar" not in meta["assets"] or "einar" not in meta["sheets"]:
            raise ValueError(f"{volume}: missing walk assets or polygon renderer")
        payload["walkAtlas74"]=walk_profiles(engine,meta,payload["cast"])
        sources.append(engine/"stride"/"ensemble.js")
    if meta.get("revision") in ("7.3","7.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.5","7.5.1","7.5.2","8.0","8.0.1","8.0.2"):
        payload["reviewSeeds73"]=data(src/"review73.json")
        # 7.4.5 records the prologue after all book-specific dialogue edits.
        if meta["volume"] == 2 and meta["revision"] in ("7.4.1","7.4.2","7.4.3","7.4.4"):
            prologue_review(payload)
        sources.extend([engine/"compatibility"/"review-seeds73.js",
                        engine/"review"/"diary73.js",engine/"review"/"review73.js"])
        if meta.get("series") and meta["revision"] in ("7.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.5","8.0","8.0.1","8.0.2"):
            sources.append(engine/"review"/"episode74.js")
    if meta.get("beta")==8 and meta.get("series"):
        sources.append(engine/"world"/"routes.js")
        if (src/"mondo8.js").exists():
            sources.append(src/"mondo8.js")
    if meta.get("revision") in ("8.0.1","8.0.2"):
        module = src if meta.get("series") else src/"story"
        for name in ("testi801.js", "scena801.js"):
            if (module/name).is_file():
                sources.append(module/name)
        sources.extend(sorted((engine/"marks801").glob("*.js")))
        if (module/"segni801.js").is_file():
            sources.append(module/"segni801.js")
        sources.extend(sorted((engine/"oaths801").glob("*.js")))
    game="".join("var "+k+"="+json.dumps(v,ensure_ascii=False)+";\n" for k,v in payload.items())
    for p in sources:
        text=runtime_source(p)
        if p.parent == engine/"review":
            text=text.replace("__REVISION__",meta["revision"]).replace("__REVISION_TAG__",meta["revision"].replace(".","_"))
        game+="\n// "+str(p.relative_to(ROOT))+"\n"+text+"\n"
    if not all(re.fullmatch(r"[a-zA-Z0-9_-]+",meta[k]) for k in ("package","html")):
        raise ValueError("Invalid output file name")
    out=ROOT/"dist"
    target=out/(meta["package"]+".swiftpm")
    if target.exists():
        shutil.rmtree(target)
    res=target/"Resources"
    res.mkdir(parents=True)
    for p in app.glob("*.swift"):
        text=runtime_source(p).replace("__PACKAGE__",meta["package"]).replace("__TITLE__",meta["name"].replace('"','\\"'))
        (target/p.name).write_text(text,encoding="utf-8")
    (res/"gioco.js").write_text(game,encoding="utf-8")
    subprocess.run(["node","--check",res/"gioco.js"],check=True)
    shutil.copyfile(src/"book.json",res/"book.json")
    assets=src/"assets"
    images=sorted(assets.glob("*.webp"))
    if meta.get('assets'):
        pool={p.stem:p for p in (ROOT/'art').glob('*/*.webp')}
        images.extend(pool[key] for key in meta['assets'])
        if meta.get("beta") in (7,8):
            images.sort(key=lambda p:p.name)
        else:
            images.sort()
    if len({p.stem for p in images}) != len(images):
        raise ValueError(f"{volume}: duplicate image names")
    if not images:
        raise ValueError("Supply the illustrated scenes as WebP files")
    for p in images:
        original=originals/(p.stem+".png") if originals and (originals/(p.stem+".png")).exists() else p
        shutil.copyfile(original,res/original.name)
    audio=assets/(meta["music"]+".mp3")
    if not audio.exists():
        audio=ROOT/"art/shared"/(meta["music"]+".mp3")
    if audio.exists():
        shutil.copyfile(audio,res/audio.name)
    from foley import sounds
    bank=sounds()
    for sound,sample in bank.items():
        (res/(sound+'.wav')).write_bytes(sample)
    runtime=runtime_source(web/"browser.js").replace('/*STORAGE*/""',json.dumps(meta["storage"]),1)
    runtime=runtime.replace("data:image/png;base64,","data:image/webp;base64,")
    runtime=runtime.replace('/*EFFECTS*/{}',json.dumps({k:'data:audio/wav;base64,'+b64encode(v).decode('ascii') for k,v in bank.items()}),1)
    runtime=runtime.replace('/*AUDIO*/""',json.dumps("data:audio/mpeg;base64,"+encode(audio) if audio.exists() else ""),1)
    runtime=runtime.replace('/*IMMAGINI*/{}',json.dumps({p.stem:encode(p) for p in images},separators=(',',':')),1)
    runtime=runtime.replace("/*GIOCO*/",game,1)
    runtime=re.sub(r"</script",lambda match:"<\\/"+match[0][2:],runtime,flags=re.I)
    html=read(web/"template.html").replace("{title}",escape(meta["name"])).replace("{edition}",escape(meta["edition"])).replace("{runtime}",runtime)
    dest=out/(meta["html"]+".html")
    dest.write_text(html,encoding="utf-8")
    print(target.name,dest.name,len(images),"images",len(translations)+1,"languages")
if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("volume",nargs="?",default="01-house-of-tides")
    cli.add_argument("--originals",type=Path,help="Use matching master PNGs in the iPad package only")
    opt=cli.parse_args()
    if opt.volume=="all":
        for path in sorted((ROOT/"books").glob("*/book.json")):
            build(path.parent.name,opt.originals)
    else:
        build(opt.volume,opt.originals)
