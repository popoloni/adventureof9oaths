#!/usr/bin/env node
// Run after tools/build.py all. This focused test starts at chapter boundaries,
// then plays all prerequisites, never setting an inventory item or story flag.
// tools/series.js covers the same actions from each title screen.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const routes=require('./puzzle-route.js').trials;
const dist=path.resolve(__dirname,'../dist');
const wrong={
 '2/c08s1':'p0 p1 p2 ok turn ok',
 '2/c11s3':'book wood',
 '2/c12s4':'l0 r0 l1 r1 l2 r2 ok',
 '2/c15s4':'l0 r1 l1 r0 l2 r1 ok',
 '2/c17s4':'l0 r0 l1 r1 l2 r2 ok',
 '3/c15s1':'crew0 crew1 ok',
 '3/c15s3':'room7',
 '4/c09s2':'l0 r1 l1 r1 ok',
 '5/c01s1':'beam0',
 '5/c16s4':'line2 ok',
 '6/c08s3':'walk2 walk0 walk1 ok l0 r1 l1 r0 l2 r1 l3 r2 ok',
 '7/c10s3':'word0 word1 ok'
};
const counts={plays:0,optional:0,echoes:0,permutations:0,loads:0,errors:0,slots:0,corrupt:0};
const tested=new Set();
for(const name of fs.readdirSync(dist).filter(x=>x.endsWith('.swiftpm'))){
 const res=path.join(dist,name,'Resources');
 const book=JSON.parse(fs.readFileSync(path.join(res,'book.json'),'utf8'));
 if(!book.series)continue;
 const src=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
 const files=fs.readdirSync(res);
 for(const lang of ['it','en']){
  let raw='',key='';
  const slots={};
  const g=vm.createContext({
   persist(s){raw=s;return true;},readSlot(i){return slots[i]||'';},
   writeSlot(i,s){slots[i]=s;return true;}
  });
  src.runInContext(g);
  function paint(){
   g.paint();
   for(const a of g.commands){
    if(a[0]==='img')assert(files.includes(a[1]+'.webp'),key+' missing image '+a[1]);
    if(a[0]==='txt')assert(a[1]&&a[1].trim(),key+' missing text');
   }
  }
  function tap(id){
   paint();
   const target=g.targets.find(q=>q.id==='t6:'+id);
   assert(target,key+' '+id+' missing at '+g.U.panel);
   const x=target.x+target.w/2,y=target.y+target.h/2;
   assert.equal(g.at(x,y),target.id);
   g.event('down',1,x,y,g.T);
   g.event('up',1,x,y,g.T+51);
  }
  function load(s){
   assert(g.boot(s),key+' invalid '+g.loadIssue);g.play();
   assert.equal(g.U.panel,'trial6');assert.equal(g.U.trial6,key.split('/')[1]);
   assert.equal(JSON.stringify(g.S),s);counts.loads++;
  }
  function open(step){
   g.performStep(step,step.need||'');
   assert.equal(g.U.panel,'trial6',key);
  }
  function solve(step){
   key=book.volume+'/'+step.flag;
   assert(routes[key],key+' missing route');
   const start=raw,bag=JSON.stringify(g.S.bag);
   load(start);
   const damaged=JSON.parse(start);
   damaged.trials6[step.flag].index=999;
   assert.equal(g.decodeSave(JSON.stringify(damaged)),null);
   for(let i=0;i<3;i++){tap('hint');paint();}
   tap('pause');
   assert.equal(g.U.panel,'menu');
   g.click('saves');g.click('save:1');
   if(g.U.panel==='checkSlot')g.click('doSave');
   g.click('load:1');g.click('doLoad');
   assert.equal(g.U.panel,'trial6');
   counts.slots++;
   tap('back');assert(!g.f(step.flag));
   assert.equal(JSON.stringify(g.S.bag),bag);
   open(step);
   if(wrong[key]){
    wrong[key].split(' ').forEach(tap);
    assert.equal(g.U.panel,'trial6');
    assert(!g.f(step.flag));
    assert.equal(JSON.stringify(g.S.bag),bag);
    // The failed attempt must also be recoverable from the autosave.
    load(raw);
    assert(!g.f(step.flag));
    assert.equal(JSON.stringify(g.S.bag),bag);
    // Correct the three new deductions in place after the failed attempt.
    counts.errors++;
    if(!['2/c11s3','2/c12s4','2/c17s4'].includes(key))load(start);
   }
   if(g.trialsByStep6[step.flag].alternative){
    const records=g.caseRecords().length;
    tap('other');
    assert(g.f(step.flag));
    assert(g.S.trials6[step.flag].alt);
    assert.equal(g.caseRecords().length,records);
    assert(!g.U.talk.lines.some(s=>/bruciore|pollice|sconosciuto|«Prima»/i.test(s[1])));
    assert(g.decodeSave(raw));counts.optional++;load(start);
   }
   const seen=new Set();
   routes[key].split(' ').forEach((id,j)=>{
    const i=g.S.trials6[step.flag].index;
    if(!seen.has(i)){
     seen.add(i);
     // Every page, including later ones, can be a manual save or a resumed
     // chapter. Invalid selectors must fail before painting a caption.
     function reject(change){
      const bad=JSON.parse(JSON.stringify(g.S));
      Object.assign(bad.trials6[step.flag],change);
      assert.equal(g.decodeSave(JSON.stringify(bad)),null,key+' '+i+' '+JSON.stringify(change));
      counts.corrupt++;
     }
     reject({choice:3});reject({focus:999});reject({seen:1048576});reject({hold:5});
     const page=g.trialsByStep6[step.flag].pages[i];
     if(page.points){
      reject({focus:page.points.length,seen:1});
      reject({focus:0,seen:0});
     }
     if(page.order)reject({focus:0,seen:0});
     if(page.tokens)reject({links:[page.to.length]});
     if(key==='5/c15s4'&&i>0)reject({choice:-1});
     if(page.echo){
       counts.echoes++;
       assert.equal(page.points.length,3);
       const echo=g.save();
       const facts=()=>JSON.stringify([g.S.flags,g.S.bag,g.caseRecords(),g.S.notes]);
       const before=facts();
       for(const order of ['012','021','102','120','201','210']){
         load(echo);
         for(let j=0;j<3;j++){
           const id='p'+order[j];
           tap(id);
           if(!j){
             tap(id); // A second touch is not a second observation.
             paint();assert(!g.targets.some(t=>t.id==='t6:ok'));
             tap('back');assert(!g.f(step.flag));
             open(step);load(raw);
           }
           assert.equal(g.U.trial6,step.flag);
           assert.equal(facts(),before,key+' inspection gave a conclusion');
         }
         assert.equal(g.S.trials6[step.flag].seen,7);
         paint();assert(g.targets.some(t=>t.id==='t6:ok'));
         counts.permutations++;
       }
       load(echo);
     }
     if(process.env.TRIAL_FRAMES)fs.writeFileSync(path.join(process.env.TRIAL_FRAMES,key.replace('/','-')+'-'+i+'-'+lang+'.json'),JSON.stringify(g.S));
    }
    tap(id);
    if(g.U.panel==='trial6')load(raw);
   });
   assert(!g.U.panel);assert(g.S.trials6[step.flag].done);
   assert(g.U.talk||g.U.choices);
   assert(g.boot(raw));g.play();
   if(g.U.choices)assert.equal(g.U.choices.source.id,step.id);
   assert(g.U.talk||g.U.choices);
   counts.plays++;tested.add(key);
  }
  const chapters=new Set(Object.keys(g.trialsByStep6).map(flag=>flag.slice(0,3)));
  for(const id of chapters){
   g.boot('');g.S.lang=lang;g.play();g.enter(id);
   for(const step of g.episode().steps){
    if(g.U.talk)g.advance(true);
    require('./puzzle-route.js').funeral(g);
    assert.equal(g.S.id,id);
    if(step.pair)g.combine(step.pair[0],step.pair[1]);
    else g.performStep(step,step.need||'');
    if(g.U.panel==='trial6')solve(step);
    if(g.U.choices)g.decision(step.right);
    assert(g.f(step.flag),key+' failed '+step.flag);
   }
  }
 }
}
assert.deepEqual([...tested].sort(),Object.keys(routes).sort());
assert.equal(counts.echoes,18);
assert.equal(counts.permutations,108);
assert.equal(counts.plays,136);
assert.equal(counts.optional,4);
assert.equal(counts.errors,2*Object.keys(wrong).length);
console.log('PASS II–VII, IT/EN',counts);
