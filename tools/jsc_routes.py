"""Feed the same 28 traces straight to the native JS player, including a reload."""
import json,sys
from pathlib import Path
import jsc_series as j
j.TEST="""
var slots={};
function writeSlot(i,s){slots[i]=s;return true;}
function readSlot(i){return slots[i]||'';}
(function(){
  boot('');frame(0);
  for(var row of firstBookRoute) {
    if(!row){if(!boot(cache)) throw Error('resume');frame(0);continue;}
    if(row.length===3){
      frame(row[0]);
      var road=typeof world8!=='undefined'&&world8.current();
      if(S.id!==row[1]||U.mode!==row[2])throw Error(book.volume+' '+S.lang+' '+Number(S.guida)+
        ' divergence at '+row+' in '+S.id+' '+U.mode+(road?' via '+road.a.id+'.'+road.d.at:''));
      if(road&&(U.panel==='explore6'||S.explore6.active))throw Error('Legacy exploration active in '+S.id);
    }else event(row[1],row[2],row[3],row[4],row[0]);
  }
  return JSON.stringify([U.mode,S.won,S.lang,Number(S.guida)]);
})()
"""
dist=Path(sys.argv[2]) if len(sys.argv)>2 else Path('dist')
for book in sorted(dist.glob('*.swiftpm/Resources/book.json')):
    for lang in ['it','en']:
        for guide in (0,1):
            name=str(json.loads(book.read_text())['volume'])+lang+str(guide)
            x=j.replay(book.with_name('gioco.js'),(Path(sys.argv[1])/(name+'.json')).read_text())
            assert x==['end',True,lang,guide],(name,x)
            print('PASS',name,flush=True)
