// Run after a build. Exercise movement, tracking, pause and save/resume.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
for(const folder of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const game=fs.readFileSync(path.join('dist',folder,'Resources/gioco.js'),'utf8');
 let raw='',actors=0;
 const g=vm.createContext({persist:s=>{raw=s;return true}});
 vm.runInContext(game,g);
 for(const id of g.buildList){
  g.boot('');g.U.mode='play';g.enter(id);g.U.talk=null;g.S.talk=null;
  const cast=()=>g.places().filter(q=>q.actor);
  const a=cast();
  if(!a.length)continue;
  const values=a.map(()=>new Set());
  for(let i=0;i<151;i++){
   g.tick(i*80);
   cast().forEach((q,index)=>{
     if(!q.routine){
       g.commands=[];g.performNPC(q);
       values[index].add(JSON.stringify([q.mx,q.my,q.foot,q.direction,g.commands]));
     }
     assert(g.hits(q.mx,q.my).some(h=>h.id===q.id));
     assert(Number.isFinite(q.gait)&&q.x>0&&q.mx<1500);
   });
  }
  assert(values.every(v=>v.size<=1),id+' unmotivated idle sway');
  const current=cast().map(q=>[q.mx,q.my]);
  g.click('menu');g.frame(15000);
  assert.deepEqual(cast().map(q=>[q.mx,q.my]),current);
  assert(g.boot(raw));g.play();
  assert.deepEqual(cast().map(q=>[q.mx,q.my]),current);
  actors+=a.length;
 }
 assert(actors>0);
 console.log(folder,actors,'idle anchors and silhouettes verified');
}
