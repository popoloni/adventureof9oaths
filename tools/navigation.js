// Run against the same compiled scripts used by Swift and the offline player.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const seen=new Set();
let total=0,routes=0;
for(const folder of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync('dist/'+folder+'/Resources/gioco.js','utf8'),g);
 function start(id){
  g.boot('');g.U.mode='play';g.S.guida=false;g.enter(id);
  g.advance(true);require('./puzzle-route.js').funeral(g);g.tick(0);g.tick(250);
 }
 function resume(){
  const raw=g.save();assert(raw&&g.boot(raw),'valid snapshot');g.play();g.tick(0);
 }
 function tap(x,y){
  g.event('down',1,x,y,g.T+1);g.event('up',1,x,y,g.T+23);
 }
 function control(id){
  g.paint();
  const t=g.targets.find(v=>v.id===id);
  assert(t,'control '+id);tap(t.x+t.w/2,t.y+t.h/2);
 }
 function swipe(){
  for(const [type,y] of [['down',355],['move',550],['up',565]])
   for(let id=1;id<=2;id++)g.event(type,id,id*300,y,g.T+11);
 }
 function point(id){return g.places().find(p=>p.id===id);}
 function walk(){
  const areas=g.navigationMesh().areas;
  for(let i=0;g.U.walk;i++){
   assert(i<160,'walk must end');
   const prev={x:g.S.x,y:g.S.y};
   g.tick(g.T+48);
   assert(g.clearSegment(areas,prev,g.S),'path crossed furniture');
  }
 }
 // A seeded walk exercises fast and slow movement, irregular frame
 // times and a reload between arbitrary legs. Sample each travelled
 // segment independently of the routing algorithm used by the game.
 function exerciseMesh(){
  const {areas,blocked}=g.navigationMesh();
  let seed=9127;
  const rand=range=>((seed=(seed*1664525+1013904223)>>>0)/4294967296*range);
  function valid(x,y){
   const e=1e-5;
   assert(areas.some(a=>x>=a.x-e&&y>=a.y-e&&x<=a.x+a.w+e&&y<=a.y+a.h+e));
   assert(!blocked.some(a=>x>a.x+e&&y>a.y+e&&x<a.x+a.w-e&&y<a.y+a.h-e));
  }
  for(let i=0;i<800;i++){
   const x=rand(1500),y=580+rand(420);
   g.S.fast=rand(1)>.55;g.depart(x,y);
   const goal=[g.U.walk.x,g.U.walk.y];
   for(let j=0;g.U.walk;j++){
    assert(j<300);
    const sx=g.S.x,sy=g.S.y;
    g.tick(g.T+rand(200)+9);
    for(const k of [.1,.25,.5,.75,.9,1])valid(sx+(g.S.x-sx)*k,sy+(g.S.y-sy)*k);
    if(rand(1)<.01)resume();
   }
   assert.deepEqual([g.S.x,g.S.y],goal);
   const site=g.depositSite(Math.round(g.clamp(x,180,1430)),Math.round(g.clamp(y,g.floorY(),935)));
   valid(site.x,site.y);routes++;
  }
 }
 function trigger(id){
  const q=point(id);assert(q,id);
  g.U.selected=q.need||'';
  if(q.need)assert(g.has(q.need));
  g.go(q);walk();assert(g.U.reach,'reach '+id);
 }
 function complete(){g.tick(g.U.reach.at);}
 function draws(kind,x,y){
  return g.commands.find(c=>c[0]===kind&&c[1]===x&&c[2]===y);
 }
 for(const id of g.buildList){
  start(id);total++;
  for(const target of g.places()){
   assert(g.hits(target.mx,target.my).some(q=>q.id===target.id),folder+' '+id+' '+target.id);
  }
 }
 if(!g.book.series){
  start('candela');assert.equal(g.S.room,'archivio');
  g.depart(1315,752);walk();assert.deepEqual([g.S.x,g.S.y],[1315,752]);
  g.paint();assert(draws('clip',1329,592));exerciseMesh();
  start('scrivano');g.paint();assert(!draws('clip',1329,592));
  g.S.x=1340;g.S.y=752;g.paint();
  const over=g.commands.indexOf(draws('clip',1329,592));
  const wash=g.commands.find(c=>c[0]==='box'&&c[1]===0&&c[2]===0&&c[3]===1500&&c[4]===1000);
  assert(over>0&&wash&&g.commands.slice(over).some(c=>c[0]==='box'&&c[6]===wash[6]));
  continue;
 }
 const vol=g.book.volume;
 seen.add(vol);
 const gesture={3:['c09',0,'aila','ponder'],4:['c03',4,'fionn','reach'],5:['c05',1,'leif','listen']}[vol];
 if(gesture){
  const [chapter,index,person,pose]=gesture;
  start(chapter);
  const a=g.episode().steps[index];
  g.say(a.after,'',a.flag);g.tick(g.T+80);
  const p=point(person);assert.equal(p.gesture,pose);
  if(p.prop)assert(g.props[p.prop]);
  resume();assert.equal(point(person).gesture,pose);
  g.advance(true);assert(!point(person).gesture);
 }
 if(vol===7){
  start('c01');assert.equal(g.S.room,'cattedrale');
  // The new choir is open down the middle. Both the reliquary and
  // the survey trench are impassable even on a diagonal approach.
  assert(g.stageName744()==='coro744');
  g.S.x=175;g.S.y=936;
  g.depart(712,743);g.tick(g.T+80);resume();walk();
  assert.deepEqual([g.S.x,g.S.y],[712,743]);
  for(const x of [165,1375]){
    g.depart(x,691);walk();
    assert.deepEqual([g.S.x,g.S.y],[x,846]);
  }
  const key=Object.keys(g.labels).find(k=>k.startsWith('item'));
  g.give(key);g.leaveItem(key,2,846);walk();complete();resume();
  const placed=point('loose:'+key);
  assert(placed&&placed.mx>=180&&(placed.mx>=397||placed.my>=846));
  assert(g.hits(placed.mx,placed.my).some(q=>q.loose===key));
  trigger(placed.id);complete();assert(g.has(key)&&!g.onGround(key));
  exerciseMesh();start('c15');
  for(const step of g.episode().steps.slice(0,3))g.mark(step.flag);
  g.event('down',2,1216,368,g.T+4);g.tick(g.T+650);g.paint();
  assert(!point('mast-man')&&!g.commands.some(c=>c.includes('Il sesto uomo')));
  g.event('up',2,1216,368,g.T+1);
  trigger('c15s3');complete();
  assert.equal(g.sceneCue(),'count');assert.equal(point('sigurd').gesture,'reach');
  function sixth(elapsed=0){
   g.paint();
   const hull=g.commands.findIndex(c=>c[0]==='img'&&c[1]==='rientro72');
   assert(hull>=0,'painted hull and mast are missing');
   const boat=g.commands[hull],mast=boat[2]+boat[4]/2;
   const clip=g.commands.indexOf(draws('clip',489,115));
   assert(clip>=0&&clip<hull);
   const deck=g.commands.slice(clip+1,hull);
   // A clipped torso and staff share the same source tile. Count the
   // walking sailor once, at the world anchor before the local transforms.
   const sailor=c=>c[1]==='roles1'&&c[6]===512&&c[7]===0;
   const crew=deck.filter((c,i)=>c[0]==='img'&&/^roles[123]$/.test(c[1])&&c[8]===512&&c[9]===512&&deck[i-1]?.[0]!=='cut')
    .map(c=>({x:c[2]+c[4]/2,y:c[3]+c[5],w:c[4],h:c[5],sixth:sailor(c)}));
   assert.equal(crew.filter(c=>!c.sixth).length,5);
   const pivot=deck.findIndex(c=>c[0]==='move');
   if(g.stride74?.sailor&&elapsed>0&&elapsed<680){
    assert(pivot>=0&&!crew.some(c=>c.sixth));
    const [,x,y]=deck[pivot],scale=deck[pivot+1];
    assert.equal(y,454);assert.equal(scale[0],'scale');
    const h=scale[2]*g.walkAtlas74.sailor74.height;
    assert(h>0&&scale[1]===scale[2]);
    assert(deck.some((c,i)=>c[0]==='img'&&sailor(c)&&deck[i-1][0]==='cut'));
    assert(deck.filter(c=>c[0]==='cut').length>=5,'missing articulated step');
    crew.push({x,y,w:h,h,sixth:true});
   }else assert.equal(pivot,-1);
   assert.equal(crew.length,elapsed?6:5);
   assert.equal(new Set(crew.map(c=>c.x)).size,crew.length,'crew stacked at the same position');
   assert(crew.every(c=>c.x-c.w/2>=boat[2]&&c.x+c.w/2<=boat[2]+boat[4]&&c.y-c.h>=boat[3]&&c.y<=boat[3]+boat[5]));
   assert(!point('mast-man'),'sailor interactive before end of dialogue');
   const man=crew.find(c=>c.sixth);
   if(!man)return null;
   const offset=man.x-mast;
   assert(Math.abs(offset-55*g.cueEase(elapsed,0,680))<1e-8,'wrong distance from mast');
   return offset;
  }
  assert.equal(sixth(),null);g.advance(false);assert.equal(sixth(),null);
  g.advance(false);for(let n=0;n<4;n++)g.tick(g.T+80);
  const mid=sixth(320);assert(mid>0&&mid<55);resume();assert.equal(sixth(320),mid);
  for(let n=0;n<6;n++)g.tick(g.T+80);
  assert.equal(sixth(800),55);g.advance(false);
  assert.equal(g.U.talk.index,3);assert(!point('mast-man'));g.advance(false);
  assert(g.hits(1216,368).some(q=>q.id==='mast-man'));
  assert(!g.hits(1172,368).some(q=>q.id==='mast-man'));
  trigger('mast-man');complete();assert(g.U.talk);
 }
 if(vol===4){
  start('c08');assert.equal(g.S.room,'archivio');
  g.paint();
  assert(g.commands.some(c=>c[0]==='img'&&c[1]==='studio_1_744'));
  assert(g.hits(173,552).some(q=>q.id==='c08s0'));
  // The sideboard at left and the two lecterns are both behind the
  // playable floor. The old House desk must never mask a traveller.
  assert(!g.navigationMesh().masks.length);
  for(const x of [266,707,1320]){
    g.depart(x,742);walk();assert.deepEqual([g.S.x,g.S.y],[x,831]);
    resume();assert.deepEqual([g.S.x,g.S.y],[x,831]);g.paint();assert(draws('move',x,831));
  }
  exerciseMesh();start('c02');g.depart(210,666);walk();assert.equal(g.S.y,767);
  for(const [id,shot,plate] of [['c02s0','refused','echi_0_744'],['c02s1','admitted','echi_1_744']]){
   const y=shot==='refused'?292:543;
   assert(g.hits(208,y).some(q=>q.id===id));
   trigger(id);assert.equal(g.activeShot(),shot);complete();g.paint();
   assert(g.commands.some(c=>c[0]==='img'&&c[1]===plate));
   resume();g.paint();assert(g.commands.some(c=>c[0]==='img'&&c[1]===plate));g.advance(true);
  }
  g.depart(210,666);walk();assert.deepEqual([g.S.x,g.S.y],[210,666]);exerciseMesh();
 }
 if(vol===2){
  let expected;
  for(const method of ['normal','button','swipe','resume']){
   start('c00');
   for(const id of ['c00s0','c00s1']){trigger(id);complete();g.advance(true);}
   trigger('c00s2');assert.equal(g.activeShot(),'lamp');
   assert.equal(g.U.reach.duration,1860);
   const dec=()=>point('decimus');
   const stance=[g.S.x,g.S.y],scale=g.actorHeight('lucio',g.S.y)/497;
   function checkLamp(){
    g.paint();
    assert.deepEqual([g.S.x,g.S.y],stance);
    assert(g.commands.some(c=>c[0]==='scale'&&c[1]===-scale&&c[2]===scale),'torso must keep its full scale');
    assert.equal(g.commands.filter(c=>c[0]==='img'&&c[1]==='roles0'&&c[6]===0&&c[7]===0).length,2);
   }
   g.tick(g.T+120);checkLamp();g.tick(g.T+820);checkLamp();
   assert(dec().routine&&dec().walking&&!g.U.talk);
   const frozen=dec().mx;
   g.event('down',1,560,630,g.T);g.tick(g.T+1800);
   assert.equal(dec().mx,frozen);
   g.event('move',1,990,700,g.T+20);g.event('up',1,990,700,g.T+12);
   assert.equal(g.activeShot(),'lamp');assert(!g.U.walk);
   if(method==='resume'){
    control('menu');assert.equal(g.U.panel,'menu');
    const before=dec().mx;
    g.tick(g.T+3500);assert.equal(dec().mx,before);
    resume();assert.equal(dec().mx,before);assert(dec().walking);
   }
   if(method==='button')control('skipShot');
   else if(method==='swipe')swipe();
   else complete();
   g.skipShot();assert(!g.U.reach&&!g.U.choices);
   assert.equal(g.sceneCue(),'lamp');assert(g.f('c00s2')&&!g.has('itemc00s1'));
   assert.deepEqual([dec().mx,dec().foot,dec().walking],[1040,748,false]);
   g.paint();
   assert(g.commands.some(c=>c[0]==='img'&&c[1]==='vallo741b'&&c.length===6&&c[4]>0&&c[5]>0),
     'the illuminated block must be shown as a complete illustration');
   g.advance(true);trigger('decimus');complete();
   assert(g.U.choices&&!g.f('c00s3'));
   const state=()=>JSON.stringify([g.S.flags,g.S.log,g.S.notes,g.S.bag,g.S.x,g.S.y,g.S.facing,
     dec().mx,dec().foot,g.U.choices.title,g.U.choices.options]);
   if(!expected)expected=state();assert.equal(state(),expected);
   resume();assert.equal(state(),expected);
   g.decision(g.episode().steps[3].right);g.advance(true);
   const rope='itemc00s4';
   function inFront(){
    const actor=dec();
    assert(actor.foot>=897&&actor.foot<=912&&actor.ht>=470,'keep Decimus in front of both trestles');
    assert.equal(actor.ht,g.actorHeight('decimus',actor.foot));
    assert(g.navigationMesh().areas.some(area=>g.inside(area,actor.mx,actor.foot)));
   }
   inFront();
   trigger('c00s4');assert.notEqual(g.activeShot(),'line');complete();
   assert(g.has(rope)&&g.f('c00s4')&&!g.f('c00s5'));
   assert.notEqual(g.sceneCue(),'line','picking up the rope must not pull it');
   assert.deepEqual([dec().mx,dec().foot,dec().walking],[1134,897,false]);
   g.advance(true);
   if(method==='resume')resume();
   function touchBeam(){
    const beam=point('c00s5');assert.equal(beam.need,rope);
    assert(!g.U.selected&&!g.U.panel,'the beam requires no inventory selection');
    tap(beam.mx,beam.my);walk();
    assert.equal(g.U.reach?.obj.id,'c00s5');
   }
   if(method==='normal'){
    // Drop and recover the real item. The pickup flag alone cannot start the shot.
    g.leaveItem(rope,1250,910);walk();complete();
    assert(!g.has(rope)&&g.onGround(rope));
    touchBeam();assert(!g.activeShot());complete();
    assert(!g.f('c00s5')&&!g.U.talk&&g.onGround(rope));
    assert.deepEqual([dec().mx,dec().foot,dec().walking],[1134,897,false]);
    trigger('loose:'+rope);complete();
   }
   assert(g.has(rope)&&!g.onGround(rope));
   touchBeam();assert.equal(g.activeShot(),'line');
   assert.equal(g.U.reach.duration,1450);
   for(let i=0;i<8;i++){g.tick(g.T+85);inFront();}
   assert(dec().walking&&dec().mx>1134&&dec().mx<1284);
   if(method==='resume'){
    const x=dec().mx;resume();
    assert.equal(g.activeShot(),'line');assert.equal(dec().mx,x);
   }
   assert(g.has(rope)&&!g.f('c00s5'),'the shot must not consume the rope early');
   if(method==='button')control('skipShot');
   else if(method==='swipe')swipe();
   else complete();
   inFront();assert.deepEqual([dec().mx,dec().foot,dec().walking],[1284,912,false]);
   assert(g.S.x<dec().mx,'Lucius must stand to the left of Decimus');
   assert(g.f('c00s5')&&!g.has(rope)&&!g.onGround(rope)&&g.sceneCue()==='line');
   assert.equal(g.U.talk.next,'c01');
   g.advance(true);assert.equal(g.S.id,'c01');
  }
 }
}
assert([2,4,7].every(i=>seen.has(i)),'build all volumes first');
console.log(total,'scenes and',routes,'routes checked. Depth, interactions, pauses, skips and restored decisions verified.');
