#!/usr/bin/env node
// Run after building volume III. The optional argument is an extracted gioco.js.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||
  path.resolve(__dirname,'../../../dist/NonoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});
  script.runInContext(g);
  const {walk}=require('./cammino8')(g);
  function done(){while(g.U.talk)g.advance(true);g.paint();}
  function start(c){
    g.boot('');g.S.lang=lang;g.play();g.S.guida=false;
    g.enter('c0'+c);g.tick(0);g.tick(640);done();
  }
  function tap(id){
    g.paint();
    const t=g.targets.find(t=>t.id===id);
    assert(t,id+' '+g.targets.map(t=>t.id));
    const x=t.x+t.w/2,y=t.y+t.h/2;
    assert.equal(g.at(x,y),id);
    g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+62);g.paint();
  }
  function reload(raw=g.save()){assert(g.boot(raw));g.play();g.tick(150);g.paint();}
  function hit(i,empty=false){
    done();const a=g.episode().steps[i];
    if(a.pair){g.combine(...a.pair);return;}
    const q=g.places().find(x=>x.id===a.id);assert(q,a.id);
    g.U.selected=empty?'':a.need||'';g.go(q);
    for(let n=0;n<150&&(g.U.walk||g.U.reach);n++)g.tick(g.T+64);
    g.paint();
  }
  function pic(id){return g.commands.some(c=>c[0]==='img'&&c[1]===id);}
  start(6);walk(3,6); // Hall to archive
  assert(pic('lettere744'));
  assert(!g.commands.some(c=>c[0]==='oval'&&Math.abs(c[1]-1121)<20&&Math.abs(c[2]-474)<35));
  hit(0);done();
  assert(g.hits(1040,435).some(q=>q.id==='c06s1'));
  hit(1,true);
  assert(!g.f('c06s1'));
  assert(g.tr(g.U.talk.lines[0][1]).includes(lang==='it'?'sei raggi':'six-spoked'));
  hit(1);assert(g.f('c06s1')&&g.has('itemc06s0')&&pic('fidchell74'));

  start(7);hit(0);hit(1);hit(2);
  g.advance(false);g.advance(false);g.paint();
  assert(pic('camerata744')&&g.actorHeight('fionn',g.S.y)>500);
  done();walk(3,4,1);assert(g.actorHeight('fionn',g.S.y)>500);
  hit(3);hit(4);hit(5);
  assert(g.U.panel==='trial6'&&!pic('scena6_0')&&pic('cortile'));
  const farewell=g.save();
  for(const [choice,art] of [['cup','soglia75'],['alone','cortile']]){
    reload(farewell);tap('t6:'+choice);reload();
    assert(pic(art)&&!g.f('c07s5'));tap('t6:ok');
    assert(g.f('c07s5')&&pic(art));
  }

  start(9);hit(0);hit(1);hit(2);hit(3);
  assert(g.U.panel==='puzzle'&&pic('direzioni744'));
  tap('pz:n2');tap('pz:n3');tap('pz:south');tap('pz:north');
  assert(pic('foce75')&&pic('calcare744'));
  tap('pz:pin');tap('pz:mouth');reload();
  assert(!g.f('c09s3')&&g.openPuzzle().data.site===0);
  tap('pz:pin');tap('pz:lime');tap('pz:continue');
  assert(g.f('c09s3')&&pic('direzioni744'));
  console.log('III 7.5 · '+lang+' · leather bag, dormitory, both departures, cipher and reloads passed');
}
