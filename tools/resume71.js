#!/usr/bin/env node
// Compare an actual Beta 7.1 save with a new start in the final build.
// Pass a directory containing the two old, extracted .swiftpm projects.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2],dist=process.argv[3]||path.resolve(__dirname,'../dist');
assert(root,'Supply a directory containing the two previous projects');
const source=(dir,name)=>new vm.Script(fs.readFileSync(path.join(dir,name+'.swiftpm/Resources/gioco.js'),'utf8'));
const trials=require('./puzzle-route.js').trials;
let restored=0;
for(const [v,name,first] of [[2,'UltimoRomano',7],[3,'NonoGiuramento',14]]){
 const old=source(root,name),now=source(dist,name);
 for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});
  old.runInContext(g);g.boot('');g.frame(0);
  g.click(lang);g.paint();assert(g.targets.some(t=>t.id==='pilot7'));
  g.click('pilot7');assert.equal(g.page().ch,first);
  function verify(){
    const raw=g.save(),saved=JSON.parse(raw);
    assert(saved.pilot7&&!saved.saga7);
    const n=vm.createContext({persist:()=>true});
    now.runInContext(n);
    assert.equal(n.book.storage,g.book.storage);
    assert(n.boot(raw),n.loadIssue);n.frame(0);
    assert(!n.targets.some(t=>t.id==='pilot7'));
    n.click('pilot7');assert.equal(n.U.mode,'title');
    n.click('play');n.paint();assert.equal(n.S.id,saved.id);
    assert.equal(n.S.lang,lang);
    for(const field of ['memory','bag','flags'])assert.deepEqual(JSON.parse(JSON.stringify(n.S[field])),saved[field]);
    if(g.U.trial6){
      assert.equal(n.U.trial6,g.U.trial6);
      assert.deepEqual(JSON.parse(JSON.stringify(n.S.trials6[g.U.trial6])),saved.trials6[g.U.trial6]);
    }
    assert(n.boot(n.save()));n.play();n.paint();
    for(const id of [n.U.panel==='trial6'?'t6:pause':'menu','home','reset','fresh']){
      n.paint();assert(n.targets.some(b=>b.id===id),id+' unavailable on '+n.S.id+' '+n.U.panel);n.click(id);
    }n.paint();
    assert.equal(n.S.id,n.book.opening);
    assert.equal(n.S.memory[first],undefined);restored++;
  }
  verify();
  for(let i=first;i<=first+1;i++){
   assert.equal(g.page().ch,i);g.advance(true);
   for(const step of g.storyData[i].steps){
     if(step.pair)g.combine(...step.pair);else g.performStep(step,step.need||'');
     if(g.U.panel==='trial6'){
       const seq=trials[v+'/'+step.flag].split(' ');
       verify();
       for(const action of seq){
        g.paint();assert(g.targets.some(k=>k.id==='t6:'+action),step.flag+' '+action);
        g.click('t6:'+action);
        if(g.U.trial6)verify();
       }
     }
     if(g.U.choices)g.decision(step.right);
     assert(g.f(step.flag),step.flag);
     verify();g.advance(true);
   }
  }
 }
}
console.log('PASS II/III Beta 7.1 to Beta 7, resume and restart in IT/EN',restored);
