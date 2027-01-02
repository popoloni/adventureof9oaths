#!/usr/bin/env node
// Beta 8. Use the landscape content rectangle as the available safe area in
// Palcoscenico.layoutSubviews(). This is a geometry and input test, not a
// judgement of comfort on a physical screen. Run after tools/build.py all.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const solve=require('./puzzle-route.js'),first=require('../books/01-house-of-tides/qa/rotta.json');
const dist=path.resolve(__dirname,'../dist');
const devices=[[1024,768],[1366,1024]];
// These 7.x boards remain in the game solely to resume old saves. New
// games must complete their replacements on foot (the per-step assertions
// below still require each flag to be earned and each new gesture to land).
const onFoot={2:['c08s2'],3:['c15s3'],4:['c13s1','c13s4'],6:['c09s4'],7:['c11s4']};
const selected=process.argv.slice(2).map(Number);
assert(selected.every(n=>Number.isInteger(n)&&n>=1&&n<=7));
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
  const maps=new Set(),small=new Set(),pages=new Set(),puzzles=new Set(),checked=new Set();
  let time=0,taps=0,stages=0,muted=false,min=Infinity,minTrial=Infinity,minWorld=Infinity,minRoute=Infinity,walks=0,observations=0,blocked=0;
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
      // A finding card takes priority over the underlying scene for the
      // duration of the message. Audit the scene before and after the card.
      if(g.U.finding8 && !g.U.panel && q.id!=='w8:done' && q.id!=='w8:compare')continue;
      if(!/^(?:m801:|o801:|w8:|pz:|t6:|pick:|motion6$|speed$|item:|bag$|menu$|next$|play$|audio$|silence$|x6|explore6|book$|field6|view6:|return6|earlier6|later6)/.test(q.id))continue;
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
      if(q.id.startsWith('w8:'))minRoute=Math.min(minRoute,side*scale);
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
    require('./solve801')(g,tap);
    for(let i=0;g.U.talk;i++){assert(i<60,g.S.id+' speech loop');tap('next');solve.funeral(g,tap);require('./solve801')(g,tap);}
  }
  function arrive(){
    for(let i=0;g.U.walk||g.U.reach;i++){assert(i<100,g.S.id+' walk');tick(85);}
    frame();
  }
  function visit(id){
    tap('w8:'+id);arrive();
    if(id.startsWith('go:')){
      assert.equal(g.world8.current().d.at,Number(id.slice(3)),g.S.id+' '+id);
      walks++;
    }else if(id.startsWith('see:')){
      assert(g.U.finding8?.text,g.S.id+' missing observation');
      observations++;
    }
    if(g.U.finding8){tap('w8:done');assert(!g.U.finding8);}
    if(g.U.talk)read();
  }
  function reach(step){
    for(let n=0;n<16;n++){
      frame();
      const r=g.world8.current();
      if(!r)return;
      if(!maps.has(r.a.id)){
        assert(!g.targets.some(t=>t.id==='explore6'));
        tap('w8:map');assert.equal(g.U.panel,'map8');
        frame();
        const unknown=g.targets.find(t=>t.id.startsWith('w8:route:')&&!r.d.visited.includes(+t.id.split(':')[2]));
        if(unknown){
          const from=r.d.at;
          tap(unknown.id);assert(g.U.mapReason8 && g.U.panel==='map8');
          assert.equal(r.d.at,from,'Jumped to an unknown location');blocked++;
        }
        tap('w8:close');assert(!g.U.panel);maps.add(r.a.id);
        frame();
        const clue=g.targets.find(t=>t.id.startsWith('w8:see:'));
        if(clue){
          visit(clue.id.slice(3));
          assert.equal(g.currentStep().flag,step.flag,'Reading a clue advanced the story');
        }
      }
      if(!r.away)return;
      const path=g.world8.route(r,r.home,false);
      assert(path?.length>1,g.S.id+' no route '+step.flag);
      visit('go:'+path[1]);
    }
    assert.fail('Navigation loop '+step.flag);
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
      const x=Math.max(0,o.x),y=Math.max(0,o.y),right=Math.min(1500,o.x+o.w),bottom=Math.min(1000,o.y+o.h);
      const buttons=g.targets.filter(q=>q.x<right&&q.y<bottom&&q.x+q.w>x&&q.y+q.h>y);
      assert(fits({x,y,right,bottom},buttons,44/scale),scene+' '+id+' no clear 44 pt world target');
      minWorld=Math.min(minWorld,Math.min(right-x,bottom-y)*scale);
      if(id.startsWith('soglia8_'))minRoute=Math.min(minRoute,Math.min(right-x,bottom-y)*scale);
      press(o.mx,o.my,'');
      if(g.U.choices?.source?.kind==='objects'||g.U.choices?.title==='Che cosa scegli?'){
        const row=g.U.choices.options.find(a=>a[0]===o.title);
        assert(row,id);tap('pick:'+row[1]);
      }
      arrive();
      solve(g,tap);
      if(volume===2 && ['c07s3','c08s2'].includes(g.currentStep().flag) && g.U.choices && g.currentStep().kind!=='=')tap('pick:0');
      else if(answer!==null&&!g.S.leaf801)tap('pick:'+answer);
    }
    assert(!g.U.choices,scene+' '+id);read();stages++;
  }
  g.boot('');assert.equal(g.book.revision,'8.0.1');tick();tap(lang);tap('play');tap('menu');tap('audio');tap('silence');
  assert(g.S.mix.every(x=>x===0));muted=true;tap('back');frame();
  tap('motion6');assert(g.S.still6);
  tap('back');read();
  if(volume===1){
    for(const row of first){
      if(row[0]==='sbarco' && ['vai_salita','vai_cortile','vai_ala'].includes(row[1])){
        const room=row[1].slice(4);
        act('sbarco','soglia8_'+room);walks++;
        assert.equal(g.here6(),room);
        assert.equal(g.S.bag.filter(k=>k==='cassa6').length,1);
      }else act(...row);
    }
  }else{
    for(const chapter of g.storyData){
      frame();
      tap('book');tap('field6');frame();
      const art=g.targets.find(t=>t.id.startsWith('view6:'));
      if(art){tap(art.id);tap('return6');}
      tap('back');if(g.U.panel)tap('back');
      for(const step of chapter.steps){
        if(volume===4 && step.flag==='c13s4')visit('see:6');
        if(volume===3 && step.flag==='c15s3'){
          for(const j of [1,4,5])visit('go:'+j);
          visit('see:5');assert(g.world8.extra().six && !g.S.flags.c15s3);
        }
        reach(step);
        if(step.pair)act(chapter.id,'+',...step.pair);
        else {
          const repeat=volume===4 && step.flag==='c13s4'?3:
            volume===6 && step.flag==='c17s4'||volume===4 && step.flag==='c13s1'?2:1;
          for(let n=1;n<=repeat;n++)act(chapter.id,step.id,step.need,n===repeat?step.right:null);
        }
        assert(g.f(step.flag),step.flag);
      }
    }
    assert.equal(maps.size,g.expeditions6.areas.length,'Missing maps');
    assert(walks>0 && observations>0 && blocked>0,'Missing Beta 8 navigation');
    const old=(onFoot[volume]||[]).map(id=>g.trialsByStep6[id]);
    const specs=[...new Set(Object.values(g.trialsByStep6))];
    for(const spec of specs){
      const ids=Object.keys(g.trialsByStep6).filter(id=>g.trialsByStep6[id]===spec);
      spec.pages.forEach((_,n)=>{
        const seen=ids.some(id=>pages.has(id+'/'+n));
        assert.equal(seen,!old.includes(spec),'Unexpected trial coverage '+ids+' page '+n);
      });
    }
  }
  assert(g.S.won&&g.U.mode==='end');assert(g.S.mix.every(v=>v===0));assert(g.S.still6);
  return {volume,w,h,lang,stages,taps,pages:pages.size,puzzles:puzzles.size,zones:checked.size,
    visits:maps.size,walks,observations,blocked,min:+min.toFixed(2),minTrial:+minTrial.toFixed(2),
    minRoute:+minRoute.toFixed(2),minWorld:+minWorld.toFixed(2),motion:g.S.still6,small:[...small]};
}
for(const book of books.filter(b=>!selected.length||selected.includes(b.volume)))for(const device of devices)for(const lang of ['it','en']){
  const result=audit(book,lang,device);
  console.log(JSON.stringify(result));
  assert.deepEqual(result.small,[],'Main controls need a clear 44 pt square');
  assert(result.minWorld>=44 && result.minRoute>=44);
}
