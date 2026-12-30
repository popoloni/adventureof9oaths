// Regression checks on the rebuilt iPad scripts. Each probe starts at a real
// chapter boundary and acts through the authored hotspots and trial controls.
// Reload with the actual serialized data, never by injecting progress flags.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),solve=require('./puzzle-route');
const packages={2:'UltimoRomano',4:'MappaOltreIlMare',5:'CoroneDelMareFreddo',6:'MartireDelleIsole'};
let taps=0,reloads=0,steps=0;
for(const [v,name] of Object.entries(packages)){
 const code=new vm.Script(fs.readFileSync(path.join(__dirname,'..','dist',name+'.swiftpm','Resources','gioco.js'),'utf8'));
 for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});code.runInContext(g);
  function chapter(number){
   assert(g.boot(''));g.S.lang=lang;g.play();g.enter('c'+String(number).padStart(2,'0'));read();
  }
  function read(){if(g.U.talk)g.advance(true);g.tick(g.T+230);}
  function frame(){
   g.paint();
   return g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  }
  function tap(id){
   frame();const t=g.targets.find(q=>q.id===id);assert(t,g.S.id+'/'+id);
   const x=t.x+t.w/2,y=t.y+t.h/2;
   assert.equal(g.at(x,y),id);
   g.event('down',1,x,y,g.T+61);g.event('up',1,x,y,g.T+30);taps++;
  }
  function reload(){
   const data=g.save(),state=[g.S.id,g.heroId(),g.U.trial6||'',g.U.panel||''];
   assert(g.boot(data),g.loadIssue);g.play();frame();
   assert.deepEqual([g.S.id,g.heroId(),g.U.trial6||'',g.U.panel||''],state);
   assert.equal(g.S.lang,lang);reloads++;
  }
  function open(i){
   read();const a=g.episode().steps[i];
   assert(g.available(a),'not available '+a.flag);
   if(a.pair)g.combine(...a.pair);
   else {
    const obj=g.places().find(p=>p.id===a.id);
    assert(obj,'missing '+a.id);assert(!a.need||g.has(a.need));
    g.act(obj,a.need||'');
   }
   steps++;return a;
  }
  function complete(i){
   const a=open(i);solve(g,tap);
   if(g.U.choices)g.decision(a.right);
   assert(g.f(a.flag),a.flag);read();
  }
  function actor(id){return g.places().some(p=>p.actor===id);}
  if(v==='2'){
   chapter(8);complete(0);complete(1);
   // No optional evidence or local quiz. Both representations must expose
   // the same branches, including the bridge retreat and the closed stable.
   tap('explore6');
   const d=()=>g.S.explore6.paths.gola;
   for(const k of [3,1,2,1,3,4,5]){
    tap('x6to:'+k);assert.equal(d().at,k);reload();
   }
   assert(!d().solved);tap('x6exit');open(2);
   for(const k of [3,1,2,1,3,4,5]){
    tap('t6:go'+k);assert.equal(g.S.trials6.c08s2.focus,k-1);reload();
   }
   tap('t6:ok');assert(g.f('c08s2'));
  }
  if(v==='4'){
   for(const order of [[0,1,2,3],[1,2,0,3]]){
    chapter(9);
    assert.doesNotMatch(JSON.stringify(g.caseFiles.c09s1),/Isaak/i);
    assert.doesNotMatch(JSON.stringify(g.trialsByStep6.c09s2),/Isaak/i);
    for(const i of order)complete(i);
    assert.doesNotMatch(JSON.stringify(g.S.log),/Isaak/i);
    assert(!g.caseEntry('c09s4'));open(4);reload();
    assert.doesNotMatch(frame(),/I\s*S\s*A\s*A\s*K/i);
    tap('t6:seed');assert.equal(frame().match(/I S A A K/g).length,1);reload();
    tap('t6:wax');tap('t6:one');tap('t6:ok');g.decision(g.episode().steps[4].right);read();
    assert(g.caseEntry('c09s4'));assert.match(JSON.stringify(g.S.log),/Isaak/);reload();
   }
   for(const i of [1,4]){
    const a=g.storyData[13].steps[i];
    for(const s of [a.label,a.goal,a.hint])assert.doesNotMatch(g.tr(s),/corda|rope|perno|pin on/i);
   }
  }
  if(v==='5'){
   chapter(9);complete(0);
   assert.doesNotMatch(g.tr(g.titles[9][1])+g.tr(g.episode().intro)+JSON.stringify(g.S.log),/Astrid|madre|mother/i);
   assert(!actor('astrid'));assert(!g.caseListeners().includes('astrid'));
   const show=g.actBody,cast=[];
   g.actBody=function(id,...args){cast.push(id);return show(id,...args);};
   open(1);tap('t6:side');reload();assert(!cast.includes('astrid'));assert(!actor('astrid'));
   tap('t6:bag');frame();assert(cast.includes('astrid'));tap('t6:scar');tap('t6:ok');
   g.actBody=show;read();reload();assert(actor('astrid'));assert(g.caseListeners().includes('astrid'));
   chapter(15);
   assert(!g.places().some(p=>p.id==='c15s5'));
   for(let i=0;i<5;i++)complete(i);
   assert.match(g.tr(g.task()[1]),/Ingrid/);assert.match(g.tr(g.hint()),/Ingrid/);
   assert(!g.places().some(p=>p.id==='sigurd'&&p.dialogue?.flag==='c15s5'));
   const exit=g.places().find(p=>p.id==='c15s5');
   assert(exit&&exit.mx<250&&exit.my<650);
   g.go(exit);reload();assert.equal(g.U.walk.obj.id,'c15s5');
   for(let stop=0;!g.U.trial6&&stop<260;stop++)g.tick(g.T+100);
   assert.equal(g.U.trial6,'c15s5');tap('t6:street');tap('t6:door');reload();
   tap('t6:listen');tap('t6:ok');
   assert.equal(g.currentPlate6(g.U.talk),3);read();
   assert.equal(g.S.id,'c16');assert.equal(g.heroId(),'aila');
   assert(!g.places().some(p=>p.id==='c16s4'));
   for(let i=0;i<4;i++)complete(i);
   assert.match(g.exploreGoal6(),/Aila/);assert.equal(g.exploreGoal6(),g.intention6());
   assert.equal(g.heroId(),'fionn');assert(!actor('fionn'));reload();
   open(4);tap('t6:line3');tap('t6:ok');assert(!g.f('c16s4'));reload();
   assert.equal(g.heroId(),'fionn');tap('t6:line1');tap('t6:ok');read();
   assert.equal(g.S.id,'c17');g.rewind(16);read();assert.equal(g.heroId(),'aila');
  }
  if(v==='6'){
   chapter(6);for(let i=0;i<4;i++)complete(i);
   open(4);
   for(const phase of [-1,1,2,2,-1]){
    reload();assert.equal(g.currentPlate6(g.U.talk),phase);
    const late=g.U.talk.index===4;
    assert.equal(actor('sigurd'),late);assert.equal(g.heroId(),late?'einar':'leif');
    g.advance(false);
   }
   assert.equal(g.S.id,'c07');
   assert.equal(g.S.log.filter(l=>l[1].includes('Il colpo cadde')).length,1);
   for(const order of [[1,0],[0,1]]){
    chapter(8);
    if(order[0]===1){
     tap('explore6');
     for(const [site,distance] of [[4,79],[7,47],[6,132]]){
      if(site!==4)tap('x6to:'+site);tap('x6find');
      assert(g.U.explore6.say.includes(String(distance)));
      tap('x6dismiss');reload();
     }
     tap('x6exit');
    }
    complete(order[0]);reload();assert(!g.available(g.episode().steps[2]));
    complete(order[1]);complete(2);complete(3);
    assert.match(JSON.stringify(g.fieldNotes6()),/Consegna a Tomas|For Tomas/);
   }
   chapter(10);for(let i=0;i<3;i++)complete(i);
   const a=open(3);assert.match(g.tr(a.question),/Tomas/);
   assert.doesNotMatch(g.tr(a.question),/mare|sea/);
   g.decision(1-a.right);read();assert(!g.f(a.flag));complete(3);assert(g.f(a.flag));
  }
 }
}
console.log('PASS narrative 7.2 II / IV / V / VI, IT + EN', {steps,taps,reloads});
