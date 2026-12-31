#!/usr/bin/env node
// II · Caithness, review 32–42. Exercise actual screen coordinates, save
// mid-approach and finish both the optional investigation and the chapter.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
const res=path.join(root,'UltimoRomano.swiftpm','Resources');
const script=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const assets=new Set(fs.readdirSync(res)),coin='itemc06s1';
let runs=0,touches=0,loads=0;
for(const lang of ['it','en'])for(const assist of ['adventure','classic','story'])for(const route of ['direct','road','ledger','drag']){
  let raw='';
  const g=vm.createContext({persist(s){raw=s;return true;}});
  script.runInContext(g);
  g.boot('');g.S.lang=lang;g.S.assist=assist;g.S.still6=route==='ledger';
  g.play();g.enter('c06');g.tick(440);
  function paint(asset){
    g.paint();
    const images=g.commands.filter(op=>op[0]==='img').map(op=>op[1]);
    if(asset)assert(images.includes(asset),asset+' missing at '+g.U.talk?.step74+' / '+g.U.talk?.index+' in '+images);
    for(const id of images){
      assert(!['world0','stalle','archivio','focolare','cortile','camera'].includes(id),'Old backdrop '+id);
      assert(assets.has(id+'.webp'),id+' missing from bundle');
    }
    for(const op of g.commands.filter(op=>op[0]==='txt'))assert(op[1]&&!op[1].includes('~'),op[1]);
    return images;
  }
  function tap(x,y){
    paint();
    g.event('down',1,x,y,g.T+52);g.event('up',1,x,y,g.T+44);touches++;
  }
  function point(id){
    paint();const b=g.targets.find(t=>t.id===id);assert(b,'Missing '+id+' in '+g.targets.map(t=>t.id));
    const x=b.x+b.w/2,y=b.y+b.h/2;
    assert.equal(g.at(x,y),id);return [x,y];
  }
  function button(id){tap(...point(id));}
  function arrive(){
    for(let i=0;i<180&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
    assert(!g.U.walk&&!g.U.reach,'Approach stalled');
  }
  function reload(){
    const saved=raw;
    assert(g.boot(saved),g.loadIssue);g.play();
    assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function walk(id,x,y){
    assert.deepEqual(Array.from(g.hits(x,y),q=>q.id),[id],'Unexpected hotspot at '+[x,y]);
    tap(x,y);assert.equal(g.U.walk?.obj?.id,id);reload();arrive();
  }
  function speech(...assets){
    assert(g.U.talk);
    while(g.U.talk&&g.S.id==='c06'){
      const d=g.U.talk,index=d.index;
      paint(assets.length===1?assets[0]:assets[index]);
      if(lang==='en')assert(g.translations.en[d.lines[index][1]],d.lines[index][1]);
      button('next');
    }
  }
  const routeNow=()=>g.S.explore6.paths.caithness;
  function site(i,asset,x,y){
    assert.equal(routeNow().at,i);const images=paint(asset);
    assert.equal(images.includes('act2'),i!==2&&i!==4);
    if(x){
      assert.equal(g.at(x,y),'x6find');tap(x,y);
      assert(g.U.explore6.say);paint(asset);
      assert(routeNow().seen.includes(i));
      button('x6dismiss');
    }
  }
  assert.match(g.tr(g.U.talk.lines[0][1]),/Muirenn/);
  speech('carro744');walk('sigurd',135,411);speech('carro744');
  if(route==='road'){
    button('explore6');site(1,'carro744',811,787);
    tap(741,344);site(2,'carro744',776,452);
    button('x6to:5');reload();site(5,'muirenn744',1210,586);
    assert(!g.f('c06s2')&&!g.f('c06s3'));
    button('x6to:2');button('x6to:1');tap(147,339);
    site(0,'fattoria744',963,344);
    button('x6to:3');site(3,'muro744',755,671);
    button('x6to:4');site(4,'carro744');
    tap(1340,659);assert(g.U.explore6.question);button('x6no');assert(!routeNow().solved);
    button('x6dismiss');tap(1340,659);button('x6yes');assert(routeNow().solved);
    button('x6dismiss');button('x6to:1');button('x6exit');
  }
  if(route==='direct'){
    walk('wheel745',1400,603);speech('carro744');
    assert(!g.f('c06s1')&&!g.f('c06s2'));
  }
  walk('c06x0',166,431);speech('fattoria744','muro744','muro744');
  const purse=g.resumeSpot('c06s1');
  assert(Math.abs(purse.mx-g.S.x)<86&&g.S.y-purse.my>229);
  walk('c06s1',purse.mx,purse.my);
  assert(paint('carro744').includes('romano74'));speech('carro744');
  assert(g.has(coin)&&!g.f('c06s2'));
  assert.equal(g.hits(701,870).length,0);
  tap(701,870);arrive();assert(!g.U.talk&&!g.U.choices&&!g.f('c06s2'));
  if(route==='direct'){
    walk('c06s2',615,697);speech('carro744');assert(g.has(coin)&&!g.f('c06s2'));
  }
  button('bag');
  if(route==='drag'){
    const [x,y]=point('item:'+coin);
    g.event('down',1,x,y,g.T+42);
    for(let i=1;i<=5;i++)g.event('move',1,x+(690-x)*i/5,y+(229-y)*i/5,g.T+42);
    g.event('up',1,690,229,g.T+50);
  }else{
    button('item:'+coin);if(g.U.panel==='bag')button('back');
    assert.equal(g.U.selected,coin);reload();
    if(route==='direct')tap(615,697);
    else{
      button('explore6');reload();assert.equal(g.U.selected,coin);site(1,'carro744');
      if(route==='ledger'){button('x6to:2');site(2,'carro744');button('x6pay744');}
      else tap(724,377);
    }
  }
  assert.equal(g.U.walk?.obj?.id,'c06s2');reload();arrive();
  assert(g.f('c06s2')&&!g.has(coin));
  speech('carro744','monete_v745','carro744','trasporto_v745','casolare_v745','casolare_v745','malato_v745');
  assert(!g.resumeSpot('c06s4'));paint('muirenn744');
  button('explore6');reload();site(5,'muirenn744',1210,586);button('x6exit');
  walk('c06s3',1210,586);speech('stecca_v745','famiglia74');
  assert(!g.resumeSpot('c06s3'));paint('lettera744');
  button('explore6');reload();site(5,'lettera744',1307,516);button('x6exit');
  walk('c06s4',1307,516);speech();
  walk('einar',186,442);const right=g.currentStep().right;
  button('pick:'+(1-right));speech();assert(!g.f('c06s5'));
  walk('einar',186,442);button('pick:'+right);
  speech('lettera744','lettera744',null,null,'codice_v745','sigillo_v745','sigillo_v745','sigillo_v745','ospiti_v745','ospiti_v745','costiera_v745');
  assert.equal(g.S.id,'c07');runs++;
}
console.log('II · Caithness:',runs,'routes,',touches,'taps,',loads,'restores');
