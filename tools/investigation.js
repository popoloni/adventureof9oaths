#!/usr/bin/env node
// Run from a full build. Fixtures jump to a chapter, then manipulate the actual
// controls. The answer keys here are independent of the content's solution.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const solvePuzzleRoute=require('./puzzle-route.js');
const root=path.join(__dirname,'..','dist');
const games={};
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
 const dir=path.join(root,name,'Resources');
 const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
 games[JSON.parse(read('book.json')).volume]=new vm.Script(read('gioco.js'));
}
function game(volume,scene,lang){
 let raw='',now=0;
 const slots={};
 const g=vm.createContext({
   persist(s){raw=s;return true;},readSlot(i){return slots[i]||'';},writeSlot(i,s){slots[i]=s;return true;}
 });
 games[volume].runInContext(g);
 function tick(dt=80){now+=dt;g.tick(now);}
 function finish(){
   for(let j=0;g.U.walk||g.U.reach;j++){assert(j<110,'walk stalled');tick();}
 }
 function read(){
   while(g.U.talk){
     if(lang==='en')for(const [,line] of g.U.talk.lines)assert(g.translations.en[line],line);
     g.advance(true);
   }
   tick(270);
 }
 function reload(){
   const snap=JSON.stringify(g.S);
   assert.equal(snap,raw,'missing autosave');
   assert(g.boot(raw),'rejected autosave');now=0;g.play();
   assert.equal(JSON.stringify(g.S),snap,'state drift on reload');
 }
 function frame(){
   g.paint();
   for(const op of g.commands){
     if(op[0]==='txt')assert(op[1]&&op[8]>0);
     if(op[0]==='img')assert(op[1]);
   }
 }
 function control(id){
   frame();const t=g.targets.find(q=>q.id===id);
   assert(t,id+' absent from '+g.targets.map(q=>q.id).join(', '));
   const point=[t.x+t.w/2,t.y+t.h/2];
   assert.equal(g.at(...point),id);return point;
 }
 function gesture([x,y],end){
   g.event('down',1,x,y,now+=5);
   if(end){[x,y]=end;g.event('move',1,x,y,now+=53);frame();}
   g.event('up',1,x,y,now+=31);frame();
 }
 function tap(id){gesture(control(id));}
 function drag(a,b){gesture(control(a),control(b));}
 function world(id){
   frame();const obj=g.places().find(p=>p.id===id);
   assert(obj,id);assert(!g.at(obj.mx,obj.my),'unreachable '+id);
   gesture([obj.mx,obj.my]);
   if(g.U.choices?.source?.kind==='objects'){
     const choice=g.U.choices.options.find(a=>a[0]===obj.title);
     assert(choice);tap('pick:'+choice[1]);
   }
   finish();
   // The buckle has its own Echo. Verify it works both before and after
   // acquiring Orm's account, without recording either source twice.
   if(volume===4&&scene==='c09'&&id==='c09s0'){
     assert.equal(g.U.panel,'trial6');
     assert.equal(g.U.trial6,id);
     reload();
     assert.equal(g.U.trial6,id);
   }
   solvePuzzleRoute(g,tap);
 }
 g.boot('');g.S.lang=lang;g.U.mode='play';g.enter(scene);read();
 return {g,tap,drag,world,read,reload,gesture,finish,frame,raw:()=>raw};
}
function threads(volume,id,key,steps,answers,lang,reverse){
 const {g,tap,drag,world,read,reload,raw}=game(volume,id,lang);
 for(const step of steps){world(step);assert(g.U.talk);read();}
 const original=JSON.stringify([g.S.flags,g.S.bag]);
 const r=()=>g.caseEntry(key);
 assert(r());assert.equal(g.caseNow().key,key);
 assert.equal(g.caseRecords().filter(row=>row.key===key).length,1);
 tap('case:latest');
 for(let i=0;i<answers.length;i++){tap('case:from:'+i);tap('case:to:0');}
 tap('case:verify');assert(!g.caseReview(r()),'blind links rewarded');
 tap('case:clear');
 const order=answers.map((_,i)=>i);
 if(reverse)order.reverse();
 for(let j=0;j<order.length;j++){
   const i=order[j];
   if(j===1){tap('back');reload();tap('case:latest');}
   const a='case:from:'+i,b='case:to:'+answers[i];
   if(j%2)drag(a,b);else {tap(a);tap(b);}
 }
 tap('case:verify');assert(g.caseReview(r()),'solution rejected');
 assert.equal(JSON.stringify([g.S.flags,g.S.bag]),original);
 const bogus=JSON.parse(raw());bogus.inquiry.boards[key].links[0]=100;
 assert(!g.boot(JSON.stringify(bogus)));
 tap('case:read');tap('case:threads');tap('case:from:0');tap('case:to:0');
 assert(!g.caseReview(r()));tap('case:from:0');tap('case:to:'+answers[0]);tap('case:verify');
 assert(g.caseReview(r()));tap('back');reload();
 tap('book');tap('case:index');tap('back');assert.equal(g.U.panel,'book');tap('back');
 if(volume===6){
   world('c11s1');read();tap('bag');tap('item:itemc11s0');world('c11s2');read();reload();
   assert(!g.has('itemc11s0'));assert(g.caseReview(r()));
   tap('case:latest');tap('case:read');tap('case:tell:aila');read();reload();
   assert(r().heard.includes('aila'));assert(!r().heard.includes('sigurd'));
 }
}
function council(order,lang){
 const {g,tap,world,read,reload}=game(5,'c08',lang);
 const r=()=>g.caseEntry('c08x1');
 const ask=()=>{world('einar');assert(g.U.talk);return g.U.talk.lines[0][1];};
 if(order==='none'){
   assert(!r());world('c08s0');read();reload();assert(!r());return;
 }
 if(order==='first'){
   ask();read();assert.equal(ask(),g.caseWords.askEinar);read();
 }
 world('c08x1');read();reload();
 assert(r()&&!r().heard.includes('einar'));
 if(order==='first'){
   assert.equal(ask(),g.caseWords.advice);read();
   tap('case:latest');tap('case:tell:einar');read();
 }else{assert.equal(ask(),g.caseWords.petition);read();}
 assert(r().heard.includes('einar'));assert(!r().heard.includes('sigurd'));
 assert.equal(ask(),g.caseWords.follow);read();reload();
 tap('case:latest');tap('case:tell:sigurd');read();reload();
 assert(r().heard.includes('sigurd'));assert(!r().heard.includes('aila'));
 const st=g.episode().steps.find(a=>a.flag==='c08s3');
 assert(g.caseLine(st).includes(g.caseWords.pledge));
 g.rewind(8);assert(!r());
}
function hub(route,lang){
 const {g,tap,world,read,reload,gesture,finish,raw}=game(1,'fuori',lang);
 function move(room){tap('case:travel');tap('case:go:'+room);assert.equal(g.S.room,room);read();}
 world('otryg');read();assert(g.has('corda'));
 tap('case:travel');
 assert.equal(g.caseSite().turn,0);
 if(route===4){
    tap('case:wait');assert.equal(g.caseSite().turn,2);
    tap('case:wait');tap('case:wait');tap('case:wait');assert.equal(g.caseSite().turn,6);
 }
 tap('case:door:'+route);read();assert.equal(g.S.room,'archivio');
 world('caseChart');read();assert(!g.caseEntry('landing'));
 tap('bag');tap('item:corda');gesture([835,918]);finish();reload();
 const held=g.onGround('corda');assert(held);assert.equal(held.x,835);assert.equal(held.y,918);
 move('porto');assert(!g.onGround('corda')&&!g.has('corda'));
 const before=g.caseSite().turn;
 tap('menu');tap('saves');tap('save:1');tap('back');tap('back');
 tap('book');tap('case:index');tap('back');tap('back');reload();
 assert.equal(g.caseSite().turn,before);
 const invalid=JSON.parse(raw());invalid.bag.push('corda');assert(!g.boot(JSON.stringify(invalid)));
 assert.equal(g.caseStashed('corda'),'archivio');
 world('fionn');read();reload();
 assert(g.S.inquiry.topics.pending&&!g.S.inquiry.topics.confidence);
 world('sigurd');read();world('fionn');assert.equal(g.U.talk.lines[0][1],g.caseRoomText.silence);read();
 tap('case:travel');tap('case:wait');tap('back');reload();
 assert(!g.places().some(q=>q.actor==='sigurd'));
 world('fionn');read();assert(g.S.inquiry.topics.confidence);
 world('casePole');assert.equal(g.U.talk.lines[0][1],route===4?g.caseRoomText.missing:g.caseRoomText.bonus);read();
 move('archivio');assert.equal(JSON.stringify(g.onGround('corda')),JSON.stringify(held));
 world('caseChart');read();assert(g.caseEntry('landing'));reload();
 if(route!==2){world('loose:corda');assert(g.has('corda'));}else assert(!g.has('corda'));
 tap('case:travel');tap('case:go:cortile');assert.equal(g.U.talk.lines[0][1],g.caseRoomText.returned[route]);read();
 assert.equal(g.S.inquiry.topics.registered,route===1);
 assert.equal(g.S.inquiry.topics.tracks,route===3);
 move('porto');assert(g.S.inquiry.topics.courier);move('cortile');reload();
 g.enter('giunto');read();assert(g.has('corda'));assert.equal(g.S.bag.filter(k=>k==='corda').length,1);
 assert.equal(g.S.inquiry.topics.route,route);assert(!g.S.inquiry.site);
 g.rewind(18);assert(!g.caseEntry('landing'));assert(!g.has('corda'));
}
for(const lang of ['it','en']){
 for(const reverse of [false,true]){
   threads(3,'c16','c16s0',['c16s0'],[2,0,1],lang,reverse);
   threads(4,'c09','c09s1',reverse?['c09s1','c09s0']:['c09s0','c09s1'],[1,1],lang,reverse);
   threads(6,'c11','c11s0',['c11s0'],[2,0,1],lang,reverse);
   threads(7,'c00','c00s3',['c00s0','c00s1','c00s2','c00s3'],[4,1,3,2,0],lang,reverse);
 }
 for(const order of ['none','first','later'])council(order,lang);
 for(let route=1;route<=4;route++)hub(route,lang);
 console.log('PASS',lang,'8 source arrangements, 3 council routes, 4 archive entries, saves, return and rewind');
}
