#!/usr/bin/env node
// Replay the reported touches against the game extracted from the archive.
// No flag injection. Check both the winning path and an early, failed turn.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(path.join(process.argv[2]||'dist','UltimoRomano.swiftpm/Resources/gioco.js'),'utf8'));
let runs=0,touches=0,loads=0;
for(const lang of ['it','en'])for(const assist of ['adventure','classic','story'])for(const x of [1405,1260]){
  let auto='';
  const g=vm.createContext({persist(s){auto=s;return true;}});
  script.runInContext(g);
  g.boot('');g.S.lang=lang;g.S.assist=assist;g.play();g.enter('c01');g.tick(400);
  function paint(id){
    g.paint();
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===id),id+' missing at '+g.currentStep().flag);
  }
  function tap(x,y){
    g.paint();g.event('down',1,x,y,g.T+44);g.event('up',1,x,y,g.T+42);g.paint();touches++;
  }
  function button(id){
    g.paint();const t=g.targets.find(t=>t.id===id);
    assert(t,id+' not in '+g.targets.map(t=>t.id));tap(t.x+t.w/2,t.y+t.h/2);
  }
  function speak(){while(g.U.talk)button('next');}
  function reload(){
    const saved=auto;
    assert(g.boot(saved),g.loadIssue);g.play();
    assert.equal(JSON.stringify(g.S),saved);loads++;
  }
  function locked(){
    g.paint();assert(!g.targets.some(t=>t.id==='pz:continue'));assert(!g.f('c01s1'));
  }
  speak();paint('regata743');
  tap(810,212);assert(!g.f('c01s3'));assert(!g.U.walk);
  tap(x,555);assert(g.f('c01s0'));paint('cresta743');speak();
  tap(x,555);assert.equal(g.U.panel,'puzzle');paint('cresta743');locked();
  button('pz:turn');locked();reload();locked();
  button('pz:wait');paint('riflusso743');button('pz:turn');locked();
  button('pz:wait');paint('cavo743');locked();
  button('pz:turn');reload();paint('cavo743');button('pz:continue');
  assert(g.f('c01s1'));speak();paint('regata743');
  tap(871,580);button('pick:'+g.currentStep().right);assert(g.f('c01s2'));speak();
  tap(810,212);assert(g.f('c01s3'));paint('vittoria743');reload();paint('vittoria743');
  speak();paint('pontile72');
  g.commands=[];g.atmosphere(false);
  const clips=g.commands.filter(c=>c[0]==='clip');
  assert.equal(clips.length,2);
  for(const [,left,top,w,h] of clips){
    assert(!(left<=744&&744<=left+w&&top<=457&&457<=top+h),'Swell above the pier');
    assert(top+h<=414||top>=504,'Water enters the planks');
  }
  runs++;
}
console.log('PASS II · race, house and pier', {runs,touches,loads});
