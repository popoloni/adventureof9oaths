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
// Physical locations in II are keyed to the painting, not to the reused
// save-room name. Sample the workbench, chest, wheel, hearth, lecterns
// and other painted obstacles in the 1500 × 1000 game coordinates.
const romanSets={
 c00:['vallo741a',[295,818],[488,843],[143,870]],
 c02:['cortile',[1151,739]],
 c03:['rimessa744',[1217,665],[394,492]],
 c04:['camera75',[1287,680],[888,622]],
 c05:['timone744',[262,385],[459,640]],
 c06:['carro744',[1336,869],[691,662]],
 c07:['stalla744',[1341,705],[245,705]],
 c08:['bivio744',[1130,493],[215,494]],
 c09:['cenere744',[867,604],[941,746]],
 c10:['presidio744',[156,853],[338,652]],
 c11:['archivio744',[1277,776],[181,793]],
 c12:['appunti744',[164,825],[835,764]],
 c13:['sigilli744',[558,767],[1066,632]],
 c14:['banco744',[768,662],[216,725]],
 c15:['reliquie745',[614,819],[1147,669]],
 c16:['archivio744',[186,724],[1237,783]],
 c17:['aldred744',[170,902],[1163,557]],
 c18:['magazzino744',[1316,808],[722,431]],
 c19:['rosso744',[546,752],[1396,736]]
};
const books=new Set(),rooms=new Set();
let episodes=0,actors=0,paths=0,approaches=0,cuts=0;
// Arrival positions after a change of view must also survive a reload.
// The keys name the next available action, not the action just performed.
const nextViews={
 c05s3:'sosta744',c05s4:'incontro744',c06s3:'muirenn744',c06s4:'lettera744',
 c08s1:'croce744',c08s2:'bivio744',c08s3:'varco744',c08s4:'luogo6a',
 c09s1:'rovine744',c09s2:'angolo744',c10s4:'cortesera75',c11s1:'allagato744',
 c13s3:'pozzo75',c13s5:'sigilli744',c15s3:'reliquie745',c16s1:'torre744',
 c17s4:'archivio744',c18s4:'torrealba75',c18s5:'corte744',c19s2:'scalo_f745',c19s4:'carta744'
};
for(const folder of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync('dist/'+folder+'/Resources/gioco.js','utf8'),g);
 books.add(g.book.volume);
 const start=id=>{
   g.boot('');g.U.mode='play';g.S.guida=false;g.enter(id);g.advance(true);require('./puzzle-route.js').funeral(g);g.tick(0);g.tick(225);
 };
 const reload=()=>{const data=g.save();assert(g.boot(data));g.play();g.tick(0);};
 const inside=(a,x,y)=>x>=a.x-1e-6&&x<=a.x+a.w+1e-6&&y>=a.y-1e-6&&y<=a.y+a.h+1e-6;
 function changes(id){
   const keys=Object.keys(nextViews).filter(k=>k.startsWith(id));
   if(!keys.length)return;
   start(id);
   for(const step of g.episode().steps){
     assert.equal(g.currentStep().flag,step.flag);
     if(nextViews[step.flag]){
       const before=[g.S.x,g.S.y];
       reload();g.paint();
       assert.deepEqual([g.S.x,g.S.y],before,step.flag+' shifted during resume');
       const image=nextViews[step.flag];
       assert(g.commands.some(c=>c[0]==='img'&&c[1]===image),step.flag+' missing '+image);
       const party=[...g.places().filter(q=>q.actor),{mx:g.S.x,foot:g.S.y}];
       if(image==='carta744'){
         assert(g.hits(1055,523).some(q=>q.id===step.id&&q.overlay72));
         assert(!g.commands.some(c=>c[0]==='oval'&&c[5]==='#030d17a6'),'feet on the map');
       }else for(const [i,p] of party.entries()){
         // While the water rises Sigurd passes the chests up from the stairs.
         const stairs=image==='allagato744'&&p.actor==='sigurd';
         assert(stairs||g.navigationMesh().areas.some(a=>inside(a,p.mx,p.foot)),step.flag+' off floor');
         assert(g.commands.some(c=>c[0]==='move'&&c[1]===p.mx&&c[2]===p.foot),step.flag+' missing sprite');
         for(const other of party.slice(i+1))assert(Math.abs(other.mx-p.mx)>=148,step.flag+' blocked arrival');
         for(const q of g.places().filter(q=>q.entry?.take))
           assert(Math.abs(q.mx-p.mx)>=95||q.my>p.foot+15||q.my<p.foot-g.actorHeight(p.actor||g.heroId(),p.foot),step.flag+' hidden pickup');
       }
       cuts++;
       if(step.flag===keys[keys.length-1])break;
     }
     if(step.pair)g.combine(...step.pair);
     else{
       if(step.need)assert(g.has(step.need),step.flag);
       const q=g.places().find(p=>p.id===step.id);
       assert(q&&g.hits(q.mx,q.my).some(p=>p.id===step.id),step.flag);
       g.U.selected=step.need||'';g.go(q);
       for(let i=0;i<180&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
       require('./puzzle-route.js')(g,button=>{
         g.paint();const t=g.targets.find(q=>q.id===button);assert(t,button);
         const x=t.x+t.w/2,y=t.y+t.h/2;assert.equal(g.at(x,y),button);
         for(const event of ['down','up'])g.event(event,1,x,y,g.T+44);
       });
       if(g.U.choices)g.decision(step.right);
     }
     assert(g.f(step.flag),step.flag);
     while(g.U.talk&&g.S.id===id)g.advance(true);
   }
 }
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
   if(g.book.volume===2&&g.S.id==='c07'){
     // Looking at the merchant’s playing board is a close-up.
     // Take the piece and run all the walking checks inside the stable.
     g.paint();
     assert(g.commands.some(c=>c[0]==='img'&&c[1]==='scacchiera_v745'));
     const [q]=g.hits(826,685);
     assert(q?.id==='c07s0'&&q.overlay72&&!g.hits(1022,570).length);
     g.go(q);assert(!g.U.walk&&!g.U.reach&&g.has('itemc07s0'));
     g.advance(true);reload();
     assert.equal(g.currentStep().flag,'c07s1');
   }
   const {areas}=g.navigationMesh();
   function valid(x,y){assert(areas.some(a=>inside(a,x,y)),where+' off floor '+[x,y]);}
   const set=g.book.volume===2?romanSets[g.S.id]:g.book.volume===4&&g.S.id==='c19'?['adunanza_1_744',[338,574],[1328,584]]:null;
   const targets=g.stageName744&&g.stageName744();
   if(g.book.volume===2)assert(set,where+' missing furniture probes');
   const probes=targets?[[740,705],[375,643],[1130,667]]:set?set.slice(1):forbidden[room]||[];
   if(targets)g.paint();
   if(targets)assert(g.commands.some(c=>c[0]==='img'&&c[1]===targets),where+' missing '+targets);
   for(const [x,y] of probes)assert(!areas.some(a=>inside(a,x,y)),where+' furniture '+[x,y]);
   const points=g.places(),cast=points.filter(q=>q.actor);
   const party=[...cast,{mx:g.S.x,foot:g.S.y,ht:g.actorHeight(g.heroId(),g.S.y)}];
   g.paint();
   if(set)assert(g.commands.some(c=>c[0]==='img'&&c[1]===set[0]),where+' missing '+set[0]);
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
   if(rooms.has(room)&&!set)return;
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
 }else for(const id of g.buildList){start(id);episodes++;check();if(g.book.volume===2)changes(id);}
}
assert.equal(books.size,7);assert.equal(episodes,120);assert.equal(rooms.size,30);
assert.equal(cuts,Object.keys(nextViews).length);
console.log(episodes,'episodes and the west wing,',actors,'foot positions,',approaches,'approaches,',paths,'restorable paths,',cuts,'scene changes');
