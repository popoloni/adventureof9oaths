#!/usr/bin/env node
// Chapter 2 of The Last Roman. Use the actual illustrated coordinates,
// from the kitchen yard to the body, buckle, horse and finally the cloak.
// Run after building volume II. An extracted dist folder is also accepted.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
const res=path.join(root,'UltimoRomano.swiftpm','Resources');
const game=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const needle='itemc02s2';
let runs=0,touches=0,loads=0;
for(const lang of ['it','en'])for(const assist of ['adventure','classic','story'])for(const reverse of [false,true]){
  let auto='';
  const g=vm.createContext({persist(s){auto=s;return true;}});
  game.runInContext(g);
  g.boot('');g.S.lang=lang;g.S.assist=assist;g.play();g.enter('c02');g.tick(400);
  function draw(){
    g.paint();
    return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function tap(x,y){
    g.event('down',1,x,y,g.T+44);g.event('up',1,x,y,g.T+42);touches++;
  }
  function center(id){
    draw();const b=g.targets.find(q=>q.id===id);
    assert(b,'No '+id+' in '+g.targets.map(q=>q.id));
    const xy=[b.x+b.w/2,b.y+b.h/2];
    assert.equal(g.at(...xy),id);return xy;
  }
  function button(id){tap(...center(id));}
  function speak(){while(g.U.talk&&g.S.id==='c02')button('next');}
  function finish(){
    for(let i=0;i<100&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
    assert(!g.U.walk&&!g.U.reach&&!g.U.choices,'Blocked interaction');
  }
  function reload(){
    const saved=auto;
    assert(g.boot(saved),g.loadIssue);g.play();
    assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function step(n){
    const a=g.currentStep();
    assert.equal(a.flag,'c02s'+n);
    assert.equal(g.task()[1],a.goal);
    assert.equal(g.advice(3),g.tr(a.hint));
    assert(g.wrap(g.advice(3),57).length<=3);
    if(lang==='en')assert(g.translations.en[a.hint]&&g.translations.en[a.goal]);
  }
  function target(x,y,id){
    draw();assert(!g.at(x,y),'UI covering '+id);
    assert.deepEqual(Array.from(g.hits(x,y),q=>q.id),[id]);
  }
  function use(x,y,id){target(x,y,id);tap(x,y);finish();}
  function room(withNeedle){
    draw();
    const crop=(sheet,x,y)=>g.commands.some(c=>c[0]==='img'&&c[1]===sheet&&c[6]===x&&c[7]===y);
    assert(g.commands.some(c=>c[0]==='img'&&c[1]==='stanza'));
    assert(!g.commands.some(c=>c[0]==='img'&&c[1]==='focolare'));
    assert(crop('oggetti',372,740),'Missing blue stitches');
    assert.equal(crop('tools',1254,775),withNeedle);
  }
  function visit(withNeedle){
    const flags=JSON.stringify(g.S.flags),bag=JSON.stringify(g.S.bag);
    button('explore6');assert.equal(g.S.explore6.paths.casa.at,4);
    if(g.S.explore6.paths.casa.map)button('x6map');
    room(withNeedle);assert.equal(g.at(1335,500),'x6find');
    tap(1335,500);
    assert.match(g.U.explore6.say,lang==='it'?/Alla storia/:/Story/);
    reload();room(withNeedle);button('x6map');button('x6exit');
    assert(!g.U.panel);assert.equal(JSON.stringify(g.S.flags),flags);
    assert.equal(JSON.stringify(g.S.bag),bag);
  }
  function trial(id){button('t6:'+id);}
  function locked(){
    draw();assert(!g.targets.some(q=>q.id==='t6:ok'));
    assert(!g.f('c02s0'));
  }
  function scene(sheet){
    const text=draw();
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===sheet),sheet+' missing at '+text);
    return text;
  }
  for(const [i,sheet] of ['archivio','archivio','arrivo743','caduta743','scena6_0','scena6_0','consegna_i745','cortile'].entries()){
    assert.equal(g.U.talk.index,i);
    if(reverse)reload();
    scene(sheet);
    assert.equal(!!g.S.album6?.includes(0),i>=4);
    button('next');
  }
  step(0);scene('cortile');
  for(const id of ['c02s2','c02s3','c02s5'])assert(!g.places().some(q=>q.id===id));
  for(const [x,y] of [[1210,515],[1265,570],[1320,631]])target(x,y,'c02s0');
  if(reverse){
    button('explore6');assert.equal(g.S.explore6.paths.casa.at,1);
    if(lang==='en'){
      button('x6to:4');scene('morto743');
      assert.equal(g.at(1194,506),'x6find');
      assert(!g.commands.some(c=>c[0]==='img'&&c[1]==='stanza'));
    }
    button('x6messo');assert(!g.f('c02s0'));finish();
  }else use(1265,570,'c02s0');
  assert.equal(g.U.panel,'trial6');locked();
  assert.doesNotMatch(scene('morto743'),/Haldor|Rivedo|remember|lettera/);
  const body=[594,450],buckle=[1190,500];
  tap(...(reverse?buckle:body));locked();reload();
  assert.equal(g.S.trials6.c02s0.seen,reverse?2:1);
  tap(171,384);assert(!g.U.panel);assert(!g.f('c02s0'));
  use(1265,570,'c02s0');scene('morto743');
  tap(...(reverse?body:buckle));reload();
  assert.match(draw(),lang==='it'?/mattino/:/morning/);
  trial('ok');assert.equal(g.S.trials6.c02s0.choice,reverse?1:0);
  assert.match(scene('indizi743'),lang==='it'?/Eco della fibbia/:/Buckle Echo/);
  assert.equal(g.commands.filter(q=>q[0]==='img'&&q[1]==='indizi743').length,3);
  trial('p1');trial('p2');locked();trial('p0');scene('guanto_i745');reload();trial('ok');
  assert.match(scene('stalla743'),lang==='it'?/ferri/:/horseshoes/);
  trial('left');locked();tap(1040,560);scene('redini_i745');reload();trial('right');locked();
  assert.match(draw(),lang==='it'?/morde/:/bites/);reload();
  tap(1290,475);reload();
  scene('muso_i745');assert.match(scene('zoccolo_i745'),lang==='it'?/consumato/:/worn thin/);
  assert(g.commands.some(q=>q[0]==='img'&&q[1]==='zoccolo_i745'&&q[6]===150&&q[7]===0));
  if(reverse)tap(198,466);else tap(1199,930);
  scene('cera_i745');reload();speak();step(1);
  assert(g.S.explore6.paths.casa.solved);
  assert.equal(g.S.explore6.paths.casa.at,4);
  assert.match(g.fieldNotes6()[0].body,lang==='it'?/viaggio lungo/:/long journey/);
  room(true);
  for(const [x,y] of [[1271,479],[1335,500],[1404,545]])target(x,y,'c02s3');
  target(272,493,'c02s5');
  for(const [x,y] of [[901,478],[934,479],[918,516],[929,553]])
    assert(!g.hits(x,y).some(q=>q.id==='c02s0'),'Cloth opened the investigation');
  if(reverse){use(870,744,'c02s2');step(1);assert(!g.has(needle));}
  use(410,586,'runa');speak();step(2);
  use(870,744,'c02s2');speak();step(3);
  assert(g.has(needle));room(false);reload();
  if(reverse)visit(false);
  use(1335,500,'c02s3');
  assert.match(draw(),lang==='it'?/ago nella borsa/:/needle in my bag/);
  speak();step(3);assert(g.has(needle));
  if(reverse)button('bag');
  else{
    button('explore6');if(g.S.explore6.paths.casa.map)button('x6map');
    button('x6bag74');assert.equal(g.U.panel,'bag');assert(!g.S.explore6.active);
  }
  if(reverse){
    const [x,y]=center('item:'+needle);
    g.event('down',1,x,y,g.T+40);g.event('move',1,1335,500,g.T+60);
    g.event('up',1,1335,500,g.T+34);touches++;
  }else{
    button('item:'+needle);assert.equal(g.U.selected,needle);
    button('explore6');assert.equal(g.U.selected,needle);
    reload();button('x6exit');assert.equal(g.U.selected,needle);
    tap(1335,500);
  }
  finish();assert(!g.has(needle));scene('orlo_i745');reload();speak();step(4);
  draw();assert(g.commands.some(c=>c[0]==='img'&&c[1]==='tools'&&c[6]===62&&c[7]===107));
  use(1110,645,'aila');scene('lettura_i745');
  for(let i=0;i<5;i++)button('next');
  scene('copie_i745');reload();speak();step(5);
  use(reverse?272:187,reverse?493:439,'c02s5');scene('copia_i745');speak();
  assert.equal(g.S.id,'c03');
  // The next visit is the sealed arch by the chapel. Neither the hem,
  // the needle nor the investigation button may survive the transition.
  while(g.U.talk)button('next');
  button('explore6');
  if(g.S.explore6.paths.casa.map)button('x6map');
  assert.equal(g.S.explore6.paths.casa.at,3);scene('rimessa744');
  button('x6to:4');reload();scene('stanza');
  assert.equal(g.at(706,414),'x6find');
  assert.notEqual(g.at(1335,500),'x6find');
  assert(!g.targets.some(q=>q.id==='x6messo'));
  assert(!g.commands.some(c=>c[0]==='img'&&(
    ['focolare','morto743'].includes(c[1])||
    c[1]==='oggetti'&&c[6]===372&&c[7]===740||
    c[1]==='tools'&&c[6]===1254&&c[7]===775)));
  tap(706,414);
  assert.match(g.U.explore6.say,lang==='it'?/vecchio arco/:/old arch/);
  button('x6exit');assert(!g.f('c03s0'));
  runs++;
}
console.log('PASS II · Stanza del messo',runs,'routes,',touches,'touches,',loads,'resumes');
