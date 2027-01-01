'use strict';
// Probe the same contact after an old save, set-down, selection and a second load.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let floors=0,probes=0,blocked=0,openings=0;
for(const folder of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync('dist/'+folder+'/Resources/gioco.js','utf8'),g);
 for(const lang of ['it','en']){
  g.boot('');g.S.lang=lang;g.frame(0);
  assert(!g.targets.some(q=>q.id==='pilot7'));
  g.click('pilot7');assert.equal(g.U.mode,'title');assert(!g.S.started);
  const a=g.targets.find(q=>q.id==='play');assert(a);
  for(const k of ['down','up'])g.event(k,1,a.x+a.w/2,a.y+a.h/2,k==='down'?5:35);
  const chapter=g.book.opening;
  assert.equal(g.S.id,chapter);assert.equal(g.S.lang,lang);
  assert(g.boot(g.save()));g.frame(0);
  assert(!g.targets.some(q=>q.id==='pilot7'));
  g.click('pilot7');assert.equal(g.U.mode,'title');
  g.play();assert.equal(g.S.id,chapter);assert(g.S.started);openings++;
 }
 const seen=new Set();
 for(const id of g.buildList){
  g.boot('');g.U.mode='play';g.enter(id);g.advance(true);require('./puzzle-route.js').funeral(g);
  // The race is a seated close-up. Leave 'nave' unvisited so the
  // full set-down/restore checks still run on the next walkable deck.
  if(g.book.volume===2&&id==='c01'&&!g.f('c01s3')){
   assert.equal(g.S.bag.length,0);
   assert(!g.places().some(q=>q.loose));
   continue;
  }
  if(seen.has(g.S.room)||g.book.closeups.includes(g.S.room))continue;
  const cells=g.navigationMesh().areas;
  if(cells.length<2)continue;
  seen.add(g.S.room);floors++;
  const key=Object.keys(g.labels).find(k=>!g.has(k)&&k!=='diario'&&k!=='cassa6');
  const inside=(x,y)=>cells.some(a=>g.inside(a,x,y));
  for(const [x,y] of [[1184,782],[714,712],[346,730],[1277,776],[183,924],[1388,915]]){
   const q=JSON.parse(g.save());q.x=x;q.y=y;q.loose=[{key,x,y}];
   assert(g.boot(JSON.stringify(q)),folder+' '+id+' '+key+' '+g.loadIssue);g.play();
   const p=g.onGround(key),why=folder+'/'+id+' '+[x,y];
   assert(inside(g.S.x,g.S.y)&&inside(p.x,p.y),why);
   assert(g.hits(p.x,p.y).some(t=>t.loose===key),why);
   for(const dx of [-60,0,60])for(const dy of [-52,0,52]){
    if(inside(p.x+dx,p.y+dy))continue;
    assert(!g.hits(p.x+dx,p.y+dy).some(t=>t.loose===key),why+' pick through furniture');
    blocked++;
   }
   assert(g.boot(g.save()));g.play();
   assert.deepEqual([g.onGround(key).x,g.onGround(key).y],[p.x,p.y]);
   probes++;
  }
 }
}
assert(openings===14&&floors>15&&blocked>60);
console.log('PASS', {floors,probes,blocked,openings});
