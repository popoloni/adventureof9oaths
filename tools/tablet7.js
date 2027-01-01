#!/usr/bin/env node
// Q06. Use the landscape content rectangle as the available safe area in
// Palcoscenico.layoutSubviews(). This is a geometry and input test, not a
// judgement of comfort on a physical screen. Run after tools/build.py all.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const solve=require('./puzzle-route.js'),first=require('../books/01-house-of-tides/qa/rotta.json');
const dist=path.resolve(__dirname,'../dist');
const devices=[[1024,768],[1366,1024]];
const books=fs.readdirSync(dist).filter(f=>f.endsWith('.swiftpm')).map(f=>{
  const dir=path.join(dist,f,'Resources');
  const volume=JSON.parse(fs.readFileSync(path.join(dir,'book.json'))).volume;
  const game=new vm.Script(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'));
  return {volume,game};
}).sort((a,b)=>a.volume-b.volume);
assert.deepEqual(books.map(b=>b.volume),[1,2,3,4,5,6,7]);

// Find a clear square within the target. Clip to the actual drawn area and
// subtract higher priority controls in reverse hit-test order. An unobscured
// square can always slide left and up to an edge of the zone or an obstacle.
function fits(box,obstacles,side){
  const {x,y,right,bottom}=box;
  if(right-x<side||bottom-y<side)return false;
  const xs=[x,...obstacles.map(o=>o.x+o.w)],ys=[y,...obstacles.map(o=>o.y+o.h)];
  return xs.some(u=>u+side<=right&&ys.some(v=>v+side<=bottom&&!obstacles.some(
    o=>o.x<u+side&&o.x+o.w>u&&o.y<v+side&&o.y+o.h>v)));
}
function audit({game,volume},lang,[w,h]){
  const scale=Math.min(w/1500,h/1000),ox=(w-scale*1500)/2,oy=(h-scale*1000)/2;
  const small=new Set(),pages=new Set(),puzzles=new Set(),checked=new Set();
  let time=0,taps=0,stages=0,muted=false,min=Infinity,minTrial=Infinity,minWorld=Infinity,visits=0;
  const g=vm.createContext({
    persist(){return true;},
    audioBus(name,volume){if(muted)assert.equal(volume,0,'sound after mute '+name);},
  });
  game.runInContext(g);
  function frame(){
    g.paint();
    if(g.U.panel==='trial6'){
      const id=g.U.trial6;
      pages.add(id+'/'+g.S.trials6[id].index);
    }
    if(g.U.panel==='puzzle')puzzles.add(g.U.puzzle);
    const group=g.U.trial6?g.U.trial6+'/'+g.S.trials6[g.U.trial6].index:g.U.puzzle||g.S.id;
    for(const [index,q] of g.targets.entries()){
      // Main puzzle targets, choices and controls, including unchosen answers.
      if(!/^(?:pz:|t6:|pick:|motion6$|speed$|item:|bag$|menu$|next$|play$|audio$|silence$|x6|explore6|book$|field6|view6:|return6|earlier6|later6)/.test(q.id))continue;
      // Once both spoons rest on sheet I, the new pair supersedes those
      // two drop sites. Both sites were measured while accepting spoons.
      if(/^pz:town[01]$/.test(q.id)&&g.targets.some(t=>t.id==='pz:pair'))continue;
      if(q.id==='x6ground'||(q.id==='x6find'&&g.U.explore6.say))continue;
      const x=Math.max(0,q.x),y=Math.max(0,q.y),right=Math.min(1500,q.x+q.w),bottom=Math.min(1000,q.y+q.h);
      const later=g.targets.slice(index+1).filter(o=>o.id!==q.id&&o.x<right&&o.y<bottom&&o.x+o.w>x&&o.y+o.h>y);
      const key=[group,q.id,x,y,right,bottom,...later.map(t=>[t.x,t.y,t.w,t.h])].join('/');
      if(checked.has(key))continue;
      checked.add(key);
      const side=Math.min(right-x,bottom-y);
      if(/^(?:pz:|t6:|pick:)/.test(q.id))min=Math.min(min,side*scale);
      if(q.id.startsWith('t6:'))minTrial=Math.min(minTrial,side*scale);
      if(!fits({x,y,right,bottom},later,44/scale))
        small.add(q.id+' '+((right-x)*scale).toFixed(2)+'x'+((bottom-y)*scale).toFixed(2)+(later.length?' clipped':''));
    }
  }
  function tick(ms=55){time+=ms;g.tick(time);g.syncSound();}
  function press(x,y,id){
    // Round to the nearest screen point before converting back just as a
    // finger tap is converted by the iPad view's touch handler.
    x=(Math.round(ox+x*scale)-ox)/scale;y=(Math.round(oy+y*scale)-oy)/scale;
    assert(x>=0&&x<1500&&y>=0&&y<1000);
    assert.equal(g.at(x,y),id,g.S.id+' '+id+' occluded by '+g.at(x,y));
    g.event('down',1,x,y,time+=5);g.event('up',1,x,y,time+=44);
    tick();taps++;
  }
  function tap(id){
    frame();const t=g.targets.find(p=>p.id===id);
    assert(t,g.S.id+' '+id+' unavailable: '+g.targets.map(t=>t.id));
    press(t.x+t.w/2,t.y+t.h/2,id);
  }
  function read(){
    for(let i=0;g.U.talk;i++){assert(i<60,g.S.id+' speech loop');tap('next');solve.funeral(g,tap);}
  }
  function equip(item){
    if(!item||g.U.selected===item)return;
    assert(g.has(item),g.S.id+' missing '+item);
    if(!g.U.panel)tap('bag');
    tap('item:'+item);assert.equal(g.U.selected,item);
  }
  function act(scene,id,item='',answer=null){
    assert.equal(g.S.id,scene);assert(!g.U.talk&&!g.U.choices&&!g.U.panel);
    if(id==='+'){
      equip(item);
      if(!g.U.panel)tap('bag');
      tap('item:'+answer);
    }else{
      equip(item);if(g.U.panel==='bag')tap('back');
      frame();const o=g.places().find(p=>p.id===id);assert(o,scene+'/'+id);
      // Overlapping world objects have their own picker on a shared tap.
      const size=Math.min(Math.min(o.x+o.w,1500)-Math.max(o.x,0),Math.min(o.y+o.h,1000)-Math.max(o.y,0));
      minWorld=Math.min(minWorld,size*scale);press(o.mx,o.my,'');
      if(g.U.choices?.source?.kind==='objects'||g.U.choices?.title==='Che cosa scegli?'){
        const row=g.U.choices.options.find(a=>a[0]===o.title);
        assert(row,id);tap('pick:'+row[1]);
      }
      for(let i=0;g.U.walk||g.U.reach;i++){assert(i<100,scene+' walk');tick(85);}
      solve(g,tap);
      if(answer!==null)tap('pick:'+answer);
    }
    assert(!g.U.choices,scene+' '+id);read();stages++;
  }
  g.boot('');tick();tap(lang);tap('play');tap('menu');tap('audio');tap('silence');
  assert(g.S.mix.every(x=>x===0));muted=true;tap('back');frame();
  tap('motion6');assert(g.S.still6);
  tap('back');read();
  if(volume===1){
    for(const row of first)act(...row);
  }else{
    for(const chapter of g.storyData){
      frame();
      if(g.targets.some(t=>t.id==='explore6')){
        tap('explore6');tap('x6find');tap('x6dismiss');tap('x6map');tap('x6map');tap('x6exit');visits++;
        assert(!g.U.panel);
      }
      tap('book');tap('field6');frame();
      const art=g.targets.find(t=>t.id.startsWith('view6:'));
      if(art){tap(art.id);tap('return6');}
      tap('back');if(g.U.panel)tap('back');
      for(const step of chapter.steps){
        if(step.pair)act(chapter.id,'+',...step.pair);
        else act(chapter.id,step.id,step.need,step.right);
        assert(g.f(step.flag),step.flag);
      }
    }
    const expected=[...new Set(Object.values(g.trialsByStep6))].reduce((n,b)=>n+b.pages.length,0);
    assert.equal(pages.size,expected,'missing trial pages '+[...pages].join(' '));
  }
  assert(g.S.won&&g.U.mode==='end');assert(g.S.mix.every(v=>v===0));assert(g.S.still6);
  return {volume,w,h,lang,stages,taps,pages:pages.size,puzzles:puzzles.size,zones:checked.size,
    visits,min:+min.toFixed(2),minTrial:+minTrial.toFixed(2),minWorld:+minWorld.toFixed(2),motion:g.S.still6,small:[...small]};
}
for(const book of books)for(const device of devices)for(const lang of ['it','en']){
  const result=audit(book,lang,device);
  console.log(JSON.stringify(result));
  assert.deepEqual(result.small,[],'Main controls need a clear 44 pt square');
  assert(result.minWorld>=44);
}
