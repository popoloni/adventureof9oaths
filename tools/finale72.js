#!/usr/bin/env node
// Chapter markers never replace the user’s flags or inventory during a test.
// Exercise the same interactions as the game, including intermediate saves.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const route=require('./puzzle-route.js').trials;
const code=new vm.Script(fs.readFileSync(path.resolve(__dirname,'../dist/UltimoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
const orders=xs=>xs.length?xs.flatMap(x=>orders(xs.filter(y=>y!==x)).map(rest=>[x,...rest])):[[]];
for(const lang of ['it','en']){
 let g,saves=0;
 function load(raw){
   g=vm.createContext({persist:()=>true});code.runInContext(g);
   assert(g.boot(raw),g.loadIssue);if(!raw)g.S.lang=lang;
   g.play();g.paint();assert.equal(g.S.lang,lang);
   if(raw)saves++;
 }
 function resume(){load(g.save());}
 function tap(id){
   g.paint();const t=g.targets.find(t=>t.id==='t6:'+id);assert(t,id+' at '+g.U.trial6);
   assert.equal(g.at(t.x+t.w/2,t.y+t.h/2),t.id);g.click(t.id);g.paint();
 }
 function step(i){
   if(g.U.talk)g.advance(true);
   const s=g.episode().steps[i];
   if(s.pair)g.combine(...s.pair);else g.performStep(s,s.need||'');
   g.paint();
   return s;
 }
 function before(ch,index){
   load('');g.enter('c'+ch);g.advance(true);
   for(let j=0;j<index;j++){
    const s=step(j);
    if(g.U.trial6)route['7/'+s.flag].split(' ').forEach(tap);
    if(g.U.choices)g.decision(s.right);
    assert(g.f(s.flag),s.flag);
   }
 }
 function pictures(){return g.commands.filter(d=>d[0]==='img').map(d=>d[1]);}
 function text(){return g.commands.filter(d=>d[0]==='txt').map(d=>d[1]).join(' ');}
 function current(){return g.tr(g.U.talk.lines[g.U.talk.index][1]);}
 function noConfirm(){assert(!g.targets.some(t=>t.id==='t6:ok'));}
 before(10,3);g.advance(true);
 const reg=g.currentStep();
 assert.equal(reg.flag,'c10s3');
 assert(!reg.actor&&!reg.hint.includes('Edric'));
 assert(!g.S.log.some(l=>/Restava Edric/.test(l[1])));
 const spot=g.places().find(p=>p.id===reg.id);
 assert.deepEqual([spot.mx,spot.my],[1268,483]);
 assert(g.has(reg.need));
 const walking=JSON.parse(g.save());
 walking.resume={scene:'c10',selected:reg.need,reach:{id:'edric',item:reg.need,remaining:100}};
 load(JSON.stringify(walking));assert.equal(g.U.reach.obj.id,reg.id);g.finishReach();
 assert.equal(g.U.trial6,reg.flag);
 ['word0','word2','ok'].forEach(tap);
 const start=g.save();
 for(const ids of orders([0,1,2,3])){
   load(start);
   for(const i of ids){tap('loc'+i);noConfirm();}
   resume();noConfirm();
   assert.equal(g.S.trials6.c10s3.focus,-1);
   // Old Beta 7 saves could leave the last row highlighted by default.
   const old=JSON.parse(g.save());old.trials6.c10s3.focus=ids[3];
   load(JSON.stringify(old));noConfirm();
   tap('loc1');tap('ok');assert(g.U.trialMsg6&&g.has(reg.need));
   tap('loc3');resume();tap('ok');
   assert(g.f(reg.flag)&&!g.has(reg.need)&&g.U.talk.lines[0][0]==='edric');
 }
 const prior=JSON.parse(g.save());prior.trials6.c10s3.focus=3;
 load(JSON.stringify(prior));assert(g.f(reg.flag)&&!g.U.trial6);
 before(12,3);g.advance(true);resume();
 assert(g.caseListeners().includes('runa')&&!g.caseListeners().includes('sigurd'));
 const quay=pictures()[0],quayFlags={...g.S.flags};
 step(3);g.advance(true);resume();
 assert.equal(pictures()[0],'luogo6b');
 assert(g.caseListeners().includes('sigurd')&&g.caseListeners().includes('ragazzo'));
 assert(!g.caseListeners().includes('runa'));
 for(const [flags,img] of [[quayFlags,quay],[g.S.flags,'luogo6b']]){
   g.commands=[];g.slotPicture('passerella',0,0,12,flags);assert.equal(pictures()[0],img);
 }
 step(4);
 const shield=g.places().find(p=>p.actor==='sigurd');
 assert(Math.abs(shield.mx-g.S.x)>180,'Svan is standing on Sigurd');
 step(5);
 for(const id of ['child','shield','stay']){
   tap(id);resume();
   assert.doesNotMatch(text(),/Runa|ago\b|needle|Sono qui|I am here/);
   if(id!=='child')assert(pictures().includes('scena6_0'));
   else{
     tap('back');resume();assert(!g.exploreAvailable6());assert.equal(pictures()[0],'luogo6b');
     assert(g.places().find(p=>p.actor==='ragazzo').mx>g.places().find(p=>p.actor==='einar').mx);
     step(5);
   }
 }
 tap('ok');resume();
 const lines=[];
 while(g.U.talk&&g.S.id==='c12'){
   resume();lines.push(current());
   const idx=g.U.talk.index;
   assert.equal(g.currentPlate6(g.U.talk),idx<=2?0:1);
   g.advance(false);
 }
 assert.equal(lines.length,9);
 assert.match(lines[0],/colpì Svan|struck Svan/);
 assert.match(lines[3],/Runa.+(ago|needle)/);
 assert.match(lines[5],/Resta|Stay/);
 assert.match(lines[6],/Sono qui|I’m here/);
 assert.match(lines[7],/Svan morì|Svan died/);
 assert.equal(g.S.log.filter(l=>l[1].includes('Svan morì')).length,1);
 before(13,4);resume();
 assert.doesNotMatch(current(),/Fuori\.|Out\./);
 const prev=JSON.parse(g.save());
 const stale='La trave raschiò il suolo. Edric si caricò il vecchio. Einar prese la ragazza. Pietra, angolo, corrente d’aria. Fuori.';
 prev.talk.lines[0][1]=stale;prev.notes.push(stale);
 load(JSON.stringify(prev));assert.doesNotMatch(current(),/Fuori\.|Out\./);
 assert(!g.S.notes.includes(stale));
 step(4);resume();assert(pictures().includes('actroles1')&&pictures().includes('actroles4'));
 assert(pictures().includes('luogo6c'));tap('bar');noConfirm();
 tap('out');resume();assert(pictures().includes('roles1')&&pictures().includes('roles4'));
 assert.match(text(),/copisti sono fuori|scribes are out/);
 tap('bar');resume();assert.match(text(),/trave precipita|beam crashes/);
 tap('back');resume();assert(!g.exploreAvailable6());step(4);
 tap('ok');assert.match(current(),/colpì Lucius|struck Lucius/);
 before(14,5);resume();
 assert.equal(g.voice(),'lucius');assert(g.caseListeners().includes('lucius'));
 g.advance(false);resume();assert.match(current(),/Smise di respirare|stopped breathing/);
 assert(!g.caseListeners().includes('lucius'));assert(pictures().includes('acqua744'));g.advance(true);resume();
 assert(!g.places().some(p=>p.actor==='lucius'||p.id==='c14x0'));
 assert.equal(pictures()[0],'mantello744');
 for(const [ch,img] of [[4,'uscio744'],[14,'mugnaio744']]){
   g.commands=[];g.slotPicture('stanza',0,0,ch);assert.equal(pictures()[0],img);
 }
 step(5);tap('fold');resume();assert(pictures().includes('mugnaio744'));tap('ok');
 assert(g.f('c14s5'));assert(!g.caseListeners().includes('lucius'));
 console.log('VII',lang,'PASS 24 access orders, alley, threshold, mill, old and new saves,',saves,'reloads');
}
