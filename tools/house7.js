#!/usr/bin/env node
// Use a real built script (and its media), including the exact tap dispatcher.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const res=path.resolve(__dirname,'../dist/NonoGiuramento.swiftpm/Resources');
const source=new vm.Script(fs.readFileSync(process.argv[2]||path.join(res,'gioco.js'),'utf8'));
let taps=0,loads=0,migrations=0;
for(const lang of ['it','en'])for(const surveyed of [false,true]){
  let raw='';
  const g=vm.createContext({persist(s){raw=s;return true;}});
  source.runInContext(g);
  function paint(){
    g.paint();
    for(const a of g.commands){
      if(a[0]==='img')assert(fs.existsSync(path.join(res,a[1]+'.webp')),a[1]);
      if(a[0]==='txt')assert(a[1]&&a[1].trim());
    }
    return g.commands.filter(a=>a[0]==='txt').map(a=>a[1]).join(' ');
  }
  function tap(id){
    paint();
    const target=g.targets.find(q=>q.id===id);
    assert(target,lang+' missing '+id+' in '+g.U.panel);
    const x=target.x+target.w/2,y=target.y+target.h/2;
    assert.equal(g.at(x,y),id);
    g.event('down',1,x,y,g.T);g.event('up',1,x,y,g.T+51);
    taps++;
  }
  function touch(id){tap('t6:'+id);}
  function step(index){
    if(g.U.talk)g.advance(true);
    g.performStep(g.episode().steps[index],'');
  }
  function start(c){g.boot('');g.S.lang=lang;g.play();g.enter(c);if(g.U.talk)g.advance(true);}
  function resume(s){
    assert(g.boot(s),g.loadIssue);g.play();loads++;
    assert.equal(g.S.lang,lang);
    paint();
  }
  function verifyReports(){
    for(const key of ['c15s0','c15s2'])assert.equal(g.caseRecords().filter(r=>r.key===key).length,1,key);
    assert.doesNotMatch(paint(),/Tovi|Aslak|Brand|sette minuti|seven minutes/i);
  }
  const cursor=()=>g.S.trials6.c15s3;
  const area=g.expeditions6.areas.find(a=>a.id==='casa');
  assert(!area.edges.split(' ').includes('48'));
  start('c01');
  assert.equal(area.lock('58',1,{}),undefined);
  assert(area.lock('47',1,{}));
  assert(area.sites[8][3].includes('north gate'));
  if(surveyed){
    g.exploreOpen6();
    for(const id of ['to:1','to:4','find','dismiss','to:5','find','dismiss','to:8','find','yes','dismiss','exit'])tap('x6'+id);
    assert(g.S.explore6.paths.casa.solved);
    g.enter('c14');g.advance(true);
    g.exploreOpen6();
    tap('x6to:4'); tap('x6to:7');assert.equal(g.S.explore6.paths.casa.at,4);tap('x6exit');
    for(const s of g.episode().steps.slice(0,5)){
      if(g.U.talk)g.advance(true);
      g.performStep(s,s.need||'');
      assert(g.f(s.flag));
    }
    g.advance(true);
    g.exploreOpen6();tap('x6to:7');assert.equal(g.S.explore6.paths.casa.at,7);tap('x6exit');
    step(5);g.decision(0);assert(g.f('c14s5'));g.advance(true);
    assert.equal(g.S.id,'c15');
    if(g.U.talk)g.advance(true);
    g.exploreOpen6();tap('x6to:7');assert.equal(g.S.explore6.paths.casa.at,4);tap('x6exit');
  }else start('c15');
  step(0);
  assert(g.caseEntry('c15s0'));assert(!g.caseEntry('c15s2'));
  assert.doesNotMatch(JSON.stringify(g.scenes.c15.tasks[1]),/tre esperti|three boat/i);
  step(1);
  assert.doesNotMatch(paint(),/Lifolf|Tovi|Aslak|Brand/i);
  touch('crew0');touch('crew1');
  assert.match(paint(),/12/);
  resume(raw);
  assert.equal(g.S.trials6.c15s1.seen,3);
  touch('ok');assert(g.U.trialMsg6);assert(!g.f('c15s1'));assert(!g.caseEntry('c15s2'));
  touch('crew1');touch('crew2');touch('ok');assert(g.U.trialMsg6);assert(!g.f('c15s1'));
  touch('crew2');touch('ok');assert(g.f('c15s1'));assert(!g.caseEntry('c15s2'));
  step(2);resume(raw);verifyReports();
  step(3);assert.equal(g.U.panel,'trial6');
  const begin=raw;
  assert.equal(/corrimano|marks on the rail/.test(paint()),surveyed);
  const room=i=>touch('room'+i);
  room(4);room(7);
  assert.equal(cursor().focus,4);assert(g.U.trialMsg6);
  assert.match(paint(),/tornano|turn back/i);
  room(8);assert.equal(cursor().focus,4);
  room(5);assert.equal(cursor().focus,5);
  room(2);assert.equal(cursor().focus,5);assert(g.U.trialMsg6);
  assert(!g.targets.some(t=>t.id==='t6:ok'));
  room(8);resume(raw);verifyReports();assert.equal(cursor().focus,8);
  room(7);assert.equal(cursor().focus,8);
  room(2);touch('ok');
  assert(g.U.choices);resume(raw);assert(g.U.choices);
  const choice=raw;
  g.decision(1);assert(g.f('c15s3'));
  assert.match(JSON.stringify(g.U.talk),/Tovi/);
  assert.doesNotMatch(JSON.stringify(g.U.talk),/sette minuti|seven minutes/);
  step(4);assert.doesNotMatch(JSON.stringify(g.U.talk),/sette minuti|seven minutes/);
  step(5);assert.equal(g.U.trial6,'c15s5');
  assert.match(paint(),/sette minuti|seven minutes/);
  assert(!g.targets.some(t=>t.id==='t6:ok'));
  touch('gate');resume(raw);assert.match(paint(),/Senza presidio|Unguarded/);
  assert.doesNotMatch(paint(),/sette minuti|seven minutes/);
  touch('dorm');resume(raw);assert.match(paint(),/Tenuta ignota|Holding time unknown/);
  touch('actual');assert.match(paint(),/sette minuti|seven minutes/);
  touch('ok');assert.match(JSON.stringify(g.U.talk),/sette minuti|seven minutes/);
  assert(g.f('c15s5'));assert.equal(g.S.trials6.c15s1.seen,1);
  // Reverse the ingress, test every legal ingress and egress, including a loop.
  for(const path of [[2,8,5,8,2],[0,3,6,3,4,5,4,1,2]]){
    resume(begin);
    path.forEach(i=>{room(i);assert.equal(cursor().focus,i);resume(raw);});
    touch('ok');assert(g.U.choices);
  }
  for(const [focus,seen] of [[5,34],[7,146],[8,274],[-1,2],[1,0]]){
    const bad=JSON.parse(begin);Object.assign(bad.trials6.c15s3,{focus,seen});
    assert.equal(g.decodeSave(JSON.stringify(bad)),null);
  }
  for(const [focus,seen,expected] of [[-1,0,-1],[0,1,1],[1,5,4],[2,13,4],[3,29,5]]){
    const legacy=JSON.parse(begin);delete legacy.pilot7;
    legacy.inquiry.records=legacy.inquiry.records.filter(r=>!['c15s0','c15s2'].includes(r.key));
    Object.assign(legacy.trials6.c15s3,{focus,seen});
    resume(JSON.stringify(legacy));assert.equal(cursor().focus,expected);verifyReports();
    assert.equal(g.S.pilot7,1);migrations++;
  }
  const pending=JSON.parse(choice);delete pending.pilot7;
  Object.assign(pending.trials6.c15s3,{focus:3,seen:29});
  Object.assign(pending.resume.choice,{title:'Dove mando le due guardie?',options:[
    ['Dal passaggio basso.','0'],['Con te alla scala. Se cede il tetto, torna.','1']]});
  resume(JSON.stringify(pending));assert(g.U.choices);migrations++;
  g.decision(1);assert(g.f('c15s3'));
}
console.log('House III • IT + EN • '+taps+' taps • '+loads+' resumes • '+migrations+' legacy cursors');
