// Alternate walks and regressions for volumes V–VII. Use the same shipped
// chapter checkpoints as the review menu. All movement goes through world
// controls. No story flags, clues, objects or puzzle answers are injected.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),solve=require('./puzzle-route');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
function run(book){
  const dir=path.join(root,book+'.swiftpm','Resources');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'),g);
  g.boot('');g.play();
  const volume=g.book.volume,w=g.world8,here=()=>w.current(),extra=()=>w.extra();
  let walks=0,loads=0,visits=new Set();
  function draw(){
    g.paint();
    for(const p of g.commands)if(p[0]==='img')
      assert(fs.existsSync(path.join(dir,p[1]+'.webp'))||fs.existsSync(path.join(dir,p[1]+'.png')),'Missing '+p[1]);
  }
  function read(){
    for(let i=0;g.U.talk;i++){assert(i<32,'Speech loop');g.advance(true);require('./solve801').unit(g);}
    draw();
  }
  function start(c){
    const id='c'+String(c).padStart(2,'0');
    assert(g.boot(JSON.stringify(g.reviewStart73(id))),id+' '+g.loadIssue);g.play();read();
    assert.equal(g.S.id,id);
  }
  function load(){
    const a=here()?.d.at,current=g.currentStep().flag;
    assert(g.boot(g.save()),current+' '+g.loadIssue);
    g.play();draw();
    assert.equal(g.currentStep().flag,current);assert.equal(here()?.d.at,a);loads++;
  }
  function button(id){
    draw();
    const t=g.targets.find(p=>p.id===id);
    assert(t,g.S.id+' '+id+' missing from '+g.targets.map(p=>p.id));
    g.click(id,t.x+t.w/2,t.y+t.h/2);
    for(let i=0;g.U.walk||g.U.reach;i++){assert(i<100,'Walk loop');g.tick(g.T+100);}
    draw();
  }
  function go(to){
    const r=here(),p=w.route(r,to,false);
    assert(p,'No path '+g.S.id+' '+r.d.at+' to '+to);
    for(const n of p.slice(1)){
      button('w8:go:'+n);walks++;
      assert.equal(here().d.at,n,g.S.id+' '+r.a.id+' '+n);
      if(g.U.finding8)button('w8:done');
    }
    visits.add(r.a.id+'.'+to);
  }
  function see(i){
    go(i);button('w8:see:'+i);
    const text=g.U.finding8.text;assert(text?.length);button('w8:done');
    return text;
  }
  function action(solveNow=true){
    if(here()?.away)go(here().home);
    const step=g.currentStep();
    if(step.pair)g.combine(...step.pair);
    else g.performStep(step,step.need||'');
    draw();
    if(!solveNow)return;
    solve(g,button);
    if(g.U.choices)button('pick:'+step.right);
    assert(g.f(step.flag),step.flag);read();
  }
  function until(flag){
    for(let i=0;g.currentStep().flag!==flag;i++){assert(i<10,'Missed '+flag);action();}
  }
  // Check all reachable initial positions at every chapter, not only the
  // next mandatory object. Visiting does not complete a story action.
  for(let c=0;c<20;c++){
    start(c);
    const r=here();if(!r)continue;
    const before=g.currentStep().flag;
    for(let i=0;i<r.a.sites.length;i++){
      if(!w.route(here(),i,false))continue;
      go(i);
      if(g.targets.some(t=>t.id==='w8:see:'+i))see(i);
      button('w8:map');button('w8:close');
      assert(w.route(here(),here().home,false),'No return from '+g.S.id+' '+i);
    }
    go(here().home);load();assert.equal(g.currentStep().flag,before);
  }
  if(volume===5){
    start(1);assert(!/febbre/.test(see(6)));
    start(2);see(2);assert.match(see(1),/quattro giorni/);
    for(const path of [[4,2,0],[0,2,4]]){
      start(4);path.forEach(see);assert.equal(extra().arni,8);assert.equal(extra().thorstein,12);
      assert(!/fresche/.test(see(5)));until('c04s4');load();action();assert.match(see(5),/fresche/);
    }
    start(5);until('c05s3');assert.equal(here().home,4);assert.match(see(4),/prezzo/);
    start(9);until('c09s2');assert(!here());
    for(const via of [6,8]){start(13);assert.match(see(via),/febbre/);assert.match(see(7),/guaritore/);}
    start(15);until('c15s5');assert(!w.route(here(),1,false));go(3);go(4);
    start(16);until('c16s4');assert(!here());
    start(18);see(1);see(5);assert.match(see(4),/ventotto/i);load();action();assert.match(see(5),/ventisei/i);
    for(const path of [[2,0],[0,2]]){start(19);path.forEach(see);load();assert.equal(extra().bow,5);assert.equal(extra().stern,8);}
  }
  if(volume===6){
    start(2);go(1);go(4);go(3);go(0);
    start(3);go(1);action();assert(!here());action();load();assert(!here());action();assert.match(see(1),/scoperta/);
    start(4);go(5);assert(extra().outside);load();until('c04s4');assert.match(see(4),/saldo/);
    action();until('c06s0');until('c06s2');assert.equal(here().home,1);action();assert(!here());
    start(6);assert.match(see(4),/saldo/);until('c06s2');assert.equal(here().home,2);action();assert(!here());
    start(8);for(const [i,n] of [[7,47],[4,79],[6,132]])assert(see(i).includes(String(n)));
    until('c08s3');action(false);assert.equal(g.S.trials6.c08s3.seen&7,7);load();
    start(9);assert(!w.route(here(),3,false));until('c09s4');assert.match(see(2),/respiro/);go(0);go(3);action();assert(!g.S.trials6.c09s4);
    start(11);assert.deepEqual([...w.route(here(),4,false)],[1,0,4]);
    for(const path of [[1,3],[3,1]]){start(13);see(path[0]);assert.match(see(path[1]),/Una voce/);}
    start(17);see(4);until('c17s4');action(false);assert(extra().bucket);load();assert.equal(g.objectPoint(g.currentStep())[0],895);action();
    start(18);assert(w.neighbours(here(),4).find(q=>q.to===5).why);assert(w.route(here(),5,false).includes(2));go(5);
  }
  if(volume===7){
    start(7);assert(!/ritaglio/.test(see(1)));
    start(9);action();see(2);see(4);action(false);assert.equal(g.S.trials6.c09s1.seen&6,6);load();
    start(10);action();assert.equal(here().home,3);until('c10s4');assert(!here());
    start(11);until('c11s4');action();assert(!g.S.trials6.c11s4);assert(!w.route(here(),5,false));go(7);action();
    assert.equal(g.S.id,'c12');assert.equal(here().a.passengerCount(),60);load();
    action();action(false);
    for(const name of ['line','second','unload','pair'])button('t6:'+name);
    assert.equal(here().a.passengerCount(),62);load();
    button('t6:pair');assert.equal(here().a.passengerCount(),64);button('t6:ok');
    button('pick:'+g.currentStep().right);read();assert.match(see(7),/64/);
    until('c12s3');go(8);load();action();assert(!here());
    start(13);action();assert(!w.route(here(),0,false));action();go(0);action();go(3);go(4);load();action();go(5);action(false);
    button('t6:out');button('t6:bar');button('t6:back');assert(!here());load();assert(!here());
    for(const path of [[2,4],[4,2]]){start(14);path.forEach(see);assert.match(see(5),/undici/);assert.equal(extra().crates,9);assert.equal(extra().list,11);}
    until('c14s5');assert(!here());assert(!g.places().some(q=>q.actor==='lucius'));
    for(let c=15;c<=19;c++){start(c);assert(!here());}
  }
  assert.equal(visits.size,volume===7?30:27);
  console.log('Volume',volume,visits.size,'positions,',walks,'crossings,',loads,'reloads');
}
['CoroneDelMareFreddo','MartireDelleIsole','UltimoGiuramento'].forEach(run);
