#!/usr/bin/env node
// Exercise 7.4 from the chapter starts. All actions run on the game’s
// actual interaction targets. Keep the saved speech cursor across reloads.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js').trials;
let loads=0,frames=0,taps=0,decisions=0;
for(const volume of [2,3])for(const lang of ['it','en'])for(const cup of [false,true]){
  const game=volume===2?'UltimoRomano':'NonoGiuramento',shots={};
  const base=path.resolve(__dirname,'../dist/'+game+'.swiftpm/Resources');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(base,'gioco.js'),'utf8'),g);
  g.boot('');g.S.lang=lang;g.play();
  function frame(){
    g.paint();frames++;
    for(const a of g.commands){
      for(const v of a.flat())if(typeof v==='number')assert(Number.isFinite(v));
      if(a[0]==='img')assert(fs.existsSync(path.join(base,a[1]+'.webp')),a[1]);
    }
    return g.commands;
  }
  function load(raw=g.save()){
    assert(g.boot(raw),g.loadIssue);g.play();assert.equal(g.S.lang,lang);
    assert.equal(JSON.stringify(g.S),raw);loads++;
  }
  function shot(name,sheet,srcX){
    load();g.tick(g.T+1300);const draw=frame();
    if(process.env.STAGE23)shots[name]={cmd:JSON.parse(JSON.stringify(draw))};
    const parts=draw.filter(c=>c[0]==='img'&&c[1]===sheet);
    if(sheet)assert(parts.length,name+' missing '+sheet);
    if(srcX!==undefined)assert.equal(parts[0][6],srcX,name);
    return parts;
  }
  function finish(){while(g.U.talk)g.advance(true);}
  function next(){assert(g.U.talk);g.advance(false);}
  function start(c){finish();g.enter('c'+String(c).padStart(2,'0'));finish();}
  function tap(s){
    for(const key of s.split(' ')){
      frame();const p=g.targets.find(t=>t.id==='t6:'+key);
      assert(p,g.U.trial6+' '+key+' '+g.targets.map(a=>a.id));
      const x=p.x+p.w/2,y=p.y+p.h/2;
      assert.equal(g.at(x,y),p.id);
      g.event('down',1,x,y,g.T+2);g.event('up',1,x,y,g.T+32);taps++;
      if(g.U.panel==='trial6'&&!g.U.trialMsg6)load();
    }
  }
  function hit(i,trial,wrong){
    finish();
    const s=g.episode().steps[i];assert(g.available(s),s.flag);
    const target=g.places().find(p=>p.id===s.id);assert(target,s.id);
    if(s.need)assert(g.has(s.need),s.need);
    g.act(target,s.need||'');
    if(g.U.panel==='trial6'){
      if(trial===false)return;
      tap(trial||route[volume+'/'+s.flag]);
    }
    if(g.U.choices){load();g.decision(wrong?1-s.right:s.right);decisions++;}
    assert.equal(!!g.f(s.flag),!wrong,s.flag);
  }
  function before(i){for(let j=0;j<i;j++)hit(j);finish();}
  function visit(area,at){
    assert(g.exploreOpen6());load();
    assert.equal(g.S.explore6.paths[area].at,at);
    g.exploreTap6('x6exit');
  }
  if(volume===2){
    start(1);before(3);hit(3);shot('race','famiglia74',4);
    next();shot('quay','porto');finish();shot('ashore');visit('casa',0);
    hit(4);next();next();shot('haldor','famiglia74',631);
    start(3);visit('casa',3);before(2);
    assert.equal(shot('table','fidchell74').length,2);
    hit(2);finish();visit('casa',3);
    const beforeMove=shot('floor','fidchell74').map(c=>c[2]);assert.equal(beforeMove.length,3);
    hit(3);finish();
    const afterMove=shot('muirenn','fidchell74').map(c=>c[2]);
    assert.deepEqual([...afterMove],[beforeMove[0],beforeMove[1]-100,beforeMove[2]]);
    start(6);before(2);
    const inspect=()=>{g.exploreTap6('x6find');return g.U.explore6.say;};
    function travel(i){g.exploreTap6('x6dismiss');g.exploreTap6('x6to:'+i);}
    function cart(paid){
      if(paid){travel(4);travel(1);}
      travel(0);inspect();travel(1);travel(2);inspect();travel(1);travel(4);inspect();
      assert(g.U.explore6.question);
      const caption=frame().filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
      assert.match(caption,paid?/Ho pagato|I paid/:/Pago le due|Pay for two/);
      g.exploreTap6('x6no');assert(!g.S.explore6.paths.caithness.solved);
      inspect();g.exploreTap6('x6yes');assert(g.S.explore6.paths.caithness.solved);
      assert.match(g.U.explore6.say,paid?/ha fasciato|bandaged/:/offrire|Offer/);
      assert.equal(g.has('itemc06s1'),!paid);
    }
    if(cup){assert(g.exploreOpen6());cart(false);g.exploreTap6('x6exit');}
    hit(2);next();shot('silver','romano74',4);finish();
    const afterPayment=g.save();
    assert(g.exploreOpen6());load();assert.equal(g.S.explore6.paths.caithness.at,5);
    assert.match(inspect(),/pronta|ready/);
    if(cup)assert.match(JSON.stringify(g.fieldNotes6()),/devo reggere|need to hold/);
    g.exploreTap6('x6exit');
    if(!cup)load(afterPayment); // First visit after treatment.
    assert(!g.places().some(p=>p.id==='c06s4'));
    hit(3);shot('splint','romano74',631);next();shot('letter','famiglia74',4);
    finish();assert(g.exploreOpen6());load();
    assert.match(inspect(),/fissata|bound to/);
    if(!cup)cart(true);
    load();assert.match(JSON.stringify(g.fieldNotes6()),/ha fasciato|bandaged/);
    g.exploreTap6('x6exit');assert(!g.has('itemc06s1'));
    assert(g.places().some(p=>p.id==='c06s4'));hit(4);
    start(7);before(3);hit(3);shot('ash','piena74');
    const piece='itemc07s0',alias='itemc14s3';
    assert(g.has(piece)&&!g.has('itemc07s2'));
    assert.match(g.fieldNotes6()[0].body,/bruciato|burned/);
    start(8);assert(!g.has(piece));
    start(11);before(1);hit(1);shot('boy','romano74',631);
    hit(2);hit(3);hit(4);hit(5,null,true);finish();shot('flood','piena74');
    hit(5);shot('grate','romano74',4);next();shot('drained','famiglia74',631);
    finish();assert.equal(g.S.id,'c12');shot('watermark','famiglia74',631);
    start(13);before(2);hit(2);next();next();next();shot('shelf','famiglia74',4);
    next();shot('one-cloth');hit(3);shot('lip','famiglia74',631);
    hit(4);shot('cloth','famiglia74',631);next();shot('brow','romano74',631);
    start(14);before(3);shot('pocket');hit(3);assert(shot('bone','fidchell74').some(op=>op[6]===34),'piece base');
    assert(g.has(piece)&&!g.has(alias));finish();
    if(cup){
      const old=JSON.parse(g.save().split(piece).join(alias));
      load(JSON.stringify(old));
    }
    hit(4);load();assert(g.has(cup?alias:piece));
    assert.match(g.fieldNotes6()[0].body,/Aila/);
  }else{
    start(3);before(1);hit(1);shot('barley','patto74',4);hit(2);hit(3);shot('patch','patto74',631);
    start(6);before(1);hit(1);assert.equal(shot('seam','fidchell74',34).length,2);
    assert(g.has('itemc06s0'));assert.match(JSON.stringify(g.fieldNotes6()),/Non provano|do not prove/);
    start(7);before(5);hit(5,cup?'cup ok':'alone ok');
    shot('cup',cup?'promessa74':undefined);
    start(10);before(5);hit(5,false);tap('cover trace unfold');assert(!g.f('c10s5'));
    tap('cover ok');shot('shadow','promessa74',4);next();shot('sigurd','patto74',631);
    start(13);before(4);shot('dublin');assert(g.has('itemc13s3'));
    hit(4);shot('return','patto74',4);assert(!g.has('itemc13s3'));
    next();shot('warning','patto74',4);next();shot('yrsa','promessa74',4);
    start(14);before(4);const house=g.expeditions6.areas.find(a=>a.id==='casa');
    assert(house.lock('47',14,{}));hit(4);shot('lanterns','promessa74',631);
    next();shot('lantern','porta74');finish();assert(!house.lock('47',14,{}));
    start(15);before(2);hit(2);shot('smoke','patto74',631);
    next();shot('draught','lembo74');finish();visit('casa',4);
    assert(house.lock('47',15,{}));hit(3,false);
    tap('room4 room7');assert(!g.f('c15s3'));tap('room5 room8 room2 ok');if(g.U.choices)g.decision(g.episode().steps[3].right);load();assert(g.f('c15s3'));
    start(18);before(4);const fork=g.save();
    for(const stay of [false,true]){
      load(fork);hit(4,stay?'stay ok':'share ok');
      next();shot(stay?'stay':'share','promessa74',stay?631:4);
      assert.match(g.fieldNotes6()[0].body,/coppa|cup/);
      assert.equal(g.S.trials6.c18s4.focus,stay?1:0);
      assert.equal(g.S.trials6.c07s5.focus,cup?0:1);
    }
  }
  if(process.env.STAGE23)fs.writeFileSync(path.join(process.env.STAGE23,game+'-'+lang+'-'+cup+'.json'),JSON.stringify(shots));
}
console.log('PASS 7.4 II–III, IT/EN',{loads,frames,taps,decisions});
