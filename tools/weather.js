#!/usr/bin/env node
// Run after python3 tools/build.py all. Verify both render passes across the
// complete games, not just the drawing functions on invented scene fixtures.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const json=JSON.stringify;
const legal=new Set(['room','fire','dust','tone','wind','rain','fog','sea','leaves','gulls',
  'ash','echo','smoke','backwash','drip','after']);
const clocks=[0,201,530,1211,2160,6512,26003000];
// The island script installs additional cues and replaces the old beach
// sequence with the returning tide, triggered in the tomb.
const shore='isola i_conca i_muro i_cappella i_riparo i_gradoni i_soglia'.split(' ');
const offshore='i_reti i_costa i_rimessa i_imbarco i_eco i_mare i_cala i_affiora i_canale'.split(' ');
const customMotion=['v6capo','v6bianco','crollo18'];
let scenes=0,transitions=0,frames=0,total=0,maxOps=0,maxBytes=0,withoutCue=0,reduced=0;
function validate(commands,context){
  let depth=0;
  for(const [op,...values] of commands){
    assert(['box','clip','poly','oval','save','restore'].includes(op),context+' invalid drawing primitive '+op);
    if(op==='save')depth++;
    if(op==='restore')assert(--depth>=0,context+' unbalanced restore');
    if(op==='clip')assert(depth>0,context+' clip leaked');
    for(const n of values.flat()){
      if(typeof n==='string')assert(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(n),context+' '+n);
      else assert(n===null||typeof n==='boolean'||Number.isFinite(n),context+' invalid geometry');
    }
  }
  assert.equal(depth,0,context);
  maxOps=Math.max(maxOps,commands.length);
  maxBytes=Math.max(maxBytes,Buffer.byteLength(json(commands)));
  total+=commands.length;frames++;
}
function deckWater(commands,ref,[top,bottom]){
  // Only the two exposed bands of water may carry crests, behind the crew.
  const crests=commands.filter(op=>op[0]==='poly'&&op[3]==='#cff9ff69').map(op=>op[1]);
  assert.equal(crests.length,12,ref+' wave count');
  for(const [lo,hi] of [[0,630],[830,1500]]){
    const side=crests.filter(points=>points.length===6&&points.every((n,i)=>i%2?n>=top&&n<=bottom:n>=lo&&n<=hi));
    assert.equal(side.length,6,ref+' waves outside water '+lo);
  }
  return json(crests);
}
for(const dir of fs.readdirSync(path.join(root,'books')).filter(k=>/^0[1-7]-/.test(k))){
  const book=JSON.parse(read('books/'+dir+'/book.json'));
  const src=read('dist/'+book.package+'.swiftpm/Resources/gioco.js');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(src,g);
  const title=book.package;
  assert.equal(typeof g.atmosphere,'function',title);
  assert.equal(typeof g.atmosphere.cueFor,'function',title+' missing cue resolver');
  const first=book.volume===1,base=JSON.parse(read('books/'+dir+'/weather.json'));
  const ids=new Set(g.buildList);
  assert.equal(ids.size,first?107:20,title+' scene count');
  assert.equal(ids.size,g.buildList.length,title+' duplicate scene');
  // Compare the embedded source before story scripts install their overlays.
  const packed=src.match(/^var weather=(.*);$/m);
  assert(packed,title+' missing weather payload');
  assert.deepEqual(JSON.parse(packed[1]),base,title+' stale build');
  if(first){
    const expected=new Set([...Object.keys(base),...shore,...offshore]);
    assert.equal(expected.size,48);
    assert.deepEqual(Object.keys(g.weather).sort(),[...expected].sort(),title+' island cues');
    for(const id of expected){
      assert(ids.has(id),title+' unknown weather scene '+id);
      if(base[id]&&id!=='isola')assert.equal(json(g.weather[id]),json(base[id]),id+' modified base cue');
      if(shore.includes(id))assert.equal(g.weather[id].after.i_fuga.rain,1,id+' missing rising tide');
    }
    // The trigger is a choice inside the tomb, not a local task of each beach.
    g.boot('');g.U.mode='play';g.enter('sotto');g.advance(true);
    Object.assign(g.S.flags,{i_eco:true,i_gancio:true,i_affido:true});
    g.places().find(p=>p.id==='varco').action();g.decision(1);
    assert(g.f('i_fuga')&&g.U.talk.next==='i_soglia',title+' missing escape trigger');
  }else{
    assert.deepEqual(Object.keys(g.weather).sort(),[...ids].sort(),title+' missing or unused cues');
    assert.equal(json(g.weather),json(base),title+' altered cues');
  }
  let backgroundEnd;
  function draw(){
    g.commands=[];g.atmosphere(false);backgroundEnd=g.commands.length;
    g.atmosphere(true);return g.commands;
  }
  for(const id of g.buildList){
    scenes++;
    const ref=title+' '+id,cue=g.weather[id];
    g.boot('');g.U.mode='play';g.enter(id);
    if(cue)assert.equal(cue.room,g.S.room,ref);
    g.U.talk=null;g.S.talk=null;
    const before=json(g.S);
    const calls=[];
    const render=g.atmosphere;
    g.atmosphere=front=>{calls.push(front);render(front);};
    g.scenery();g.atmosphere=render;
    const detail=book.closeups.includes(g.S.room)||first&&id==='reperti5';
    assert.deepEqual(calls,detail?[false]:[false,true],ref+' scenery integration');
    const scenery=()=>{g.commands=[];g.scenery();return json(g.commands);};
    if(first){
      // Reduced motion must hold even the scripted mist, flags and collapse,
      // without changing the saved animation time.
      g.S.still6=true;g.U.perform=0;const still=scenery();
      g.U.perform=6512;
      assert.equal(scenery(),still,ref+' moved with reduced motion');
      assert.equal(g.U.perform,6512,ref+' lost animation clock');
      delete g.S.still6;g.U.perform=0;reduced++;
    }
    g.tick(0);g.tick(64);
    assert(g.U.perform>0,ref+' no animation clock');
    const start=json(draw()),startScene=scenery(),time=g.U.perform;
    g.panel('menu');g.tick(7061);
    assert.equal(g.U.perform,time,ref+' clock ran in menu');
    assert.equal(json(draw()),start,ref+' moved during pause');
    g.panel('');g.tick(7331);
    assert(g.U.perform>time,ref+' clock failed to resume');
    // The pulse over the new Echo image has a deliberately quantized tint.
    const echo=first&&id==='i_eco';
    // The logical room is still needed for saves, but its fire, spray or
    // gulls do not belong on a replacement painting. Verify silence on
    // each static set, and motion only on its rain and Echo variants.
    const repainted=book.volume===2&&![0,1,2,5,6].includes(g.page().ch);
    const moving=()=>!repainted||id==='c09'||id==='c10'&&g.f('c10s3')||
      id==='c15'&&g.f('c15s1')&&!g.f('c15s2');
    if(!moving())assert.equal(json(draw()),'[]',ref+' foreign overlay');
    if(cue&&!echo&&moving())assert.notEqual(json(draw()),start,ref+' inert weather');
    assert.equal(json(g.S),before,ref+' presentation wrote state');
    if(!cue){
      assert(first,ref+' missing cue');
      assert.equal(start,'[]',ref+' leaked previous cue');
      const scripted=customMotion.includes(id);
      if(scripted)assert.notEqual(scenery(),startScene,ref+' inert custom effect');
      for(const clock of clocks){
        g.U.perform=clock;
        assert.equal(draw().length,0,ref+' stray weather');
        const view=scenery();
        assert.equal(scenery(),view,ref+' unstable when frozen');
        if(!scripted)assert.equal(view,startScene,ref+' unexpected idle motion');
      }
      assert.equal(json(g.S),before,ref+' custom scenery wrote state');
      // Do not dilute the bridge budget with frames that have no weather.
      withoutCue++;continue;
    }
    const events=Object.entries(cue.after||{});
    let previous='';
    for(const [flag,patch] of [['',cue],...events]){
      if(flag){
        const owner=first&&flag==='p10segreto'?'v10dietro':
          first&&flag==='i_onda'?'tempesta':id;
        if(!(first&&shore.includes(id)&&flag==='i_fuga'))
          assert(g.scenes[owner].tasks.some(task=>task[0]===flag),ref+' unknown cue flag '+flag);
        g.S.flags[flag]=true;
        transitions++;
      }
      Object.keys(patch).forEach(key=>assert(legal.has(key),ref+' unknown field '+key));
      const resolved=g.atmosphere.cueFor(id);
      for(const [k,v] of Object.entries(patch))assert.equal(resolved[k],v,ref+' ignored '+flag+' '+k);
      const state=json(g.S),samples=[],waves=new Set();
      for(const clock of clocks){
        g.U.perform=clock;
        const ops=draw();
        validate(ops,ref);
        // The storm uses the fog plate, whose horizon lies lower.
        if(first&&(id==='i_imbarco'||id==='i_mare'))
          waves.add(deckWater(ops.slice(0,backgroundEnd),ref,id==='i_mare'?[512,562]:[425,538]));
        samples.push(json(ops));
      }
      if(waves.size)assert.equal(waves.size,clocks.length,ref+' static crests');
      assert.equal(json(g.S),state,ref+' side effect');
      if(!moving()&&previous)assert(samples.every(v=>v==='[]'),ref+' old scene effect '+flag);
      else assert.notEqual(json(samples),previous,ref+' unused cue '+flag);
      previous=json(samples);
      if(!moving())assert(samples.every(v=>v==='[]'),ref+' stray effect');
      else if(!flag||repainted)assert(new Set(samples).size>=(echo?3:6),ref+' no motion');
      assert.equal(json(draw()),samples.at(-1),ref+' unstable when frozen');
      if(cue.room==='consiglio'&&g.atmosphere.cueFor(id).rain)
        assert.equal(draw().filter(c=>c[0]==='clip').length,3,'rain belongs behind the windows');
    }
  }
}
// Rendering budgets protect the JS → Swift bridge. They measure payload, not device FPS.
assert.equal(scenes,227);assert.equal(withoutCue,59);assert.equal(reduced,107);
assert.equal(transitions,46);assert.equal(frames,(scenes-withoutCue+transitions)*clocks.length);
assert(maxOps<=90&&maxBytes<=14000&&total/frames<27,'weather command budget exceeded');
console.log(scenes+' scenes, '+transitions+' story changes, '+frames+' sampled atmosphere frames');
console.log(withoutCue+' scenes with separate scenery checks, '+reduced+' reduced-motion checks');
console.log('Draw commands, mean '+(total/frames).toFixed(1)+', peak '+maxOps+', maximum '+maxBytes+' bytes');

