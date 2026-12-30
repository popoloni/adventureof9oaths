#!/usr/bin/env node
// Test the instrumented factory actually embedded in the offline HTML.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..','..','dist');
const json=JSON.stringify,clone=v=>JSON.parse(json(v));
const results={books:0,scenes:0,inspections:0,matched:0,divergences:0,blocked:0,masks:0};
for(const file of fs.readdirSync(path.join(root,'dev')).filter(f=>f.endsWith('.html'))){
  const read=p=>fs.readFileSync(p,'utf8');
  const release=read(path.join(root,file)),dev=read(path.join(root,'dev',file));
  assert(!release.includes('devProbe')&&!release.includes('dev-panel'));
  assert(dev.includes('dev-panel')&&dev.includes('.dev"'));
  const source=dev.split('// BEGIN NINE OATHS DEV FACTORY\n')[1].split('// END NINE OATHS DEV FACTORY')[0];
  const factory=vm.runInNewContext(source+'\nmakeDevGame');
  const slots=[null,'','',''];let raw='',saved=0,sounds=0;
  const game=factory(s=>{raw=s;saved++;return true;},(i,s)=>{slots[i]=s;return true;},i=>slots[i],()=>sounds++);
  const probe=game.dev,volume=probe.version.book;
  const frame=(dt=43)=>game.frame((now+=dt));
  const touch=(type,x,y)=>game.event(type,1,x,y,now+=17);
  let now=12;
  function verify(t){
    const prior=json([game.snapshot(),slots,raw,saved,sounds]);
    const r=probe.replay(clone(t));
    assert(r.ok,volume+' '+json(r));
    assert.equal(r.count,t.rows.length);
    assert.equal(json([game.snapshot(),slots,raw,saved,sounds]),prior,'replay changed the live game or audio');
    results.matched++;
  }
  function button(id){
    const z=game.snapshot().targets.find(q=>q.id===id);
    assert(z,id);const x=z.x+z.w/2,y=z.y+z.h/2;
    touch('down',x,y);touch('up',x,y);frame();
  }
  game.boot('');frame();
  probe.start();button('en');button('play');button('menu');
  button('saves');button('save:1');button('back');button('back');
  for(let i=0;i<35&&game.snapshot().ui.talk;i++)button('next');
  game.checkpoint();frame();
  const t=probe.stop();
  assert(t.initial.time>0&&t.initial.raw);
  assert(t.rows.some(r=>r.events.some(e=>e[0]==='button'&&e[1]==='play')));
  verify(t);
  const mismatch=clone(t);mismatch.version.content++;
  assert.equal(probe.replay(mismatch).index,-1);
  const edit=clone(t),index=edit.rows.findIndex(r=>r.events.some(e=>e[0]==='button'&&e[1]==='play'));
  edit.rows[index].events.push(['button','wrong-target']);
  const bad=probe.replay(edit);
  assert(!bad.ok&&bad.index===index&&bad.field==='events');
  results.divergences++;
  // Pause is a valid starting point. Verify a hold, cancelled gesture and
  // a complete drag that begins off-target. Idle frames must be retained.
  button('menu');
  probe.start();button('back');touch('down',770,410);frame(550);touch('up',770,410);
  frame();touch('down',610,442);touch('move',688,477);touch('cancel',688,477);
  frame();verify(probe.stop());
  const inspection=probe.inspect(),ob=inspection.mesh.objects[0];assert(ob);
  assert(inspection.steps.length);
  assert(inspection.mesh.areas.length&&inspection.mesh.objects.every(q=>q.approach===null||Number.isFinite(q.approach.x)));
  probe.start();
  touch('down',721,256);frame();touch('move',ob.mx,ob.my);frame();touch('up',ob.mx,ob.my);frame();
  for(let i=0;i<95&&(game.snapshot().ui.walk||game.snapshot().ui.reach);i++)frame(80);
  const act=probe.stop();verify(act);
  assert(act.rows.some(r=>r.events.some(e=>e[0]==='scene'&&e[1].includes(ob.id))));
  probe.start();frame();game.checkpoint();verify(probe.stop());
  // Exercises internal API only on an isolated test factory. The generated
  // development page never exposes enter/act to a connected website.
  const testFactory=vm.runInNewContext(source.replace('boot, event:devProbe.event',
    'boot, ids:buildList, fixture(id){boot("");U.mode="play";enter(id);U.talk=S.talk=null;paint();},wrong(){responseFor({id:"blank"},"unhandled");}, event:devProbe.event')+'\nmakeDevGame');
  const test=testFactory(()=>true,()=>true,()=>'');
  assert.equal(new Set(test.ids).size,volume.startsWith('01-')?107:20);
  for(const id of test.ids){
    test.fixture(id);test.frame(44);
    const before=json(test.snapshot()),st=test.dev.inspect();
    assert.equal(st.scene,id);
    assert.equal(json(test.snapshot()),before,volume+' '+id+' inspection mutated game');
    if(st.mesh.blocked.length)results.blocked++;
    if(st.mesh.masks.length)results.masks++;
    if(!volume.startsWith('01-'))assert(st.steps.every(a=>Array.isArray(a.missingItems)&&Array.isArray(a.missing)));
    results.inspections+=st.mesh.objects.length;results.scenes++;
  }
  test.wrong();assert.equal(test.dev.attemptList().length,0);
  test.dev.collect(true);test.wrong();test.wrong();
  assert.equal(test.dev.attemptList()[0].count,2);
  test.dev.collect(false);test.wrong();assert.equal(test.dev.attemptList()[0].count,2);
  test.dev.clear();assert.equal(test.dev.attemptList().length,0);
  results.books++;
}
assert.equal(results.books,7);assert.equal(results.scenes,227);
assert(results.inspections&&results.masks&&results.blocked);
console.log(results);
