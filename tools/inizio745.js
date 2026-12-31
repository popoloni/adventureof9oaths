#!/usr/bin/env node
// Run with node tools/inizio745.js [extracted-folder]. Real touches and
// interrupted saves. Neither trials nor atlas evidence are manufactured.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'dist');
const res=path.join(root,'UltimoRomano.swiftpm/Resources');
const js=fs.readFileSync(path.join(res,'gioco.js'),'utf8');
const game=new vm.Script(js);
const html=fs.readFileSync(path.join(root,'02_UltimoRomano.html'),'utf8');
const images=new Set();
for(const file of fs.readdirSync(res).filter(n=>n.endsWith('_i745.webp'))){
  const name=file.slice(0,-5),data=fs.readFileSync(path.join(res,file));
  assert.equal(data.toString('ascii',8,12),'WEBP',name);
  assert(html.includes('"'+name+'":"'+data.toString('base64')+'"'),file+' must also be available offline');
  images.add(name);
}
let loads=0,runs=0,taps=0;
for(const lang of ['it','en'])for(const access of ['direct','yard','stable','both']){
  let raw='';
  const g=vm.createContext({persist(s){raw=s;return true;}});
  game.runInContext(g);
  assert(g.boot(''));g.S.lang=lang;g.play();g.enter('c02');g.tick(450);
  function paint(){
    g.paint();
    for(const c of g.commands){
      if(c[0]==='img'&&c[1].endsWith('_i745'))assert(images.has(c[1]),'missing '+c[1]);
      if(c[0]==='txt')assert(!c[1].includes('~'),'untranslated '+c[1]);
    }
    return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function expect(sheet){
    paint();
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===sheet),sheet);
  }
  function reload(){
    const saved=raw;
    assert(saved&&g.boot(saved),g.loadIssue);g.play();
    assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function tap(x,y){
    paint();g.event('down',1,x,y,g.T+4);g.event('up',1,x,y,g.T+31);
    for(let i=0;i<110&&(g.U.walk||g.U.reach);i++)g.tick(g.T+73);
    assert(!g.U.walk&&!g.U.reach,'stalled at '+[x,y]);taps++;
  }
  function button(id){
    paint();
    const t=g.targets.find(q=>q.id===id);assert(t,id+' missing in '+g.targets.map(q=>q.id));
    const x=t.x+t.w/2,y=t.y+t.h/2;assert.equal(g.at(x,y),id);tap(x,y);
  }
  const step=i=>button('t6:'+i);
  const state=()=>g.S.trials6.c02s0;
  let handoffs=0;
  while(g.U.talk){
    paint();
    if(g.commands.some(c=>c[0]==='img'&&c[1]==='consegna_i745'))handoffs++;
    button('next');
  }
  assert.equal(handoffs,1);
  expect('strappo_i745');
  const log=JSON.stringify(g.S.log);
  tap(1265,570);expect('morto743');
  step('cloak');step('letter');step('ok');step('p1');
  step('back');reload();tap(1265,570);
  assert.equal(state().index,1);assert.equal(state().seen,2);
  step('p2');step('p0');reload();expect('guanto_i745');
  step('p1');expect('guanto_i745');assert.equal(state().focus,1);
  step('ok');expect('stalla743');
  step('left');assert.equal(state().seen,0);assert.equal(state().focus,-1);
  step('rein');expect('redini_i745');
  step('back');reload();
  assert.equal(g.currentStep().flag,'c02s0');assert(!g.f('c02s0'));
  assert.equal(g.task()[1],g.currentStep().goal);
  assert.match(g.advice(3),lang==='it'?/varco di sinistra/:/left gateway/);
  assert.equal(g.hits(166,535)[0].id,'c02s0');
  assert(!g.hits(1265,570).some(q=>q.id==='c02s0'));
  if(access==='direct'){
    tap(166,535);
  }else{
    button('explore6');assert.equal(g.S.explore6.paths.casa.at,1);
    if(access==='both'){
      button('x6to:4');paint();
      assert(!g.targets.some(q=>q.id==='x6messo'));
      button('x6find');assert.match(g.U.explore6.say,lang==='it'?/stalle/:/stables/);
      button('x6dismiss');button('x6to:1');
    }
    if(access!=='yard'){
      button('x6to:2');expect('stalla743');assert.equal(g.at(993,468),'x6find');
      button('x6find');assert.match(g.U.explore6.say,lang==='it'?/Esamina i ferri/:/Check the shoes/);
      button('x6dismiss');
    }
    reload();button('x6messo');
  }
  expect('redini_i745');assert.equal(state().index,2);assert.equal(state().seen,1);
  assert.equal(g.U.panel,'trial6');assert.equal(JSON.stringify(g.S.log),log);
  step('right');reload();assert.equal(state().focus,1);
  step('left');reload();expect('muso_i745');expect('zoccolo_i745');
  assert(!g.f('c02s0'));
  step('ok');assert(g.f('c02s0'));expect('cera_i745');
  assert.equal(g.S.explore6.paths.casa.at,4);
  assert(g.S.explore6.paths.casa.solved);
  while(g.U.talk)button('next');
  assert.equal(g.currentStep().flag,'c02s1');
  runs++;
}
console.log('PASS II · first investigation, interrupted and resumed',{runs,loads,taps});
