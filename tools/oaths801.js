'use strict';
// Replay unmodified gestures from the two first runs. Capture the live
// document after each gesture. Reboot a second engine for every snapshot.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const [traces,dist='dist',shots]=process.argv.slice(2);
if(shots)fs.mkdirSync(shots,{recursive:true});
let books=0,loads=0,notes=0;
for(const f of fs.readdirSync(dist).filter(x=>x.endsWith('.swiftpm'))){
 const src=new vm.Script(fs.readFileSync(path.join(dist,f,'Resources','gioco.js'),'utf8'));
 const run=fn=>{const slots=new Map(),g=vm.createContext({persist:fn,readSlot:n=>slots.get(n)||'',writeSlot(n,s){slots.set(n,s);return true;}});
  src.runInContext(g);return g;};
 const q=run(()=>true),v=q.book.volume;
 books++;assert.equal(q.book.revision,'8.0.1');
 function press(id){
   const b=q.targets.find(b=>b.id===id);assert(b,id+' missing '+v);
   const x=b.x+b.w/2,y=b.y+b.h/2;assert.equal(q.at(x,y),id);
   q.event('down',1,x,y,q.T+38);q.event('up',1,x,y,q.T+44);q.frame(q.T+60);
 }
 for(const lang of ['it','en']){
  let raw='',atEnd='',seen=new Map(),captured=new Set(),messages=new Set();
  const g=run(s=>{raw=s;if(g.S.won)atEnd=s;return true;});
  const name=v+lang+'1';
  g.boot('');g.frame(0);
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,name+'.json')))){
   if(!a){assert(g.boot(raw));g.frame(0);continue;}
   if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
   g.frame(a[0]);assert.equal(g.S.id,a[1],name+' '+a[0]);
   const w=g.S.leaf801;
   if(!w||w.art)continue;
   const key=w.step+'-'+w.index+'-'+(w.state.count||0);
   if(seen.has(key))continue;
   seen.set(key,raw);
   for(const c of g.commands)if(c[0]==='txt')messages.add(c[1]);
  }
  assert(atEnd,name+' missing ending');
  for(const [key,save] of seen){
   const w=JSON.parse(save).leaf801;
   assert(w,name+' no checkpoint '+key);
   assert(q.boot(save),name+' '+key+' '+q.loadIssue);
   q.play();q.frame(400);
   assert.equal(q.U.panel,'work801');assert.equal(JSON.stringify(q.S.leaf801),JSON.stringify(w));
   assert(q.targets.length);
   for(const c of q.commands){
    if(c[0]==='txt'){
     assert.equal(typeof c[1],'string');assert(!c[1].includes('~'),c[1]);
     assert(c[3]>0&&c[3]<980,key+' vertical '+JSON.stringify(c));
    }
   }
   for(const b of q.targets){
    assert(b.w>=65&&b.h>=65,b.id+' small');
    assert.equal(q.at(b.x+b.w/2,b.y+b.h/2),b.id);
   }
   const p=q.scribe801.works[w.step][w.index];
   if(p.board&&!w.state.count){
     const wrong=q.targets.find(b=>b.id!=='o801:cell'+(p.order||[0])[0]);
     press(wrong.id);assert(q.S.leaf801.state.error&&!q.S.leaf801.state.count);
   }
   if(p.labels&&!p.choice){
     press('o801:pick'+((p.right+1)%p.labels.length));
     assert(q.S.leaf801.state.error);
   }
   if(p.choice)for(let i=0;i<p.labels.length;i++){
    q.boot(save);q.play();q.frame(400);press('o801:pick'+i);assert.equal(q.scribe801.chosen(p.choice),i);
    assert(q.boot(q.save()));q.play();assert.equal(q.scribe801.chosen(p.choice),i);
   }
   if(shots)fs.writeFileSync(path.join(shots,v+'-'+lang+'-'+key+'.json'),JSON.stringify({save}));
   loads++;
  }
  for(const [step,pages] of Object.entries(g.scribe801.works))for(let j=0;j<pages.length;j++){
    assert(seen.has(step+'-'+j+'-0'),name+' unplayed '+step+' '+j);
  }
  const last=Array.from(seen.values()).pop();assert(q.boot(last));q.play();q.frame(300);
  require('./solve801').unit(q);
  const mid=Array.from(seen.values()).reverse().find(s=>!JSON.parse(s).leaf801.next);
  assert(q.boot(mid));q.play();q.frame(300);require('./solve801').unit(q);
  q.panel('book','menu');q.U.page=1;q.paint();press('o801:list');
  assert.equal(q.U.panel,'oaths801');
  assert.equal(q.targets.some(x=>x.id==='o801:clause8'),v>=3);
  if(v>=3)for(let i=0;i<9;i++){
   press('o801:clause'+i);
   const pat=q.scribe801.t(q.scribe801.clause(i));
   const words=q.commands.filter(x=>x[0]==='txt').map(c=>c[1]).join(' ');
   assert(words.includes(pat),name+' missing clause '+i);
   press('o801:index');notes++;
  }
  if(v===7){
   press('o801:last');
   const words=q.commands.filter(x=>x[0]==='txt').map(c=>c[1]).join(' ');
   for(const p of q.leaves801.final)assert(words.includes(q.scribe801.t(p)),words);
   assert(words.includes(q.scribe801.t(q.leaves801.gloss))&&words.includes('Runa')&&words.includes('Edric'));press('o801:index');
  }
  press('o801:close');assert.equal(q.U.panel,'book');assert.equal(q.U.page,1);
  if(v>1){
   q.panel('bag');q.paint();press('o801:object');
   assert.equal(q.scribe801.object.notes().length,3);press('o801:close');assert.equal(q.U.panel,'bag');
  }
  console.log('PASS',name,seen.size,'states');
 }
}
assert.equal(books,7);console.log('PASS',loads,'reopened pages,',notes,'clause readings');
