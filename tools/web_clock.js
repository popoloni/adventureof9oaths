#!/usr/bin/env node
// Run after building volume II. Drive the web adapter and the actual lamp
// sequence with the wall clock under test control. No browser dependency.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('dist/UltimoRomano.swiftpm/Resources/gioco.js');
function lampSave(){
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(game,g);
  g.boot('');g.play();g.advance(true);
  for(const a of g.episode().steps.slice(0,2)){g.finishAction(a);g.advance(true);}
  const wall=g.places().find(p=>p.id==='c00s2');
  g.U.reach=g.beginReach(wall,wall.need,1415);
  assert.equal(g.activeShot(),'lamp');
  return g.save();
}
function events(){
  const handlers={};
  return {
    addEventListener(name,fn){handlers[name]=fn;},
    fire(name,e){handlers[name](e);}
  };
}
async function run(){
  let now=250,next,raw=lampSave();
  const rect=()=>({left:0,top:0,width:1500,height:1000});
  const canvas={...events(),style:{},getBoundingClientRect:rect,
    getContext:()=>({save(){},restore(){},setTransform(){},fillRect(){}})};
  const main={querySelector:()=>canvas,getBoundingClientRect:rect};
  const document={...events(),hidden:false,getElementById:()=>null,querySelector:s=>s==='main'?main:null};
  const host={...events(),document,console,clearInterval,performance:{now:()=>now},
    requestAnimationFrame(fn){next=fn;},
    localStorage:{getItem(){return raw;},setItem(_,s){raw=s;}}};
  host.window=host;
  // No image assets in this test. Still run every game frame and hit test.
  const source=game+'\nconst drawFrame=frame;frame=t=>{drawFrame(t);return "[]";};\n';
  vm.runInNewContext(read('platforms/web/browser.js').replace('/*STORAGE*/""','"test"').replace('/*GIOCO*/',()=>source),host);
  await new Promise(resolve=>setImmediate(resolve));
  const state=()=>host.adventure.snapshot();
  function frame(dt){now+=dt;next();}
  function touch(type,x,y){
    canvas.fire('pointer'+type,{button:0,pointerId:1,clientX:x,clientY:y});
  }
  const play=state().targets.find(q=>q.id==='play');
  for(const type of ['down','up'])touch(type,play.x+play.w/2,play.y+play.h/2);
  frame(30);frame(220);
  const before=state().ui;
  const left=before.reach.at-before.previous;
  assert.equal(before.reach.shot,'lamp');
  assert.equal(left,1195);
  // Losing focus during a press must cancel the gesture. Some browsers
  // deliver another animation frame and pagehide before suspending the tab.
  touch('down',700,520);host.fire('blur');
  assert.equal(state().hand,null);
  document.hidden=true;
  now+=1900;document.fire('visibilitychange');host.fire('pagehide');
  frame(30000);document.fire('freeze');
  assert.equal(state().ui.previous,before.previous);
  assert.equal(JSON.parse(raw).resume.reach.remaining,left);
  now+=60000;host.fire('focus');frame(900);
  assert.equal(state().ui.previous,before.previous,'focus while still hidden');
  document.hidden=false;document.fire('visibilitychange');host.fire('pageshow');
  frame(40);
  assert.equal(state().ui.previous,before.previous+40);
  // A second blur, then a direct touch before focus returns. Both event
  // and frame must see the same game time, even without background frames.
  host.fire('blur');now+=120000;
  touch('down',700,520);touch('up',700,520);
  assert.equal(state().ui.previous,before.previous+40);
  frame(left-41);
  assert.equal(state().ui.reach.shot,'lamp');
  assert(!state().story.flags.c00s2);
  frame(1);
  assert.equal(state().ui.reach,null);
  assert(state().story.flags.c00s2);
  assert.equal(state().ui.talk.cue.id,'lamp');
  const logSize=state().story.log.length;
  frame(80);assert.equal(state().story.log.length,logSize);
  console.log('PASS web clock: background frames, overlapping events, touch resume, lamp deadline');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
