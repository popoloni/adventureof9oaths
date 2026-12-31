#!/usr/bin/env node
// Run against the same compiled source as the iPad game. Enter each chapter
// once, then use its live hotspots, trial controls and item recipes. The
// independently sampled coordinates below are on the painted features.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js').trials;
const res=path.resolve(__dirname,'../dist/CoroneDelMareFreddo.swiftpm/Resources');
const code=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const starts=['scrigno','approdo','scorte','tutele','confine','canto','aringhe','tribunale','seggio','stoffe',
 'costa','alberoGenealogico','slitta','leif','privato','cortile','seggio','seggio','imbarco','albero'];
const changes={c00s4:'thing',c00s5:'seggio',c04s1:'tracce',c04s2:'fonte',c04s4:'confine',c04s5:'muro',
 c05s3:'cortile',c10s2:'colloquio',c12s3:'seggio',c12s5:'cortile',c14s4:'zuppa',
 c16s4:'copia',c18s2:'cantiere',c18s5:'albero',c19s2:'poppa'};
const samples={
 c00s0:[929,460],c01s1:[92,527],c01s3:[1198,391],c01s4:[960,308],c02s1:[695,459],c02s2:[748,301],
 c02s4:[1410,493],c03s2:[1184,541],c04s0:[709,638],c04s1:[809,665],c04s5:[350,456],c05s0:[154,561],
 c05s1:[95,493],c05s2:[1090,424],c06s0:[491,630],c06s2:[736,486],c07s3:[1415,488],
 c08s1:[743,558],c09s0:[1285,488],c09s1:[940,303],c09s5:[1384,491],c10s3:[1187,451],
 c11s1:[837,299],c11s3:[575,525],c12s1:[1254,648],c12s5:[1128,534],c13s2:[806,401],c13s4:[230,378],
 c14s3:[371,391],c14s4:[1095,649],c15s4:[742,606],c15s5:[200,538],c16s0:[780,378],c16s4:[1082,515],
 c17s4:[735,554],c18s3:[1058,504],c18s5:[818,439],c19s0:[1330,619],c19s1:[834,433]
};
const frames={},capture=process.env.QUINTO_CAPTURE;
const inserts={
 'c00s0-0':'corone','c00s4-0':'cerimonia','c01s3-0':'slitta','c02s4-0':'halla',
 'c05s4-1':'approdo','c07s0-0':'testimoni','c09s0-0':'vicoloMercato','c09s5-0':'corridoio',
 'c10s2-2':'sera','intro11-0':'fascicoli','c12s1-0':'manovali','c12s5-0':'domanda',
 'c13s2-0':'vicolo','c13s3-1':'visita','c14s3-0':'lifolf','c14s4-0':'vassoio',
 'c15s0-0':'arne','c15s4-0':'incendio','intro16-0':'corridoio','intro17-0':'inviate',
 'c18s5-1':'torfi','c19s0-0':'provviste','c19s1-0':'poppa','c19s4-0':'segnali'
};
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});code.runInContext(g);
 let loads=0,steps=0,taps=0,details=0,illustrations=0,cut=0,atlas=0;
 const diagnostics=[];
 function draw(key){
   g.paint();
   for(const c of g.commands){
     if(c[0]==='img')assert(fs.existsSync(path.join(res,c[1]+'.webp')),key+' '+c[1]);
     if(c[0]==='txt')assert(!c[1].includes('~'),key+' bilingual text leaked');
     for(const n of c)if(typeof n==='number')assert(Number.isFinite(n),key);
   }
   if(capture&&lang==='it')frames[key]=g.commands;
 }
 function reload(){
   const data=g.save(),idx=g.U.talk?.index,feet=[g.S.x,g.S.y],flag=g.currentStep().flag;
   assert(g.boot(data),flag+' load');g.play();loads++;
   assert.equal(g.U.talk?.index,idx);
   assert.deepEqual([g.S.x,g.S.y],feet,flag+' moved on reload');
 }
 function tap(key){
   g.paint();
   const q=g.targets.find(p=>p.id===key);
   assert(q,'missing '+key);
   const x=q.x+q.w/2,y=q.y+q.h/2;
   assert.equal(g.at(x,y),key);
   for(const e of ['down','up'])g.event(e,1,x,y,g.T+65);
   taps++;
 }
 function read(flag){
   while(g.U.talk){
     const idx=g.U.talk.index,key=flag+'-'+idx;
     if(!idx||idx===g.U.talk.lines.length-1){reload();g.tick(g.T+410);}
     draw(key);
     if(inserts[key]){
       const id=inserts[key]+'744';assert(g.commands.some(c=>c[0]==='img'&&c[1]===id),key+' '+id);
       illustrations++;
     }
     const exit=g.U.talk.next;
     if(exit&&idx===g.U.talk.lines.length-1){g.advance();break;}
     g.advance();
   }
   g.tick(g.T+410);
 }
 function sideRoad(key){
   // Follow each path through its visible buttons. Include both sides of
   // the boys' order, the fire, and the change to Fionn's point of view.
   const steps={
     c03s0:[4,3,6],c11s0:[],c13s0:[8,5,4,3,6],c15s5:[3,0],c16s4:[5],
     c18s0:[4,5],c18s1:[4,5],c19s0:[0,1,2,5,4,3]
   }[key];
   if(!steps)return;
   const snapshot=()=>JSON.stringify([g.S.flags,g.S.bag,g.S.id,g.S.x,g.S.y]);
   const was=snapshot();
   tap('explore6');
   const a=g.walkingAtlas6.area(),d=()=>g.S.explore6.paths[a.id];
   for(const dest of [null,...steps]){
     if(dest!==null){tap('x6to:'+dest);assert.equal(d().at,dest,key);}
     const k=key+'-atlas-'+d().at;
     draw(k);
     const target=a.sites[d().at];
     assert.equal(g.at(target[4],target[5]),'x6find',k+' centre');
     tap('x6find');draw(k+'-detail');assert(d().seen.includes(d().at));
     tap('x6dismiss');atlas++;
   }
   tap('x6exit');assert.equal(snapshot(),was,key+' detour changed story');
 }
 function stage(a,view){
   const key=a.flag,room=view==='cortile'?view:view+'744';
   draw(key);
   assert(g.commands.some(c=>c[0]==='img'&&c[1]===room&&c[4]===1500&&c[5]===1000),key+' '+room);
   const group=g.places(),people=group.filter(q=>q.actor);
   if(key==='c10s0')assert(!people.some(p=>p.actor==='runa'));
   if(key==='c10s2')assert(people.some(p=>p.actor==='runa'));
   if(key==='c09s1')assert(!people.some(p=>p.actor==='astrid'));
   if(key==='c16s4')assert.equal(g.heroId(),'fionn');
   const party=[...people,{mx:g.S.x,foot:g.S.y,ht:g.actorHeight(g.heroId(),g.S.y),id:g.heroId()}];
   for(const p of party){
     assert(g.navigationMesh().areas.some(r=>g.inside(r,p.mx,p.foot)),key+' '+p.id+' off floor');
     assert(g.commands.some(c=>c[0]==='move'&&c[1]===p.mx&&c[2]===p.foot),key+' '+p.id+' missing');
     assert(p.ht>=300&&p.ht<=526,key+' '+p.id+' scale');
   }
   if(a.pair)return;
   const q=group.find(p=>p.entry===a||p.dialogue===a);
   assert(q,key+' missing hotspot');
   const xy=samples[key]||[q.mx,q.my];if(samples[key])details++;
   assert(!g.at(...xy),key+' blocked by a control');
   assert(g.hits(...xy).some(p=>p.id===q.id),key+' miss at '+xy);
   if(q.entry){
     const covers=party.filter(p=>Math.abs(p.mx-q.mx)<90&&q.my>p.foot-p.ht&&q.my<p.foot);
     if(covers.length)diagnostics.push([key,'covered by',...covers.map(p=>p.id)]);
   }
   if(g.hits(q.mx,q.my).length>1)diagnostics.push([key,'overlap',...g.hits(q.mx,q.my).map(p=>p.id)]);
   if(['c18s5','c19s1','c19s2'].includes(key)){
     const boats=g.commands.filter(c=>c[0]==='img'&&c[1]==='utensili744'&&[938,909].includes(c[7]));
     assert.equal(boats.length,key==='c19s2'?8:5,key);
     assert(boats.every(c=>c[3]+c[5]<613),key+' ship on deck');
   }
   return q;
 }
 for(let ch=0;ch<20;ch++){
   let view=starts[ch];
   g.boot('');g.S.lang=lang;g.play();g.enter('c'+String(ch).padStart(2,'0'));read('intro'+ch);
   for(const a of g.episode().steps){
     const key=a.flag;
     assert.equal(g.currentStep().flag,key);
     if(changes[key]){view=changes[key];reload();g.tick(g.T+410);cut++;}
     sideRoad(key);
     const q=stage(a,view);
     if(a.pair){assert(a.pair.every(k=>g.has(k)));g.combine(...a.pair);}
     else{
       if(a.need){assert(g.has(a.need),key+' missing prerequisite');g.U.selected=a.need;}
       g.go(q);assert(g.U.walk);reload();
       for(let i=0;(g.U.walk||g.U.reach)&&i<240;i++)g.tick(g.T+85);
     }
     if(g.U.panel==='trial6'){
       draw(key+'-trial');
       for(const id of route['5/'+key].split(' ')){
         tap('t6:'+id);
         if(g.U.panel==='trial6')draw(key+'-trial-'+id);
       }
     }
     if(g.U.panel==='puzzle'){draw(key+'-puzzle');require('./puzzle-route.js')(g,tap);}
     if(g.U.choices)g.decision(a.right);
     assert(g.f(key),key+' failed');
     read(key);steps++;
   }
 }
 assert.equal(steps,110);assert.equal(cut,Object.keys(changes).length);
 assert.equal(illustrations,Object.keys(inserts).length);
 assert.equal(details,Object.keys(samples).length);
 assert.deepEqual(diagnostics,[],'A character or another target hides an action');
 console.log('V 7.4.4',lang,{steps,details,cut,loads,illustrations,taps,atlas});
}
if(capture)fs.writeFileSync(capture,JSON.stringify(frames));
