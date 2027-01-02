#!/usr/bin/env node
// Run after tools/build.py 02-the-last-roman. The tests enter chapters 7 and 8 at
// their real boundaries and solve the story with both controls and touch events.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||
  path.join(__dirname,'../dist/UltimoRomano.swiftpm/Resources/gioco.js'),'utf8'));
let loads=0,touches=0;
for(const lang of ['it','en'])for(const detour of [false,true]){
  const g=vm.createContext({persist:()=>true,matchMedia:()=>({matches:detour})});
  script.runInContext(g);
  g.boot('');g.S.lang=lang;g.U.mode='play';
  if(!detour){
    // Fionn sees the bridge before the attack. He cannot have seen bolts.
    g.enter('c07');g.advance(true);assert(g.exploreOpen6());
    for(const n of [1,2])g.exploreTap6('x6to:'+n);
    g.exploreTap6('x6find');g.exploreTap6('x6dismiss');g.exploreTap6('x6exit');
    assert.equal(g.S.explore6.paths.gola.authors[2],'fionn');
    for(const s of g.episode().steps){g.performStep(s,s.need||'');g.advance(true);}
    assert.equal(g.S.id,'c08');
  }else g.enter('c08');
  g.advance(true);
  function open(i){
    const step=g.episode().steps[i];
    assert(g.available(step),step.flag);g.performStep(step,step.need||'');
  }
  function frame(){
    g.paint();
    for(const a of g.commands){
      for(const v of a.flat())if(typeof v==='number')assert(Number.isFinite(v));
      if(a[0]==='txt')assert(a[1]&&a[1].trim());
    }
    return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function reload(){
    const raw=g.save();
    assert(g.boot(raw),g.loadIssue);g.play();assert.equal(JSON.stringify(g.S),raw);
    loads++;frame();
  }
  function tap(s){
    for(const id of s.split(' ')){
      frame();const t=g.targets.find(q=>q.id==='t6:'+id);
      assert(t,g.U.trial6+' missing '+id);
      const x=t.x+t.w/2,y=t.y+t.h/2;
      assert.equal(g.at(x,y),t.id);
      if(detour){
        g.event('down',1,x,y,g.T);g.event('up',1,x,y,g.T+35);touches++;
      }else g.click(t.id,x,y);
      if(g.U.panel==='trial6'&&!g.U.trialMsg6)reload();
    }
  }
  open(0);g.advance(true);open(1);
  tap('p2 p1 p0 ok turn ok');
  assert(g.U.trialMsg6&&!g.f('c08s1'));
  if(detour){
    tap('walk stone ok');assert(g.U.trialMsg6);
    const before=JSON.stringify(g.commands);g.T+=494;frame();
    const still=JSON.stringify(g.commands);g.T+=240;frame();
    assert.equal(JSON.stringify(g.commands),still);
    assert(before.length>0);
    tap('reverse ok');
  }else tap('turn ok');
  assert(g.f('c08s1'));g.advance(true);
  open(2);tap('stable');assert(g.U.trialMsg6&&!g.f('c08s2'));
  if(detour)tap('go2 go1 go4 go3 go4 go5 go4 go5 ok');
  else tap('go3 go4 go5 ok');
  assert(g.f('c08s2'));g.advance(true);
  open(3);tap('guide');assert(g.U.trialMsg6&&!g.f('c08s3'));
  tap('out guide');reload();
  const rescue=()=>g.S.trials6.c08s3;
  assert.equal(rescue().focus,1);
  tap('cross');assert(g.U.trialMsg6);
  if(detour){
    tap('return');reload();assert.equal(rescue().focus,2);
    tap('cross');assert.equal(rescue().focus,2);
    assert.match(frame(),lang==='it'?/faccia a faccia/:/No room/);
    tap('back');open(3);assert.equal(rescue().focus,2);
  }
  tap('hold cross ok');assert(g.f('c08s3'));g.advance(true);
  open(4);g.decision(g.episode().steps[4].right);
  assert(!g.S.album6.includes(2));g.advance(false);reload();
  assert.equal(g.U.talk.index,1);assert.match(frame(),lang==='it'?/lama/:/blade/);
  // The blade first, the raised hand after. Each line keeps its own picture.
  assert(g.commands.some(c=>c[1]==='lotta745')&&!g.commands.some(c=>c[1]==='addio745'));
  g.advance(false);reload();assert.equal(g.U.talk.index,2);
  assert(g.commands.some(c=>c[1]==='addio745'));
  assert(g.S.album6.includes(2));g.advance(true);
  assert.equal(g.S.id,'c09');g.advance(true);reload();
  const branch=detour?/dardi|bolts/:/ferito|wounded/;
  assert.match(frame(),lang==='it'?/Nessun canto/:/No song/);
  tap('strings reset');assert.equal(g.S.trials6.c09s0.choice,-1);
  if(detour)tap('wrap knife ok');else tap('strings ok');
  assert(!g.f('c09s0')&&g.U.talk&&!g.U.panel);reload();
  g.advance(true);open(0);assert.equal(g.S.trials6.c09s0.index,1);
  tap('p2');assert.equal(g.S.trials6.c09s0.seen,4);
  // A v6 save in the middle of the hearth Echo must retain its selection.
  const legacy=JSON.parse(g.save());
  delete legacy.pilot7;
  const old=legacy.trials6.c09s0;
  old.index=0;old.choice=-1;
  const migrated=g.decodeSave(JSON.stringify(legacy));
  assert(migrated);assert.equal(migrated.trials6.c09s0.index,1);
  assert.equal(migrated.trials6.c09s0.seen,4);assert.equal(migrated.trials6.c09s0.choice,2);
  tap('p1 p0 ok');assert(g.f('c09s0'));reload();
  assert.equal(g.S.trials6.c09s0.choice,detour?1:0);
  assert(g.fieldNotes6().some(n=>branch.test(n.body)));
}
console.log('II-A · IT/EN · both paths, blockage, blade, farewell and v6 migration · '+loads+' reloads · '+touches+' touches');
