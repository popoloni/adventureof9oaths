#!/usr/bin/env node
// Run against all seven built or unpacked Playgrounds projects. Time is
// the clock supplied by the view, independent of how fast the CI host runs.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||'dist';
const books=new Map();
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(root,name,'Resources','gioco.js'),'utf8'),g);
  const v=g.book.volume;
  assert(!books.has(v));
  books.set(v,g);
}
assert.deepEqual([...books.keys()].sort(),[1,2,3,4,5,6,7]);

// One test floor per chapter. The west wing includes a turn around a chest.
const maree=('sveglia stivali cortile2 candela arco domanda v6capo canto riparazione carte '+
  'ostaggio i_reti isola i_cala rientro14 cucina15 prima16 notte17 fuori scrivano').split(' ');
const profiles=[[1000/30],[330],[330,250,375,375,250,300]];
function begin(g,id,fast){
  assert(g.boot(''));g.play();g.enter(id);
  if(g.U.talk)g.advance(true);require('./puzzle-route.js').funeral(g);
  g.S.fast=fast;g.frame(1000);
  assert.equal(g.S.id,id);
  g.depart(g.S.x+(g.S.x>750?-468:468),g.S.y);
  assert(g.U.walk);
}
function measure(g,id,fast,intervals){
  begin(g,id,fast);
  const w=g.U.walk,at=g.T,areas=g.navigationMesh().areas;
  const route=[...(w.via||[]),w];
  if(id==='notte17')assert(route.length>1);
  let length=0,last=g.S;
  for(const leg of route){
    length+=Math.hypot(leg.x-last.x,leg.y-last.y);
    last=leg;
  }
  if(g.page().ch===2)assert.equal(length,468);
  const who=g.heroId(),v=g.book.volume;
  const speed=v===1 ? (fast ? .72 : .405) : (fast ? .55 : .38625)*(who==='lucius' ? .72 : 1);
  const label=[v,id,who,fast?'fast':'normal',intervals.join('/')].join(' ');
  let i=0,dropped=0;
  while(g.U.walk){
    const from={x:g.S.x,y:g.S.y},before=g.U.distance;
    const dt=intervals[i++%intervals.length];
    dropped+=Math.max(0,dt-360);
    assert(i<160,label+' did not arrive');
    if(g.page().ch===2||id==='notte17'||who==='lucius')g.frame(g.T+dt);
    else g.tick(g.T+dt);
    const step=g.U.distance-before;
    assert(step>0&&step<=speed*Math.min(360,dt)+.001,label+' unexpected step '+step);
    assert(g.clearSegment(areas,from,g.S),label+' crossed obstacle');
  }
  assert.equal(g.S.x,w.x,label);assert.equal(g.S.y,w.y,label);
  const ms=g.T-at,cruise=length/speed;
  // Allow for ramps, one callback per leg and the 15 ms discarded on
  // occasional 375 ms intervals. Never accept frame-rate-dependent drift.
  const margin=(v===1?0:95)+route.length*Math.max(...intervals)+dropped;
  assert(ms>=cruise-.01&&ms<=cruise+margin,label+' '+ms+' ms, expected '+cruise+' + '+margin);
  return Math.round(ms);
}
function resume(g,id,fast){
  begin(g,id,fast);
  const {x,y}=g.U.walk;
  g.frame(g.T+90);
  const paused=g.U.distance;
  g.panel('menu');g.frame(g.T+4300);assert.equal(g.U.distance,paused);
  g.panel('');g.frame(g.T+3000);
  assert(g.U.distance>paused&&g.U.distance-paused<=65);
  const saved=g.save(),distance=g.U.distance;
  assert(g.boot(saved));g.play();assert(g.U.walk);
  g.frame(98000);assert.equal(g.U.distance,distance);
  g.frame(98330);assert(g.U.distance>distance+95);
  for(let i=0;g.U.walk&&i<12;i++)g.frame(g.T+330);
  assert(!g.U.walk);assert.equal(g.S.x,x);assert.equal(g.S.y,y);
}
for(const v of [...books.keys()].sort()){
  const g=books.get(v),ids=v===1?maree:g.buildList;
  assert.equal(ids.length,20);
  assert.deepEqual(Array.from(ids,id=>g.scenes[id].ch),Array.from({length:20},(_,i)=>i));
  for(const fast of [false,true]){
    for(const id of ids){
      const times=profiles.map(intervals=>measure(g,id,fast,intervals));
      if(id===ids[2]||g.heroId()==='lucius'){
        console.log('Volume',v,id,g.heroId(),fast?'fast':'normal','ms (30 Hz, 330, jitter)',times);
      }
    }
    resume(g,ids[2],fast);
    if(v===1)resume(g,'notte17',fast);
  }
  if(v>=3){
    for(const id of Object.keys(g.cast)){
      const style=g.stride74.style(id);
      const expected=id==='lucius' ? .72 : id==='shen'&&v===7 ? .81 : 1;
      assert.equal(style.speed,expected);
      assert.equal(style.support<1,expected<1);
    }
  }
}
// Lucius and Shen also enter during dialogue. Compare on-screen feet,
// not hotspot centres. The dialogue clock must retain its own upper bound.
function arrivals(g,id,dt){
  assert(g.boot(''));g.play();g.enter(id);g.frame(0);
  const cast=g.places().filter(q=>q.actor==='lucius'||q.actor==='shen');
  assert.equal(cast.length,id==='c16'?1:2);
  function feet(){
    return Array.from(cast,q=>{
      const anchors=g.commands.filter(c=>c[0]==='move'&&c[2]===q.foot&&Math.abs(q.mx-c[1])<200);
      assert.equal(anchors.length,1,q.actor);
      return anchors[0][1];
    });
  }
  const route=[feet()];
  for(let ms=dt;ms<=990;ms+=dt){
    g.frame(ms);
    if(ms%330===0)route.push(feet());
    if(ms===330&&dt===330){
      assert.equal(g.U.perform,90);
      const saved=g.save();
      assert(g.boot(saved));g.play();g.frame(ms);
      assert.deepEqual(feet(),route[1]);
    }
  }
  for(const [i,q] of cast.entries()){
    const gap=route.map(p=>Math.abs(p[i]-q.mx));
    assert(gap[0]>gap[1]&&gap[1]>0&&gap[1]>gap[2]&&gap[3]===0,q.actor);
  }
  g.enter(id);g.frame(g.T);
  assert.deepEqual(feet(),route[0]);
  return route;
}
for(const [v,id] of [[3,'c16'],[7,'c13']]){
  const g=books.get(v);
  assert.deepEqual(arrivals(g,id,330),arrivals(g,id,33));
}
console.log('PASS 7 volumes, 140 chapters, 840 walks, waypoint, pause, recovery, limp speeds and dialogue arrivals');
