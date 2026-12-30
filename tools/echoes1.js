#!/usr/bin/env node
// Q03 + Q04, volume I. Pass the built Beta 7 and Beta 6 gioco.js files,
// in that order. With no legacy fixture only the cross-version test is skipped.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const route=require('../books/01-house-of-tides/qa/rotta.json');
const read=file=>new vm.Script(fs.readFileSync(file,'utf8'),{filename:path.basename(file)});
const current=read(process.argv[2]||path.resolve(__dirname,'../dist/Maree.swiftpm/Resources/gioco.js'));
const legacy=process.argv[3]?read(process.argv[3]):null;
const copy=o=>JSON.parse(JSON.stringify(o));
const groups=['hand','jamb','wrists','lamp','word','I-A','I-B','I-C'];
for(const lang of ['it','en']){
 let g,rounds=0,imports=0,scope,slot,auto;
 function start(script=current,raw=''){
   const v=vm.createContext({
     persist(data){auto=data;return true;},
     writeSlot(n,data){assert.equal(n,1);slot=data;return true;},
     readSlot(n){return n===1?slot:'';}
   });
   script.runInContext(v);assert(v.boot(raw),'decode '+v.loadIssue);
   if(!raw)v.S.lang=lang;
   v.play();assert.equal(v.S.lang,lang);v.paint();return v;
 }
 // Only compare game facts and UI progress. Animation clocks, slot dates,
 // the open pause panel and drawing commands are intentionally transient.
 function signature(){
   const s=g.S,u=g.U,q=u.choices;
   return copy({
     volume:s.volumeId,id:s.id,chapter:g.page().ch,room:s.room,player:g.heroId(),
     at:[s.x,s.y],cast:g.places().filter(a=>a.actor).map(a=>[a.id,a.mx,a.foot]),
     bag:s.bag,loose:s.loose,selected:u.selected,flags:s.flags,light:u.light,
     notes:s.notes,history:s.log,journal:s.inquiry,visible:g.caseRecords(),visited:s.seen,
     dialogue:u.talk,choice:q?[q.title,q.options,q.source.id]:null
   });
 }
 function checkpoint(group,when,from6=false){
   const label=[lang,group,when].join('/');
   assert(!scope.has(label),label);scope.add(label);
   const expected=signature();
   slot='';auto='';g.slotAction('saves');g.slotAction('save:1');
   assert(slot&&auto,label+' save failed');
   const original=slot,prior=auto;
   g=start(current,prior);assert.deepEqual(signature(),expected,label+' auto');
   g=start();g.slotAction('saves');assert(!g.U.records[1]?.failed,label);
   g.slotAction('load:1');assert.equal(g.U.panel,'checkSlot');g.slotAction('doLoad');
   assert.deepEqual(signature(),expected,label+' slot');
   assert.equal(original,slot,'reading changed the manual copy');
   if(from6)imports++;else rounds++;
 }
 function readAll(){
   while(g.U.talk)g.advance(true);
   assert(!g.U.choices,'pending choice '+g.S.id);
 }
 function act(key,item=''){
   const obj=g.places().find(p=>p.id===key);assert(obj,g.S.id+'/'+key);
   if(item){assert(g.has(item));assert.equal(obj.need,item);}
   g.act(obj,item);
 }
 function choose(index){
   assert(g.U.choices?.options[index],g.S.id+' answer '+index);g.decision(index);
 }
 function step(key,index=null,item=''){
   if(key==='+')g.combine(item,index);
   else{act(key,item);if(index!==null)choose(index);}
   readAll();
 }
 function picture(room){
   assert.equal(g.S.room,room);g.paint();
   assert(g.commands.some(c=>c[0]==='img'&&c[1]===room),'missing illustration '+room);
 }
 function lightBehindCast(colour){
   g.paint();
   const beam=g.commands.findIndex(c=>c[0]==='poly'&&c.includes(colour));
   const actor=g.commands.findIndex(c=>c[0]==='img'&&(c[1]==='act1'||c[1]==='einar'));
   assert(beam>=0&&actor>beam,'Lamp must light the slab behind the actors');
   assert(!g.commands.slice(actor).some(c=>c[0]==='poly'&&(c.includes('#ffe29063')||c.includes(colour))),
     'A second cone would cover the actors');
 }
 function line(who,s){return g.S.log.some(l=>l[0]===who&&l[1].includes(s));}
 function yes(...keys){for(const k of keys)assert(g.f(k),g.S.id+' missing '+k);}
 function no(...keys){for(const k of keys)assert(!g.f(k),g.S.id+' premature '+k);}
 // The second journey uses the other anchor, a different return from the
 // mound, a different confidant, and no repeated contact at the final Echo.
 for(const alt of [false,true]){
   scope=new Set();g=start();readAll();
   for(const [scene,key,item,index] of route){
     assert.equal(g.S.id,scene,key);
     if(scene==='visione'){
       picture('eco');
       if(!g.f('qui')){
         checkpoint('hand','before');step('mano',0);no('qui','primo','v7Palmo');
         step('mano',1);yes('qui');no('primo');continue;
       }
       for(const wrong of [0,2]){
         step('mano',wrong);no('primo','v7Palmo');assert(!g.has('disco')&&!g.has('lana'));
       }
       act('mano');checkpoint('hand','during');choose(1);readAll();
       yes('primo','v7Palmo');assert(g.has('disco')&&g.has('lana'));
       assert(line('Astrid','di chi era quel sangue'));assert(line('Einar','Questo non lo so.'));
       checkpoint('hand','after');continue;
     }
     if(scene==='lampo3'){
       picture('ecostipite');checkpoint('jamb','before');
       step('ombra');yes('v7Ombra');no('segno6');assert(!g.caseEntry('segno6'));
       g.paint();assert(g.commands.some(c=>c[0]==='img'&&c[1]==='casa74shadow'));checkpoint('jamb','during');
       act('torcia');yes('segno6');g.paint();assert(g.commands.some(c=>c[0]==='img'&&c[1]==='casa74light'));readAll();
       assert(line('Aila','Ora vedo la tacca'));assert(g.caseEntry('segno6'));
       checkpoint('jamb','after');continue;
     }
     if(scene==='polsi4'){
       picture('ecopolsi');checkpoint('wrists','before');
       step(alt?'occhi':'polsi');yes('paura');no('misura6','dentro6','fuori6');
       assert(line('Einar',alt?'Hai paura anche tu':'Mi stringi troppo'));
       assert(g.caseEntry('paura'));continue;
     }
     if(scene==='misura4'){
       for(const wrong of [0,2]){step('aila',wrong);no('dentro6','misura6');}
       step('aila',1);yes('dentro6');checkpoint('wrists','during');continue;
     }
     if(scene==='esterno4'){
       if(key==='stipite'){step('torcia');step('sigurd');no('fuori6','misura6');}
       else{
         step('sigurd',0);no('misura6');assert(!g.caseEntry('misura6'));
         step('sigurd',1);yes('dentro6','fuori6','misura6');assert(g.caseEntry('misura6'));
         checkpoint('wrists','after');continue;
       }
     }
     if(scene==='i_mappa'){
       if(key==='ruota7')checkpoint('I-A','before');
       if(key==='segna_i_muro')checkpoint('I-A','during');
       if(key==='torna'){yes('i_origine');checkpoint('I-A','after');}
     }
     if(scene==='i_eco'){
       picture('ecoisola');checkpoint('lamp','before');
       step(alt?'voce':'mano');assert.equal(!!g.f('i_profondo'),!alt);
       no('i_qui','i_lume','i_taglio','i_gancio');
       step('lume');assert(!g.has('lume'));step('sigurd',0);no('i_qui');continue;
     }
     if(scene==='sotto'&&key==='lume'){
       yes('i_qui');assert(g.caseEntry('i_qui'));
       const c=g.caseFiles.i_qui.columns;
       assert.match(c[0][0],/Calore a sinistra/);assert.match(c[2][0],/Non ho visto fiamme/);
       step('lume',1);no('i_lume','i_taglio');assert(!g.has('lume'));
     }
     if(scene==='sotto'&&key==='giunto'&&item==='lume'){
       step('giunto',2,'lume');no('i_taglio','i_gancio');
       step('giunto',0,'lume');yes('i_alto');no('i_taglio','i_gancio');
       assert(!g.caseEntry('i_taglio')&&g.has('lume'));lightBehindCast('#ffc98d50');
       act('giunto','lume');checkpoint('lamp','during');choose(1);readAll();
       yes('i_taglio');no('i_gancio');assert(g.caseEntry('i_taglio')&&!g.has('lume'));
       lightBehindCast('#fed28cbb');checkpoint('lamp','after');continue;
     }
     if(scene==='deposizioni15'){
       if(key==='ys7')checkpoint('I-B','before');
       if(key==='fn7')checkpoint('I-B','during');
       if(key==='conto'){yes('v7Survey','p15Vista');checkpoint('I-B','after');}
     }
     if(scene==='patto'){
       if(key==='nota7'){checkpoint('I-C','before');step('nota7',alt?2:1);continue;}
       if(key==='sigurd'){yes('p17Dado','p17Spilla','p17Carbone');no('p17Moneta');checkpoint('I-C','during');}
     }
     if(scene==='fuori'&&key==='otryg'){
       yes('p17Promessa','p17Scuse','misura6');checkpoint('I-C','after');
       assert(line('Aila','Il disegno del corridoio'));
     }
     if(scene==='giunto'&&key==='arco'){
       step('arco',1,'misura');no('spessore');assert(g.has('misura'));
     }
     if(scene==='camera'&&key==='aila'){
       yes('spessore');step('lettere',null,'fardello');no('patto','eco');
       checkpoint('word','before');step('aila',alt?2:0);yes('patto',alt?'p18Paura':'p18Nome');continue;
     }
     if(scene==='eco18'&&key==='eco'){
       picture('ecofine');
       if(!alt){step('eco');step('eco');yes('p18Dolore');}
       else no('p18Dolore');
       no('voce','p18Lucius','p18Lacuna');checkpoint('word','during');continue;
     }
     if(scene==='nome'&&key==='mano'){
       yes('eco');no('voce');assert(line(alt?'Aila':'Fionn',alt?'Al muro me lo hai chiesto':'Ho la tavoletta'));
       step('aila',1);no('p18Quinto');
     }
     if(scene==='nome'&&key==='aila'){
       step('aila',0);no('voce','p18Lucius','p18Lacuna');
       step('aila',alt?1:2);yes('voce',alt?'p18Lucius':'p18Lacuna');
       no(alt?'p18Lacuna':'p18Lucius');checkpoint('word','after');continue;
     }
     if(scene==='uscita18'&&index===1){step('runa',0);no('p18Runa');}
     step(key,index,item);
   }
   assert(g.S.won&&g.f('p18Runa'));assert.equal(scope.size,groups.length*3);
   for(const id of groups)for(const when of ['before','during','after'])assert(scope.has([lang,id,when].join('/')));
 }
 if(legacy){
   // Generate the old game by playing its real opening, including the port.
   // Reload a pending answer and the chest from the untouched old script.
   scope=new Set();g=start(legacy);readAll();
   for(const [scene,key,item,index] of route){
     assert.equal(g.S.id,scene,key);
     if(scene==='visione'&&g.f('qui')){
       act('mano');const raw=g.save();
       checkpoint('beta6','question',true);choose(1);readAll();yes('v7Palmo','primo');
       g=start(legacy,raw);choose(1);readAll();continue;
     }
     step(key,index,item);
     if(scene==='sbarco'&&key==='vai_salita')break;
   }
   assert(g.has('cassa6'));checkpoint('beta6','chest',true);
   assert.equal(g.chestAt6(),'mano');assert.equal(g.S.bag.filter(k=>k==='cassa6').length,1);
   assert(!g.S.loose.some(a=>a.key==='cassa6'));no('letto6');
   step('vai_cortile');step('vai_ala');step('lettoOvest',null,'cassa6');
   yes('letto6');assert(!g.has('cassa6'));assert.equal(g.chestAt6(),'ala');
   g=start(current,g.save());assert(!g.has('cassa6'));yes('letto6');
   assert.equal(g.commands.filter(a=>a[0]==='img'&&a[1]==='cassa6').length,1);
 }
 console.log('PASS I',lang,'5 Echoes × 2 journeys,',rounds,'checkpoints (auto + manual),',imports,'Beta 6 states (auto + manual)');
}
if(!legacy)console.warn('SKIP Beta 6 fixture absent. Supply the previous gioco.js as argument 2.');
