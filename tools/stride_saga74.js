#!/usr/bin/env node
// Run on the same extracted packages that go into the Apple/WebKit jobs.
// Compare with the actual Volume II controller, including delayed frames.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||'dist',games={};
for(const file of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const res=path.join(root,file,'Resources');
  const v=JSON.parse(fs.readFileSync(path.join(res,'book.json'))).volume;
  if(v<2)continue;
  const g=games[v]=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(res,'gioco.js'),'utf8'),g);
  g.boot('');g.play();assert(g.stride74);
}
const ref=games[2],near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b);
let poses=0,roles=0,chapters=0,paths=0,leads=0;
function hasWalk(g){return g.commands.some((c,i,a)=>c[0]==='cut' && a[i+1]?.[0]==='img' && Object.values(g.walkAtlas74).some(p=>a[i+1][1]===p.sheet));}
function verify(g,id){
  let depth=0,clips=0;
  for(const a of g.commands){
    if(a[0]==='save')depth++;
    if(a[0]==='restore')assert(--depth>=0);
    if(a[0]==='cut'){assert(depth);clips++;}
    for(const n of a)if(typeof n==='number')assert(Number.isFinite(n),id+' / '+a);
  }
  assert.equal(depth,0);assert(clips>=5,id);
  const p=g.walkAtlas74[id];
  assert(g.commands.some(c=>c[0]==='img'&&c[1]===p.sheet&&c[6]===p.col*512&&c[7]===p.row*512));
  poses++;
}
for(const v of [3,4,5,6,7]){
  const g=games[v],s=g.stride74,seen=new Set();
  for(const id of Object.keys(g.cast)){
    roles++;const p=g.walkAtlas74[id],m=s.style(id);
    assert(p);assert.equal(m.support<1,id==='lucius'||id==='shen'&&v===7);
    for(const dir of [-1,1]){
      const signatures=new Set();
      for(let j=0;j<90;j++){
        g.commands=[];
        g.actBody(id,750,803,410,dir,(2+j/45)*m.pitch/49,true,false,1,false);
        verify(g,id);signatures.add(JSON.stringify(g.commands));
      }
      assert.equal(signatures.size,90);
      for(const moving of [false,true]){
        g.S.still6=moving;g.commands=[];
        g.actBody(id,750,803,410,dir,2,moving,false,1,false);
        assert(!hasWalk(g));
      }
      g.S.still6=false;
    }
  }
  for(const c of g.storyData){
    g.enter(c.id);if(g.U.talk)g.advance(true);
    const id=g.heroId(),m=s.style(id);
    seen.add(id);chapters++;
    // Two synchronized footfall cues per stride, including the limping lead.
    for(const beat of [m.pitch*m.support,2*m.pitch]){
      assert(!s.contact(beat-3,1));
      assert(s.contact(beat-1,2));
      assert(!s.contact(beat+1,1));
    }
    for(const fast of [true,false]){
      g.S.fast=ref.S.fast=fast;g.U.distance=ref.U.distance=60;
      for(const t of [0,20,110,400,770,1100,3350]){
        near(s.travel(t,626),ref.stride74.travel(t*m.speed,626));
        near(s.advance({start:0,ratio:1},t,330,200),ref.stride74.advance({start:0,ratio:1},t*m.speed,330,200));
      }
    }
    g.U.distance=0;
    g.depart(g.S.x>750?300:1150,g.S.y);
    g.frame(g.T+48);g.frame(g.T+48);
    assert(g.U.walk);assert(hasWalk(g),v+' '+c.id+' story');
    const saved=g.save(),distance=g.U.distance;
    assert(g.boot(saved));g.play();assert(g.U.walk);near(g.U.distance,distance);
    for(let i=0;g.U.walk&&i<190;i++)g.tick(g.T+60);
    assert(!g.U.walk);
    if(g.exploreOpen6()){
      const a=g.walkingAtlas6.area(),d=g.S.explore6.paths[a.id];
      // A narrow lane (e.g. the merchant desk) can be entirely to one
      // side of the screen. Always head for the farther end of its floor.
      const key=(a.room&&a.room(d.at,g.page().ch,d))||a.sites[d.at][1];
      const [lo,hi]=g.expeditions6.views[key]||g.walkingAtlas6.floors[key];
      const goal=d.x<(lo+hi)/2?hi:lo;
      g.exploreTap6('x6ground',goal,845);g.frame(g.T+55);
      const atlas=a.reconstruction&&a.reconstruction(g.page().ch);
      assert.equal(hasWalk(g),!atlas,v+' '+c.id+' explore');
      if(!atlas)paths++;
      g.exploreTap6('x6exit');
    }
    g.S.still6=true;g.depart(800,g.S.y);g.frame(g.T+60);
    assert(!g.U.walk&&!hasWalk(g),v+' '+c.id+' reduced motion');g.S.still6=false;
  }
  leads+=seen.size;
  if(v===3||v===7){
    const c=v===3?'c16':'c13';
    g.enter(c);g.U.perform=415;g.paint();assert(hasWalk(g));
    const first=g.commands.filter(a=>a[0]==='move'&&a[2]>730);
    const actors=g.places().filter(q=>['lucius','shen'].includes(q.actor));
    assert.equal(actors.length,v===3?1:2);
    for(const q of actors)assert(first.some(a=>a[2]===q.foot&&a[1]!==q.mx));
    const raw=g.save();assert(g.boot(raw));g.play();g.paint();
    assert.deepEqual(g.commands.filter(a=>a[0]==='move'&&a[2]>730),first);
    g.S.still6=true;g.paint();assert(!hasWalk(g));g.S.still6=false;
    g.U.perform=2100;g.paint();assert(!hasWalk(g));
  }
}
// A shortening of the support phase must not create skating or a jump.
for(const [v,id] of [[3,'lucius'],[7,'lucius'],[7,'shen'],[4,'shen']]){
  const s=games[v].stride74,m=s.style(id);
  for(const hold of [m.support,2-m.support]){
    let prev;
    for(let j=0;j<=2000;j++){
      const t=j/1000,f=s.step(t,hold,m.pitch,1,m.lift);
      const pivot=f.roll>0?54:-18;
      const y=f.y+pivot*Math.sin(f.roll)+27*Math.cos(f.roll);
      if(t<hold)near(y,0);else assert(y<1e-7);
      if(t>.14*hold&&t<.79*hold)near(f.x+t*m.pitch,hold*m.pitch/2);
      if(prev)assert(Math.hypot(f.x-prev.x,f.y-prev.y)<1);
      if(hold===1)assert.equal(JSON.stringify(f),JSON.stringify(ref.stride74.foot(t,m.pitch,1)));
      prev=f;
    }
  }
}
assert.equal(chapters,100);assert.equal(leads,32);assert(paths>0);
console.log('PASS III–VII',roles,'cast entries,',leads,'leads by volume,',poses,'poses,',chapters,'story chapters,',paths,'exploration walks. Contact, recovery, reduced motion and both limp profiles verified.');
