// Branch from real touch sessions. Check the visible exits and observations,
// including saved strides. The probe never fabricates a flag, route or item.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist='dist',...only]=process.argv.slice(2);
assert(traces,'node tools/world8.js traces [dist] [volume ...]');
const json=JSON.stringify;
// Optional fixtures for the offline WebKit player, saved before the
// observation through the very same save() used by the title screen.
const snapshots=process.env.SAGA8_SITES;
if(snapshots)fs.mkdirSync(snapshots,{recursive:true});
let total=0,areas=0;
for(const name of fs.readdirSync(dist).filter(x=>x.endsWith('.swiftpm')).sort()){
  const dir=path.join(dist,name,'Resources'),v=JSON.parse(fs.readFileSync(path.join(dir,'book.json'))).volume;
  if(v===1||only.length&&!only.includes(String(v)))continue;
  const code=new vm.Script(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'));
  let auto='',time=0,count=0,freezes=0,locked=0,compared=0;
  const saves=new Map(),slots=new Map();
  const g=vm.createContext({persist(s){auto=s;return true;},readSlot(i){return slots.get(i)||'';},writeSlot(i,s){slots.set(i,s);return true;}});
  code.runInContext(g);
  const W=g.world8,R=()=>W.current(),frame=()=>g.frame(time+=120);
  assert.equal(Object.keys(W.sites).length,g.expeditions6.areas.length);
  const desc=()=>[v,g.S.id,g.currentStep().flag,R()?.a.id,R()?.d.at].join('/');
  function load(raw){
    assert(g.boot(raw),'Load failed '+g.loadIssue);g.play();frame();
  }
  function tap(id,freeze){
    const t=g.targets.find(q=>q.id===id);
    assert(t,desc()+' missing '+id+' among '+g.targets.map(q=>q.id));
    const x=t.x+t.w/2,y=t.y+t.h/2;
    assert.equal(g.at(x,y),id,desc()+' overlap '+id);
    for(const k of ['down','up'])g.event(k,1,x,y,time+=35);
    frame();
    if(freeze&&(g.U.walk||g.U.reach)){
      const raw=g.save(),pos=R().d.at,bag=json(g.S.bag),flag=g.currentStep().flag;
      load(raw);freezes++;
      assert.equal(R().d.at,pos,desc()+' travelled on load');
      assert.equal(json(g.S.bag),bag);assert.equal(g.currentStep().flag,flag);
    }
    for(let i=0;(g.U.walk||g.U.reach)&&i<160;i++)frame();
    assert(!g.U.walk&&!g.U.reach,desc()+' unfinished '+id);
    assert(!g.S.explore6?.active&&g.U.panel!=='explore6');
  }
  g.boot('');g.frame(0);
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,v+'it0.json')))){
    if(!a){assert(g.boot(auto));g.frame(0);continue;}
    if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
    g.frame(a[0]);time=a[0];assert.equal(g.S.id,a[1]);
    if(g.U.talk||g.U.choices||g.U.walk||g.U.reach||g.U.panel||g.hand||g.U.finding8)continue;
    const r=R();if(!r)continue;
    if(!g.targets.some(q=>q.id==='w8:map'))continue;
    const key=g.currentStep().flag;
    if(!saves.has(key))saves.set(key,{a:r.a.id,raw:g.save()});
  }
  assert(g.S.won);
  // Branch at every free-roaming step, not just the first stop in a
  // chapter. Leave through each open door and turn straight back. A
  // walkable landing is insufficient if the hero hides the next prop.
  let returns=0,belts=0;
  for(const [key,save] of saves){
    load(save.raw);
    const r=R();
    if(!r||r.c.unified||r.c.noShortcut?.(r.d))continue;
    const back=W.route(r,r.home,false);
    if(!back)continue;
    for(const n of back.slice(1))tap('w8:go:'+n);
    if(!R())continue;
    const now=g.save();
    const nodes=g.targets.filter(q=>q.id.startsWith('w8:go:')).map(q=>Number(q.id.split(':')[2]));
    for(const i of nodes){
      load(now);
      tap('w8:go:'+i);
      if(!R()||R().d.at!==i)continue;
      if(g.U.finding8)tap('w8:done');
      if(!W.route(R(),R().home,false)||!g.targets.some(q=>q.id==='w8:go:'+R().home))continue;
      tap('w8:go:'+R().home);
      if(!R()||R().away||g.U.panel||g.U.talk)continue;
      returns++;
      const h=g.actorHeight(g.heroId(),g.S.y);
      for(const q of g.places()){
        if(q.id!==g.currentStep().id)continue;
        if(v===2&&(key==='c06s1'||key==='c17s1')){
          // Aila and Fionn are carrying the coin. The belt must follow
          // their current pose and remain clickable on the sprite.
          assert(Math.abs(q.mx-g.S.x)<=75&&q.my<g.S.y&&q.my>g.S.y-h,key);
          assert(g.hits(q.mx,q.my).some(t=>t.id===q.id)&&!g.at(q.mx,q.my),key);
          belts++;
        }else{
          assert(Math.abs(q.mx-g.S.x)>75||q.my<g.S.y-h||q.my>g.S.y+15,
            desc()+' hero covers '+q.id+' coming back from '+i);
        }
      }
    }
  }
  assert(returns>0);
  if(v===2)assert(belts>=2);
  console.log('Volume',v,returns,'returns,',belts,'worn items checked');
  if(v===3){
    // Crossing the house early cannot evacuate people in a later chapter.
    load(saves.get('c15s3').raw);
    for(const i of [1,4,5,8,2])tap('w8:go:'+i);
    assert(!W.extra().six&&!g.f('c15s3'));
    const e=g.places().find(p=>p.id==='einar');
    assert(e);
    for(const k of ['down','up'])g.event(k,1,e.mx,e.my,time+=40);
    for(let n=0;n<160&&(n===0||g.U.reach||g.U.walk);n++)frame();
    assert(!g.U.walk&&!g.U.reach);
    assert(!g.U.choices&&!g.f('c15s3'),'The guards cannot bring the children out alone');
    for(const i of [8,5])tap('w8:go:'+i);
    tap('w8:see:5');tap('w8:done');load(g.save());
    assert(W.extra().six&&!g.f('c15s3'));
    tap('w8:go:2');assert(g.U.finding8?.text);tap('w8:done');
    assert.equal(R().d.at,5,'Collapsed shortcut');
    for(const i of [8,2]){
      tap('w8:go:'+i,true);load(g.save());assert.equal(R().d.at,i);
      const group=g.commands.filter(op=>op[0]==='img'&&op[1]==='soccorso72');
      assert.equal(group.length,8,'Six children and two guards at '+i);
    }
    assert(!g.f('c15s3')&&!g.U.trial6,'Await the order at the actual gate');
    load(saves.get('c09s4').raw);
    assert(!W.route(R(),5,false),'No physical access to the niche in chapter 9');
    load(saves.get('c13s4').raw);
    const held=g.currentStep().need;
    assert.equal(g.S.bag.filter(k=>k===held).length,1);
    assert(g.commands.some(o=>o[0]==='img'&&o[1]==='fascia75'),'Arm dressing during the return');
  }
  for(const a of g.expeditions6.areas){
    const reached=new Set(),looked=new Set(),checked=new Set();
    let testedMap=false,reload=true,checkedComparison=false;
    const cs=[...saves.values()].filter(e=>e.a===a.id);
    assert(cs.length,v+' missing '+a.id);
    for(const c of cs){
      if(looked.size===a.sites.length&&checkedComparison)break;
      load(c.raw);
      if(!R())continue;
      if(!testedMap){
        tap('w8:map');assert.equal(g.U.panel,'map8');
        tap('w8:close');assert(!g.U.panel);testedMap=true;
      }
      const flags=json(g.S.flags),bag=json(g.S.bag),step=g.currentStep().flag;
      for(let pass=0;pass<2;pass++){
        const before=looked.size;
        for(let i=0;i<a.sites.length;i++){
          if(looked.has(i))continue;
          if(!R().c.unified){
            let path=W.route(R(),i,false);
            if(!path)continue;
            for(const to of path.slice(1)){
              const from=R().d.at;
              tap('w8:go:'+to,reload);
              assert.equal(R().d.at,to,desc()+' failed from '+from+' to '+to);
              count++;reload=false;
              if(g.U.finding8)tap('w8:done');
            }
          }
          reached.add(i);
          const obstruction=W.neighbours(R(),R().d.at).find(q=>q.why&&!checked.has(q.edge));
          if(obstruction&&!R().c.unified){
            const at=R().d.at;
            tap('w8:go:'+obstruction.to);
            assert.equal(R().d.at,at);assert(g.U.finding8?.text);
            tap('w8:done');locked++;checked.add(obstruction.edge);
          }
          const id='w8:see:'+i;
          if(!g.targets.some(q=>q.id===id))continue;
          if(snapshots)fs.writeFileSync(path.join(snapshots,[v,a.id,i,'json'].join('.')),g.save());
          tap(id);
          assert(R().d.seen.includes(i)&&g.U.finding8?.text,desc()+' finding '+i);
          assert(g.S.routes8.history.some(q=>q.id===a.id+'.'+i&&q.who===g.heroId()));
          tap('w8:done');looked.add(i);
          assert.equal(json(g.S.flags),flags,'Observation advanced the story');
          assert.equal(json(g.S.bag),bag);assert.equal(g.currentStep().flag,step);
        }
        if(!checkedComparison&&!R().d.solved&&a.proof.every(i=>R().d.seen.includes(i))){
          tap('w8:map');
          if(g.targets.some(q=>q.id==='w8:compare')){
            tap('w8:compare');tap('w8:answer:'+Number(a.right));
            assert(!R().d.solved);tap('w8:compare');tap('w8:answer:'+Number(!a.right));
            assert(R().d.solved);tap('w8:done');load(g.save());assert(R().d.solved);
            assert.equal(g.currentStep().flag,step);compared++;checkedComparison=true;
          }else tap('w8:close');
        }
        if(looked.size===before)break;
      }
    }
    const missing=a.sites.map((_,i)=>i).filter(i=>!reached.has(i));
    const unseen=a.sites.map((_,i)=>i).filter(i=>!looked.has(i));
    assert.equal(missing.length,0,a.id+" inaccessible "+missing);
    assert.equal(unseen.length,0,a.id+" unobservable "+unseen);
    console.log(v,a.id,reached.size,'places',looked.size,'findings',missing.length?'unreachable '+missing:'',unseen.length?'unseen '+unseen:'');
    total+=reached.size;areas++;
  }
  console.log('Volume',v,count,'walks',freezes,'restored gestures',locked,'barriers',compared,'comparisons');
}
if(!only.length){assert.equal(areas,24);assert.equal(total,167);}
console.log('PASS',areas,'areas',total,'positions');
