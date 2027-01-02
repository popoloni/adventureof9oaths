// Feed a clean Beta 2 build (no save writer from the new runtime) to the current
// game. Test every chapter, item, decision and pending motion in both players'
// common JS engine. The driver never changes a flag in the loaded game.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2];
if(!root)throw Error('node tools/legacy.js /path/to/old/dist');
const selected=process.argv.slice(3).map(Number);
const tested=[];
const first=JSON.parse(fs.readFileSync('tools/route_maree_beta2.json'));
for(const pkg of fs.readdirSync('dist').filter(n=>n.endsWith('.swiftpm'))){
 const read=p=>fs.readFileSync(p,'utf8');
 const n=JSON.parse(read(path.join('dist',pkg,'Resources','book.json'))).volume;
 if(selected.length&&!selected.includes(n))continue;
 tested.push(n);
 const file=path.join(pkg,'Resources','gioco.js');
 const old=vm.createContext({persist:()=>true}),slots={};
 let writes=0,loads=0,choices=0,ground=0,retired=0;
 const g=vm.createContext({persist:()=>{writes++;return true},readSlot:i=>slots[i]});
 vm.runInContext(read(path.join(root,file)),old);
 vm.runInContext(read(path.join('dist',file)),g);
 old.boot('');old.play();assert.equal(old.S.rev,1);
 // Derive the expected changes from a fresh Beta 2 save, not the loaded game.
 // The rest of the diary, conversation and chapter snapshots must match.
 const volume=g.book.volume;
 let unsupported=0,rewritten=0;
 let control;
 if(volume===1 && process.env.MAREE_CONTROL){
   const code=read(path.join(process.env.MAREE_CONTROL,file));
   // Between the two approved engines Book I gained the delayed-frame clock
   // and the corrections of the 7.5 series. Re-evaluate the migration matrix if
   // either side changes.
   const sha256=text=>require('node:crypto').createHash('sha256').update(text).digest('hex');
   assert.equal(sha256(code),'2819db503a6bcf2563e62ed1e0bd246061a282a1428a9a3641f8e582c7f91ba5','Book I control');
   assert.equal(sha256(read(path.join('dist',file))),'0dcb862b3bf6bc0b58771ab8fce3230bfa0e21f9abe69eaace9e50dd938d9f93','Book I 7.5.2');
   control=vm.createContext({persist:()=>assert.fail('control overwrote a Beta 2 save')});
   vm.runInContext(code,control);
 }
 const retiredStep={3:'c15s3',6:'c10s3',7:'c12s1'}[volume];
 function expectedState(raw){
   const q=JSON.parse(raw);
   // Since 7.5 the parcel waits on the sill, not in the bag as well.
   if(volume===1&&q.id==='notte17'&&!q.flags.p17Resa)q.bag=q.bag.filter(k=>k!=='fardello');
   const count='Si imbarcarono in sessantaquattro.';
   const waiting='Sessanta persone a bordo. Quattro aspettano ancora sul pontile.';
   const aboard='Sbarcarono due casse. Salirono gli ultimi quattro. Sessantaquattro a bordo.';
   if(volume===3||volume===7)for(const ch in q.memory){
     const m=JSON.parse(q.memory[ch]);
     if(volume===3&&m.flags.c15s0){
       m.inquiry={records:[],topics:{},boards:{}};
       for(const key of ['c15s0','c15s2'])if(m.flags[key])
         m.inquiry.records.push({key,scene:'c15',room:'assedio',author:'sigurd',heard:['sigurd']});
     }
     if(volume===7){
       const i=m.notes.indexOf(count);
       if(i!==-1)m.notes[i]=m.flags.c12s1?aboard:waiting;
     }
     q.memory[ch]=JSON.stringify(m);
   }
   // Only two of the lines updated for II 7.5 occur in Beta 2. Compare
   // directly against the expected phrases, independent of the runtime map.
   if(volume===2)for(const line of [...q.log,...(q.talk?.lines||[])]){
     if(line[1]==='Era un argomento mio. Insopportabile.')
       line[1]='È un argomento che avrei usato io. Insopportabile.';
     if(line[1]==='L’ultimo giorno l’archivio sembra più piccolo. Una copia ad Aila, una a Svan. Ne resta una.')
       line[1]='L’ultimo giorno il magazzino sembra più piccolo. Una copia ad Aila, una a Svan. Ne resta una.';
   }
   if(volume===7){
     const escaped='La trave raschiò il suolo. Edric si caricò il vecchio. Einar prese la ragazza. Pietra, angolo, corrente d’aria. Fuori.';
     for(const line of [...q.log,...(q.talk?.lines||[])]){
       if(line[1]===count)line[1]=waiting;
       if(q.id==='c13'&&q.flags.c13s3&&!q.flags.c13s4&&line[1]===escaped)
         line[1]=g.storyData[13].steps[3].after.split('>')[1];
     }
   }
   return q;
 }
 function checkRetired(raw){
   assert.equal(g.currentStep().flag,retiredStep);
   assert(!g.f(retiredStep));
   const replay=vm.createContext({persist:()=>true});
   vm.runInContext(read(path.join('dist',file)),replay);
   for(const alter of [c=>c.source.id='invalid',c=>c.title+='?',c=>c.options.reverse(),c=>c.anchor=null]){
     const bad=JSON.parse(raw);alter(bad.resume.choice);
     assert(!replay.boot(JSON.stringify(bad)),'unknown legacy prompt accepted');
   }
   assert(replay.boot(raw));replay.play();
   const target=replay.places().find(p=>p.id===replay.currentStep().id);
   assert(target);replay.act(target,'');
   if(volume===6)assert.equal(replay.U.choices?.title,'Che cosa posso aggiungere alla deposizione di Tomas?');
   else assert.equal(replay.U.trial6,retiredStep);
   assert(!replay.f(retiredStep),'migration answered a question');
 }
 function sample(){
   const raw=old.save(),status=old.U;
   const accepted=g.boot(raw);
   if(control){
     assert.equal(accepted,control.boot(raw),pkg+' migration changed at '+old.S.id);
     if(!accepted){
       assert.equal(g.loadIssue,'Riferimento Beta 2 sconosciuto. Copia conservata.');
       assert.equal(g.loadIssue,control.loadIssue);
       assert.equal(writes,0,'legacy rejection overwrote the original');
       const r=JSON.parse(raw).resume,ref=r?.walk||r?.reach||r?.choice?.source;
       console.warn('::warning::Book I, Beta 2 save also unsupported by original 7.4:',old.S.id,ref?.id||r?.selected);
       unsupported++;return;
     }
   }
   assert(accepted,pkg+' '+old.S.id+' '+g.loadIssue);g.play();loads++;
   const expected=expectedState(raw);
   for(const k of ['id','flags','bag','log','memory','talk'])
     assert.equal(JSON.stringify(g.S[k]),JSON.stringify(expected[k]),pkg+" "+old.S.id+" "+k);
   // Beta 2 dropped on (808,917). The 7.4.4 shore now reaches that
   // position in VII. The bed in V and the splint in II constrain x.
   const expectedGround=JSON.parse(JSON.stringify(old.S.loose||[]));
   for(const p of expectedGround){
     if(p.x!==808||p.y!==917)continue;
     if(volume===5&&old.S.id==='c14')p.x=730;
     if(volume===2&&old.S.id==='c06'&&old.S.flags.c06s2&&!old.S.flags.c06s3)p.x=578;
   }
   assert.equal(JSON.stringify(g.S.loose||[]),JSON.stringify(expectedGround),pkg+' '+old.S.id+' '+JSON.stringify(old.S.flags).slice(-110));
   for(const p of expectedGround){
     const q=g.places().find(a=>a.loose===p.key);
     assert(q&&q.mx===p.x&&q.my===p.y,pkg+' '+old.S.id+' unreachable '+p.key);
   }
   if(status.choices)choices++;
   if((status.choices||status.walk||status.reach)&&!g.S.resume){
     if(retiredStep){assert(status.choices);checkRetired(raw);}
     else assert.equal(pkg,'Maree.swiftpm');
     assert(!g.U.choices&&!g.U.walk&&!g.U.reach);
     assert(g.places().length>0,'must be able to resume the scene');
     retired++;
   }else{
     // Sigurd's unanswered question at the ford was rewritten before 7.4.4.
     // Check the precise old and new prompts, then play both answers separately.
     if(volume===2&&status.choices&&old.S.id==='c08'&&status.choices.title==='Posso tornare per Ketil!'){
       rewritten++;
       assert.equal(expected.resume.choice.source.id,'sigurd');
       assert.deepEqual(JSON.parse(JSON.stringify(status.choices.options)),[
         ['Bloccheresti il ferito. Tieni libero il passaggio.','0'],['Di’ ad Aila di spostarsi di lato.','1']]);
       assert(g.f('c08s3')&&!g.f('c08s4'));
       assert.equal(g.U.choices.title,'Yrsa guarda suo padre e non si muove. Che cosa le grido?');
       assert.deepEqual(JSON.parse(JSON.stringify(g.U.choices.options)),[
         ['«Yrsa, dammi la mano. Attraversa!»','0'],['«Aspettalo lì, di lato!»','1']]);
       for(const index of [1,0]){
         const replay=vm.createContext({persist:()=>true});
         vm.runInContext(read(path.join('dist',file)),replay);
         assert(replay.boot(raw));replay.play();replay.decision(index);
         assert.equal(!!replay.f('c08s4'),index===0);
         assert.equal(replay.U.talk.lines[0][1],index?'Di lato c’è il vuoto. Tendile la mano!':'Ascoltalo!');
       }
     }else if(volume===3&&status.choices&&old.S.id==='c09'&&status.choices.title==='Quale tumulo segni?'){
       // Astrid's cipher now identifies the brook. The open map question
       // asks for the second landmark without silently answering it.
       rewritten++;
       assert.equal(expected.resume.choice.source.id,'c09s4');
       assert.deepEqual(JSON.parse(JSON.stringify(status.choices.options)),[
         ['Quello sul calcare.','0'],['Quello alla foce.','1']]);
       assert(g.f('c09s3')&&!g.f('c09s4'));
       assert.equal(g.U.choices.title,'Abbiamo il ruscello. Cos’altro deve esserci al tumulo?');
       assert.deepEqual(JSON.parse(JSON.stringify(g.U.choices.options)),[
         ['Tre vecchi sentieri che si incontrano.','0'],['Un terzo porto.','1']]);
       for(const index of [1,0]){
         const replay=vm.createContext({persist:()=>true});
         vm.runInContext(read(path.join('dist',file)),replay);
         assert(replay.boot(raw));replay.play();replay.decision(index);
         assert.equal(!!replay.f('c09s4'),index===0);
         assert.equal(replay.U.talk.lines[0][1],index?
           'I porti servivano a leggere il messaggio. Rileggi «tre strade morte».':
           'Sotto c’è un’altra riga. «Non chiedere soltanto quando. Chiedere perché fu necessario».');
       }
     }else if(status.choices)assert.equal(JSON.stringify(g.U.choices.options),JSON.stringify(status.choices.options));
     for(const k of ['walk','reach'])if(status[k]){
       const m=expected.resume[k];
       const shifted=volume===7&&expected.id==='c10'&&!expected.flags.c10s3&&
         m.id==='edric'&&m.item===g.storyData[10].steps[3].need;
       assert.equal(g.U[k]?.obj?.id,shifted?'c10s3':status[k].obj?.id);
     }
   }
   if(old.S.loose?.length)ground++;
   if(loads<=3){slots[loads]=raw;assert.equal(g.slotRead(loads).raw,raw);}
   assert.equal(writes,0,'migration wrote over an original');
 }
 const route=old.storyData?old.storyData.flatMap(c=>c.steps.map(a=>a.pair?[c.id,'+',...a.pair]:
   [c.id,a.id,a.need,a.options?a.right:null])):first;
 const done=()=>{while(old.U.talk)old.advance(true);};
 for(const [scene,key,item,reply] of route){
   sample();done();assert.equal(old.S.id,scene);
   if(key==='+'){old.combine(item,reply);continue;}
   const q=old.places().find(p=>p.id===key);
   old.U.selected=item||'';
   old.go(q);
   if(old.U.walk){
     sample();old.tick(old.T+1);while(old.U.walk)old.tick(old.T+80);
     if(old.U.reach){sample();old.tick(old.U.reach.at);}
   }
   if(reply!==null){sample();old.decision(reply);}
   if(old.S.bag.length&&!old.U.talk?.next&&!old.U.choices&&!old.book.closeups.includes(old.S.room)){
     const raw=old.save(),k=old.S.bag[0];done();old.act(old.placement(k,808,917),k);sample();old.boot(raw);old.play();
   }
 }
 done();sample();assert(g.S.won);
 const corrupt=JSON.parse(slots[1]);corrupt.resume={scene:corrupt.id,walk:{x:405,y:881,id:'missing-reference'}};corrupt.talk=null;
 assert(!g.boot(JSON.stringify(corrupt)));assert(g.S.won);
 if(volume===2||volume===3)assert.equal(rewritten,1,pkg+' missing revised question');
 if(control&&unsupported){
   assert.equal(unsupported,5);assert.equal(retired,29);assert.equal(loads,456);assert(g.S.won);
   console.warn('::warning::Maree 7.5.2 compared with frozen 7.4, rejected:',unsupported,'retired interactions:',retired);
 }else assert.equal(retired,pkg==='Maree.swiftpm'?29:retiredStep?1:0);
 console.log(unsupported?'BASELINE':'PASS',pkg,{loads,choices,ground,retired,unsupported});
}
assert.deepEqual(tested.sort(),selected.length?selected.sort():[1,2,3,4,5,6,7]);
