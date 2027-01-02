// I · Replay the optional Beta 8 routes against the same bundle as the iPad.
// The canonical 281 actions remain in rotta.json and touch.js.
'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
 assert.equal(g.book.revision,'8.0.2');
 let time=0,loads=0,touches=0;
 const draw=()=>g.frame(time+=80);
 const spot=id=>g.places().find(p=>p.id===id);
 const record=id=>assert(g.caseEntry(id),'missing record '+id);
 const shown=()=>g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
 function drain(){
  const lines=[];
  while(g.U.talk||g.S.leaf801){
   if(g.S.leaf801){solveLeaf801(g);continue;}
   for(const [,s] of g.U.talk.lines){
    if(lang==='en'&&/\p{L}{3}/u.test(s))assert(g.translations.en[s],'missing translation '+s);
    lines.push(g.tr(s));
   }
   g.advance(true);
  }
  draw();return lines.join(' ');
 }
 function load(raw){
  assert(g.boot(raw),g.loadIssue);g.play();time=0;g.frame(time=900);
 }
 function start(id){
  const q=g.reviewStart73(id);q.lang=lang;
  load(JSON.stringify(q));drain();assert.equal(g.S.id,id);
 }
 function reload(){
  const id=g.S.id,room=g.S.room,bag=JSON.stringify(g.S.bag),flags=JSON.stringify(g.S.flags);
  load(g.save());assert.equal(g.S.id,id);assert.equal(g.S.room,room);
  assert.equal(JSON.stringify(g.S.bag),bag);assert.equal(JSON.stringify(g.S.flags),flags);
  loads++;drain();
 }
 function tap(x,y){
  g.event('down',1,x,y,time+=40);g.event('up',1,x,y,time+=60);draw();
  for(let i=0;i<80&&(g.U.walk||g.U.reach);i++)draw();
  assert(!g.U.walk&&!g.U.reach);touches++;
 }
 function button(key){
  draw();const b=g.targets.find(p=>p.id===key);assert(b,g.S.id+' '+key);
  const x=b.x+b.w/2,y=b.y+b.h/2;assert.equal(g.at(x,y),key);tap(x,y);
 }
 function act(key,answer,item=''){
  const p=spot(key);assert(p,g.S.id+'/'+g.S.room+' missing '+key);
  if(/^(soglia8_|sentiero8_|ribattino8_|nodo8|spiraglio8|prua8|fenditura8)/.test(key)){
   assert.equal(g.hits(p.mx,p.my).map(x=>x.id).join('/'),key);
   tap(p.mx,p.my);
  }else g.act(p,item);
  if(answer!==undefined){assert(g.U.choices,'expected question '+key);g.decision(answer);}
  assert(!g.U.choices,key);return drain();
 }
 function pair(a,b,expected){
  record(a);record(b);g.caseOpen(a);draw();button('pair6:pin');
  const page=Math.floor(g.caseRecords().findIndex(r=>r.key===b)/4)*4;
  while(g.U.compare6<page)button('pair6:next');
  while(g.U.compare6>page)button('pair6:prev');
  button('pair6:'+b);
  assert.match(shown(),expected);reload();assert.equal(g.f('pair6_einar').join('/'),a+'/'+b);
 }
 function five(){
  button('book');button('pair6:open');button('pair6:five');
  const words=shown();button('back');if(g.U.panel)button('back');return words;
 }

 // The painted approach, hall, yard and dormitory are the same before
 // and after dinner. The sole chest remains in the bag until placed.
 start('sbarco');act('runa');act('cassa6');
 for(const k of ['salita','cortile','sala','cortile','ala']){
  act('soglia8_'+k);assert.equal(g.here6(),k);reload();
  assert.equal(g.S.bag.filter(x=>x==='cassa6').length,1);
 }
 act('lettoOvest',undefined,'cassa6');assert(!g.has('cassa6'));act('vai_sala');act('runa',0);
 assert.equal(g.S.id,'cena6');act('haldor');act('soglia8_cortile');act('soglia8_ala');reload();
 assert(!spot('sigurd'));act('soglia8_corridoio');act('soglia8_ala');act('vai_sala');
 assert(g.f('cenno6')&&spot('sigurd'));act('sigurd');assert.equal(g.S.id,'vela');

 // Look before shielding the lamp, or recover the observation outside,
 // including on a later return from the archive.
 start('arco');act('spiraglio8');assert(!g.f('luce'));act('lampada');act('spiraglio8');
 record('sogliaBuia8');assert.notEqual(act('lampada'),act('spiraglio8'));reload();
 start('esterno4');act('spiraglio8');record('sogliaBuia8');assert(!g.f('fuori6'));
 start('domanda');button('casa6');button('viaggio6:corridoio');drain();act('spiraglio8');
 record('sogliaBuia8');reload();pair('sogliaBuia8','segno6',lang==='it'?/lucerna/:/lamp/);

 // Both outbound routes and an unassisted return. Observing the gap
 // must never advance the turn or change the boat's position.
 for(const path of ['spiaggia','cornice','direct']){
  start('v6baia');const leg=path==='direct'?'spiaggia':path;
  act(leg);act('pietra');act('segna');act(leg);act('approdo');act('riparti');reload();
  if(path!=='direct'){
   act('prua8');assert.match(act('fenditura8'),path==='cornice'?/cornice|ledge/:/spiaggia|beach/);
   assert(!g.f('v6Phase'));record('v6Sight8');
  }
  act('ordini',0);reload();
  if(path!=='direct')assert.match(act('fenditura8'),/coincidono|line up|align|together|meet|directly|one above|in line/i);
  act('ordini',1);assert.equal(g.S.id,'v6porto');
 }

 // Conversations work in both orders. The hinge in Leif's reasoning
 // is the removal of the rotten plank, never a tap on a rivet alone.
 for(const first of [true,false]){
  start('v7panche');if(first)act('panche');act('seggio');act('stalle');act('fionn');act('sala');
  if(!first){act('panche');act('panche');}
  pair('v7Panche8','v7Stalle8',lang==='it'?/panche/:/benches/);
 }
 start('v8scafo');
 for(const key of ['ribattino8_1_0','ribattino8_2_1']){
  assert.doesNotMatch(act(key),/curva|curve/);assert(!g.f('p8asse')&&!g.caseEntry('p8asse'));
 }
 reload();act('asse1',undefined,'sasso');assert.match(act('asse1',0),/curva|curve/);
 pair('p8asse','ribattini8',lang==='it'?/ribattini/:/riveted/);

 // One departure, the wind carried to the deck and no reset at the nets.
 start('partenza');act('fionn',2);act('fionn');act('fionn');act('via_i_costa');
 act('yrsa');act('vento');reload();act('via_i_rimessa');act('pezza');reload();
 act('via_i_reti');act('aila');act('aila');act('pietra');g.combine('pezza','pietra');drain();reload();
 act('via_i_rimessa');act('leif',1);reload();act('via_i_reti');reload();
 const departure=act('barca');assert.doesNotMatch(departure,/torniamo tutti|all turn back|all go back/i);
 assert.match(act('aila'),/verso est|east/);act('prua');assert(g.f('i_cinque'));assert.equal(g.S.id,'isola');

 // From high and low ground, go by the landscape instead of Aila's map.
 start('i_conca');act('sentiero8_i_riparo');act('via_i_gradoni');act('solco');
 act('sentiero8_i_soglia');act('fibra');reload();pair('i_fibra','i_solco',/gradoni|steps/);
 start('i_conca');act('via_i_muro');assert.match(act('nicchia'),lang==='it'?/filo azzurro/:/blue thread/);
 act('sentiero8_i_soglia');act('via_i_cappella');act('sentiero8_i_soglia');reload();assert(g.has('filo'));
 act('via_i_muro');assert(!spot('nicchia'));

 // No early release of the mooring and no detours during the attack.
 start('i_cala');act('nodo8');assert(!g.f('i_cima'));reload();
 act('corrente');act('guarda');act('via_i_cala');assert.match(act('nodo8'),/canale|channel/);
 pair('i_corrente','i_nodo8',/poppa|stern/);
 act('scogli');act('guarda');act('via_i_cala');act('scafo');
 assert.equal(g.S.id,'tempesta');assert(g.f('i_parata'));assert(!spot('nodo8')&&!spot('via_i_canale'));

 // Find Sigurd from the remembered road or on Yrsa's word. The grief
 // sequence stays together. The same applies once the pact starts.
 start('cortile14');act('yrsa');button('casa6');button('viaggio6:stalle');drain();reload();
 act('sigurd');assert.equal(g.S.id,'lutto');act('muro');reload();assert(!g.targets.some(t=>t.id==='casa6'));
 start('cortile14');act('stalle');assert.equal(g.S.id,'lutto');
 start('deposizioni15');act('ys7',1);act('fn7',0);act('ai7',2);
 pair('v7ys7','v7fn7',/pugno|fist/);pair('v7ai7','v7fn7',/polso|wrist/);
 for(const variant of [true,false]){
  start('notte17');g.S.flags.v10Respect=variant;g.S.flags.v9Gap=variant;
  const before=five();assert.doesNotMatch(before,/\b(dado|die|spilla|brooch|moneta|coin|carbone|charcoal)\b/i);
  assert.match(before,/filo azzurro|blue thread/);act('cofano');act('porta');
  act('nota7',1);act('aila',1);assert(!g.targets.some(t=>t.id==='casa6'));
  act('fionn');act('yrsa',variant?1:0);act('aila');act('sigurd',0);reload();
  const during=five();assert.match(during,variant?/controllare|inspect/:/pollice|thumb/);
  assert.match(during,variant?/spazio bianco|blank/:/incendio|fire/);assert.match(during,/moneta|coin/);
  assert.doesNotMatch(during,/sasso|stone/);act('coperta',undefined,'sasso');assert(g.f('pegno'));
  assert.match(five(),/sasso|stone/);
 }
 // Aila can remeasure in an old save without unlocking the cord puzzle.
 start('fuori');delete g.S.flags.misura6;g.S.inquiry.records=g.S.inquiry.records.filter(r=>r.key!=='misura6');
 act('aila');record('misura6');assert(!g.f('esterno'));reload();
 assert.match(act('aila'),/quattordici|fourteen/);act('otryg');act('ovest',undefined,'corda');
 act('porta');act('arco',0,'misura');pair('misura6','spessore',/Tre passi|Three paces/);
 start('scrivano');button('book');button('pair6:open');
 assert(!g.targets.some(t=>t.id==='pair6:five'));assert(!g.caseEntry('i_leif'));
 console.log('PASS',lang,'I · 8.8.1–8.8.10,',loads,'restores,',touches,'touches, both pact branches');
}
