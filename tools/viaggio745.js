#!/usr/bin/env node
// II · 4 and 7. Physical taps, not injected flags. The helmsman's and
// Caithness routes are exercised independently by mare744 and casa744.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
const res=path.join(root,'UltimoRomano.swiftpm','Resources');
const script=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const assets=new Set(fs.readdirSync(res)),piece='itemc07s0',slip='itemc07s2';
let paths=0,touches=0,loads=0;
for(const lang of ['it','en'])for(const assist of ['adventure','classic','story'])for(const route of ['direct','visit','map','carry']){
  let raw='';
  const cast=[];
  const g=vm.createContext({persist(s){raw=s;return true;}});
  script.runInContext(g);
  const old=g.actBody;
  g.actBody=function(who,...rest){cast.push(who);return old(who,...rest);};
  g.boot('');g.S.lang=lang;g.S.assist=assist;g.S.still6=route==='carry';g.play();
  function paint(asset){
    cast.length=0;g.paint();
    const images=g.commands.filter(op=>op[0]==='img').map(op=>op[1]);
    if(asset)assert(images.includes(asset),g.S.id+' '+asset+' missing at '+g.U.talk?.step74+' / '+g.U.talk?.index+' in '+images);
    for(const id of images){
      assert(!['piena74','oste744','stalle','stanza'].includes(id),'Old backdrop '+id);
      assert(assets.has(id+'.webp'),id+' missing from bundle');
    }
    for(const op of g.commands.filter(op=>op[0]==='txt'))assert(op[1]&&!op[1].includes('~'),op[1]);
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
    assert(g.boot(saved),g.loadIssue);g.play();assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function walk(id,x,y,atlas){
    if(atlas){
      paint('stalla744');assert.equal(g.at(x,y),'bench745');
    }else assert.deepEqual(Array.from(g.hits(x,y),q=>q.id),[id],'Unexpected hotspot at '+[x,y]);
    tap(x,y);assert.equal(g.U.walk?.obj?.id,id);reload();arrive();
  }
  function speech(...expected){
    assert(g.U.talk);
    const id=g.S.id;
    if(expected.length>1)assert.equal(g.U.talk.lines.length,expected.length);
    while(g.U.talk&&g.S.id===id){
      const d=g.U.talk,i=d.index;
      const key=expected.length===1?expected[0]:expected[i];
      if(lang==='en')assert(g.translations.en[d.lines[i][1]],d.lines[i][1]);
      paint(key);
      if(d.step74==='c04s3'&&i===9)
        assert.deepEqual(cast.slice().sort(),['aila','einar','fionn','ketil','sigurd','svan','yrsa']);
      if(d.step74==='c07x0')assert.deepEqual(cast,['fionn']);
      reload();assert.equal(g.U.talk.index,i);paint(key);button('next');
    }
  }
  function equip(k){
    button('bag');button('item:'+k);if(g.U.panel==='bag')button('back');
    assert.equal(g.U.selected,k);reload();
  }
  if(route==='direct'){
    g.enter('c04');g.tick(440);speech('camera744');paint('camera744');
    g.commands=[];g.atmosphere(false);g.atmosphere(true);assert.equal(g.commands.length,0);
    walk('c04x0',1097,425);speech();
    walk('c04s0',1275,662);speech();
    paint('tuniche_v745');walk('runa',733,643);speech('camera744');
    walk('c04s2',1283,512);speech('camera744');
    paint('partenza_v745');assert(!g.hits(1089,475).some(q=>q.id==='c04x0'));walk('c04s3',203,449);speech();assert.equal(g.S.id,'c05');
    speech('timone744');
  }
  g.enter('c07');g.tick(g.T+440);
  speech('stalla744','stalla744','oste_v745','oste_v745','oste_v745','scacchiera_v745');
  const explore=route==='carry'||route==='map',at=x=>g.S.explore6.paths.gola.at===x;
  if(route==='map'){
    button('explore6');assert(at(0));button('x6find');button('x6dismiss');
    for(const i of [1,3,4]){
      button('x6to:'+i);assert(at(i));button('x6find');
      if(i===4){
        button('x6yes');assert(!g.S.explore6.paths.gola.solved);
        button('x6dismiss');button('x6find');button('x6no');assert(g.S.explore6.paths.gola.solved);
      }
      button('x6dismiss');
    }
    button('x6to:3');button('x6to:0');assert(at(0));reload();paint('stalla744');
    assert(!g.targets.some(t=>t.id==='x6track'),'Merchant cannot hand over the piece in the stable');
    button('x6exit');assert(!g.U.talk&&!g.f('c07s0'));
  }
  assert(paint('scacchiera_v745').includes('pedone_v745'));
  assert(!g.hits(1022,570).length);tap(1022,570);assert(!g.U.talk&&!g.U.walk);
  tap(826,685);assert(g.has(piece)&&!g.U.walk);
  speech('pedone_v745','stalla744');
  assert(paint('stalla744').includes('pedone_v745'));
  assert.match(g.fieldNotes6()[0].body,/Tre incisioni|Three cuts/);
  assert(!g.hits(1042,411).length);
  if(route!=='direct'){
    walk('c07x0',767,346);speech('bosco_v745');
    assert(g.has(piece)&&!g.f('c07s1'));
    if(route==='visit'){
      walk('c07s1',1347,482);speech('stalla744');assert(!g.f('c07s1'));
    }
  }
  equip(piece);assert(paint('stalla744').includes('pedone_v745'));
  if(explore){button('explore6');assert(at(0));reload();assert.equal(g.U.selected,piece);}
  walk('c07s1',1345,505,explore);speech('base_v745');
  assert(g.has(piece)&&!g.has(slip));paint('base_v745');
  if(route==='visit'){
    equip(piece);tap(859,900);arrive();reload();
    assert(g.onGround(piece)&&!g.has(piece));
    assert.equal(paint('base_v745').filter(k=>k==='pedone_v745').length,1);
    const pos=g.onGround(piece);tap(pos.x,pos.y);arrive();assert(g.has(piece));
  }
  if(explore){button('explore6');assert(at(0));reload();}
  walk('c07s2',1358,500,explore);speech('messaggio_v745','stalla744');
  assert(g.has(piece)&&g.has(slip));assert(!paint('stalla744').includes('base_v745'));
  if(route==='visit'){walk('c07x0',767,346);speech('bosco_v745');}
  equip(slip);
  if(explore){button('explore6');assert(at(0));reload();assert.equal(g.U.selected,slip);}
  walk('c07s3',1303,686,explore);assert(!g.has(slip)&&g.has(piece));
  assert.match(g.fieldNotes6()[0].body,/bruciato|burned/);
  speech('fuoco_v745','oste_v745','bivio744');
  assert.equal(g.S.id,'c08');assert(!g.has(piece));paths++;
}
console.log('PASS II · crew, bone piece, stable, departure',{paths,touches,loads});
