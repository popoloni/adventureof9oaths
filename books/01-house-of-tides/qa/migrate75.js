// Open every distinct autosave of complete 7.4 games in 7.5. The old engine
// replays its own touch traces, so no save is edited or simulated here.
//   node books/01-house-of-tides/qa/migrate75.js <7.4 dist> <7.4 traces> [7.5 dist]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [before,traces,after='dist']=process.argv.slice(2);
assert(before&&traces,'Supply a 7.4 build and its touch traces');
const load=dir=>new vm.Script(fs.readFileSync(path.join(dir,'Maree.swiftpm','Resources','gioco.js'),'utf8'));
const old=load(before),fresh=load(after),json=JSON.stringify;
for(const lang of ['it','en'])for(const guide of [0,1]){
 const route='1'+lang+guide,records=new Map();let raw='';
 const a=vm.createContext({persist(s){
  raw=s;const t=JSON.parse(s),r=t.resume||{};
  if(t.started)records.set([t.id,t.talk?.lines[0][1],t.talk?.index,r.choice?.title,r.walk?.id,r.reach?.id,r.selected,json(t.bag),Object.keys(t.flags).length,t.won].join('|'),s);
  return true;
 }});
 old.runInContext(a);a.boot('');assert.equal(a.book.revision,'7.4');
 for(const e of JSON.parse(fs.readFileSync(path.join(traces,route+'.json')))){
  if(!e){assert(a.boot(raw));a.frame(0);}
  else if(e.length===3)a.frame(e[0]);
  else a.event(e[1],e[2],e[3],e[4],e[0]);
 }
 assert(a.S.won&&records.size>900,route+' '+records.size);
 const b=vm.createContext({persist:()=>true});
 fresh.runInContext(b);assert.equal(b.book.revision,'7.5');
 let questions=0,parcels=0,menus=0;
 for(const [key,save] of records){
  const t=JSON.parse(save);
  assert(b.boot(save),key+' '+b.loadIssue);
  const waiting=t.id==='notte17'&&!t.flags.p17Resa;
  for(const k of ['id','lang','won','flags','notes','log'])assert.equal(json(b.S[k]),json(t[k]),key+' '+k);
  assert.equal(json(b.S.bag),json(waiting?t.bag.filter(x=>x!=='fardello'):t.bag),key+' bag');
  if(waiting)parcels++;
  b.play();b.frame(311);
  if(t.resume?.choice&&!t.talk){
   // A menu between two overlapping targets closes if they no longer overlap.
   if(!b.U.choices&&t.resume.choice.source.kind==='objects'){
    menus++;assert(b.hits(...t.resume.choice.anchor).length<2,key);
   }else{
    questions++;assert(b.U.choices,key+' lost its question');
    assert.equal(b.U.choices.title,t.resume.choice.title.replace(/^fionn>/,''));
    assert.equal(json(b.U.choices.options),json(t.resume.choice.options));
   }
  }
  assert(b.boot(b.save()));assert.equal(b.S.id,t.id);
 }
 assert(parcels>0);
 console.log('PASS',route,records.size,'saves from 7.4,',questions,'open questions,',parcels,'with the parcel back on the sill,',menus,'menu no longer needed');
}
