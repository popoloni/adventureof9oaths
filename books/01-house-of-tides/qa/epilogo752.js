// The report and the walk to the quay, from the actual review checkpoint.
// Exercises all eight final drafts, the failed supposition and both languages.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const game=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});game.runInContext(g);g.boot('');
 function resume(raw=g.save()){
  assert(g.boot(raw),g.loadIssue);g.play();g.paint();
 }
 function tap(key){
  const q=g.places().find(p=>p.id===key);
  assert(q,key);g.act(q,'');g.paint();
 }
 function art(id,sx){
  return g.commands.filter(c=>c[0]==='img'&&c[1]===id&&(sx===undefined||c[6]===sx));
 }
 const writing=()=>art('tools',914).length;
 const packet=()=>art('tools',314).length;
 const folded=()=>g.S.bag.filter(k=>k==='rapporto').length;
 function hold(){
  for(let i=0;i<11;i++)g.tick(g.T+90);
  g.paint();
 }
 function choose(index){
  tap('pergamena');assert(g.U.choices);resume();
  assert(g.U.choices);g.decision(index);g.paint();
 }
 const start=g.reviewStart73('scrivano');start.lang=lang;
 resume(JSON.stringify(start));
 assert(art('mare74Segni',1027).length&&!folded());
 g.advance(false);g.advance(false);hold();assert(writing());
 assert(art('mare74Pose',589).length);resume();assert(writing());
 g.advance(false);g.advance(false);g.advance(false);hold();
 assert(g.commands.some(c=>c[0]==='txt'&&c[1]===(lang==='it'?'ancora':'still')));
 assert(g.hits(749,447).some(p=>p.id==='pergamena'));g.advance(false);
 const before=g.save();
 for(let i=0;i<8;i++){
  resume(before);g.S.still6=!!(i&2);
  tap('lettera');g.advance(true);
  assert(!g.has('lettera')&&!folded());
  choose(i&1);hold();assert(writing()&&!folded());
  assert.equal(!!g.f('p19Esposto'),!(i&1));g.advance(true);
  choose(1);g.advance(true);assert(!g.f('p19Metallo')&&!folded());
  choose(i&2);hold();assert(writing()&&!folded());
  assert.equal(!!g.f('p19Omette'),!!(i&2));g.advance(true);
  choose((i>>2)&1);hold();assert(writing()&&!folded());
  assert.equal(!!g.f('p19Forza'),!(i&4));
  const pending=g.save();g.advance(true);assert.equal(folded(),1);assert(g.f('cancella'));
  resume(pending);assert(!folded());
  while(g.U.talk.index<g.U.talk.lines.length-1)g.advance(false);
  hold();assert(!folded()&&!writing()&&packet()===1);
  resume();assert(!folded()&&packet()===1);
  g.advance(false);resume();assert.equal(folded(),1);assert(g.f('cancella'));
  assert(!g.places().some(p=>p.id==='pergamena'));
  g.panel('bag');g.paint();assert.equal(packet(),1);g.back();
  tap('lettera');g.advance(true);assert(g.has('lettera'));
  g.panel('bag');g.paint();assert(!packet());assert(art('oggetti',8).some(c=>c[7]===769));g.back();
  tap('porta');
  for(let j=0;j<7;j++){
    assert.equal(g.U.talk.index,j);resume();
    assert(art('salitacasa').length&&!art('archivio').length);
    assert(art('act1',g.players.fionn.still[1]).length&&art('act1',g.players.aila.still[1]).length);
    g.advance(false);
  }
  g.paint();assert.equal(g.S.id,'occidente');assert.equal(art('merchants74').length,2);
  assert(g.has('lettera')&&folded()===1);
 }
 console.log('PASS',lang,'8 report variants, fold, skip, saves, both dispatches and 7 lines with Aila');
}
