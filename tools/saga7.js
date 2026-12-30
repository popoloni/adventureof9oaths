#!/usr/bin/env node
// VII · use the packaged game script and turn each reload into a fresh VM.
// Tested through button centres. Chapter entry only skips unrelated chapters.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const routes=require('./puzzle-route.js').trials,v=7;
const code=new vm.Script(fs.readFileSync(path.resolve(__dirname,'../dist/UltimoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
function create(){const g=vm.createContext({persist:()=>true});code.runInContext(g);return g;}
for(const lang of ['it','en']){
  let g=create(),count=0,time=0;
  function start(ch){
   g.boot('');g.S.lang=lang;g.play();g.enter('c'+String(ch).padStart(2,'0'));g.advance(true);
  }
  function openStep(i){
   if(g.U.talk)g.advance(true);
   const a=g.episode().steps[i];
   if(a.pair)g.combine(...a.pair);else g.performStep(a,a.need||'');
   return a;
  }
  function reload(){
   const raw=g.save(),flag=g.U.trial6;g=create();
   assert(g.boot(raw),'Load '+v+'/'+lang+' '+g.loadIssue);g.play();g.paint();count++;
   assert.equal(g.S.lang,lang);
   if(flag)assert.equal(g.U.trial6,flag);
  }
  function tap(ids){
   for(const id of ids.split(' ')){
    g.paint();
    const t=g.targets.find(q=>q.id==='t6:'+id);
    assert(t, [g.S.room,g.U.trial6,id,g.targets.map(o=>o.id)].join(' '));
    const x=t.x+t.w/2,y=t.y+t.h/2;
    assert.equal(g.at(x,y),t.id);
    for(const k of ['down','up'])g.event(k,1,x,y,time+=60);
    if(g.U.panel==='trial6'&&!g.U.trialMsg6)reload();
   }
  }
  function before(n){
   for(let i=0;i<n;i++){
    const a=openStep(i);
    if(g.U.panel==='trial6')tap(routes[v+'/'+a.flag]);
    if(g.U.choices)g.decision(a.right);
    assert(g.f(a.flag),a.flag);
   }
  }
  function reject(ids){
   const f=g.U.trial6;
   tap(ids);assert(!g.f(f)&&g.U.trialMsg6,'Missing correction '+f+' '+ids);
   reload();
  }
  function labels(){
    g.paint();return g.commands.filter(op=>op[0]==='txt').map(op=>op[1]);
  }
  function incomplete(){
    g.paint();
    assert(!g.targets.some(q=>q.id==='t6:ok'),'premature confirmation '+g.U.trial6);
  }
  function heard(pattern){return g.S.log.filter(l=>pattern.test(l[1])).length;}
  function progress(){return g.S.trials6[g.U.trial6];}
  function done(i){
    const a=openStep(i);
    if(g.U.panel==='trial6')tap(routes[v+'/'+a.flag]);
    if(g.U.choices)g.decision(a.right);
    assert(g.f(a.flag),a.flag);g.advance(true);
  }
  // Passenger ledger. Try all blocked approaches. Missing the stores stops
  // embarkation. Backtracking through the quay remains possible.
  start(11);before(1);openStep(1);reject('tail care');incomplete();tap('kin tip care ok');
  done(2);done(3);openStep(4);
  for(const [walk,spot] of [['go0 go1 go2',2],['go1 go4',4],['go7 go8',8]]){
    tap(walk);assert.equal(progress().focus,spot);reject('go5');assert.equal(progress().focus,spot);
    assert(!(progress().seen&32));incomplete();
  }
  tap('go7');incomplete();tap('go6 go7 ok');
  assert(g.f('c11s4'));done(5);assert.equal(g.S.id,'c12');g.advance(true);reload();
  function ledger(n){
    const count=n+' / 64';
    const list=g.fieldNotes6().filter(row=>/Registro di bordo|Passenger register/.test(row.title));
    assert.equal(list.length,1);assert(list[0].body.includes(count));
    if(g.U.panel==='trial6'){
      assert(labels().includes(count));assert(!g.f('c12s1'));
      assert.equal(heard(/Sessantaquattro a bordo/),0);
      // Count all four people, including those still on shore.
      const people=g.commands.map((op,i)=>[op,g.commands[i-2]]).filter(([op])=>
        op[0]==='img'&&['roles2','roles4'].includes(op[1])&&op[8]===512&&op[9]===512);
      assert.equal(new Set(people.map(([op])=>[op[1],op[6],op[7]].join())).size,4);
      assert.equal(people.length,4);assert.equal(people.filter(([,move])=>move[0]==='move'&&move[1]<580).length,n-60);
      if(n<64)incomplete();
    }
  }
  function jetty(n){
    assert(g.exploreOpen6());g.exploreTap6('x6find');
    assert.deepEqual(Array.from(labels().filter(s=>s.includes('/ 64'))),[n+' / 64']);
    const notes=g.S.notes.filter(s=>/Quattro aspettano|Sessantadue a bordo|Sessantaquattro a bordo/.test(s));
    assert.equal(notes.length,1);
    assert.match(notes[0],n===60?/Quattro aspettano/:n===62?/Sessantadue a bordo/:/Sessantaquattro a bordo/);
    const spoken=n===60?/Restano quattro|Four from/:n===62?/Due persone|Two people/:/Sessantaquattro|Sixty-four/;
    assert.match(g.U.explore6.say,spoken);
    g.exploreTap6('x6dismiss');g.exploreTap6('x6find');assert.match(g.U.explore6.say,spoken);
    g.exploreTap6('x6exit');
  }
  ledger(60);jetty(60);
  done(0);const load=openStep(1);
  reject('pair');tap('unload');reject('pair');ledger(60);
  tap('unload pair');ledger(62);tap('back');reload();jetty(62);
  openStep(1);ledger(62);tap('reset');ledger(60);tap('back');reload();jetty(60);
  openStep(1);tap('unload unload pair pair pair');ledger(64);
  tap('back');reload();jetty(64);openStep(1);ledger(64);tap('ok');reload();
  g.decision(1-load.right);g.advance(true);assert(!g.f(load.flag));
  openStep(1);assert(g.U.choices);g.decision(load.right);g.advance(true);reload();
  ledger(64);jetty(64);assert.equal(heard(/Sessantaquattro a bordo/),1);
  done(2);done(3);done(4);openStep(5);
  reject('shield');tap('child');reject('stay');tap('shield stay ok');
  assert(g.f('c12s5'));g.advance(true);reload();assert.equal(heard(/Svan morì/),1);
  g.rewind(12);g.advance(true);reload();ledger(60);assert(!g.f('c12s1'));
  // Crossings, vocabulary and access precede the accusation.
  start(9);before(1);openStep(1);tap('p0 p1');incomplete();tap('p2 ok');
  assert.match(JSON.stringify(g.U.talk.lines),/precedere il traghetto/);
  start(10);g.places().find(p=>p.id==='edric').action('');
  assert.match(g.U.notice,lang==='it'?/registro/:/duty register/);
  assert(!g.f('c10s3')&&!g.U.talk);before(3);const proof=openStep(3);
  reject('word1 word3 ok');assert(g.has(proof.need));tap('word3 word1 word2 word0 ok');
  tap('loc3 loc2 loc1');incomplete();assert(!g.f(proof.flag)&&!g.U.talk);
  tap('loc0');incomplete();assert.equal(progress().focus,-1);
  reject('loc0 ok');assert(g.has(proof.need));tap('loc3 ok');
  assert.equal(g.U.talk.lines[0][0],'edric');assert(!g.has(proof.need));
  assert(!g.f('c10s4'));openStep(4);
  const sizes=['112','86','64','37','9'];
  function trace(n){
    const row=labels().filter(txt=>sizes.includes(txt)||txt==='?');
    assert.deepEqual(Array.from(row),sizes.map((num,i)=>i<n?num:'?'));
  }
  trace(0);tap('copy2');reload();trace(0);
  [1,3,0,4,2].forEach((id,i)=>{tap('copy'+id);reload();trace(i+1);});
  tap('ok');openStep(5);reject('nine ok');tap('send ok');
  assert.match(JSON.stringify(g.U.talk.lines),/Tre giorni, poi revisione/);
  start(13);before(4);openStep(4);reject('bar');tap('out bar ok');assert(g.f('c13s4'));
  start(14);before(5);done(5);
  // Inspect ten entries. Try each mistaken descent and correct one link
  // without resetting the other. Lose each ship separately.
  for(const loss of ['loseA','loseB']){
    start(17);before(3);const mount=openStep(3);
    for(let i=0;i<10;i++)tap('tag'+i);
    reject('tag4 from6');assert.equal(progress().seen,0);
    reject('tag7 from6 tag9 from3 ok');assert.equal(progress().seen,12);
    reject('from6 ok');assert.equal(progress().seen,6);
    assert(g.has(mount.need));tap('tag7 from3 ok');assert(!g.has(mount.need));
    openStep(4);reject('l0 r1 l1 r2 ok');assert.deepEqual(Array.from(progress().links),[1,2]);
    tap('l1 r0 ok');const ship=openStep(5);
    tap('loseA');assert.match(labels().join(' '),/Naufragano|Both copies sank/);
    reject('ok');reject('cargo loseA ok');tap('keys');incomplete();
    tap(loss+' ok');reload();g.decision(ship.right);assert(g.f(ship.flag));
  }
  // With or without inspecting the mark, end by making room.
  start(18);assert.equal(heard(/Sigurd era ancora jarl/),1);
  for(const way of ['look look ok','other']){
    start(19);before(3);openStep(3);tap(way);reload();
    assert.equal(!!g.S.trials6.c19s3.alt,way==='other');
    assert.equal(g.U.talk.lines[0][1].includes('Il carbone'),way==='other');
    openStep(4);assert(!g.U.trial6);assert.match(JSON.stringify(g.U.talk.lines),/gli passò il pane/);
    g.advance(true);assert(g.S.won);assert(!g.U.trial6);
  }
  console.log('Volume VII '+lang+' PASS, '+count+' fresh VM reloads');
}
