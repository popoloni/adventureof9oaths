#!/usr/bin/env node
// Both island paths, the court and the private promise. Exercise only real
// actions and reload into a fresh copy of the interpreter and script.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const route=require('../books/01-house-of-tides/qa/rotta.json');
const source=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
const legacy=process.argv[3]&&new vm.Script(fs.readFileSync(process.argv[3],'utf8'));
let loads=0,steps=0,imports=0;
function game(lang,script=source,save=''){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);
 if(save)assert(g.boot(save));
 else {g.boot('');g.S.lang=lang;}
 g.play();assert.equal(g.S.lang,lang);g.paint();return g;
}
function drain(g){
 while(g.U.talk)g.advance(true);
}
function start(g,key,item=''){
 const obj=g.places().find(p=>p.id===key);assert(obj,g.S.id+'/'+key);
 g.act(obj,item);
}
function take(g,[scene,key,item='',index=null]){
 assert.equal(g.S.id,scene,key);
 if(key==='+')g.combine(item,index);
 else{
   start(g,key,item);
   if(index!==null){assert(g.U.choices,scene+'/'+key);g.decision(index);}
 }
 assert(!g.U.choices,scene+'/'+key);drain(g);steps++;
}
for(const lang of ['it','en'])for(const alternate of [false,true]){
 let g=game(lang);drain(g);
 const go=(key,index=null,item='')=>take(g,[g.S.id,key,item,index]);
 const reload=()=>{
   const title=g.U.choices&&g.U.choices.title,flags=JSON.stringify(g.S.flags),id=g.S.id;
   g=game(lang,source,g.save());loads++;
   assert.equal(g.S.id,id);assert.equal(JSON.stringify(g.S.flags),flags);
   if(title)assert.equal(g.U.choices.title,title);
 };
 const hasLine=(who,part)=>g.S.log.some(r=>r[0]===who&&r[1].includes(part));
 for(const row of route){
  const [scene,key,item,answer]=row;
  if(scene==='i_conca'&&key==='via_i_muro'&&alternate){
   go('via_i_riparo');go('via_i_cappella');go('via_i_muro');
   continue;
  }
  if(scene==='i_cappella'&&key==='pianta'&&alternate){
   go('profilo',0);assert(g.f('v7Outside')&&!g.f('i_origine'));reload();
   go('profilo',1);assert(g.f('v7Sight')&&g.f('i_origine'));continue;
  }
  if(scene==='i_mappa'){
   if(alternate)continue;
   if(key==='ruota7'){
    go('segna_i_soglia');assert(g.f('v7Outside')&&!g.f('i_origine'));
    go('segna_i_muro');assert(g.f('v7Displaced')&&!g.f('i_origine'));reload();
   }
   if(key==='segna_i_muro'){reload();assert.equal(g.f('v7Angle'),1);}
  }
  if(scene==='i_soglia'&&key==='tumulo'){
    assert.equal(g.f('v7WallFrom'),alternate?'i_cappella':'i_conca');
    assert(g.f(alternate?'v7Sight':'i_misura'));reload();
  }
  if(scene==='rientro14'&&key==='aila'){
    assert(hasLine('Runa',alternate?'dalla cappella':'dalla conca'));
    assert(hasLine('Aila',alternate?'fianco della cappella':'girato il rilievo'));
  }
  if(key==='ys7'){
    go('disegno');assert(!g.f('p15Vista'));
    go('ys7',0);assert(!g.f('v7ys7'));reload();
  }
  if(['ys7','fn7','ai7'].includes(key)){
    start(g,key);reload();g.decision(answer);drain(g);assert(g.f('v7'+key));
    if(key==='ai7'){
      assert(g.f('v7Survey'));go('ys7');assert.equal(g.f('v7Eye'),'ys7');
      go('fn7');assert.equal(g.f('v7Eye'),'fn7');reload();
    }
    continue;
  }
  if(scene==='deposizioni15'&&key==='conto'&&alternate){go('nome',0);continue;}
  if(scene==='consiglio15'&&key==='haldor'){
    start(g,key);reload();assert.equal(g.U.choices.title,alternate?'Chi sapeva di Einar?':'Chi decideva per Arvid?');
    g.decision(0);drain(g);assert(g.f('v7Accuse')&&!g.f('pace'));
    go(key,1);assert(!g.f('pace'));reload();go('date7');assert(g.f('v7Dates'));
  }
  if(scene==='prima16'){
    const secret=g.caseEntry('v7Pier');assert(secret);g.caseCite(secret,'fionn');
    assert(!secret.heard.includes('fionn'));start(g,alternate?'bandiera':'haldor');
    drain(g);assert.equal(g.S.id,'prima16');assert.equal(!!g.f('p16Sguardo'),!alternate);
    start(g,'sigurd');assert.equal(g.U.talk.lines.length,3);g.advance(false);reload();g.advance(false);g.paint();drain(g);
    continue;
  }
  if(scene==='corsa'){
    if(key==='orme'&&alternate){go('halli',0);assert(!g.f('orme'));go('halli',1);assert(g.f('v7Halli'));continue;}
    if(key==='sigurd'&&alternate){go('cordone7');reload();assert(g.f('v7Rope'));}
  }
  if(scene==='patto'&&key==='nota7'){
    assert(g.f(alternate?'v7Rope':'v7SigurdFirst'));
    start(g,'aila');reload();g.decision(0);drain(g);assert(!g.f('regola')&&!g.f('v7Doubt'));
    go(key,alternate?2:1);assert(g.f(alternate?'v7Aila':'v7Fionn'));continue;
  }
  if(scene==='fratelli17'&&key==='sigurd'&&!item){
    go('spiaggia');assert(!g.f('p17Promessa'));reload();
  }
  if(scene==='fratelli17'&&key==='spiaggia')assert(g.f('p17Scuse')&&g.f('p17Custode'));
  if(scene==='nome'&&key==='mano'){
    const who=alternate?'Aila':'Fionn',phrase=alternate?'Al muro me lo hai chiesto':'Ho la tavoletta';
    assert(hasLine(who,phrase));reload();
  }
  if(scene==='scrivano'&&key==='lettera'){
    assert(!g.caseEntry('v7Pier'));assert(!g.caseEntry('v7Aila'));
    assert.equal(!!g.caseEntry('v7Fionn'),!alternate);
  }
  take(g,row);
  if(scene==='patto'&&key==='aila'&&answer===null){
    reload();assert(g.f('p17Dado')&&g.f('p17Spilla')&&g.f('p17Carbone')&&!g.f('p17Moneta'));
  }
 }
 assert(g.S.won&&g.f('v7Palmo')&&g.f('p18Lacuna')&&g.f('p17Promessa'));
}
if(legacy)for(const lang of ['it','en']){
 const g=game(lang,legacy);drain(g);
 for(const row of route){
  const [scene,key]=row;
  if(['ruota7','ys7','fn7','ai7','nota7'].includes(key))continue;
  if(scene==='deposizioni15'&&key==='disegno'||scene==='patto'&&key==='aila'&&!g.f('regola')){
    start(g,key);
    const h=game(lang,source,g.save());imports++;
    assert.equal(h.S.id,scene);assert(!h.U.choices);assert(!h.f(scene==='patto'?'regola':'p15Vista'));
    if(scene==='patto')take(h,['patto','nota7','',1]);
    else for(const [id,index] of [['ys7',1],['fn7',0],['ai7',2]])take(h,[scene,id,'',index]);
    take(h,row);assert(h.f(scene==='patto'?'regola':'p15Vista'));
    g.decision(row[3]);drain(g);
  }else take(g,row);
  if(scene==='deposizioni15'&&key==='disegno'||scene==='patto'&&key==='fionn'){
    const h=game(lang,source,g.save());imports++;h.paint();
    if(scene==='patto')take(h,['patto','yrsa','',1]);else take(h,[scene,'conto','',2]);
  }
 }
 assert(g.S.won);
}
console.log('PASS I-A / I-B / I-C · IT/EN · 4 journeys,',steps,'steps,',loads,'cold starts,',imports,'Beta 6 imports');
