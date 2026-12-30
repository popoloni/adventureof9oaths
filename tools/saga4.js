#!/usr/bin/env node
// Play IV from the title, crossing the shelf decision with the two source
// orders. Every clue, item and map discovery comes from a game action.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../dist/MappaOltreIlMare.swiftpm/Resources');
const source=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
const assets=new Set(fs.readdirSync(root));
const counts={runs:0,taps:0,restarts:0,slots:0,mistakes:0};
for(const lang of ['it','en'])for(const measure of [false,true])for(const report of [false,true]){
  const visited=measure!==report;
  const slots={};
  let g,raw='',actors=[];
  function boot(save){
    g=vm.createContext({
      persist(s){raw=s;return true;},readSlot(i){return slots[i]||'';},
      writeSlot(i,s){slots[i]=s;return true;}
    });
    source.runInContext(g);
    // Observe the cast of a single frame, without substituting a renderer.
    const drawActor=g.actBody;
    g.actBody=function(...args){actors.push(args[0]);return drawActor(...args);};
    if(save)assert(g.boot(save),g.loadIssue);else g.boot('');
  }
  function frame(){
    actors=[];g.paint();
    for(const c of g.commands){
      if(c[0]==='img')assert(assets.has(c[1]+'.webp'),c[1]);
      if(c[0]==='txt')assert(c[1]?.trim()&&!c[1].includes('~'),c[1]);
      for(const v of c.flat())if(typeof v==='number')assert(Number.isFinite(v));
    }
    return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function tap(id){
    frame();
    const p=g.targets.find(t=>t.id===id);
    assert(p,g.S.id+' '+id+' missing from '+g.targets.map(t=>t.id));
    const x=p.x+p.w/2,y=p.y+p.h/2;
    assert.equal(g.at(x,y),id);
    g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+34);
    counts.taps++;
  }
  function hit(ids){for(const id of ids.split(' '))tap('t6:'+id);}
  function board(){return g.S.trials6[g.U.trial6];}
  function absent(id){
    frame();assert(!g.targets.some(t=>t.id==='t6:'+id),g.U.trial6+' unexpected '+id);
  }
  function wrong(ids){
    const inventory=JSON.stringify(g.S.bag),flag=g.U.trial6;
    hit(ids);
    assert(g.U.trialMsg6,flag+' '+ids);
    assert(board().open&&!board().done&&!g.f(flag));assert.equal(JSON.stringify(g.S.bag),inventory);
    counts.mistakes++;
  }
  function resume(slot){
    const before=JSON.stringify(g.S),trial=g.U.trial6,panel=g.U.panel;
    assert.equal(raw,before,'missing autosave');
    if(slot){
      hit('pause');tap('saves');tap('save:'+slot);
      assert(slots[slot]);
      boot(raw);tap('saves');tap('load:'+slot);tap('doLoad');counts.slots++;
    }else{
      boot(raw);tap('play');
    }
    assert.equal(g.U.panel,panel);
    if(panel==='trial6')assert.equal(g.U.trial6,trial);
    assert.equal(JSON.stringify(g.S),before,'cold restore changed story');
    assert(g.S.mix.every(v=>v===0));assert.equal(g.S.lang,lang);
    frame();counts.restarts++;
  }
  function read(){
    while(g.U.talk)g.advance(true);
    g.tick(g.T+400);
  }
  function shelf(){
    const n=g.caseRecords().length;
    hit('nail2 nail0');absent('ok');resume();
    if(measure){
      hit('other');
      assert(g.S.trials6.c07s1.alt);assert.equal(g.caseRecords().length,n);
      assert.doesNotMatch(JSON.stringify(g.U.talk.lines),/pollice|bruciore|«Prima»/);
    }else{
      hit('nail1 ok p2 p0');absent('other');absent('ok');resume();
      hit('p1 ok');assert(!g.S.trials6.c07s1.alt);
      assert.match(JSON.stringify(g.U.talk.lines),/pollice/);
    }
    resume();
  }
  function buckle(){
    hit(report?'p1 p2':'p2 p1');absent('ok');resume();
    const strokes=g.commands.filter(c=>c[0]==='poly'&&c[1].length===4).map(c=>c[1]);
    assert.equal(strokes.filter(a=>a[0]===a[2]&&a[3]-a[1]===44).length,9);
    assert(strokes.some(a=>a[1]===a[3]&&a[2]-a[0]===460));
    hit('p0 ok');
  }
  function compare(){
    wrong('l0 r1 l1 r1 ok');resume();
    hit('l0 r0 ok');assert.equal(board().index,1);
    hit('l1 r1');resume();hit('l0 r1 ok');
    assert(g.caseReview(g.caseEntry('c09s1')));
  }
  function receipts(){
    const first=report?'wax':'seed',second=report?'seed':'wax';
    wrong(first+' one');absent('ok');resume();
    hit(second);
    assert.equal(frame().match(/I S A A K/g)?.length,2);
    wrong('two ok');resume();assert.equal(board().seen,3);
    hit('one ok');assert(g.U.choices);resume();
  }
  function awning(){
    wrong('case');wrong('strap');absent('ok');
    hit('rope');resume();assert.equal(board().focus,0);
    hit('case ok');
  }
  function door(){
    wrong('cart');absent('ok');
    if(!visited)absent('hinge');
    hit(visited?'hinge':'light');resume();assert.equal(board().seen,visited?2:1);
    hit('rear alley rear');wrong('panel');assert.equal(board().focus,1);
    hit('pin');g.tick(g.T+3800);wrong('alley');hit('pin');absent('ok');
    resume(1);assert.equal(board().focus,3);assert(!actors.includes('yrsa'));
    g.tick(g.T+6400);hit('pin');frame();
    for(const name of ['einar','yrsa','yue'])assert.equal(actors.filter(k=>k===name).length,1,name);
    hit('ok');resume();
    const d=g.S.explore6.paths.retro;
    assert.equal(d.at,7);assert([3,6,8,7].every(i=>d.visited.includes(i)));
    assert([6,8,7].every(i=>d.seen.includes(i)));
    assert.equal(g.U.talk.lines.filter(l=>l[1].includes('Al terzo colpo')).length,1);
  }
  function copy(){
    hit('r0 r1');absent('ok');wrong('r2 ok');
    assert.match(frame(),/strappo|tear/);
    hit('r1');resume(2);assert.equal(board().seen,1+2*4+16);
    wrong('ok');assert.match(frame(),/permesso|permission/);
    hit('r2 r2');assert.equal(board().seen,1+2*4+3*16);
    hit('ok');assert(g.has('itemc14s4'));resume();
  }
  function voices(){
    wrong('translate');absent('ok');hit('repeat');resume();
    assert.match(frame(),/Cheim/);hit('translate');
    const line=frame();
    assert.match(line,/Theodoros/);assert.match(line,/Orm/);
    assert.match(line,/calcolo|calculation/);hit('ok');
  }
  const tests={c07s1:shelf,c09s0:buckle,c09s2:compare,c09s3:compare,c09s4:receipts,
               c13s1:awning,c13s4:door,c14s4:copy,c17s0:voices};
  boot('');tap(lang);tap('play');read();
  tap('menu');tap('audio');tap('silence');tap('back');tap('back');
  let trials=0;
  for(let ch=0;ch<g.storyData.length;ch++){
    assert.equal(g.S.id,g.storyData[ch].id);
    if(ch===3&&visited){
      tap('explore6');tap('x6to:3');tap('x6to:6');tap('x6to:7');tap('x6find');
      assert.match(frame(),/tre rivetti|three rivets/);tap('x6dismiss');resume();
      tap('x6exit');assert(g.S.explore6.paths.arco.seen.includes(7));
    }
    const order=g.episode().steps.map((s,i)=>i);
    if(ch===9&&report)order.splice(0,3,...(measure?[1,2,0]:[1,0,2]));
    for(const i of order){
      const step=g.episode().steps[i],key=step.flag;
      assert(g.available(step),key+' unavailable for '+order);
      if(step.pair)g.combine(...step.pair);
      else{
        const obj=g.places().find(p=>p.id===step.id);
        assert(obj,key);if(step.need)assert(g.has(step.need),key);
        g.act(obj,step.need||'');
      }
      if(g.U.panel==='trial6'){
        assert.equal(g.U.trial6,key);tests[key]();trials++;
      }
      if(g.U.choices)g.decision(step.right);
      assert(g.f(key),key);
      if(ch===9){
        const records=g.caseRecords().filter(r=>r.key==='c09s1');
        assert.equal(records.length,g.f('c09s0')&&g.f('c09s1')?1:0);
        if(!g.f('c09s0'))assert(!g.available(g.episode().steps[3]));
      }
      if(key==='c14s5'){
        assert(!g.has('itemc14s4'));assert.equal(g.S.properties.itemc14s4,'delivered');
        assert.match(JSON.stringify(g.U.talk.lines),/Yue riavvolse l’originale/);
        resume();
      }
      read();
    }
  }
  assert(g.S.won);assert.equal(trials,8);
  assert.equal(g.S.trials6.c07s1.alt,measure);
  assert(g.S.trials6[report&&measure?'c09s3':'c09s2'].done);
  assert(g.S.explore6.paths.retro.seen.includes(7));
  counts.runs++;
}
console.log('PASS IV–A/B/C IT/EN',counts);
