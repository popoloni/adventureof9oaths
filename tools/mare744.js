#!/usr/bin/env node
// II · 5. Exercise the reported coordinates, both routes to the helm and
// every port exit through the same hit-testing code as Swift and HTML.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
const res=path.join(root,'UltimoRomano.swiftpm','Resources');
const script=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
let runs=0,touches=0,loads=0;
for(const lang of ['it','en'])for(const assist of ['adventure','classic','story'])for(const route of ['ship','plank','survey','sail']){
  let raw='';
  const g=vm.createContext({persist(s){raw=s;return true;}});
  script.runInContext(g);
  g.boot('');g.S.lang=lang;g.S.assist=assist;g.S.still6=route==='plank';
  g.play();g.enter('c05');g.tick(400);
  function paint(asset){
    g.paint();
    const images=g.commands.filter(op=>op[0]==='img').map(op=>op[1]);
    if(asset)assert(images.includes(asset),asset+' missing at '+g.U.talk?.step74+' / '+g.U.talk?.index+' in '+images);
    for(const id of images){
      assert(!['nave','porto','ovest','pontile72','passerella'].includes(id),'Old backdrop '+id);
      assert(fs.existsSync(path.join(res,id+'.webp')),id+' is not in the archive');
    }
    for(const t of g.commands.filter(op=>op[0]==='txt'))assert(t[1]&&!t[1].includes('~'),t[1]);
    return images;
  }
  function tap(x,y){
    paint();
    g.event('down',1,x,y,g.T+52);g.event('up',1,x,y,g.T+44);touches++;
  }
  function button(id){
    paint();const b=g.targets.find(t=>t.id===id);assert(b,'Missing '+id+' in '+g.targets.map(t=>t.id));
    const x=b.x+b.w/2,y=b.y+b.h/2;
    assert.equal(g.at(x,y),id);tap(x,y);
  }
  function arrive(){
    for(let i=0;i<180&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
    assert(!g.U.walk&&!g.U.reach,'Approach stalled');
  }
  function reload(){
    const saved=raw;
    assert(g.boot(saved),g.loadIssue);g.play();
    assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function walk(id,x,y){
    const hits=g.hits(x,y);
    assert.deepEqual(Array.from(hits,q=>q.id),[id],'Unexpected hotspot at '+[x,y]);
    tap(x,y);assert.equal(g.U.walk?.obj?.id,id);reload();arrive();
  }
  function speech(asset){
    assert(g.U.talk);
    while(g.U.talk&&g.S.id==='c05'){
      paint(asset);
      button('next');
    }
  }
  function ground(x,y,asset){
    const prev=JSON.stringify(g.S.flags),lines=g.S.log.length;
    assert.equal(g.hits(x,y).length,0,'Unexpected ground action at '+[x,y]);
    tap(x,y);assert(g.U.walk&&!g.U.walk.obj);arrive();
    assert(!g.U.panel&&!g.U.talk&&!g.U.choices);assert.equal(JSON.stringify(g.S.flags),prev);
    assert.equal(g.S.log.length,lines);paint(asset);
  }
  speech('timone744');
  assert(!g.walkingAtlas6.area());assert(paint('timone744').includes('seta_v745'));
  if(route==='ship'){
    walk('c05s1',246,389);
    assert(g.U.notice.includes('Svan')&&!g.U.talk&&!g.f('c05s1'));
    walk('c05x0',1321,681);paint('seta_v745');button('next');speech('timone744');
    assert(g.f('c05x0')&&!g.f('c05s0'));
  }
  walk('svan',833,615);speech('timone744');
  walk('c05s1',101,390);speech('presa_v745');
  walk('c05s2',373,390);reload();
  const correct=g.currentStep().right;
  button('pick:'+(1-correct));speech('timone744');assert(!g.f('c05s2'));
  walk('c05s2',226,390);button('pick:'+correct);paint('timone744');button('next');
  reload();speech('sosta744');
  assert.equal(g.walkingAtlas6.area().id,'canale');
  g.commands=[];g.atmosphere(false);g.atmosphere(true);assert.equal(g.commands.length,0);
  assert(!paint('sosta744').includes('seta_v745'));assert(!g.places().some(q=>q.id==='c05x0'));
  assert(g.S.x>665&&g.S.x<699,'Einar overlaps one of the two men at the pier');
  if(route==='plank'){
    // The vanished dockside c05x0 used to trigger the silk dialogue here.
    // Resume exactly that old approach, with its obsolete destination.
    const old=JSON.parse(raw);
    old.resume={scene:'c05',selected:'',distance:0,walk:{x:1034,y:896,id:'c05x0',item:''}};
    assert(g.boot(JSON.stringify(old)));g.play();assert.equal(g.U.walk.obj.id,'c05x0');
    arrive();assert(!g.f('c05x0')&&!g.U.talk&&g.U.notice);paint('sosta744');
  }
  ground(1034,896,'sosta744');
  if(route==='survey'){
    walk('bows744',585,356);paint('prue744');assert.equal(g.U.panel,'explore6');
    const data=()=>g.S.explore6.paths.canale;
    assert(data().seen.includes(0));button('x6dismiss');button('x6to:1');
    paint('alche744');button('x6find');button('x6dismiss');button('x6to:2');
    paint('alche744');button('x6find');button('x6dismiss');reload();assert(data().seen.includes(2));
    button('x6exit');paint('sosta744');
    walk('fisher744',518,611);paint('sosta744');assert(data().seen.includes(3));
    button('x6exit');walk('svan',845,610);paint('sosta744');assert(g.U.explore6.question);
    button('x6yes');assert(!data().solved);button('x6dismiss');button('x6find');
    button('x6no');assert(data().solved);reload();button('x6track');arrive();
  }else if(route==='sail'){
    walk('fisher744',518,611);button('x6dismiss');paint('sosta744');
    assert.equal(g.at(1160,337),'sail744');tap(1160,337);arrive();
  }else if(route==='ship')walk('c05s3',1160,337);
  else walk('plank744',1036,666);
  assert(g.f('c05s3')&&!g.walkingAtlas6.area()&&!g.U.panel);
  for(const [i,sheet] of ['canale_v745','timone744','timone744','mare742','polso_v745','presa_v745','incontro744'].entries()){
    assert.equal(g.U.talk.index,i);reload();paint(sheet);button('next');
  }
  assert(!g.U.talk);ground(1058,898,'incontro744');
  if(route==='plank'){
    walk('c05x0',1137,747);paint('seta_v745');button('next');speech('incontro744');assert(g.f('c05x0'));
  }
  walk('sigurd',620,615);speech('incontro744');assert.equal(g.S.id,'c06');runs++;
}
console.log('PASS II · helmsmanship, port, second channel, ships at sea',{runs,touches,loads});
