// IV · Optional walks and direct actions against the assembled Swift Playgrounds
// payload. The main four all-touch runs are in touch-series.js.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),solve=require('./puzzle-route');
const dir=path.join(process.argv[2]||path.resolve(__dirname,'../dist'),'MappaOltreIlMare.swiftpm','Resources');
const source=new vm.Script(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'));
for(const lang of ['it','en']){
 const cues=[],g=vm.createContext({persist:()=>true,audioBus:(name,level)=>{if(level)cues.push(name);}});
 source.runInContext(g);g.boot('');
 const W=g.world8,here=()=>W.current(),extra=()=>W.extra();
 const visited=new Set(),checked=new Set();
 let steps=0,loads=0;
 function draw(){
  g.paint();
  for(const p of g.commands)if(p[0]==='img'&&!checked.has(p[1])){
   assert(['.png','.webp'].some(ext=>fs.existsSync(path.join(dir,p[1]+ext))),p[1]);checked.add(p[1]);
  }
 }
 function speech(){
  let text=[];
  while(g.U.talk){
   for(const [,s] of g.U.talk.lines){
    if(lang==='en'&&/\p{L}{3}/u.test(s))assert(g.translations.en[s],'missing translation '+s);
    text.push(g.tr(s));
   }
   g.advance(true);require('./solve801').unit(g);
  }
  draw();return text.join(' ');
 }
 function load(raw){
  assert(g.boot(raw),g.loadIssue);g.play();draw();
 }
 function start(n){
  const id='c'+String(n).padStart(2,'0'),q=g.reviewStart73(id);
  q.lang=lang;load(JSON.stringify(q));speech();assert.equal(g.S.id,id);
 }
 function again(){
  const room=here()?.d.at,current=g.currentStep().flag,bag=JSON.stringify(g.S.bag),raw=g.save();
  load(raw);loads++;
  assert.equal(g.currentStep().flag,current);assert.equal(here()?.d.at,room);assert.equal(JSON.stringify(g.S.bag),bag);
 }
 function arrive(){
  for(let i=0;g.U.walk||g.U.reach;i++){assert(i<100,'Unfinished walk');g.tick(g.T+100);}
  draw();
 }
 function btn(id){
  draw();const b=g.targets.find(t=>t.id===id);assert(b,g.S.id+' '+id+' among '+g.targets.map(p=>p.id));
  const x=b.x+b.w/2,y=b.y+b.h/2;
  g.click(id,x,y);arrive();
 }
 function go(to){
  const r=here(),p=W.route(r,to,false);
  assert(p,'Path '+g.S.id+' '+r.d.at+' to '+to);
  for(const n of p.slice(1)){
   btn('w8:go:'+n);steps++;
   assert.equal(here().d.at,n,g.S.id+' '+r.a.id+' '+n);
   if(g.U.finding8)btn('w8:done');
  }
  visited.add(r.a.id+'.'+to);
 }
 function see(n){
  go(n);btn('w8:see:'+n);const t=g.U.finding8?.text;
  assert(t?.length);btn('w8:done');return t;
 }
 function tap(key,item=''){
  const p=g.places().find(p=>p.id===key);assert(p,g.S.id+' missing '+key);
  assert(g.hits(p.mx,p.my).some(q=>q.id===key),key+' not reachable');
  if(item)assert(g.has(item)&&p.need===item);
  g.act(p,item);arrive();
 }
 function next(){
  if(here()?.away)go(here().home);
  const a=g.currentStep();
  if(a.pair)g.combine(...a.pair);else tap(a.id,a.need);
  solve(g,btn);if(g.U.choices)btn('pick:'+a.right);
  assert(g.f(a.flag),'story step '+a.flag);return speech();
 }

 // No exploration controls on the historical prologue or at sea.
 for(const c of [0,1,2,11]){
  start(c);assert.equal(here(),null);assert(!g.targets.some(t=>t.id==='w8:map'));
  if(c===0)assert(g.actorHeight('yuebambina',883)>400&&g.actorHeight('shen',883)>500);
 }
 for(const ch of [3,4,5,6,7,8,9,10,12,14,15,16,17,18,19]){
  start(ch);const r=here(),flag=g.currentStep().flag;
  assert(r,'chapter '+ch);
  if(ch===15)assert(!W.route(r,1,false),'lenders open in winter');
  if(ch===16)assert.match(see(1),/primavera|Spring/);
  for(let i=0;i<r.a.sites.length;i++){
   if(!W.route(here(),i,false))continue;
   go(i);if(g.targets.some(t=>t.id==='w8:see:'+i))see(i);
   btn('w8:map');btn('w8:close');assert(W.route(here(),r.home,false));
  }
  go(r.home);again();assert.equal(g.currentStep().flag,flag);
 }
 assert.equal(visited.size,24);
 // Both timings of the search. Keep the piece of charcoal through a
 // side trip. The rubbing records reuse, not an attribution to Astrid.
 let streets;
 for(const stoneFirst of [true,false]){
  start(3);
  if(stoneFirst)assert.match(see(2),/malta|Mortar/);
  assert.match(see(1),/Stephanos/);
  next();next();next();assert.equal(here().d.at,2);
  next();assert(g.has('itemc03s3'));see(7);again();
  assert(g.has('itemc03s3'));go(2);again();
  next();assert(!g.has('itemc03s3'));assert(extra().ivRubbing);
  const copy=g.exploreNotes6().filter(n=>n.place8==='arco.2'&&/magazzini|warehouses/.test(n.body));
  assert.equal(copy.length,1);assert.doesNotMatch(copy[0].body,/Astrid/);
  assert.equal(extra().ivStoreBy,'einar');streets=JSON.parse(g.save());
 }
 // The three rooms have independent doors, even in a later chapter.
 start(10);
 for(const [i,name] of [[4,'studio_0'],[1,'studio_1'],[3,'studio_2']]){
  go(i);const room=()=>here().a.room(i,g.page().ch);
  assert.notEqual(room(),name+'_744');tap('ivDoor'+i);again();
  assert.equal(room(),name+'_744');assert.equal(here().a.room(5,10),'mercanti_3_744');
  tap('ivDoor'+i);assert.notEqual(room(),name+'_744');
 }
 // Svan can hand over his knife first. The Echo remains optional.
 for(const echo of [true,false]){
  start(7);tap('c07s3');speech();tap('c07s1');
  if(echo)solve(g,btn);else btn('t6:other');
  speech();assert(g.f('c07s1'));tap('c07s4','itemc07s3');assert(!g.f('c07s4'));
  tap('yue');speech();assert(g.f('c07s2'));tap('c07s4','itemc07s3');
  assert(g.f('c07s4'));assert.equal(g.S.trials6.c07s1.alt,!echo);
 }

 // Genuine optional storehouse observation from chapter 3, or no visit at
 // all. Neither the old panel nor a separate hammer challenge may appear.
 const hammer='itemc13s3';
 for(const rivets of [true,false]){
  start(13);
  if(rivets){
   g.S.explore6.paths.arco=streets.explore6.paths.arco;
   extra().ivStoreBy=streets.routes8.extra.ivStoreBy;
  }
  assert.equal(!!W.data('arco')?.seen.includes(7),rivets);
  next();tap('ivStrap');tap('ivCase');assert(!g.f('c13s1')&&!extra().ivDown);
  tap('c13s1');assert(extra().ivDown&&!g.f('c13s1'));again();
  next();next();next();again();assert.equal(here().d.at,6);
  assert(!W.route(here(),8,false)&&!W.route(here(),7,false));
  tap('ivCart');assert(!extra().ivTrace);
  if(rivets){tap('c13s4');assert.match(g.U.finding8.text,/rivetti|rivets/);btn('w8:done');}
  else {tap('c13s4');assert(!extra().ivTrace);assert.match(see(6),/luce|light/);}
  assert.equal(extra().ivTrace,rivets?'rivets':'light');again();
  assert.equal(here().d.at,6);assert(here().away);go(8);again();
  tap('ivWood',hammer);assert(!extra().ivKnocks&&cues.includes('hollow'));
  for(let i=1;i<=2;i++){
   tap('c13s4',hammer);assert.equal(extra().ivKnocks,i);assert(cues.includes('stone'));
   assert(!g.f('c13s4')&&!g.U.panel&&g.has(hammer));
   assert(!g.targets.some(t=>t.id==='w8:map'));again();
  }
  tap('c13s4',hammer);assert.equal(extra().ivKnocks,3);assert(g.f('c13s4'));
  assert(g.U.talk&&!g.U.panel);assert(g.commands.some(c=>c[0]==='img'&&c[1]==='indizi74'));
  assert.match(speech(),/lama|blade/);assert(!here());assert(!g.has(hammer));
 }
 // No return to the city after casting off, even using a thumbnail.
 start(18);for(let n=0;n<5;n++)next();
 assert(g.f('c18s4'));again();assert(!here());assert(!g.targets.some(t=>t.id==='w8:map'));

 // The crowded benches force a detour via the shipowners. The alternative
 // opens from the benches after comparing both views. The woman speaks once.
 for(const direct of [true,false]){
  start(19);see(2);see(4);
  if(direct){btn('w8:map');btn('w8:compare');btn('w8:answer:1');btn('w8:done');}
  go(3);next();next();assert(here().away);
  go(2);assert.equal(W.route(here(),5,false).length===2,direct);
  go(5);again();assert.equal(g.currentStep().flag,'c19s2');
  const words=next();assert.match(words,/salveresti|save the House/);
  assert(g.f('c19s2'));again();
  for(const i of [2,4,5])assert.match(see(i),/già posto|already asked/);
  go(3);assert.equal(g.currentStep().flag,'c19s3');assert(!g.places().some(q=>q.id==='c19s2'));
 }
 console.log('PASS',lang,'IV',visited.size,'addresses,',steps,'walks,',loads,'reloads, both trails, shelf and assembly');
}
