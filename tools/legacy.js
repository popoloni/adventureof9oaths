// Feed a clean Beta 2 build (no save writer from the new runtime) to the current
// game. Test every chapter, item, decision and pending motion in both players'
// common JS engine. The driver never changes a flag in the loaded game.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2];
if(!root)throw Error('node tools/legacy.js /path/to/old/dist');
const first=JSON.parse(fs.readFileSync('tools/route_maree_beta2.json'));
for(const pkg of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const read=p=>fs.readFileSync(p,'utf8');
 const file=path.join(pkg,'Resources','gioco.js');
 const old=vm.createContext({persist:()=>true}),slots={};
 let writes=0,loads=0,choices=0,ground=0,retired=0;
 const g=vm.createContext({persist:()=>{writes++;return true},readSlot:i=>slots[i]});
 vm.runInContext(read(path.join(root,file)),old);
 vm.runInContext(read(path.join('dist',file)),g);
 old.boot('');old.play();assert.equal(old.S.rev,1);
 function sample(){
   const raw=old.save(),status=old.U;
   assert(g.boot(raw),pkg+' '+old.S.id+' '+g.loadIssue);g.play();loads++;
   for(const k of ['id','flags','bag','log','memory','talk'])
     assert.equal(JSON.stringify(g.S[k]),JSON.stringify(old.S[k]),k);
   // The new shore walk lanes constrain objects to y=911 instead of 917.
   const expectedGround=JSON.parse(JSON.stringify(old.S.loose||[]));
   if([2,7].includes(g.book.volume)&&old.S.id==='c06')
     for(const p of expectedGround)if(p.x===808&&p.y===917)p.y=911;
   assert.equal(JSON.stringify(g.S.loose||[]),JSON.stringify(expectedGround));
   if(status.choices)choices++;
   if((status.choices||status.walk||status.reach)&&!g.S.resume){
     assert.equal(pkg,'Maree.swiftpm');
     assert(!g.U.choices&&!g.U.walk&&!g.U.reach);
     assert(g.places().length>0,'must be able to resume the scene');
     retired++;
   }else{
     if(status.choices)assert.equal(JSON.stringify(g.U.choices.options),JSON.stringify(status.choices.options));
     for(const k of ['walk','reach'])if(status[k])assert.equal(g.U[k]?.obj?.id,status[k].obj?.id);
   }
   if(old.S.loose?.length)ground++;
   if(loads<=3){slots[loads]=raw;assert.equal(g.slotRead(loads).raw,raw);}
   assert.equal(writes,0,'migration wrote over an original');
 }
 const route=old.storyData?old.storyData.flatMap(c=>c.steps.map(a=>a.pair?[c.id,'+',...a.pair]:
   [c.id,a.id,a.need,a.options?a.right:null])):first;
 const done=()=>{while(old.U.talk)old.advance(true);};
 for(const [scene,key,item,reply] of route){
   sample();done();assert.equal(old.S.id,scene);
   if(key==='+'){old.combine(item,reply);continue;}
   const q=old.places().find(p=>p.id===key);
   old.U.selected=item||'';
   old.go(q);
   if(old.U.walk){
     sample();old.tick(old.T+1);while(old.U.walk)old.tick(old.T+80);
     if(old.U.reach){sample();old.tick(old.U.reach.at);}
   }
   if(reply!==null){sample();old.decision(reply);}
   if(old.S.bag.length&&!old.U.talk?.next&&!old.U.choices&&!old.book.closeups.includes(old.S.room)){
     const raw=old.save(),k=old.S.bag[0];done();old.act(old.placement(k,808,917),k);sample();old.boot(raw);old.play();
   }
 }
 done();sample();assert(g.S.won);
 const corrupt=JSON.parse(slots[1]);corrupt.resume={scene:corrupt.id,walk:{x:405,y:881,id:'missing-reference'}};corrupt.talk=null;
 assert(!g.boot(JSON.stringify(corrupt)));assert(g.S.won);
 assert.equal(retired,pkg==='Maree.swiftpm'?29:0);
 console.log('PASS',pkg,{loads,choices,ground,retired});
}
