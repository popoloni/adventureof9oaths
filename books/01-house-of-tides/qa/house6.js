'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
// Run full narrative twice. Exercise all the available paths beginning at
// each chapter hub, without preselecting any answer or teleporting past a lock.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
const route=require('./rotta.json');
for (const language of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);
 let trips=0,origins=new Set(),captured=[],time=0,pairs=0;
 function finish(){while(g.S.leaf801||g.U.talk){if(g.S.leaf801)solveLeaf801(g);else g.advance(true);}}
 function load(raw){assert(g.boot(raw));g.play();time=0;}
 function button(id){
  g.frame(time+=80);const r=g.targets.find(q=>q.id===id);
  assert(r,g.S.id+' '+g.S.room+' missing '+id+' among '+g.targets.map(q=>q.id));
  const x=r.x+r.w/2,y=r.y+r.h/2;
  assert.equal(g.at(x,y),id);
  g.event('down',1,x,y,time+=30);g.event('up',1,x,y,time+=50);
 }
 function act(key,item='',answer=null){
  const q=g.places().find(p=>p.id===key);
  assert(q,key+' missing in '+g.S.id);
  g.act(q,item);if(answer!==null){assert(g.U.choices,key);g.decision(answer);}
  assert(!g.U.choices);finish();
 }
 function checkLocation(room){
  assert.equal(g.here6(),room);
  let flags=JSON.stringify(g.S.flags),raw=g.save();load(raw);assert.equal(g.here6(),room);
  g.frame(time+=480);assert.equal(JSON.stringify(g.S.flags),flags);
  assert.equal(g.S.room,g.S.walk6?g.house6[room][0]:g.page().room);
 }
 function tour(){
  const initial=g.save(),home=g.here6(),chapter=g.page().ch;
  if(g.S.id==='sbarco'){
    act('runa');act('cassa6');act('vai_rimessa');act('cassa6');checkLocation('rimessa');
    act('vai_deposito');act('vai_rimessa');assert.equal(g.chestAt6(),'rimessa');act('cassa6');
    assert.equal(g.chestAt6(),'mano');load(initial);
  }
  // Breadth-first physical route to every accessible destination.
  let seen=new Set([home]),queue=[[home,[]]];
  for(const [key,list] of queue)for(const next of g.pathsFrom6(key))if(!seen.has(next)){
   queue.push([next,list.concat(next)]);seen.add(next);
  }
  assert.equal(seen.size,chapter>=16?14:chapter>=3?12:11);
  for(const [key,list] of queue){
   if(!list.length)continue;
   load(initial);button('casa6');g.frame(time+=40);
   if(chapter===1)assert(!g.targets.some(t=>t.id==='viaggio6:archivio'));
   button('viaggio6:'+list[0]);finish();
   for(const next of list.slice(1)){act('vai_'+next);}
   checkLocation(key);
   if(key==='deposito'&&g.S.id==='scorte'){act('carico');assert(g.f('registro6'));}
   if(key==='nord'){act('vetri');assert(g.f('vetro6'));}
   if(key==='sala'&&g.has('fardello')){
    const q=g.placement('fardello',751,870);g.act(q,'fardello');checkLocation(key);assert(g.onGround('fardello'));
   }
   button('casa6');button('viaggio6:'+home);finish();checkLocation(home);
   assert.equal(g.S.id,JSON.parse(initial).id);
   assert.equal(g.page().ch,chapter);assert.equal(g.S.walk6,undefined);
   if(key==='sala'&&JSON.parse(initial).bag.includes('fardello'))assert(g.has('fardello'));
   trips++;
  }
  load(initial);
 }
 function compare(k,j){
  const old=g.save();button('book');button('pair6:open');
  for(const code of [k,j]){
   const page=Math.floor(g.caseRecords().findIndex(r=>r.key===code)/4);assert(page>=0);
   while(g.U.compare6>4*page)button('pair6:prev');
   while(g.U.compare6<4*page)button('pair6:next');
   button('pair6:'+code);
  }
  const id='pair6_'+g.heroId();
  assert.deepEqual([...g.f(id)],[k,j]);button('pair6:swap');
  load(g.save());assert.deepEqual([...g.f(id)],[j,k]);button('book');button('pair6:open');
  if(g.f('regola')){button('pair6:oath');g.frame(time+=30);assert.equal(g.U.caseView,'oath6');button('pair6:open');}
  button('pair6:clear');assert.equal(g.f(id).length,0);button('back');button('back');
  load(old);pairs++;
 }
 // Check transitions at the actual dialogue line, on save/resume and skip.
 function illustration(name){g.paint();return g.commands.filter(c=>c[0]==='img'&&c[1]===name);}
 function inspect74(id){g.enter(id);g.frame(time+=500);}
 function houseStates74(){
  g.S.guida=false;
  inspect74('domani');assert.equal(illustration('casa74floor').length,1);
  assert(!g.commands.some(c=>c[0]==='oval'&&c[1]===545&&c[2]===711));
  for(const branch of [0,1]){
   g.boot('');g.S.lang=language;g.play();
   inspect74('stivali');assert(!illustration('casa74boots').length);
   g.advance(false);assert(!illustration('casa74boots').length);
   g.advance(false);load(g.save());assert.equal(illustration('casa74boots').length,1);
   finish();act('baule');act('sigurd','straccio',branch);
   assert(!illustration('casa74boots').length&&!g.has('straccio'));
  }
  inspect74('vela');finish();
  assert(!g.hits(534,651).some(q=>q.id==='cima'));
  assert(g.hits(155,364).some(q=>q.id==='cima'));
  act('vela');assert(!g.f('schiocco'));
  act('cima');assert.equal(illustration('casa74sail').length,1);
  act('vela');load(g.save());act('torsten');assert(!g.f('cucitura'));
  act('sigurd');assert.equal(g.S.id,'vela');act('cima');
  assert(!illustration('casa74sail').length);act('torsten','',1);act('sigurd');
  assert.equal(illustration('casa74actors').length,2);
  inspect74('chiave3');assert.equal(illustration('casa74actors').length,1);
  finish();act('fionn');act('fionn');assert.equal(g.S.bag.filter(k=>k==='chiave').length,1);
  assert(!illustration('casa74actors').length);
  inspect74('arco');finish();assert(!illustration('casa74props').length);
  act('lampada');assert.equal(illustration('casa74props').length,1);
  inspect74('domanda');assert(!illustration('casa74props').length);
  for(let n=0;n<5;n++)g.advance(false);
  assert(illustration('casa74props').some(c=>c[6]===625)); // nail
  assert(!illustration('casa74props').some(c=>c[6]===53)); // coin
  finish();load(g.save());assert(illustration('casa74props').some(c=>c[6]===53));
 }
 g.boot('');g.S.lang=language;g.play();houseStates74();
 g.boot('');g.S.lang=language;g.play();finish();
 for(const [scene,key,item,answer] of route){
  assert.equal(g.S.id,scene);
  if(g.entrances6[scene]&&!origins.has(scene)){
   tour();origins.add(scene);
  }
  if(scene==='canto'&&key==='haldor')compare('p6rotta','v7Hall');
  if(scene==='udienza15')compare('mandato','costo');
  if(scene==='uscita18'&&key==='runa'&&answer===1)compare('misura6','spessore');
  if(scene==='scrivano'&&key==='porta'){
   assert(!g.caseEntry('i_leif'));assert(g.caseEntry('p18Pallore'));compare('regola','p18Pallore');
   button('book');for(let i=0;i<g.bookCount();i++){g.U.page=i;g.frame(time+=100);
    assert(!g.commands.some(c=>c[0]==='txt'&&/Leif mi ha chiesto|Leif asked me/.test(c[1])));}
   button('back');
  }
  if(process.env.MAREE_STATES)captured.push({id:scene,point:key,state:g.save()});
  if(key==='+'){g.combine(item,answer);finish();}else act(key,item,answer);
 }
 assert(g.S.won);assert.equal(pairs,4);
 if(process.env.MAREE_STATES)fs.writeFileSync(path.join(process.env.MAREE_STATES,'snap'+language+'.json'),JSON.stringify(captured));
 console.log(language,origins.size,'origins,',trips,'return trips,',pairs,'pairs, final report and privacy OK');
}
