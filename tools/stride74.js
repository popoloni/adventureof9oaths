#!/usr/bin/env node
// Run against the actual .swiftpm, including an unzipped release.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(process.argv[2]||'dist','UltimoRomano.swiftpm','Resources');
let auto='',poses=0;
const g=vm.createContext({persist(s){auto=s;return true;}});
vm.runInContext(fs.readFileSync(path.join(root,'gioco.js'),'utf8'),g);
const step=g.stride74;
for(const pitch of [115,153,190]){
  for(let i=0;i<2000;i++){
    const t=i/1000,f=step.foot(t,pitch,1);
    // Pivot contact on the floor, then an arc above it. The foot translates
    // backwards at exactly the stage velocity during flat support.
    const u=f.roll>0?54:-18,c=Math.cos(f.roll),s=Math.sin(f.roll);
    const y=f.y+u*s+27*c;
    if(t<1)assert(Math.abs(y)<1e-8);
    else assert(y<=1e-8);
    if(t>.14&&t<.79)assert(Math.abs(f.x+t*pitch-pitch/2)<1e-8);
    const next=step.foot(t+.001,pitch,1);
    assert(Math.hypot(next.x-f.x,next.y-f.y)<1);
  }
}
function begin(ch,fast){
  g.boot('');g.play();g.enter('c'+String(ch).padStart(2,'0'));
  if(g.U.talk)g.advance(true);
  g.S.fast=fast;g.frame(1000);
}
function checked(){
  let depth=0,clips=0;
  for(const a of g.commands){
    if(a[0]==='save')depth++;
    if(a[0]==='restore')assert(--depth>=0);
    if(a[0]==='cut'){
      const poly=a[1];
      assert(depth&&poly.length>=6&&poly.length%2===0&&poly.every(n=>n>=0&&n<=512));clips++;
    }
    assert(a.flat().every(n=>typeof n!=='number'||Number.isFinite(n)));
  }
  assert.equal(depth,0);assert(clips>=5);poses++;
}
const ids=new Set();
for(const ch of [2,7,4,6,0,19])for(const fast of [false,true])for(const dir of [-1,1]){
  begin(ch,fast);const id=g.heroId();ids.add(id);
  const x0=g.S.x,y0=g.S.y;
  for(const dx of [0,5,50,153,440,1030]){
    let prev=-1;
    for(let t=0;t<4000;t+=17){
      const X=step.travel(t,dx);
      assert(X>=prev&&X<=dx);prev=X;
    }
    assert.equal(prev,dx);
  }
  const anchors=new Set();
  for(let i=0;i<120;i++){
    const distance=i*306/120;
    g.U.walk={x:x0+dir*550,y:y0,start:-90,ratio:1};
    g.S.x=x0+dir*distance;
    g.commands=[];g.actBody(id,750,800,400,dir,distance/49,true,false,1,false);
    checked();anchors.add(JSON.stringify(g.commands));
  }
  assert.equal(anchors.size,120);
}
assert.equal(ids.size,6);
for(const fast of [false,true]){
  begin(2,fast);
  const x0=g.S.x,y0=g.S.y;
  g.depart(980,y0);g.frame(g.T+48);g.frame(g.T+48);assert(g.U.walk);checked();
  const saved=g.save();
  assert(g.boot(saved));g.play();assert(g.U.walk);
  for(let j=0;g.U.walk&&j<120;j++)g.frame(g.T+45);
  assert(!g.U.walk);assert.equal(g.S.x,980);
  g.exploreOpen6();
  const d=g.S.explore6.paths.casa;
  g.exploreTap6('x6ground',d.x<700?970:370,812);
  g.frame(g.T+180);checked();
  const paused=g.U.distance;
  assert(g.exploreTap6('x6exit'));assert.equal(g.U.distance,paused);
  g.S.still6=true;g.depart(x0,y0);g.frame(g.T+65);
  assert(!g.U.walk);assert(!g.commands.some(c=>c[0]==='cut'));
}
console.log('PASS II ·',poses,'poses, 6 leads, both headings and speeds, 6000 contact samples, resume, exploration, reduced motion');

// Chapter 2 on iPad. These are elapsed game milliseconds, never CI wall time.
function courtyard(intervals,fast){
  begin(2,fast);
  assert.deepEqual([g.S.x,g.S.y],[718,866]);
  const result=[];
  for(const x of [1186,718]){
    g.depart(x,866);
    let at=g.T,last=g.S.x,i=0;
    while(g.U.walk){
      assert(i<120);
      g.frame(g.T+intervals[i++%intervals.length]);
      assert(Math.abs(x-g.S.x)<Math.abs(x-last));
      last=g.S.x;
    }
    assert.equal(g.S.x,x);assert.equal(g.S.y,866);
    const ms=Math.round(g.T-at);
    assert(ms>=(fast?850:1200)&&ms<=(fast?1280:1650),ms);
    result.push(ms);
  }
  return result;
}
for(const fast of [false,true]){
  const normal=courtyard([1000/30],fast);
  const late=courtyard([330],fast);
  const jitter=courtyard([330,250,375,375,250,300],fast);
  assert(normal.every(ms=>ms<=(fast?950:1300)));
  console.log('PASS II · courtyard ms · fast',fast,'30 Hz',normal,'330 ms',late,'jitter',jitter);
  begin(2,fast);
  // A paused or suspended game must not bank movement time.
  g.depart(1186,866);g.frame(g.T+45);
  let x=g.S.x;
  g.panel('menu');g.frame(g.T+5200);assert.equal(g.S.x,x);
  g.panel('');g.frame(g.T+3000);assert(g.S.x>x&&g.S.x-x<55);
  const saved=g.save();
  assert(g.boot(saved));g.play();x=g.S.x;
  g.frame(98000);assert.equal(g.S.x,x);
  g.frame(98330);assert(g.S.x>x&&g.S.x<1186);
  // Exploration uses absolute elapsed time and the same new cruising speed.
  const length=900;
  const speed=(step.travel(900,length)-step.travel(300,length))/600;
  assert(Math.abs(speed-(fast?.55:.38625))<1e-8);
}
