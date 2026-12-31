'use strict';
// Use a frozen 7.2, 7.3 or 7.4 build and its own touch traces. Never simulate old
// saves by overwriting the version or injecting flags in a new game.
// node tools/upgrade74.js <previous dist> <previous traces> <zip contents> [book...] [--from72 | --from74 | --from741]
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const origin=process.argv.includes('--from741')?'7.4.1':process.argv.includes('--from72')?'7.2':process.argv.includes('--from74')?'7.4':'7.3';
const [before,traces,after,...only]=process.argv.slice(2).filter(s=>s!=='--from72'&&s!=='--from74'&&s!=='--from741');
assert(before&&traces&&after);
const json=JSON.stringify,actual=[],expected=only.length?only.map(Number):[2,3,4,5,6,7];
for(const folder of fs.readdirSync(before).filter(f=>f.endsWith('.swiftpm')).sort()){
 const load=dir=>new vm.Script(fs.readFileSync(path.join(dir,folder,'Resources','gioco.js'),'utf8'));
 const base=load(before),probe=vm.createContext({});base.runInContext(probe);
 const v=probe.book.volume;
 if(!expected.includes(v))continue;
 assert.equal(probe.book.revision,origin);
 const candidate=load(after),g=vm.createContext({persist:()=>true});
 candidate.runInContext(g);assert.equal(g.book.revision,v===2?'7.4.2':'7.4');assert.equal(g.book.id,probe.book.id);assert.equal(g.book.storage,probe.book.storage);
 for(const lang of ['it','en'])for(const guide of [0,1]){
  const id=v+lang+guide,slots=new Map(),records=new Map(),seen=new Set();let auto='';
  const a=vm.createContext({persist(s){
    auto=s;if(!a.S.started)return true;
    const t=a.S,r=t.resume||{},d=t.talk,b=t.trials6&&t.trials6[a.U.trial6];
    const key=[t.id,d?.lines[0][1],d?.index,r.choice?.title,r.walk?.id,r.reach?.id,r.selected,Object.keys(t.flags).length,t.won,b?json(b):''].join('|');
    records.set(key,s);return true;
  },readSlot:i=>slots.get(i)||'',writeSlot(i,s){slots.set(i,s);return true;}});
  base.runInContext(a);a.boot('');a.frame(0);
  for(const e of JSON.parse(fs.readFileSync(path.join(traces,id+'.json')))){
   if(!e){assert(a.boot(auto));a.frame(0);}
   else if(e.length===3){a.frame(e[0]);assert.equal(a.S.id,e[1]);assert.equal(a.U.mode,e[2]);}
   else a.event(e[1],e[2],e[3],e[4],e[0]);
  }
  assert(a.S.won&&a.U.mode==='end',id);
  let choices=0,trials=0,dialogues=0;
  for(const [key,raw] of records){
    const t=JSON.parse(raw);assert(g.boot(raw),id+' '+key+' '+g.loadIssue);g.play();g.frame(0);
    seen.add(t.id);
    for(const k of ['id','lang','won','bag','flags'])assert.equal(json(g.S[k]),json(t[k]),id+' '+key+' '+k);
    if(t.talk){assert.equal(g.U.talk?.index,t.talk.index,key);dialogues++;}
    if(t.resume?.choice){
      assert(g.U.choices,id+' lost '+key);
      if(v===2&&t.id==='c08'&&t.resume.choice.title==='Posso tornare per Ketil!'){
        const step=g.storyData[8].steps[4];
        assert(g.f('c08s3')&&!g.f('c08s4'));
        assert.equal(g.U.choices.title,step.question);
        assert.equal(json(g.U.choices.options),json(step.options.map((o,i)=>[o,String(i)])));
      }else{
        assert.equal(json(g.U.choices.options),json(t.resume.choice.options),id+' changed options');
        assert.equal(g.U.choices.title,t.resume.choice.title,id+' changed title');
      }
      choices++;
    }
    if(g.U.panel==='trial6')trials++;
    const out=g.save();assert(g.boot(out));assert.equal(g.S.id,t.id);
  }
  assert.equal(seen.size,20);
  console.log('PASS',id,records.size,'saves,',choices,'choices,',dialogues,'dialogues,',trials,'trial states');
 }
 actual.push(v);
}
assert.deepEqual(actual.sort(),expected.sort());
