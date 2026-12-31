#!/usr/bin/env node
// Run against built Swift Playgrounds resources. No flag injection: the tests
// enter a chapter, then use its actions, choices, inspections and trial taps.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),routes=require('./puzzle-route.js').trials;
for(const [v,game] of [[4,'MappaOltreIlMare'],[5,'CoroneDelMareFreddo']]){
 const code=new vm.Script(fs.readFileSync(path.resolve(__dirname,'../dist/'+game+'.swiftpm/Resources/gioco.js'),'utf8'));
 for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});code.runInContext(g);
  let count=0;
  function start(ch){
   g.boot('');g.S.lang=lang;g.S.still6=lang==='en';g.play();
   g.enter('c'+String(ch).padStart(2,'0'));finish();
  }
  function finish(){if(g.U.talk)g.advance(true);}
  function tap(ids){
   for(const id of ids.split(' ')){
    g.paint();
    const t=g.targets.find(q=>q.id==='t6:'+id);
    assert(t,g.S.id+' '+id+' absent');
    const x=t.x+t.w/2,y=t.y+t.h/2;
    assert.equal(g.at(x,y),t.id);
    for(const k of ['down','up'])g.event(k,1,x,y,g.T+64);
   }
  }
  function open(i,manual=false){
   finish();
   const a=typeof i==='string'?g.episode().extras.find(s=>s.flag===i):g.episode().steps[i];
   if(typeof i==='number')assert(g.available(a),a.flag);
   if(a.pair)g.combine(...a.pair);else g.performStep(a,a.need||'');
   if(manual)return;
   if(g.U.panel==='trial6')tap(routes[v+'/'+a.flag]);
   if(g.U.choices)g.decision(a.right);
   assert(g.f(a.flag),a.flag);
  }
  function before(n){for(let i=0;i<n;i++)open(i);finish();}
  function reload(legacy=false){
   if(legacy&&g.U.talk)delete g.U.talk.step74;
   const cursor=g.U.talk?.index,raw=g.save();
   assert(g.boot(raw),'Load '+v+'/'+lang+' '+g.loadIssue);g.play();count++;
   assert.equal(g.U.talk?.index,cursor);g.paint();
  }
  function shot(name,asset){
   g.tick(g.T+460);
   g.paint();
   const images=g.commands.filter(c=>c[0]==='img');
   if(asset)assert(images.some(c=>c[1]===asset),name+' missing '+asset);
   if(process.env.STAGE74_CAPTURE&&lang==='it')fs.writeFileSync(path.join(process.env.STAGE74_CAPTURE,v+'-'+name+'.json'),JSON.stringify(g.commands));
   return images;
  }
  const texts=()=>g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  function find(){g.exploreTap6('x6find');return g.U.explore6.say;}
  function go(i){g.exploreTap6('x6dismiss');g.exploreTap6('x6to:'+i);}
  if(v===4){
   start(0);open(0);shot('fire','scena6_0');g.advance();reload();shot('three','lin74');
   finish();reload();shot('hand','lin74');assert(g.places().some(p=>p.entry?.flag==='c00s1'));
   open(1);reload();shot('farewell','addio74');g.advance();shot('floor','addio74');
   finish();reload();shot('plank','addio74');open(2);finish();reload();
   assert(g.has('itemc00s2'));assert(!g.places().some(p=>p.entry?.flag==='c00s2'));
   // A knife by itself never opens a new game’s wall. Saving here must
   // preserve the tool and both routes, irrespective of how it was picked up.
   for(const alt of [false,true]){
    start(7);open(3);finish();reload();
    const wall=()=>g.places().find(p=>p.id==='c07s4');
    assert(!g.available(wall().entry));assert.match(g.advice(3),/Yue/);
    for(const item of ['','itemc07s3']){
      g.act(wall(),item);assert(!g.U.talk);assert.match(g.U.notice,/Yue/);assert.match(g.U.notice,/Eco|Echo/);
      reload();assert(!g.f('c07s4')&&g.has('itemc07s3'));
    }
    open(1,true);tap(alt?'other':'nail1 nail2 nail0 ok p2 p0 p1 ok');reload();
    if(alt){shot('measuring','indizi74');assert.doesNotMatch(texts(),/«Prima»|‘First’/);}
    finish();assert(g.available(wall().entry));
    g.act(wall(),'itemc07s3');reload();assert(g.f('c07s4')&&g.has('itemc07s3'));finish();
    assert.equal(g.currentStep().flag,'c07s5');
    // A real 7.3 skip has no shelf record. Do not send that reader back
    // or add an Echo to their personal history.
    const previous=JSON.parse(g.save());delete previous.flags.c07s1;delete previous.trials6.c07s1;
    assert(g.boot(JSON.stringify(previous)));g.play();assert.equal(g.currentStep().flag,'c07s5');
    assert(!g.f('c07s1')&&!g.S.trials6.c07s1&&g.has('itemc07s3'));open(5);finish();assert.equal(g.S.id,'c08');
   }
   for(const alt of [false,true]){
    start(7);before(1);open(1,true);tap('nail0 nail1');reload();shot('rope','indizi74');
    tap(alt?'other':'nail2 ok p0 p1 p2 ok');assert.equal(g.S.trials6.c07s1.alt,alt);
    open(2);shot('measure','indizi74');open(3);open(4);shot('knife','indizi74');
    g.advance();reload();shot('strip','indizi74');
   }
   for(const first of ['seed','wax']){
    start(9);before(3);open(3);shot('both','indizi74');open(4,true);tap(first);reload();
    shot(first,'indizi74');assert.equal(texts().match(/I S A A K/g)?.length,1);
    tap(first==='seed'?'wax':'seed');shot('compare','indizi74');assert.equal(texts().match(/I S A A K/g)?.length,2);
   }
   start(10);before(3);open(3);g.advance();reload(true);shot('roof','lin74');
   open(4);assert(!shot('court').some(c=>c[1]==='lin74'));
   start(11);
   for(let j=0;j<4;j++){
    open(j);reload(j===1);
    const images=shot('tablet'+j,'tools'),wax=g.props.cera;
    assert(images.some(c=>c[1]===wax[0]&&c[6]===wax[1]&&c[7]===wax[2]));
    assert(!images.some(c=>c[1]==='lin74'));
    const days=g.commands.filter(c=>c[0]==='txt'&&/^(Giorno|Day) [0-9]+$/.test(c[1]));
    assert.deepEqual(Array.from(days,c=>Number(c[1].split(' ')[1])),[1,8,17].slice(0,j+1));
   }
   open(4);g.advance();assert(!shot('ship').some(c=>c[1]==='lin74'));
   g.advance();reload();const map=shot('map','lin74').find(c=>c[1]==='lin74');
   finish();reload();assert.equal(g.S.id,'c12');
   assert.deepEqual(shot('archive','lin74').find(c=>c[1]==='lin74'),map);
   start(13);before(4);open(4,true);tap('light rear panel pin pin');reload();shot('iron','lin74');
   tap('pin');shot('third','scena6_3');tap('ok');shot('slit','scena6_3');g.advance();reload();shot('beam','indizi74');
  }else{
   for(const early of [false,true]){
    start(2);shot('desk');
    for(const id of ['c02s0','c02x0']){
     const p=g.places().find(q=>q.id===id);
     assert.deepEqual(Array.from(g.hits(p.mx,p.my),q=>q.id),[id]);
    }
    if(early){open('c02x0');g.advance();reload();shot('blank','luogo6d');}
    open(0);reload(true);shot('stock','luogo6d');open(1);reload();shot('use','luogo6d');
    if(!early){open('c02x0');g.advance();reload();shot('aside','luogo6d');}
    const wood=g.props.legno;
    assert.equal(g.commands.filter(c=>c[0]==='img'&&c[1]===wood[0]&&c[6]===wood[1]&&c[7]===wood[2]).length,25);
    assert.equal(g.currentStep().flag,'c02s2');
    start(4);
    if(early){
     assert(g.exploreOpen6());go(2);go(5);assert.match(find(),/richiu|Closing/);g.exploreTap6('x6exit');
    }
    before(4);open(4);shot('breach','birsay74');finish();reload();
    assert(g.exploreOpen6());go(2);go(5);assert.match(find(),/Due piste|Two fresh/);shot('wall','birsay74');
    assert.equal(g.currentStep().flag,'c04s5');
    start(18);
    if(early){
     assert(g.exploreOpen6());assert.match(find(),/Ventisei|Twenty-six/);
     go(4);go(5);assert.match(find(),/Ventotto|Twenty-eight/);g.exploreTap6('x6exit');
    }
    open(0);g.advance();reload(true);shot('ashore','birsay74');g.advance();reload();shot('roll','luogo6d');
    finish();assert.match(JSON.stringify(g.fieldNotes6()),/Ventotto|Twenty-eight/);
    assert(g.exploreOpen6());if(early){go(4);go(1);}assert.match(find(),/tacca|marked/);go(4);go(5);assert.match(find(),/Ora conto|Now I count/);
    go(4);find();assert(g.U.explore6.question);shot('question');assert.match(texts(),/ordine|order/);
    g.exploreTap6('x6no');assert(g.S.explore6.paths.flotta.solved);
   }
   start(9);before(1);open(1,true);tap('front side bag scar');shot('scar','scena6_0');tap('ok');
   open(2);open(3);reload();const stiff=shot('stiff','birsay74')[0];
   g.advance();reload();assert.notDeepEqual(shot('cloak','birsay74')[0],stiff);
   start(10);before(3);open(3);shot('kiss','scena6_1');g.advance();reload();
   g.S.lang=lang==='it'?'en':'it';shot('morning','birsay74');assert(g.S.album6.includes(1));
   for(const route of [0,1,2]){
    start(15);before(4);open(4,true);tap('route'+route+' ok p1 p0 p2 ok l0 r0 l1 r1 l2 r2 ok site'+(route===1?0:1)+' fire');
    shot('burnt','birsay74');tap('ok');g.advance();reload();shot('smoke','birsay74');
    g.advance();reload();shot('halli','scena6_2');open(5,true);shot('staff','scena6_2');
    tap('street');reload();shot('street','ingrid744');tap('door judge listen ok');shot('ingrid','scena6_3');
    assert.match(JSON.stringify(g.fieldNotes6()),/Non sappiamo|We do not know/);
   }
  }
  console.log('7.4 volume '+v+' '+lang+' PASS, '+count+' reloads');
 }
}
