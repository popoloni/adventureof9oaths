"""Build a tiny independent test volume in a temporary directory.
No real book, artwork or save is modified. Uses Python 3 and Node.js.
"""
from pathlib import Path
import tempfile, json, shutil, subprocess
import build as builder

def write(file,obj):
    file.parent.mkdir(parents=True,exist_ok=True)
    file.write_text(json.dumps(obj,ensure_ascii=False),encoding="utf-8")

def test(root):
    source=builder.ROOT
    for folder in ("engine","platforms"):
        shutil.copytree(source/folder,root/folder)
    a=root/"books"/"test-a"
    b=root/"books"/"test-b"
    info=dict(id=a.name,name="Test A",edition="A",package="DemoA",html="demo_a",
              storage="test.a",opening="departure",closeups=[],bottomDialogue=[],sheets=[],music="silent")
    write(a/"book.json",info)
    for k,data in (("titoli",[["I","Here"]]),("cast",{}),("props",{}),("locales/en",{})):
        write(a/(k+".json"),data)
    (a/"assets").mkdir()
    # The test checks the compiled gameplay, not visual layout.
    sample=next((source/"books"/"01-house-of-tides"/"assets").glob("*.webp"))
    shutil.copyfile(sample,a/"assets"/"test.webp")
    (a/"story").mkdir()
    (a/"story"/"00-characters.js").write_text("""
var names={n:'Test',visitor:'Visitor'},labels={},bio=[];
function heroId(){return 'visitor';}
function floorY(){return 732;}
function learned(){}
function guided(){return false;}
function onAnswer(){}
""")
    (a/"story"/"01-level.js").write_text("""
scene('departure',0,'test',440,'n>Begin',[['seen','Look','Hint']],function(){
 h('post','Post',520,460,100,100,function(){mark('seen');say('n>End','fin');});
});
""")
    shutil.copytree(a,b)
    info.update(id=b.name,name="Test B",package="DemoB",html="demo_b")
    write(b/"book.json",info)
    builder.ROOT=root
    try:
        try:
            builder.build(a.name)
        except ValueError as exc:
            assert "unique save namespace" in str(exc)
        else:
            raise AssertionError("A duplicate storage identifier was accepted")
        info.update(storage="test.b",opening="arrival")
        write(b/"book.json",info)
        second=b/"story"/"01-level.js"
        second.write_text(second.read_text().replace("departure","arrival"))
        for p in (a,b):
            builder.build(p.name)
            meta=builder.data(p/"book.json")
            package=root/"dist"/(meta["package"]+".swiftpm")/"Resources"
            assert builder.data(package/"book.json")["storage"]==meta["storage"]
            html=(root/"dist"/(meta["html"]+".html")).read_text()
            assert 'const chiave = "'+meta["storage"]+'";' in html
        subprocess.run(["node","-e",r"""
const assert=require("node:assert/strict"),fs=require("fs"),vm=require("vm"),store={};
function openGame(pkg){
 const source=fs.readFileSync(pkg+'.swiftpm/Resources/gioco.js','utf8');
 const game=vm.createContext({
   persist:s=>{store[game.book.storage]=s;return true;},
   readSlot:i=>store[game.book.storage+i]||'',
   writeSlot:(i,s)=>{store[game.book.storage+i]=s;return true;}
 });
 vm.runInContext(source,game);
 assert(game.boot(store[game.book.storage]||''));
 return game;
}
const a=openGame('DemoA');a.play();a.click('saves');a.click('save:1');
const b=openGame('DemoB');assert(!b.S.started);assert(!b.slotRead(1));
b.play();b.advance(false);b.act(b.places()[0],'');b.advance(false);assert(b.S.won);
const again=openGame('DemoA');again.play();
assert(!again.S.won);assert.equal(again.U.talk.lines[0][1],'Begin');
assert(again.slotRead(1));assert(openGame('DemoB').S.won);
assert.equal(again.S.id,'departure');assert.equal(b.S.id,'arrival');
console.log('PASS: shared engine, distinct openings, autosaves and manual slots.');
"""],cwd=root/"dist",check=True)
    finally:
        builder.ROOT=source

if __name__=="__main__":
    with tempfile.TemporaryDirectory() as path:
        test(Path(path))
