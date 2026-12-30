// Story and adapter regressions which do not follow the canonical story order.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const solvePuzzleRoute=require('./puzzle-route.js');
const run=(pkg)=>{
 const data=fs.readFileSync('dist/'+pkg+'.swiftpm/Resources/gioco.js','utf8');
 const audio=[],slots={};let auto='';
 const g=vm.createContext({persist:text=>{auto=text;return true;},audioBus:(key,v)=>audio.push([key,v]),
   writeSlot:(i,text)=>{slots[i]=text;return true;},readSlot:i=>slots[i]||''});
 vm.runInContext(data,g);
 const click=id=>g.click(id),spot=id=>{const target=g.places().find(p=>p.id===id);assert(target,id);return target;};
 const act=(id,item='')=>{
   if(item)assert(g.has(item));
   g.act(spot(id),item);
   solvePuzzleRoute(g,click);
   if(g.U.talk)g.advance(true);
 };
 function start(id,lang){
   g.boot('');g.U.mode='play';g.S.lang=lang;g.S.guida=false;g.enter(id);g.advance(true);g.tick(0);g.tick(255);
 }
 function reload(){const raw=g.save();assert(g.boot(raw));g.play();g.tick(0);}
 function testDrop(k){
   g.act(g.placement(k,297,899),k);reload();
   assert(!g.has(k)&&g.onGround(k));assert(g.advice(1).startsWith(g.tr(g.labels[k])));
   act('loose:'+k);assert(g.has(k)&&!g.onGround(k)&&g.validInventory(g.S));
 }
 function secondary(id,key){
   const q=spot(id);
   g.event('down',1,q.mx,q.my,g.T+1);g.tick(g.T+565);g.event('up',1,q.mx,q.my,g.T+53);
   g.tick(g.T+3600);g.paint();assert(g.targets.some(t=>t.id==='actions'));
   assert(!g.U.walk&&!g.U.reach&&!g.U.talk);
   click('actions');g.paint();const index=g.actionChoices().findIndex(r=>r.target===id&&r.response===key);
   assert(index>=0);click('verb:'+index);assert(g.S.notes.includes(key));g.advance(true);
 }
 function assistance(){
   const before=JSON.stringify([g.S.flags,g.S.bag,g.S.guida]);
   click('book');assert.equal(g.S.assist,'adventure');
   const hints=new Set();
   for(let i=1;i<=3;i++){click('hint');g.paint();assert.equal(g.U.hintLevel,i);hints.add(g.advice(i));}
   assert.equal(hints.size,3);click('hideHint');click('assist');assert.equal(g.objective(),g.tr('Taccuino'));
   click('assist');assert.equal(g.S.assist,'story');click('hint');assert.equal(g.U.hintLevel,3);
   click('assist');assert.equal(g.S.assist,'adventure');assert.equal(g.U.hintLevel,0);click('back');
   assert.equal(JSON.stringify([g.S.flags,g.S.bag,g.S.guida]),before);
 }
 // A failed migration must leave automatic storage alone while manual slots work.
 assert.equal(g.boot('{"rev":1,"id":"lost-reference"}'),false);
 g.play();click('menu');click('saves');click('save:1');
 assert(g.slotRead(1).raw&&g.protectedSave&&g.autoFailed);assert.equal(auto,'');
 click('load:1');assert.equal(auto,'');click('doLoad');assert(auto&&!g.protectedSave&&!g.autoFailed);
 for(const lang of ['it','en']){
  if(g.book.volume===6){
   for(const first of [0,1])for(const extra of [true,false]){
     start('c04',lang);assistance();
     if(extra){act('lifolf');secondary('c04s3','Lifolf mi mostra la punta consunta. «Togli poco legno alla volta.»');}
     act('c04s'+first);testDrop('itemc04s'+first);act('c04s'+(1-first));
     for(let i=0;i<2;i++){act('c04s3','itemc04s1');assert(!g.f('c04s3'));assert(g.has('itemc04s1'));}
     reload();assert.equal(g.S.attempts['c04/itemc04s1/c04s3'],2);
     click('bag');click('item:itemc04s'+first);click('item:itemc04s'+(1-first));g.advance(true);
     assert(g.has('itemc04s0')&&!g.has('itemc04s1')&&g.has('itemc04s2'));testDrop('itemc04s2');
     act('c04s3','itemc04s2');assert(g.f('c04s3')&&!g.has('itemc04s2'));assert.equal(g.task()[0],'c04s4');
     assert.equal(g.S.properties.itemc04s0,'reusable');assert.equal(g.S.properties.itemc04s1,'transformed');
     assert.equal(!!g.f('c04x0'),extra);
   }
  }else if(g.book.volume===4){
    start('c07',lang);assistance();assert(!/chiodo|nail/i.test(spot('c07s4').title));
    secondary('c07s4','Qui è sordo. Un palmo più in là il suono cambia.');
    assert(audio.some(([k,v])=>k==='hollow'&&v>0));assert(!g.f('c07s4'));
    act('c07s3');testDrop('itemc07s3');act('c07s4','itemc07s3');reload();
    assert(g.has('itemc07s3')&&!g.f('c07s4')&&!g.f('c07s1'));
    act('c07s1');act('c07s4','itemc07s3');reload();
    assert(g.has('itemc07s3')&&!g.f('c07s0')&&g.f('c07s1')&&!g.f('c07s2'));
    assert.equal(g.task()[0],'c07s5');
    for(const early of [false,true]){
      start('c09',lang);if(early)act('c09s0');act('c09s1');act('c09s2','itemc09s1');
      if(!early){
        assert(!g.S.trials6?.c09s2&&!g.caseEntry('c09s1'));
        assert.equal(g.task()[0],'c09s0');act('c09s0');
      }
      reload();
      assert(g.S.trials6.c09s0.done&&g.f('c09s0')&&g.f('c09s1')&&g.f('c09s2'));
      assert.equal(g.task()[0],'c09s3');
      assert.equal(g.caseReview(g.caseEntry('c09s1')),early);
      act('yue');reload();
      assert(g.S.trials6[early?'c09s2':'c09s3'].done);
      assert(!g.S.trials6[early?'c09s3':'c09s2']);
      assert(g.caseReview(g.caseEntry('c09s1')));
      assert.equal(g.task()[0],'c09s4');
    }
  }
 }
 start('c00','it');g.syncSound();audio.length=0;g.syncSound();assert(!audio.length);
 const vol=g.loops.music;g.soundCue('echo');g.syncSound();assert(g.loops.music<vol);g.tick(g.T+1990);g.syncSound();assert.equal(vol,g.loops.music);
 click('menu');click('audio');g.paint();g.syncSound();assert(!g.loops.music);assert(audio.some(a=>a[0]==='stopEffects'));
 click('silence');reload();g.syncSound();audio.length=0;g.soundCue('step');g.soundCue('echo');g.syncSound();assert(!audio.length);
 click('menu');click('audio');click('defaultsMix');click('louder:2');reload();assert.equal(g.S.mix.join(','),'65,45,85,90');
 assert(!audio.some(a=>a[0]==='echo'));
 console.log('PASS',pkg,'optional routes, hints, manual fallback, audio levels and lifecycle');
};
run('MartireDelleIsole');run('MappaOltreIlMare');
