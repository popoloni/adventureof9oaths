#!/usr/bin/env node
// Enter at a chapter boundary, then use story actions and real trial hit boxes.
// No story flag, inventory item or witness is injected into the live game.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js').trials;
let taps=0,loads=0,migrations=0;
for(const volume of [2,3])for(const lang of ['it','en'])for(const reverse of [false,true]){
  const game=volume===2?'UltimoRomano':'NonoGiuramento';
  const base=path.resolve(__dirname,'../dist/'+game+'.swiftpm/Resources');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(base,'gioco.js'),'utf8'),g);
  function frame(){
    g.paint();
    for(const a of g.commands){
      for(const v of a.flat())if(typeof v==='number')assert(Number.isFinite(v));
      if(a[0]==='txt')assert(a[1]&&a[1].trim());
      if(a[0]==='img')assert(fs.existsSync(path.join(base,a[1]+'.webp')),a[1]);
    }
    return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function page(i){if(g.U.talk)g.advance(true);g.enter('c'+String(i).padStart(2,'0'));if(g.U.talk)g.advance(true);require('./puzzle-route.js').funeral(g);}
  function step(i){
    if(g.U.talk)g.advance(true);
    const s=g.episode().steps[i];assert(g.available(s),s.flag);
    g.performStep(s,s.need||'');
    return s.flag;
  }
  function load(){
    const raw=g.save();
    assert(g.boot(raw),g.loadIssue);g.play();assert.equal(g.S.lang,lang);
    assert.equal(JSON.stringify(g.S),raw);loads++;frame();
  }
  function tap(s){
    for(const key of s.split(' ')){
      frame();
      const p=g.targets.find(t=>t.id==='t6:'+key);
      assert(p,g.U.trial6+' '+key+' '+g.targets.map(a=>a.id));
      const x=p.x+p.w/2,y=p.y+p.h/2;
      assert.equal(g.at(x,y),p.id);
      g.event('down',1,x,y,g.T+2);g.event('up',1,x,y,g.T+32);taps++;
      if(g.U.panel==='trial6'&&!g.U.trialMsg6)load();
    }
  }
  function doStep(i){
    const id=step(i);
    if(g.U.panel==='trial6')tap(route[volume+'/'+id]);
    if(g.U.choices)g.decision(g.episode().steps[i].right);
    assert(g.f(id),id);
  }
  function before(i){for(let j=0;j<i;j++)doStep(j);}
  g.boot('');g.S.lang=lang;g.play();
  if(volume===2){
    page(2);step(0);tap(reverse?'cloak letter ok p0':'letter cloak ok p0');
    // Simulate an existing cursor in the pre-7.2 buckle Echo.
    const prev=JSON.parse(g.save());delete prev.saga7;
    Object.assign(prev.trials6.c02s0,{index:0,choice:-1});
    const old=g.decodeSave(JSON.stringify(prev));
    assert(old);assert.equal(old.trials6.c02s0.index,1);assert.equal(old.trials6.c02s0.seen,1);
    assert.equal(old.trials6.c02s0.choice,2);migrations++;
    tap('p2 p1 ok');
    assert.match(frame(),lang==='it'?/ferri del cavallo/:/horseshoes/);
    tap('left');assert(!g.f('c02s0'));tap('rein right');assert(!g.f('c02s0'));
    tap('left ok');assert.equal(g.S.trials6.c02s0.choice,reverse?1:0);
    page(9);before(5);step(5);tap('straight dig');assert(!g.f('c09s5'));tap('align dig ok');
    page(13);before(1);step(1);tap('six tilt six');assert(!g.f('c13s1'));tap('blank ok');
    page(15);before(3);step(3);
    tap(reverse?'note inventory embers high ok':'inventory note embers high ok');
    assert(!g.f('c15s3'));assert.equal(g.S.trials6.c15s3.seen&12,12);
    tap('high embers ok');doStep(4);doStep(5);g.advance(true);
    assert.equal(g.S.id,'c16');step(0);
    const memories=JSON.stringify([g.S.album6,g.caseRecords(),g.S.notes]);
    tap(reverse?'wrap ok':'decline ok');load();
    assert.equal(JSON.stringify([g.S.album6,g.caseRecords(),g.S.notes]),memories);
    doStep(1);step(2);tap('hurry near');assert(!g.f('c16s2'));tap('slow near ok');
    assert(g.S.album6.includes(4));doStep(3);step(4);tap('well');assert(!g.f('c16s4'));
    tap(reverse?'backstep wait well ok':'backstep well ok');
    page(18);load();assert.equal(g.heroId(),'einar');
    g.panel('field6');assert.doesNotMatch(frame(),/La chiave|The key/);
    assert(!g.targets.some(a=>a.id==='view6:4'));g.fieldTap6('view6:4');
    assert.notEqual(g.U.fieldSlide6,4);assert(g.S.album6.includes(4));
    assert.match(g.fieldNotes6()[0].body,/Sigurd/);
  }else{
    page(2);before(4);step(4);tap('two water two');assert(!g.f('c02s4'));tap('recut ok');
    page(7);before(5);step(5);tap(reverse?'cup ok':'alone ok');
    assert.match(JSON.stringify(g.U.talk),/perdonato/);
    page(10);before(5);step(5);tap('cover trace unfold');assert(!g.f('c10s5'));tap('cover ok');
    page(18);before(1);step(1);
    tap(reverse?'east mark west mark old ok':'west mark east mark old ok');
    assert(!g.f('c18s1'));load();assert.equal(g.S.trials6.c18s1.focus,1);
    tap('move ok');load();g.advance(true);
    assert(g.exploreOpen6());g.exploreTap6('x6find');assert.match(frame(),/Halli/);
    g.exploreTap6('x6dismiss');g.exploreTap6('x6exit');load();
    doStep(2);doStep(3);step(4);
    if(!reverse)assert.match(frame(),/da solo|alone/);
    tap(reverse?'stay ok':'share ok');load();
    assert.match(JSON.stringify(g.U.talk),/Non ti perdono/);
    assert.match(g.fieldNotes6()[0].body,/coppa|cup/);
  }
}
console.log('PASS II–B/C, III–C, IT/EN',{taps,loads,migrations});
