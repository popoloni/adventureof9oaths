'use strict';
// Exercise the public tap/drag handlers on the same script used by the
// Swift project and offline HTML. No debug-only item insertion is needed.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);
 let loads=0,deliveries=0;
 const spot=id=>{const p=g.places().find(p=>p.id===id);assert(p,id);return p;};
 const draw=()=>{g.paint();return g.commands.filter(c=>c[0]==='img'&&c[1]==='cassa6');};
 const event=(type,x,y)=>g.event(type,1,x,y,g.T+24);
 const tap=(x,y)=>{event('down',x,y);event('up',x,y);};
 function control(id){
   g.paint();const t=g.targets.find(t=>t.id===id);assert(t,id);return [t.x+t.w/2,t.y+t.h/2];
 }
 const button=id=>tap(...control(id));
 function finish(){
   for(let t=0;g.U.walk||g.U.reach;t++){assert(t<160);g.tick(g.T+48);}
   while(g.U.talk)g.advance(true);
   assert(!g.U.choices);
 }
 function touch(id){
   const q=spot(id);tap(q.mx,q.my);
   if(g.U.choices?.source?.kind==='objects')button('pick:'+g.U.choices.options.findIndex(o=>o[0]===q.title));
   finish();
 }
 function drag(x,y,cancel=false){
   button('bag');const p=control('item:cassa6');
   event('down',...p);event('move',x,y);
   assert(draw().some(c=>c[4]===115),'no chest under the finger');
   event(cancel?'cancel':'up',x,y);
 }
 function load(raw=g.save()){
   assert(g.boot(raw));g.play();g.tick(0);g.tick(300);loads++;
 }
 function carried(){
   assert.equal(g.chestAt6(),'mano');
   assert.equal(g.S.bag.filter(k=>k==='cassa6').length,1);
   assert(!g.S.loose.some(q=>q.key==='cassa6'));
   assert(!g.f('letto6'));
 }
 g.boot('');g.S.lang=lang;g.U.mode='play';g.enter('sbarco');g.tick(0);g.tick(400);finish();
 assert.equal(draw().length,1);
 touch('cassa6');assert(!g.has('cassa6'));touch('runa');touch('cassa6');carried();
 assert.equal(draw().length,0,'carried chest doubled on the pier');
 button('bag');assert(draw().some(c=>c[4]===141));
 assert(g.commands.some(c=>c[0]==='txt'&&c[1]===(lang==='it'?'Cassa di Einar':'Einar’s chest')));
 button('item:cassa6');load();assert.equal(g.U.selected,'cassa6');carried();
 touch('vai_rimessa');carried();const carriedSave=g.save();
 // Read the previous build's hand flag, including in an away room.
 const old=JSON.parse(carriedSave);old.bag=old.bag.filter(k=>k!=='cassa6');
 delete old.flags.raccolta6;load(JSON.stringify(old));carried();load();carried();
 drag(1160,823,true);carried();assert.equal(g.U.panel,'bag');button('back');
 drag(1160,823);assert(g.U.walk?.obj?.placing==='cassa6');load();finish();
 assert.equal(g.chestAt6(),'rimessa');assert(!g.has('cassa6'));assert.equal(draw().length,1);
 assert.equal(spot('cassa6').mx,1160);
 touch('vai_deposito');load();assert.equal(draw().length,0);
 touch('vai_rimessa');load();assert.equal(spot('cassa6').mx,1160);
 touch('vai_porto');assert.equal(draw().length,0);load();
 touch('runa');assert.equal(g.chestAt6(),'porto');assert.equal(draw().length,1);
 touch('cassa6');carried();touch('vai_rimessa');assert.equal(draw().length,0);
 // Quick set-down and pickup stay available without reopening the bag.
 touch('cassa6');load();assert.equal(draw().length,1);touch('cassa6');carried();
 touch('vai_salita');touch('vai_cortile');touch('vai_ala');load();carried();
 const bedSave=g.save();
 assert(!g.places().some(q=>q.id==='cassa6'),'old quick set-down still active');
 touch('lettoOvest');carried(); // Without the selected object we only inspect.
 load(bedSave);drag(1128,820);finish();load();carried();
 load(bedSave);button('bag');button('item:cassa6');tap(832,504);finish();carried();
 for(const mode of ['selected','drag','drag-left']){
   load(bedSave);
   if(mode==='selected'){
     button('bag');button('item:cassa6');assert.equal(g.U.selected,'cassa6');touch('lettoOvest');
   }
   if(mode==='drag'||mode==='drag-left'){
     const bed=spot('lettoOvest');
     drag(mode==='drag-left'?472:bed.mx,bed.my);
     assert(g.U.walk&&!g.U.panel);load();finish();
   }
   assert(g.f('letto6'),mode);assert.equal(g.chestAt6(),'ala');assert(!g.has('cassa6'));
   assert(!g.places().some(q=>q.id==='cassa6'));assert.equal(draw().length,1);
   load();assert.equal(draw().length,1);assert(!g.has('cassa6'));deliveries++;
   const image=draw()[0];assert(image[2]>=435&&image[2]+image[4]<588,'chest over the post or another chest');
 }
 const bad=JSON.parse(bedSave);bad.bag.push('cassa6');assert(!g.boot(JSON.stringify(bad)));
 g.rewind(1);finish();assert.equal(g.chestAt6(),'porto');assert(!g.has('cassa6'));
 console.log(lang,deliveries,'delivery routes,',loads,'reloads, chest pickup, cancellation, recovery and replay OK');
}
