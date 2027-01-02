'use strict';
// Recover six moments per book from ordinary, completed touch playthroughs.
// The simulator gets only genuine saves; no invented inventory or flags.
// node tools/scene_samples74.js <traces> <dist> <temporary output> [volume...]
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist,dest,...volumes]=process.argv.slice(2);
assert(traces&&dist&&dest);
const plans={
  2:process.env.ROMANO745?['c07s0','c08s0:2','c08s4:4','c09s5:0','c14s3:2','c15s5:1']:process.env.ROMANO744?['c04s3:9','c05s3:6','c06s2','c08s1','c11s5:1','c19s2']:process.env.ROMANO743?['c00s0','c00s5','c01s0','c01s3','c02:3','c02s0']:process.env.ROMANO742?['c00s2:1','c00s5','c02s5','c12s2:7','c14s4:3','c19s3']:process.env.ROMANO741?['c00s0','c00s2:1','c00s3:1','c00s5','c00s5:6','c00s5:7']:['c01s3:1','c03s2','c06s3','c14s3','c11s5','c13s4'],
  3:['c00s2','c06s1','c07s5','c11s4:1','c13s3:1','c14s4:2'],
  4:['c00s1','c07s4','c09s3','c10s3','c11s4:2','c13s4:1'],
  5:['c02s1','c04s4','c09s3','c10s3:1','c15s4:1','c18s0:1'],
  6:['c00s2','c01s2','c03s0','c06s4','c09s4','c14s3'],
  7:['c11s2','c12s2','c12s5:3','c13s4','c14s5','c19s2']
};
fs.mkdirSync(dest,{recursive:true});
const sought=volumes.length?volumes.map(Number):[2,3,4,5,6,7],done=[];
for(const pkg of fs.readdirSync(dist).filter(f=>f.endsWith('.swiftpm')).sort()){
 const root=path.join(dist,pkg,'Resources'),meta=JSON.parse(fs.readFileSync(path.join(root,'book.json'))),v=meta.volume;
 if(!sought.includes(v))continue;
 const script=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
 const list=[],captions=[],maps=[];
 for(const lang of ['it','en']){
  const samples=new Map(),places=new Map(),slots=new Map(),id=v+lang+'0';let auto='';
  const g=vm.createContext({
   persist(s){auto=s;const d=g.U.talk;
     if(d&&(d.step74||d.storyKey6)){
      const k=(d.step74||d.storyKey6)+(d.index?':'+d.index:'');
      if(!samples.has(k))samples.set(k,s);
     }
     return true;},
   readSlot(i){return slots.get(i)||'';},writeSlot(i,s){slots.set(i,s);return true;}
  });
  script.runInContext(g);g.boot('');g.frame(0);
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,id+'.json')))){
   if(!a){assert(auto&&g.boot(auto));g.frame(0);}
   else if(a.length===3){
     g.frame(a[0]);assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);
     if(meta.beta===8&&!g.U.walk&&!g.U.reach&&!g.hand&&!g.U.finding8&&g.targets.some(t=>t.id==='w8:map')){
       const r=g.world8.current();assert(r);
       if(!places.has(r.a.id))places.set(r.a.id,g.save());
     }
   }
   else g.event(a[1],a[2],a[3],a[4],a[0]);
  }
  assert(g.S.won&&g.U.mode==='end'&&g.S.lang===lang,id);
  const player=vm.createContext({persist:()=>true});script.runInContext(player);
  if(meta.beta===8){
    assert.equal(places.size,g.expeditions6.areas.length);
    for(const [key,save] of places){
      assert(player.boot(save));player.play();player.frame(550);
      assert.equal(player.world8.current().a.id,key);
      const button=player.targets.find(t=>t.id==='w8:map');assert(button);
      for(const type of ['down','up'])player.event(type,1,button.x+button.w/2,button.y+button.h/2,type==='down'?570:600);
      player.frame(630);assert.equal(player.U.panel,'map8');
      assert(player.targets.some(t=>t.id==='w8:close'));maps.push([key,save]);
    }
  }
  // Include the landing, Fionn’s bench and the evening behind the house
  // in the Beta 8 simulator set. Preserve older named shot lists.
  const list8=meta.beta===8 && v===2 && !Object.keys(process.env).some(k=>/^ROMANO74/.test(k))?
    ['c05s3','c07s1','c08s0:2','c08s4:6','c13s2:5','c18s3:6']:plans[v];
  for(const key of list8){
   const [action,index='0']=key.split(':');
   let raw=samples.get(action);
   assert(raw,id+' missing '+key+'  '+[...samples.keys()].filter(k=>k.startsWith(key.slice(0,3))));
   assert(player.boot(raw));player.play();player.frame(650);
   assert.equal(player.S.lang,lang);assert.equal(player.S.id,key.slice(0,3));
   // The fast route can skip the rest of the dialogue. Restore its
   // first line and use normal single-line advances to inspect later beats.
   for(let n=0;n<+index;n++){player.advance(false);player.frame(750+n*350);}
   raw=player.save();
   assert(player.boot(raw));player.play();player.frame(750);
   assert.equal(player.U.talk.step74||player.U.talk.storyKey6,action);
   assert.equal(player.U.talk.index,+index);
   const report=player.reviewDiary73.context(null,player.commands);
   assert(report.body.includes(meta.revision+' / 0'+v+' / '+player.S.id+(action===player.S.id?'':' / '+action)+' / '+(+index+1)),report.body);
   if(meta.beta===8){
     assert(!player.S.explore6?.active,'Legacy overlay opened over a restored shot');
     assert(player.world8.context().every(s=>report.body.includes(s)),id+' missing route context');
     assert(!player.targets.some(t=>t.id.startsWith('w8:')),id+' route hides a caption');
   }
   if(player.S.id==='c00'){
     // In a guided prologue the bottom quarter belongs to the subtitle.
     // Both a floating hint and the tutorial skip button would cover it.
     player.S.guida=true;player.S.gesti={};player.paint();
     assert(player.guided());assert.equal(player.captionFrame6,player.commands);
     assert(!player.targets.some(t=>t.id==='skip'),id+' tutorial over a caption');
     const prior=player.commands.length;player.tutorial();
     assert.equal(player.commands.length,prior,id+' hidden text');
   }
   // Some translated lines are registered by the book at startup rather
   // than being literals in the base catalogue. Compare against the live
   // native game when checking the HTML after an orientation change.
   captions.push(player.tr(player.U.talk.lines[player.U.talk.index][1]));
   list.push(raw);
  }
 }
 if(meta.beta===8)fs.writeFileSync(path.join(dest,meta.package+'.routes8.json'),JSON.stringify(maps));
 assert.equal(list.length,12);
 fs.writeFileSync(path.join(dest,meta.package+'.json'),JSON.stringify(list));
 fs.writeFileSync(path.join(dest,meta.package+'.captions.json'),JSON.stringify(captions));
 done.push(v);console.log('PASS',v,'six story cues restored from touch journeys in IT and EN');
}
assert.deepEqual(done.sort(),sought.sort());
