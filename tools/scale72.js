#!/usr/bin/env node
// Run after tools/build.py all. Check the same game sources used by iPad.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..','dist'),volumes=new Set();
let archives=0,approaches=0,rooms=0;
function start(g,id){
  g.boot('');g.U.mode='play';g.S.guida=false;g.enter(id);
  g.U.talk=g.S.talk=null;g.U.entered=-2000;g.paint();
}
function reload(g){
  const before=g.save();
  assert(g.boot(before),'invalid save');
  g.play();g.paint();
}
function checkDesk(g){
  const desc=g.book.volume+'/'+g.S.id;
  // The saved room name is shared. In Book II each painting has a
  // different desk. Use the register, tablets, seals, inventory, buckle
  // and supply list rather than the House's old central drawing.
  const desks={
    c11:['archivio744',186,483,145],
    c12:['appunti744',837,556,145],
    c13:['sigilli744',833,631,145],
    c15:['reliquie745',1149,453,145],
    c16:['archivio744',1155,618,145],
    c18:['magazzino744',722,388,145]
  };
  const spots={
    2:desks,
    4:{c06:['mercanti_3_744',207,519,145],c08:['studio_1_744',173,552,145],c09:['studio_2_744',1085,511,145],c12:['ritorno_2_744',1044,509,145],c15:['prove_0_744',1432,557,145],c17:['adunanza_0_744',140,507,145]},
    6:{c08:['deposizioni744',774,453,102],c13:['razioni744',952,566,135],c19:['dispacci744',885,444,102]},
    7:{c00:['corrieri744',260,616,108],c07:['sigillaio744',571,422,105],c10:['turni744',613,490,98],c17:['tavolo744',720,546,100]}
  };
  const desk=spots[g.book.volume]?.[g.S.id];
  if(desk)assert(g.commands.some(c=>c[0]==='img'&&c[1]===desk[0]&&c[4]===1500),desc+' wrong desk');
  if(g.book.volume===2){
    assert(desk,desc+' needs an authored desk position');
    const [,x,y]=desk;
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===desk[0]&&c[4]===1500&&c[5]===1000),desc);
    assert(!g.commands.some(c=>c[0]==='img'&&c[1]==='archivio'),desc+' old desk mask');
    if(g.S.id==='c12'){
      // The copies and the wax are on the table before the first
      // conversation. They become usable at separate story steps.
      for(const [sx,sy,px] of [[62,28,1076],[334,787,837]])
        assert(g.commands.some(c=>c[0]==='img'&&c[1]==='tools'&&c[6]===sx&&c[7]===sy&&c[2]+c[4]/2===px),desc);
    }else assert(g.hits(x,y).some(p=>p.id===g.S.id+'s0'),desc+' missing prop');
  }
  const clear=x=>assert(Math.abs(x-(desk?desk[1]:738))>=(desk?desk[3]:145),desc+' hides the drawing at '+x);
  clear(g.S.x);
  const height=g.actorHeight(g.heroId(),g.S.y);
  const band=g.book.volume===2&&{c15:[498,539],c18:[507,568]}[g.S.id]||[400,510];
  assert(height>=band[0]&&height<=band[1],desc+' wrong scale against the desk '+height);
  for(const q of g.places()){
    if(q.actor){
      clear(q.mx);
      assert(g.hits(q.mx,q.my).some(p=>p.id===q.id),desc+' actor '+q.id);
    }
    if(q.overlay72)continue;
    g.go(q);
    const step=g.U.walk;
    assert(step&&step.obj===q,desc+' approach '+q.id);
    clear(step.x);g.U.walk=null;approaches++;
  }
  archives++;
}
function checkHouse(g){
  start(g,'deposizioni15');checkDesk(g);
  const all=()=>g.places(),spot=id=>all().find(p=>p.id===id);
  for(const id of ['runa','fionn','sigurd','aila','yrsa']){
    const q=spot(id);
    assert(q?.actor===id&&q.foot-q.ht>320,id+' under the witness panel');
  }
  assert(!spot('conto')&&!spot('nome'),'hidden card still catches taps');
  g.go(spot('ys7'));assert(g.U.choices&&!g.U.walk);g.decision(1);
  assert(g.f('v7ys7'));
  reload(g);assert.equal(g.f('v7Eye'),'ys7');
  g.U.talk=g.S.talk=null;g.mark('p15Vista');g.paint();
  for(const name of ['conto','nome']){
    const q=spot(name);
    assert(q?.overlay72&&q.my+q.h/2<320);
    assert.equal(g.hits(q.mx,q.my)[0].id,name);
  }
  start(g,'prima16');
  g.act(spot('bandiera'),'');g.advance(true);assert.equal(g.S.id,'prima16');
  g.act(spot('sigurd'),'');
  for(let stage=0;stage<3;stage++){
    reload(g);assert.equal(g.U.talk.index,stage);
    const art=g.commands.slice(g.commands.findLastIndex(c=>c[0]==='img'&&c[1]==='passerella'&&c[4]===1500));
    assert(art.length>1&&art[0][1]==='passerella','missing race close-up');
    assert.equal(art.some(c=>c[0]==='img'&&c[1]==='pontile72'),stage<2,'wrong state of the board');
    const contacts=art.filter(c=>c[0]==='oval'&&c[5]==='#030d17a6');
    assert.equal(contacts.length,stage===2?1:2,'contact shadow on a falling figure');
    for(const c of contacts)assert(c[2]>415&&c[2]<468,'standing off the planks');
    g.advance(false);
  }
  assert.equal(g.S.id,'corsa');
  start(g,'parapetto16');g.mark('p16Asse');g.paint();
  assert(g.commands.some(c=>c[0]==='img'&&c[1]==='passerella'&&c[4]===1500));
  g.act(spot('halli'),'');reload(g);
  assert(g.f('ripara'));
  assert(g.commands.some(c=>c[0]==='img'&&c[1]==='pontile72'&&c[4]===1500));
  assert(!g.commands.some(c=>c[0]==='img'&&c[1]==='passerella'),'split board after repair');
  assert(g.commands.some(c=>c[0]==='img'&&c[4]>270&&c[5]<50&&c[3]<400),'missing crossbar');
  start(g,'patto');
  g.S.x=747;g.S.y=809; // Resting stance used by Beta 7.
  g.mark('v7Doubt');g.mark('regola');
  const crops=()=>g.commands.filter(c=>c[0]==='img'&&c[1]==='giuramento'&&c.length===10);
  for(const [i,key] of ['p17Dado','p17Spilla','p17Carbone','p17Moneta'].entries()){
    g.mark(key);reload(g);
    assert.equal(crops().length,i+1,'incorrect pledge count');
    for(const c of crops())assert(Math.abs(g.S.x-(c[2]+c[4]/2))>100,'hidden pledge');
  }
  for(const id of ['fionn','aila','yrsa','sigurd','coperta']){
    g.go(spot(id));assert(g.U.walk.x<540||g.U.walk.x>930,'walk over the pledges');
    g.U.walk=null;
  }
}
for(const folder of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(root,folder,'Resources','gioco.js'),'utf8'),g);
  volumes.add(g.book.volume);
  if(g.book.volume===1)checkHouse(g);
  else{
    for(const id of g.buildList){
      start(g,id);
      if(g.S.room==='archivio'||g.book.volume===2&&id==='c16')checkDesk(g);
    }
    // A detour has its own background. Its geometry must be independent of
    // the room that launched the map.
    for(const room of ['archivio','stanza','passerella']){
      g.S.room='cortile';
      const projected=g.actorHeight('einar',814,room);
      g.S.room=room;
      assert.equal(g.actorHeight('einar',814,room),projected);
      const live=g.actorHeight('einar',814);
      assert(live>g.actorHeight('einar',753)&&live<g.actorHeight('einar',940));
      assert(projected>g.actorHeight('einar',753,room)&&projected<g.actorHeight('einar',940,room));
      rooms++;
    }
  }
}
assert.equal(volumes.size,7);assert(archives>=24);
console.log(volumes.size,'books,',archives,'desk scenes,',approaches,'approaches,',rooms,'detour scales. Race, barrier and pledges survive saves.');
