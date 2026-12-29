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
let scenes=0,transitions=0,frames=0,total=0,maxOps=0,maxBytes=0;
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
for(const dir of fs.readdirSync(path.join(root,'books')).filter(k=>/^0[1-7]-/.test(k))){
  const book=JSON.parse(read('books/'+dir+'/book.json'));
  const src=read('dist/'+book.package+'.swiftpm/Resources/gioco.js');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(src,g);
  const title=book.package;
  assert.equal(typeof g.atmosphere,'function',title);
  assert.deepEqual(Object.keys(g.weather).sort(),[...g.buildList].sort(),title+' missing or unused cues');
  assert.equal(json(g.weather),json(JSON.parse(read('books/'+dir+'/weather.json'))),title+' stale build');
  function draw(){
    g.commands=[];g.atmosphere(false);g.atmosphere(true);return g.commands;
  }
  for(const id of g.buildList){
    scenes++;
    const ref=title+' '+id,cue=g.weather[id];
    g.boot('');g.U.mode='play';g.enter(id);
    assert.equal(cue.room,g.S.room,ref);
    g.U.talk=null;g.S.talk=null;
    const before=json(g.S);
    const calls=[];
    const render=g.atmosphere;
    g.atmosphere=front=>{calls.push(front);render(front);};
    g.scenery();g.atmosphere=render;
    assert.deepEqual(calls,book.closeups.includes(cue.room)?[false]:[false,true],ref+' scenery integration');
    g.tick(0);g.tick(64);
    assert(g.U.perform>0,ref+' no animation clock');
    const start=json(draw());
    g.panel('menu');g.tick(7061);
    assert.equal(json(draw()),start,ref+' moved during pause');
    g.panel('');g.tick(7331);
    assert.notEqual(json(draw()),start,ref+' inert weather');
    assert.equal(json(g.S),before,ref+' presentation wrote state');
    const events=Object.entries(cue.after||{});
    let previous='';
    for(const [flag,patch] of [['',cue],...events]){
      if(flag){
        assert(g.page().tasks.some(task=>task[0]===flag),ref+' unknown cue flag '+flag);
        g.S.flags[flag]=true;
        transitions++;
      }
      Object.keys(patch).forEach(key=>assert(legal.has(key),ref+' unknown field '+key));
      const state=json(g.S),samples=[];
      for(const clock of [0,201,530,1211,2160,6512,26003000]){
        g.U.perform=clock;
        const ops=draw();
        validate(ops,ref);
        samples.push(json(ops));
      }
      assert.equal(json(g.S),state,ref+' side effect');
      assert.notEqual(json(samples),previous,ref+' unused cue '+flag);
      previous=json(samples);
      if(!flag)assert(new Set(samples).size>=6,ref+' no motion');
      assert.equal(json(draw()),samples.at(-1),ref+' unstable when frozen');
      if(cue.room==='consiglio'&&g.atmosphere.cueFor(id).rain)
        assert.equal(draw().filter(c=>c[0]==='clip').length,3,'rain belongs behind the windows');
    }
  }
}
// Rendering budgets protect the JS → Swift bridge. They measure payload, not device FPS.
assert.equal(scenes,153);
assert(maxOps<=90&&maxBytes<=14000&&total/frames<27,'weather command budget exceeded');
console.log(scenes+' scenes, '+transitions+' story changes, '+frames+' sampled atmosphere frames');
console.log('Draw commands, mean '+(total/frames).toFixed(1)+', peak '+maxOps+', maximum '+maxBytes+' bytes');

