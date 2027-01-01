// Test the display lists used by both renderers, including scene review,
// transformed poses on a saved frame and touch targets after dialogue.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
 function load(raw){assert(g.boot(raw));g.play();g.frame(800);}
 function begin(id,still=false){
   const q=g.reviewStart73(id);q.lang=lang;q.still6=still;
   load(JSON.stringify(q));assert.equal(g.S.id,id);
 }
 function touch(id){
   const p=g.places().find(p=>p.id===id);assert(p,id);
   assert.deepEqual(Array.from(g.hits(p.mx,p.my),q=>q.id),[id]);
   g.inspect(p.mx,p.my);
   for(let n=0;n<120&&(g.U.walk||g.U.reach);n++)g.tick(g.T+66);
   assert(!g.U.walk&&!g.U.reach);
 }
 function drain(){while(g.U.talk)g.advance(true);}
 function boxes(){
   const scene=g.S.id;
   while(g.U.talk&&g.S.id===scene){
     g.paint();
     const text=g.commands.find(c=>c[0]==='box'&&c[6]==='#071623eb');
     const cards=g.commands.filter(c=>c[0]==='box'&&c[6]==='#0b2739f2');
     assert(text&&cards.length,g.S.id+' missing evidence');
     for(const c of cards){
       assert(c[2]>text[2]+text[4]+5,g.S.id+' caption over evidence');
       if(g.S.id==='deposizioni15')assert(c[2]+c[4]<385,'cards over the map');
     }
     g.advance(false);
   }
 }
 begin('deposizioni15');boxes();
 for(const [id,index] of [['ys7',0],['ys7',1],['fn7',0],['ai7',2]]){
   touch(id);assert(g.U.choices);load(g.save());assert(g.U.choices);
   g.decision(index);boxes();
 }
 assert(g.f('v7Survey'));touch('disegno');g.decision(1);boxes();assert(g.f('p15Vista'));
 touch('conto');g.decision(2);boxes();drain();
 assert.equal(g.S.id,'consiglio15');touch('leif');boxes();touch('date7');boxes();
 assert(g.f('v7Dates'));
 // Verify genuine alternating foot contacts. Compare the heels in deck
 // coordinates, not in the sprite's moving frame of reference.
 function ankles(){
   g.paint();
   const c=g.commands;
   const body=c.findLast(v=>v[0]==='move'&&v[2]===449);
   return c.map((v,i)=>[v,i]).filter(([v])=>v[0]==='img'&&v[1]==='giovani'&&v[6]===774)
     .map(([,i])=>[body[1]+.45*c[i-2][1],c[i-2][2]]);
 }
 begin('prima16');drain();touch('sigurd');
 const start=g.T;
 let previous,seen=[0,0];
 for(let ms=0;ms<=1500;ms+=30){
   g.frame(start+ms);
   const feet=ankles();assert.equal(feet.length,2);
   if(previous)for(let k=0;k<2;k++){
     if(feet[k][1]===-30&&previous[k][1]===-30){
       assert(Math.abs(feet[k][0]-previous[k][0])<.001,'supporting foot slides');seen[k]++;
     }
   }
   previous=feet;
 }
 assert(seen.every(n=>n>10));
 const before=ankles();load(g.save());assert.deepEqual(ankles(),before);
 g.advance(false);assert(!ankles().length);drain();assert.equal(g.S.id,'corsa');
 begin('prima16',true);drain();touch('sigurd');assert(!ankles().length);drain();assert.equal(g.S.id,'corsa');
 function seated(){
   g.paint();
   const people=g.commands.filter(c=>c[0]==='img');
   assert.equal(people.filter(c=>c[1]==='actors74'&&c[6]===800).length,1);
   assert(!people.some(c=>c[1]==='einar'||c[1]==='act1'&&c[7]<512&&c[6]<1024&&c[8]>150),'standing double');
 }
 begin('nome');seated();drain();touch('mano');drain();assert(g.f('p18Quinto'));seated();
 g.inspect(845,864);assert(!g.U.walk);
 touch('sigurd');drain();touch('aila');assert(g.U.choices);load(g.save());seated();
 g.decision(2);drain();assert.equal(g.S.id,'uscita18');
 console.log('PASS',lang,'15 cards, 16 planted feet and resume, 18 seated pair, conversation and exit');
}
