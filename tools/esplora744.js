#!/usr/bin/env node
// Run against the built or unpacked Book II. Positions below come from
// the paintings, not the generated controls. Reach all nodes on foot.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(process.argv[2]||'dist','UltimoRomano.swiftpm','Resources');
const source=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
const pictures=new Set(fs.readdirSync(root).map(n=>n.replace(/\.webp$/,'')));
let visits=0,resumes=0,taps=0;
const plates={};
for(const lang of ['it','en']){
  let raw='';
  const g=vm.createContext({persist(s){raw=s;return true;}});
  source.runInContext(g);
  function paint(){
    g.paint();
    for(const a of g.commands){
      if(a[0]==='img')assert(pictures.has(a[1]),a[1]+' missing');
      if(a[0]==='txt')assert(a[1]&&!a[1].includes('~'),a[1]);
      assert(a.flat().every(n=>typeof n!=='number'||Number.isFinite(n)));
    }
  }
  function snap(name){
    if(lang==='it'&&process.env.ATLAS744&&!plates[name])plates[name]=JSON.parse(JSON.stringify(g.commands));
  }
  function tap(id,x,y){
    paint();
    if(x===undefined){
      const t=g.targets.find(q=>q.id===id);assert(t,id+' not in '+g.targets.map(q=>q.id));
      x=t.x+t.w/2;y=t.y+t.h/2;
    }
    assert.equal(g.at(x,y),id,g.S.id+' at '+[x,y]+' needs '+id+', found '+g.at(x,y));
    g.event('down',1,x,y,g.T+4);g.event('up',1,x,y,g.T+37);taps++;
  }
  function reload(){
    const saved=raw;
    assert(g.boot(saved),g.loadIssue);g.play();assert.equal(JSON.stringify(g.S),saved);
    g.tick(900);paint();resumes++;
  }
  function chapter(c,flags=[]){
    g.boot('');g.S.lang=lang;g.play();g.enter('c'+String(c).padStart(2,'0'));
    if(g.U.talk)g.advance(true);require('./puzzle-route.js').funeral(g);
    for(const key of flags)g.S.flags[key]=true;
    if(flags.length)g.settleFeet(false);
    g.tick(600);
  }
  function open(c,flags){
    chapter(c,flags);tap('explore6');assert.equal(g.U.panel,'explore6');
  }
  const state=()=>g.S.explore6.paths[g.walkingAtlas6.area().id];
  const story=()=>JSON.stringify([g.S.flags,g.S.bag,g.S.id,g.S.x,g.S.y]);
  function walk(j){
    tap('x6to:'+j);assert.equal(state().at,j);
  }
  function inspect(i,key,x,y){
    paint();const before=story();
    const area=g.walkingAtlas6.area(),d=state();
    assert.equal(d.at,i);
    assert.equal(area.sites[i][1],key);
    // 7.5 paints some of these places at another hour. The node keeps its key.
    const shown={porta744:'porta75',camera744:'camera75',corte744:'cortesera75',pozzo744:'pozzo75'}[key]||key;
    assert.deepEqual([...new Set(g.commands.filter(a=>a[0]==="img"&&a[2]===0&&a[3]===0&&a[4]===1500&&a[5]===1000).map(a=>a[1]))],[shown]);
    const lane=g.expeditions6.views[key]||g.walkingAtlas6.floors[key];
    assert(d.x>=lane[0]&&d.x<=lane[1],key+' start '+d.x);
    snap(key);
    tap('x6find',x,y);
    assert(d.seen.includes(i));assert(!g.U.explore6.question,g.S.id+' pending quiz');
    for(let n=0;n<40;n++)g.tick(g.T+85);
    paint();snap(key+'-seen');
    assert(d.x>=lane[0]&&d.x<=lane[1],key+' end '+d.x);
    assert(g.commands.filter(q=>q[0]==='img'&&q[1]===shown).length>=2,key+' missing detail');
    assert(g.U.explore6.say&&g.U.explore6.head.includes(area.landmark744(i).name));
    tap('x6dismiss');assert.equal(story(),before);
    reload();assert.equal(state().at,i);assert(state().seen.includes(i));visits++;
  }
  function solve(right){
    tap('x6find');assert(g.U.explore6.question);
    tap(right?'x6no':'x6yes');assert(!state().solved);
    tap('x6dismiss');tap('x6find');tap(right?'x6yes':'x6no');assert(state().solved);
    tap('x6dismiss');reload();assert(state().solved);
  }
  open(1,['c01s3']);inspect(0,'sbarco744',696,481);
  walk(1);tap('x6to:4');assert.equal(state().at,1);tap('x6dismiss');
  walk(2);inspect(2,'stalle',1097,460);
  open(2);inspect(1,'cortile',178,543);
  walk(4);inspect(4,'morto743',1195,492);
  walk(1);walk(2);inspect(2,'stalla743',1001,442);
  walk(5);solve(false);inspect(5,'porta744',968,492);
  open(3);inspect(3,'rimessa744',1217,621);
  walk(4);inspect(4,'stanza',702,418);
  open(4);inspect(4,'camera744',1296,665);walk(1);walk(0);inspect(0,'porto',314,322);
  open(7);inspect(0,'stalla744',1330,684);
  walk(1);inspect(1,'bivio744',215,571);
  walk(2);inspect(2,'ponte744',765,461);
  walk(1);walk(3);inspect(3,'croce744',1124,337);
  walk(4);solve(false);inspect(4,'luogo6b',1118,586);
  walk(5);inspect(5,'varco744',989,455);
  open(8);assert.equal(g.walkingAtlas6.area().id,'fuga');walk(0);inspect(0,'quercia745',328,367);walk(1);
  function advanceMap(flag,site){
    tap('x6exit');g.S.flags[flag]=true;g.settleFeet(false);
    tap('explore6');assert.equal(state().at,site,flag);
  }
  advanceMap('c08s0',3);advanceMap('c08s1',1);advanceMap('c08s2',5);
  open(9);inspect(3,'cenere744',735,592);
  advanceMap('c09s0',0);inspect(0,'rovine744',860,578);
  advanceMap('c09s1',1);walk(2);inspect(2,'canale744',836,637);
  walk(1);solve(true);inspect(1,'angolo744',660,680);
  tap('x6to:4');assert.equal(state().at,1);
  open(10,['c10s0']);inspect(4,'presidio744',994,518);
  advanceMap('c10s3',4);inspect(4,'corte744',1094,747);
  advanceMap('c10s4',4);inspect(4,'corte744',1007,744);
  open(11);inspect(7,'archivio744',201,497);
  walk(4);walk(5);inspect(5,'grata744',786,557);
  advanceMap('c11s0',7);inspect(7,'allagato744',589,764);
  open(11,['c11s0','c11s1','c11s4']);walk(4);walk(5);inspect(5,'grata744',786,557);
  advanceMap('c11s5',7);walk(4);walk(5);inspect(5,'deflusso744',752,494);
  open(12);inspect(7,'appunti744',871,572);
  walk(4);walk(5);inspect(5,'deflusso744',752,494);
  open(13);inspect(7,'sigilli744',888,631);
  advanceMap('c13s2',6);inspect(6,'pozzo744',1170,637);advanceMap('c13s4',7);
  open(14);inspect(4,'banco744',733,643);
  open(15);inspect(7,'reliquie745',671,545);
  open(16);inspect(7,'archivio744',206,510);advanceMap('c16s0',8);inspect(8,'torre744',615,511);
  open(17);inspect(4,'aldred744',1152,514);
  open(18);inspect(7,'magazzino744',732,380);
  chapter(8);
  const step=i=>g.performStep(g.episode().steps[i]);
  step(0);g.advance(true);step(1);
  paint();snap('echo');
  assert(g.commands.some(c=>c[1]==='croce744'));assert(g.commands.some(c=>c[1]==='varco744'));
  for(let n=1;n<=3;n++){
    tap('t6:hint');paint();
    assert.equal(g.S.trials6.c08s1.help,n);
    assert.equal(g.S.trials6.c08s1.seen,0);
  }
  tap('t6:p2');tap('t6:p0');reload();tap('t6:p1');tap('t6:ok');
  paint();snap('bearings');tap('t6:walk');paint();snap('bend');tap('t6:stone');
  paint();snap('cross');tap('t6:reverse');paint();snap('reverse');tap('t6:ok');g.advance(true);step(2);
  for(const [go,name] of [['','bivio744'],['2','ponte744'],['1','bivio744'],['3','croce744'],['4','luogo6b'],['5','varco744']]){
    if(go)tap('t6:go'+go);
    paint();snap('trail-'+name);assert(g.commands.some(q=>q[0]==='img'&&q[1]===name),name);
    reload();
  }
  tap('t6:ok');assert(g.f('c08s2'));
  reload();g.advance(true);
  tap('explore6');assert.equal(state().at,5);reload();tap('x6exit');
  // The archive floods as soon as the register is read. The first
  // dialogue frame and a restored one must use the same floor.
  chapter(11);step(0);assert(g.f('c11s0'));reload();g.advance(true);
  tap('explore6');assert.equal(state().at,7);reload();tap('x6exit');
  // Both replies go through Mara, including replay of an open choice.
  chapter(11,['c11s0','c11s1','c11s2','c11s3','c11s4']);
  const question=g.currentStep();assert.equal(question.flag,'c11s5');
  for(const correct of [false,true]){
    const speaker=g.places().find(p=>p.dialogue===question);
    g.go(speaker);
    for(let i=0;i<100&&!g.U.choices;i++)g.tick(g.T+80);
    assert(g.U.choices);reload();assert(g.U.choices);
    tap('pick:'+(correct?question.right:1-question.right));
    assert.equal(!!g.f('c11s5'),correct);reload();g.advance(true);
  }
  assert.equal(g.S.id,'c12');
}
if(process.env.ATLAS744)fs.writeFileSync(process.env.ATLAS744,JSON.stringify(plates));
console.log('PASS II · Illustrated atlas, memory and gorge · IT and EN',{visits,resumes,taps});
