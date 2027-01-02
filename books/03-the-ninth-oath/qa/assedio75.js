// III • Comments 14–19. Exercise the entry shots, saves and playable floors.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),solve=require('../../../tools/puzzle-route');
const script=new vm.Script(fs.readFileSync(process.argv[2]||
  path.resolve(__dirname,'../../../dist/NonoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en'])for(const still of [false,true]){
  const g=vm.createContext({persist:()=>true});script.runInContext(g);
  const {walk,button}=require('./cammino8')(g);
  function start(ch){
    g.boot('');g.S.lang=lang;g.S.still6=still;g.play();g.S.guida=false;
    g.enter('c'+ch);g.tick(0);g.tick(440);
  }
  function next(){g.advance(false);g.tick(g.T+96);}
  function done(){while(g.U.talk)next();}
  function reload(){
    const state=()=>[g.S.id,g.S.lang,g.S.still6,g.U.talk?.index,g.U.talk?.lines[g.U.talk.index][1]];
    const before=state();assert(g.boot(g.save()),g.loadIssue);g.play();g.tick(0);g.tick(320);
    assert.deepEqual(state(),before);
  }
  function images(key){
    g.paint();return g.commands.filter(q=>q[0]==='img'&&q[1]===key);
  }
  function tap(x,y){g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+63);}
  function step(){
    done();g.paint();
    const s=g.currentStep(),q=g.places().find(p=>p.id===s.id);assert(q,s.flag);
    if(s.need)assert(g.has(s.need),s.need);
    g.U.selected=s.need||'';tap(q.mx,q.my);
    if(g.U.choices?.source?.kind==='objects')g.decision(g.U.choices.options.findIndex(o=>o[0]===q.title));
    for(let i=0;i<200&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
    solve(g,id=>{
      g.paint();const t=g.targets.find(p=>p.id===id);assert(t,id);tap(t.x+t.w/2,t.y+t.h/2);
    });
    if(g.U.choices)g.decision(s.right);
    assert(g.f(s.flag),s.flag);
  }
  function through(n){for(let i=0;i<=n;i++)step();}
  function boots(room){
    reload();assert(images(room).length);
    const actors=g.places().filter(q=>q.actor);assert.equal(actors.length,2);
    for(const y of [g.S.y,...actors.map(q=>q.foot)])assert(y>=915&&y<=940,room+' '+y);
    return actors;
  }

  start(13);step();done();walk(1,2);step();step();done();
  walk(2,5,3);assert.equal(images('fascia75').length,0);
  step();next();reload();assert(images('fascia75').some(q=>q[5]===750));
  done();assert(images('fascia75').some(q=>q[5]<50));
  walk(3,0);assert(images('fascia75').length);
  if(!still){
    g.depart(903,921,null,'');
    for(let i=0;i<4;i++){g.tick(g.T+45);assert(g.U.walk);assert(images('fascia75').length);}
    reload();assert(images('fascia75').length);
  }

  start(14);assert(images('incendio744').length);
  next();reload();assert(images('assalto744').length);
  assert(g.tr(g.U.talk.lines[1][1]).includes(lang==='it'?'tre navi':'three ships'));
  next();assert.equal(g.U.talk.lines[2][0],'runa');assert(images('act3').length>=2);
  through(2);reload();assert(images('chiusa744').length);
  assert.equal(images('act3').filter(q=>q[5]>575).length,2);
  done();walk(1,0,3,6,7);assert(images('chiusa744').length);
  step();done();assert(images('libera744').length);
  step();done();assert(boots('porta74').find(q=>q.id==='yrsa').mx>=1050);
  step();assert(g.f('c14s5'));

  start(15);through(2);done();walk(0,1,4);reload();assert(images('lembo74').length);
  assert(g.S.y>=915&&g.S.y<=940,'Sigurd above the pantry floor');
  const pantry=g.save();
  walk(4,5);assert.equal(images('soccorso72').length,8);
  assert(!g.world8.extra().six);button('w8:see:5');
  assert(g.U.finding8.text.includes('Lifolf'));button('w8:done');reload();
  assert(g.world8.extra().six&&!g.f('c15s3'));
  walk(5,8);assert.equal(images('soccorso72').length,8);
  walk(8,2);reload();assert(images('nord744').length);
  assert.equal(images('soccorso72').length,8);
  const gate=g.places().filter(q=>q.actor);
  assert.deepEqual(Array.from(gate,q=>q.actor),['einar']);
  for(const y of [g.S.y,gate[0].foot])assert(y>=820&&y<=885,'North gate floor '+y);
  assert(!g.f('c15s3')&&!g.U.trial6);
  step();assert(g.f('c15s3'));
  assert(!g.S.trials6?.c15s3,'The rescue must not open the old board');

  // An older save can still contain the open board. Recreate that UI in
  // isolation, leave it and check the original blocking and solution.
  assert(g.boot(pantry));g.play();g.tick(0);g.tick(320);g.paint();
  assert(g.trialStart6(g.currentStep(),''));
  reload();button('t6:back');boots('lembo74');step();assert(g.f('c15s3'));
  start(18);through(3);reload();
  assert(images('ricostruzione744').length);
  assert.equal(images('act3').filter(q=>q[5]>550).length,2);
}
console.log('PASS III 7.5/8 • 14–19 • IT/EN, motion, reduced motion, evacuation and saves');
