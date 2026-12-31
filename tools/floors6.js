'use strict';
// Run with node tools/floors6.js after building all volumes. Check the same
// renderer commands and touch boxes as the players. The furniture probes
// below come from the original illustrations, independent of the walk graph.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const forbidden={
 ala:[[1184,782],[714,712],[346,730]],stanza:[[1151,739]],nave:[[144,736]],
 mercato:[[276,779],[1249,743]],cina:[[395,822]],bottega:[[1105,758]],
 costantinopoli:[[256,827]],consiglio:[[152,800],[1029,774]],
 cattedrale:[[167,865],[1229,850]],archivio:[[1277,776]],chiesa:[[169,760]],
 bosco:[[415,873],[1202,779]],riva:[[1307,745]],vallo:[[1203,821]],
 campo:[[261,824]],strada:[[1336,869]],assedio:[[177,850]],rovine:[[941,746]]
};
const books=new Set(),rooms=new Set();
let episodes=0,actors=0,paths=0,approaches=0;
for(const folder of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync('dist/'+folder+'/Resources/gioco.js','utf8'),g);
 books.add(g.book.volume);
 const start=id=>{
   g.boot('');g.U.mode='play';g.S.guida=false;g.enter(id);g.advance(true);g.tick(0);g.tick(225);
 };
 const reload=()=>{const data=g.save();assert(g.boot(data));g.play();g.tick(0);};
 const inside=(a,x,y)=>x>=a.x-1e-6&&x<=a.x+a.w+1e-6&&y>=a.y-1e-6&&y<=a.y+a.h+1e-6;
 function check(){
   const room=g.S.room,where=g.book.volume+'/'+g.S.id+'/'+room;
   if(g.book.volume===2&&g.S.id==='c01'&&!g.f('c01s3')){
     // This view has painted seats, not walkable furniture. Check the
     // actual contacts and the point reported by the iPad reviewer.
     const points=g.places();
     const crew=['einar','sigurd','yrsa','fionn','aila'];
     for(const id of crew){
       const p=points.find(q=>q.id===id);
       assert(p&&p.overlay72&&g.hits(p.mx,p.my).some(q=>q.id===id),where+' seat '+id);
     }
     assert(g.hits(1405,555).some(q=>q.id==='c01s0'),where+' sea observation');
     for(const q of points){
       assert(q.overlay72,where+' walk toward '+q.id);
       assert(g.hits(q.mx,q.my).some(p=>p.id===q.id),where+' inaccessible '+q.id);
     }
     return;
   }
   const {areas}=g.navigationMesh();
   function valid(x,y){assert(areas.some(a=>inside(a,x,y)),where+' off floor '+[x,y]);}
   // In the 410 office the left desk replaces the exterior rampart.
   const probes=where==='2/c00/vallo'?[[295,818],[488,843],[143,870]]:forbidden[room]||[];
   for(const [x,y] of probes)assert(!areas.some(a=>inside(a,x,y)),where+' furniture '+[x,y]);
   const points=g.places(),cast=points.filter(q=>q.actor);
   const party=[...cast,{mx:g.S.x,foot:g.S.y,ht:g.actorHeight(g.heroId(),g.S.y)}];
   g.paint();
   for(const [i,p] of party.entries()){
     actors++;valid(p.mx,p.foot);
     assert(p.foot-p.ht>110,where+' cropped head');
     assert(g.commands.some(c=>c[0]==='move'&&c[1]===p.mx&&c[2]===p.foot),where+' missing sprite');
     if(p.actor){
       assert(g.hits(p.mx,p.my).some(q=>q.id===p.id),where+' touch '+p.id);
       assert(Math.abs(p.foot-p.my-p.ht*.52)<1e-6,where+' contact '+p.id);
     }
     for(const other of party.slice(i+1))assert(Math.abs(other.mx-p.mx)>=180,where+' overlap');
     for(const q of points.filter(q=>q.entry?.take)){
       assert(Math.abs(q.mx-p.mx)>=95||q.my>p.foot+15||q.my<p.foot-p.ht,where+' hidden '+q.id);
     }
   }
   for(const q of points){
     g.go(q);const w=g.U.walk;
     assert(w&&w.obj===q,where+' no walk '+q.id);valid(w.x,w.y);
     for(const a of cast)assert(Math.abs(w.x-a.mx)>=148,where+' blocked approach '+q.id);
     approaches++;g.U.walk=null;
   }
   if(rooms.has(room)&&where!=='2/c00/vallo'&&where!=='2/c16/vallo')return;
   rooms.add(room);
   // Test both directions around obstacles, with one save in mid-journey.
   // Observe interpolated positions, independent of the routing algorithm.
   const corners=areas.flatMap(a=>[[a.x,a.y],[a.x+a.w,a.y+a.h],[a.x+a.w,a.y],[a.x,a.y+a.h]]);
   for(const [i,[x,y]] of corners.entries()){
     g.S.fast=!!(i%2);g.depart(x,y);paths++;
     for(let t=0;g.U.walk;t++){
       assert(t<250,where+' walk timed out');
       const sx=g.S.x,sy=g.S.y;
       g.tick(g.T+73);
       for(const k of [.1,.4,.7,1])valid(sx+k*(g.S.x-sx),sy+k*(g.S.y-sy));
       if(t===3&&g.U.walk)reload();
     }
     assert.deepEqual([g.S.x,g.S.y],[x,y],where+' unreachable corner');
     const site=g.depositSite(x,y);valid(site.x,site.y);
     assert(site.x>=180&&site.y<=935);
   }
   for(const [x,y] of probes){
     g.S.x=x;g.S.y=y;reload();valid(g.S.x,g.S.y);
   }
 }
 if(!g.book.series){
   start('sbarco');
   for(const room of ['salita','cortile','ala']){g.visit6(room);g.advance(true);}
   assert.equal(g.S.room,'ala');
   const sigurd=g.places().find(q=>q.actor==='sigurd');
   assert(sigurd&&sigurd.mx>875&&sigurd.mx<985&&sigurd.foot>=757);
   check();
   for(const id of ['v10fuoco','notte17']){
     start(id);
     const fionn=g.places().find(q=>q.actor==='fionn');
     assert(fionn&&g.S.room==='ala');check();
   }
 }else for(const id of g.buildList){start(id);episodes++;check();}
}
assert.equal(books.size,7);assert.equal(episodes,120);assert.equal(rooms.size,30);
console.log(episodes,'episodes and the west wing,',actors,'foot positions,',approaches,'approaches,',paths,'restorable paths');
