#!/usr/bin/env node
// Run after building volumes V and VI. Enter the chapter directly, then use
// the game controls for every trial, including failed and alternative paths.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const routes=require('./puzzle-route.js').trials;
for(const [v,game] of [[5,'CoroneDelMareFreddo'],[6,'MartireDelleIsole']]){
 const code=new vm.Script(fs.readFileSync(path.resolve(__dirname,'../dist/'+game+'.swiftpm/Resources/gioco.js'),'utf8'));
 for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});code.runInContext(g);
  let count=0,time=0;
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
   const raw=g.save(),flag=g.U.trial6;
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
  function notes(pattern){assert.match(JSON.stringify(g.fieldNotes6()),pattern);}
  if(v===5){
   start(5);before(3);openStep(3);reject('yard table face ok');tap('margin ok');assert(g.f('c05s3'));
   start(9);g.S.music=false;g.S.mix=[0,0,0,0];before(1);openStep(1);tap('front');
   const front=JSON.stringify(g.commands);tap('side');assert.notEqual(JSON.stringify(g.commands),front);
   tap('bag scar ok');assert(g.f('c09s1'));
   start(12);openStep(0);reject('name sum ok');tap('sum ok');assert(g.f('c12s0'));
   notes(/Conto pubblico|Public account/);
   for(const route of [0,1,2]){
    start(15);before(4);openStep(4);
    tap('route'+route+' ok p1 p0 p2 ok l0 r0 l1 r1 l2 r2 ok');
    reject('site'+route+' fire');tap('site'+(route===1?0:1)+' fire ok');
    assert(!(g.S.album6||[]).includes(3));g.advance(true);assert(g.S.album6.includes(2));
    openStep(5);tap('street door judge');assert(!g.f('c15s5'));
    tap('listen ok');assert(g.S.album6.includes(3));notes(/Non sappiamo|We do not know/);
   }
   start(16);before(3);openStep(3);reject('strike1 ok');tap('strike3 ok');
   openStep(4);reject('line3 ok');tap('line1 ok');assert(g.f('c16s4'));
  }else{
   start(3);before(2);assert(g.has('itemc03s1'));openStep(2);reload();assert(!g.has('itemc03s1'));
   openStep(3);tap(routes['6/c03s3']);assert(g.f('c03s3'));g.advance(true);
   assert(g.exploreOpen6());g.exploreTap6('x6find');assert.notEqual(g.U.explore6.icon,'panno');
   start(6);openStep(0);reject('pall');tap('vestar pall ok');assert(g.f('c06s0'));
   for(const i of [1,2,3,4])openStep(i);
   for(const expected of [-1,1,2]){
    reload();assert.equal(g.currentPlate6(g.U.talk),expected);g.advance(expected===2);
   }
   reload();assert.equal(g.S.id,'c07');assert.equal(g.currentPlate6(g.U.talk),-1);assert.equal(g.S.log.filter(l=>l[1].includes('Il colpo cadde')).length,1);
   start(7);before(1);openStep(1);reject('sit');tap('shelf sit ok');assert(g.f('c07s1'));
   for(const order of ['vestar pall walk0 walk2 walk1','walk2 walk1 walk0 pall vestar']){
    start(8);before(3);openStep(3);tap(order+' ok');
    reject('l0 r1 l1 r0 l2 r1 l3 r2 ok');
    assert.deepEqual(Array.from(g.S.trials6.c08s3.links),[1,0,1,2]);
    tap('l2 r0 ok');assert(g.f('c08s3'));notes(/Consegna a Tomas|For Tomas/);
   }
   for(const source of ['window','svan']){
    start(9);g.S.music=false;g.S.mix=[0,0,0,0];before(1);openStep(1);reject('far ok');tap('board ok');
    openStep(2);reject('exit');tap('song laugh hush ok');
    openStep(3);openStep(4);reject('outside');tap(source+' outside speak ok');
    const a=openStep(5);tap(routes['6/c09s5']);
    if(g.U.choices)g.decision(a.right);
    assert(g.f('c09s5'));notes(/Il mio canto|My song/);
   }
   start(10);before(2);openStep(2);reject('west');tap('south west ok');
   assert(g.f('c10s2'));notes(/Ricordo personale|Personal memory/);
  }
  console.log('Volume '+v+' '+lang+' PASS, '+count+' reloads');
 }
}
