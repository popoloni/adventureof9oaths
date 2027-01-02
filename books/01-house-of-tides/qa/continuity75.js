// The seven continuity fixes of 7.5, read from the drawing commands and the
// touch targets that both players receive. Saves from 7.4 are rebuilt with
// the exact fields that changed, then opened as they are.
'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8');
const script=new vm.Script(source);
// No question may print the internal name of its speaker.
assert(!/\bask\((?:[^,[]*[?:])?\s*'[a-z]+>/.test(source),'speaker tag in a question title');
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
 assert.equal(g.book.revision,'8.0.1');
 const drain=()=>{while(g.S.leaf801||g.U.talk){if(g.S.leaf801)solveLeaf801(g);else g.advance(true);}};
 const spot=key=>g.places().find(p=>p.id===key);
 const img=key=>g.commands.filter(c=>c[0]==='img'&&c[1]===key);
 const shown=()=>g.commands.filter(c=>c[0]==='txt').map(c=>c[1]);
 const icons=key=>{const q=g.props[key];return g.commands.filter(c=>c[0]==='img'&&c[1]===q[0]&&c[6]===q[1]&&c[7]===q[2]);};
 const overlap=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
 function load(raw){assert(g.boot(typeof raw==='string'?raw:JSON.stringify(raw)),g.loadIssue);g.play();g.frame(900);}
 function begin(id,keep=false){const q=g.reviewStart73(id);q.lang=lang;load(q);if(!keep){drain();g.paint();}}
 function tap(key,answer,item=''){
  const p=spot(key);assert(p,g.S.id+'/'+key);
  assert(g.hits(p.mx,p.my).some(q=>q.id===key),key+' unreachable');
  g.act(p,item);
  if(answer!==undefined){assert(g.U.choices,key);g.decision(answer);}
  g.paint();
 }
 function again(){const raw=g.save();load(raw);g.paint();}

 // 1 · Fionn's question in the shelter, with and without the hiding place.
 for(const known of [false,true]){
  begin('i_riparo');g.S.flags.i_fuga=true;
  if(known)g.S.flags.i_nascosto=true;else delete g.S.flags.i_nascosto;
  tap('fionn');const title=g.U.choices.title;
  assert(!title.includes('>'));
  assert(lang==='it'||g.translations.en[title],'untranslated '+title);
  assert(shown().includes(g.tr(title)));
  const old=JSON.parse(g.save());
  if(!known)old.resume.choice.title='fionn>'+title;
  load(old);assert.equal(g.U.choices?.title,title,'open question lost');
  g.decision(1);assert(g.f('i_varco'));
 }

 // 2 · The box moves under the faces only while a full page is on show.
 function box(){const c=g.commands.filter(c=>c[0]==='box'&&c[6]==='#071623eb');assert.equal(c.length,1);return c[0];}
 function speech(plate){
  g.paint();
  for(const key of ['isola74sbarco','isola74presa','arvid'])
   assert.equal(img(key).length,Number(key===plate),g.S.id+' '+g.U.talk.index+' '+key);
  if(plate)assert(box()[2]>700,plate+' covered');else assert.equal(box()[2],33);
  assert(!g.book.bottomDialogue.includes('tempesta'));
 }
 begin('tempesta',true);
 for(let i=0;g.U.talk;i++){speech(i<2?'isola74sbarco':'');again();speech(i<2?'isola74sbarco':'');g.advance(false);}
 tap('inseguitori',0);drain();tap('rocce',undefined,'esca');
 for(let i=0;g.S.id==='tempesta';i++){speech(i===4?'isola74presa':'');g.advance(false);}
 drain();tap('istante');assert.equal(g.S.id,'i_silenzio');
 // The close-up fills the page down to the last row.
 g.paint();const hand=img('arvid').pop();assert(hand[3]<=0&&hand[3]+hand[5]>=1000,'strip at the bottom');
 drain();tap('fibbia',1);drain();assert.equal(g.S.id,'tempesta');
 tap('cima');drain();tap('barca');drain();tap('sigurd');g.decision(1);
 let farewell=0;
 while(g.U.talk){if(g.sceneCue()==='spallaIsola'){speech('arvid');farewell++;}g.advance(false);}
 assert(farewell>1);

 // 3 · The crossing in the storm, and everybody on the planks.
 for(const id of ['i_mare','v6parete']){
  begin(id);
  assert.equal(img('scogli').length,1);assert.equal(img('ponte').length,0);
  const people=g.places().filter(p=>p.actor);assert.equal(people.length,id==='i_mare'?4:3);
  for(const p of people)assert(p.foot>=843,id+' '+p.actor+' on the bench');
  assert(g.S.y>=843);
  const old=JSON.parse(g.save());old.x=719;old.y=809;load(old);
  assert(g.S.y>=843,'7.4 position');assert.equal(g.S.id,id);
 }
 // From the helm to the bow, every approach ends on the planks.
 for(const id of ['v6capo','v6bianco','v6parete','v6ritorno','i_imbarco','i_mare']){
  begin(id);const start=g.save();
  for(const key of g.places().filter(p=>!p.seaPath).map(p=>p.id)){
   load(start);g.go(spot(key));
   while(g.U.walk)g.tick(g.T+40);
   const others=g.places().filter(p=>p.actor).map(p=>Math.abs(p.mx-g.S.x));
   assert(g.S.x>=330&&g.S.x<=1105&&g.S.y>=843&&Math.min(...others)>140,id+'/'+key+' '+g.S.x);
  }
  load(start);g.depart(1300,900);while(g.U.walk)g.tick(g.T+40);assert(g.S.x<=1105);
 }
 begin('i_mare');
 const rocks=spot('cala');assert(rocks.mx>1200&&rocks.my>400,'the inlet lies to starboard');
 assert(!g.places().some(p=>p.actor&&overlap(p,rocks)));
 g.go(rocks);assert(!g.U.walk);drain();assert.equal(g.S.id,'i_cala');

 // 4 · Nobody is met twice while Einar walks through the House.
 let visits=0,met=new Set();
 for(const [id,home] of Object.entries(g.entrances6)){
  if(id==='sbarco')continue;
  begin(id);
  const cast=g.places().filter(p=>p.actor).map(p=>p.actor),start=g.save();
  const queue=[[home,[]]],seen=new Set([home]);
  for(const [room,route] of queue){
   if(route.length){
    load(start);for(const k of route){g.visit6(k);drain();}
    assert.equal(g.here6(),room);visits++;
    const before=JSON.stringify(g.S);
    for(const p of g.places())if(p.actor){assert(!cast.includes(p.actor),id+': '+p.actor+' also in '+room);met.add(p.actor);}
    assert.equal(JSON.stringify(g.S),before,'reading the cast changed the game');
    g.paint();
   }else load(start);
   for(const next of g.pathsFrom6(room))if(!seen.has(next)){seen.add(next);queue.push([next,route.concat(next)]);}
  }
 }
 assert(visits>200);
 for(const who of ['sigurd','leif','torsten','lifolf','runa'])assert(met.has(who),who+' never met');

 // 6 · The lamp stands on its ledge. Nobody hides it or the nine marks.
 begin('camera');
 const people=g.places().filter(p=>p.actor),lamp=spot('lume');
 const marks={x:541,y:495,w:534,h:55};
 assert(lamp);for(const p of people){assert(!overlap(p,lamp),p.actor+' over the lamp');assert(!overlap(p,marks),p.actor+' over the marks');}
 tap('lume');drain();
 for(const key of ['luce0','luce1','luce2'])g.act(spot(key),'lume');
 drain();
 assert(!overlap(spot('tagli'),spot('yrsa')));tap('tagli',1);drain();assert(g.f('nove'));

 // 7 · One parcel. On the sill first, then in the bag.
 function parcel(where){
  g.paint();
  assert.equal(icons('lana').length,Number(where==='sill'));
  assert.equal(g.has('fardello'),where==='bag');
  assert.equal(!!spot('davanzale'),where==='sill');
 }
 for(const key of ['sigurd','cofano','davanzale']){
  begin('notte17');parcel('sill');again();parcel('sill');
  tap('porta');drain();assert.equal(g.S.id,'notte17');
  tap(key);drain();parcel('bag');again();parcel('bag');
  tap('porta');assert.equal(g.S.id,'patto');assert(g.has('fardello')&&g.has('sasso'));
 }
 begin('notte17');
 for(const shape of ['bag','floor','selected']){
  const old=JSON.parse(g.save());
  if(shape==='floor')old.loose=[{key:'fardello',x:700,y:860}];
  else{old.bag=['sasso','fardello'];old.newItems=['fardello'];}
  if(shape==='selected')old.resume={scene:'notte17',selected:'fardello',distance:0};
  load(old);parcel('sill');assert(!g.U.selected);assert(!g.onGround('fardello'));
  tap('sigurd');drain();parcel('bag');begin('notte17');
 }

 // 8 · Leif's boat is repaired in the yard, with rivets.
 begin('v8scafo');
 assert.equal(img('porto').length,1);assert.equal(img('ponte').length,0);
 assert.equal(g.commands.filter(c=>c[0]==='poly'&&c[2]==='#a39476').length,0,'slotted screw');
 console.log('PASS',lang,'question, three plates, crossing,',visits,'visits without doubles, lamp, parcel and yard');
}
