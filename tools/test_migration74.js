'use strict';
// Pass a clean 7.3 dist, its touch traces, and optionally an extracted 7.4 ZIP.
// Replay the old controller, not the new targets, to capture real autosaves.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const [reference,traces,candidate='dist']=process.argv.slice(2);
assert(reference&&traces,'node tools/test_migration74.js <7.3 dist> <7.3 traces> [7.4 dist]');
function game(dir){
  const file=path.join(dir,'Maree.swiftpm','Resources','gioco.js');
  return new vm.Script(fs.readFileSync(file,'utf8'),{filename:file});
}
const old=game(reference),fresh=game(candidate);
for(const locale of ['it','en'])for(const guide of [0,1]){
  const route='1'+locale+guide, records=new Map();
  let raw='', last='';
  const a=vm.createContext({persist:v=>{raw=v;return true}});
  old.runInContext(a);a.boot('');assert.equal(a.book.revision,'7.3');
  for(const e of JSON.parse(fs.readFileSync(path.join(traces,route+'.json')))){
    if(!e){a.boot(raw);continue;}
    if(e.length!==3){a.event(e[1],e[2],e[3],e[4],e[0]);continue;}
    a.frame(e[0]);
    if(!raw||last===raw||a.U.mode==='title')continue;
    last=raw;
    const t=JSON.parse(raw);
    const key=[t.id,t.talk?.index,t.resume?.choice?.title,t.resume?.walk?.id,t.resume?.reach?.id,Object.keys(t.flags).length,t.won].join('|');
    records.set(key,raw);
  }
  assert(records.size>700 && Array.from(records.values()).some(s=>JSON.parse(s).won),route);
  const b=vm.createContext({persist:()=>true});
  fresh.runInContext(b);assert.equal(b.book.revision,'7.4');
  let rigging=0,questions=0;
  for(const [key,state] of records){
    const t=JSON.parse(state);assert(b.boot(state),key);
    b.play();b.frame(311);
    for(const k of ['id','lang','won','bag','flags']){
      assert.equal(JSON.stringify(b.S[k]),JSON.stringify(t[k]),key+' '+k);
    }
    if(t.resume?.choice){
      questions++;
      if(!b.U.choices){
        // Torsten must wait for the sail. Neither answer nor clue is granted.
        assert.equal(t.id,'vela');assert(b.f('tesa6')&&b.f('schiocco'));
        assert.equal(b.task()[1],'Ammaina la vela');
        for(const id of ['cima','torsten']){
          const spot=b.places().find(p=>p.id===id);assert(spot);
          b.act(spot,'');while(b.U.talk)b.advance(true);
        }
        assert(!b.f('tesa6'));rigging++;
      }
      assert.equal(b.U.choices.title,t.resume.choice.title);
    }
    assert(b.boot(b.save()));assert.equal(b.S.id,t.id);
  }
  console.log('PASS',route,records.size,'legacy saves,',questions,'questions,',rigging,'sail lowered before resuming');
}
