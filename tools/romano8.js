#!/usr/bin/env node
// The gorge, the landing and the witnesses. Use actual taps after loading
// a normal chapter checkpoint. Optional command line argument is a dist dir.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),trials=require('./puzzle-route');
const dist=process.argv[2]||path.resolve(__dirname,'../dist');
const code=new vm.Script(fs.readFileSync(path.join(dist,'UltimoRomano.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
  let save='',now=0,touches=0,reloads=0;
  const g=vm.createContext({persist(s){save=s;return true;}});
  code.runInContext(g);assert(g.boot(''));assert.equal(g.book.volume,2);
  const W=g.world8,met=()=>W.current(),frame=()=>g.frame(now+=85);
  function load(q){
    assert(g.boot(typeof q==='string'?q:JSON.stringify(q)),g.loadIssue);g.play();frame();
  }
  function resume(){
    const step=g.currentStep().flag,at=met()?.d.at,choice=g.U.choices?.title;
    const t=g.U.talk?.index,trial=g.U.trial6;
    load(save);reloads++;assert.equal(g.currentStep().flag,step);
    assert.equal(met()?.d.at,at);assert.equal(g.U.choices?.title,choice);
    assert.equal(g.U.talk?.index,t);
    if(trial)assert.equal(g.U.trial6,trial);
  }
  function tap(x,y){
    g.event('down',1,x,y,now);now+=60;g.event('up',1,x,y,now);frame();
    touches++;
    for(let i=0;(g.U.walk||g.U.reach)&&i<92;i++)frame();
    assert(!g.U.walk&&!g.U.reach,'Stuck walking '+g.S.id);
  }
  function hit(id){
    const t=g.targets.find(q=>q.id===id);
    assert(t,[id,g.currentStep().flag,met()?.d.at,g.targets.map(q=>q.id)].join(' '));
    tap(t.x+t.w/2,t.y+t.h/2);
  }
  function read(){
    for(let i=0;g.U.talk;i++){
      assert(i<49);
      const [who,line]=g.U.talk.lines[g.U.talk.index];
      if(lang==='en')assert(g.translations.en[line],who+' untranslated '+line);
      hit('next');
    }
  }
  function begin(ch){
    const q=g.reviewStart73(ch);q.lang=lang;q.guida=lang==='it';
    load(q);read();assert.equal(g.S.id,ch);
  }
  const go=i=>{hit('w8:go:'+i);assert.equal(met().d.at,i);};
  function see(i){
    hit('w8:see:'+i);assert(met().d.seen.includes(i));assert(g.U.finding8);hit('w8:done');
  }
  function act(id){
    const step=g.currentStep(),q=g.places().find(p=>p.id===(id||step.id));
    assert(q,'No point for '+step.flag);
    if(!id&&step.need&&!g.U.selected){
      hit('bag');hit('item:'+step.need);if(g.U.panel==='bag')hit('back');
    }
    assert.equal(g.at(q.mx,q.my),'','Control hides '+q.id);
    tap(q.mx,q.my);
    if(g.U.choices?.source?.kind==='objects'){
      const chosen=g.U.choices.options.find(o=>o[0]===q.title);assert(chosen);hit('pick:'+chosen[1]);
    }
  }
  function step(){
    const a=g.currentStep();act();trials(g,hit);
    if(g.U.choices)hit('pick:'+a.right);
    assert(g.f(a.flag),a.flag);read();
  }
  const piece='itemc07s0',slip='itemc07s2',bag=k=>g.S.bag.filter(j=>k===j).length;
  function run(variant){
    begin('c07');assert(!met(),'No trail at the merchant’s table');step();
    assert.equal(bag(piece),1);resume();
    if(variant==='D'){act('c07x0');read();act('c07x0');assert(g.U.talk);read();}
    step();assert.equal(bag(piece),0);assert.equal(bag(slip),0);resume();
    if(variant!=='A'){
      go(1);go(2);see(2);go(1);
      if(variant!=='B'){
        see(1);go(3);see(3);go(4);see(4);go(5);see(5);resume();
        go(4);go(3);go(0);
      }else go(0);
      assert.equal(bag(piece),0);assert.equal(bag(slip),0);
      assert(g.commands.some(o=>o[0]==='img'&&o[1]==='base_v745'));
    }
    step();resume();assert.equal(bag(piece),1);assert.equal(bag(slip),1);
    act();
    if(variant!=='A'){
      assert(g.U.choices);resume();hit('pick:'+({B:0,C:2,D:0,P:1})[variant]);
    }
    assert(!g.U.choices);assert.equal(bag(piece),1);assert.equal(bag(slip),0);
    const mask={A:0,B:4,C:0,D:62,P:4}[variant];
    assert.equal(W.extra().toldII||0,mask);
    resume();read();
    assert.equal(g.S.id,'c08');assert.equal(met().d.at,0);assert.equal(g.heroId(),'einar');
    assert(g.commands.some(o=>o[0]==='img'&&o[1]==='quercia745'));
    assert(!g.fieldNotes6().some(n=>/Niall/.test(n.body)));
    act();
    const lines=g.U.talk.lines.map(a=>a[1]).join(' ');
    assert(!lines.includes('Niall'));assert.equal(lines.includes('mi ha parlato di una croce'),!!(mask&8));
    read();go(1);go(2);see(2);go(1);go(3);
    act();trials(g,hit);
    assert.equal(g.U.talk.lines[0][1].includes('Fionn'),!!(mask&8));
    read();go(4);act();assert(g.U.choices);resume();
    hit('pick:1');assert(!g.f('c08s2'));read();act();hit('pick:0');read();
    go(5);assert(!g.f('c08s3'));act();
    for(const id of ['guide','out','guide','cross'])hit('t6:'+id);
    assert.equal(g.S.trials6.c08s3.focus,1);resume();
    for(const id of ['hold','cross','ok'])hit('t6:'+id);
    read();assert(!met());assert(!g.targets.some(t=>t.id.startsWith('w8:')));
    act();resume();hit('pick:0');assert.equal(g.U.talk.lines.length,11);
    for(let j=0;j<6;j++)hit('next');resume();read();assert.equal(g.S.id,'c09');
    assert.equal(g.S.trials6.c09s0.index,0);resume();
    hit('t6:strings');resume();hit('t6:ok');resume();read();
    assert.equal(g.S.trials6.c09s0.index,1);assert.equal(met().d.at,3);
    act();resume();trials(g,hit);read();assert(g.f('c09s0'));
  }
  for(const variant of ['A','B','C','D','P'])run(variant);
  for(const scout of [false,true]){
    begin('c05');step();step();step();assert.equal(met().a.id,'canale');
    if(scout){
      for(const i of [1,3,2,0])see(i);
      hit('w8:see:4');hit('w8:compare');hit('w8:answer:1');assert(met().d.solved);
      hit('w8:done');resume();
    }
    act();assert.equal(g.U.talk.lines[0][1].includes('Mostro a Svan'),scout);
    read();assert(!met());
  }
  begin('c06');go(2);see(2);go(1);go(0);see(0);go(3);see(3);go(4);see(4);
  hit('w8:go:5');assert.equal(met().d.at,4);hit('w8:done');go(1);
  step();step();step();resume();assert.equal(met().d.at,5);assert(!g.has('itemc06s1'));
  step();step();step();assert.equal(g.S.id,'c07');
  begin('c11');step();go(4);go(5);see(5);resume();assert(!g.f('c11s5'));go(4);go(7);
  step();step();step();step();act();resume();hit('pick:0');read();
  assert(g.f('c11s5'));go(4);go(5);assert(g.commands.some(o=>o[1]==='deflusso744'));
  begin('c14');for(let j=0;j<4;j++)step();resume();assert.equal(bag(piece),1);
  assert(!g.f('c14s4'));step();resume();assert(g.f('c14s4'));assert.equal(bag(piece),1);
  console.log('PASS II 8.1–8.2',lang,{touches,reloads});
}
