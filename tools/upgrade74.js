'use strict';
// Use a frozen 7.2, 7.3, 7.4.x or pre-8 build and its own touch traces. Never simulate old
// saves by overwriting the version or injecting flags in a new game.
// node tools/upgrade74.js <previous dist> <previous traces> <zip contents> [book...] [--from72 | --from74 | --from741 | --from742 | --from743 | --from744 | --from745 | --from746 | --from75]
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const versions=new Map([['--from80','8.0'],['--from72','7.2'],['--from74','7.4'],['--from741','7.4.1'],['--from742','7.4.2'],['--from743','7.4.3'],['--from744','7.4.4'],['--from745','7.4.5'],['--from746','7.4.6'],['--from75','7.5']]);
const args=process.argv.slice(2),source=args.filter(s=>versions.has(s));
assert(source.length<=1,'Choose a single source build');
const origin=versions.get(source[0])||'7.3';
const [before,traces,after,...only]=args.filter(s=>!versions.has(s));
assert(before&&traces&&after);
// The release before Beta 8 was deliberately mixed. Check the actual
// revisions, not just the series label or the current branch manifests.
const legacy=v=>v===1?'7.5.2':v<4?'7.5':'7.4.4';
const from75=source[0]==='--from75';
const json=JSON.stringify,actual=[],expected=only.length?only.map(Number):from75||origin==='8.0'?[1,2,3,4,5,6,7]:(origin==='7.4.2'||origin==='7.4.3'||origin==='7.4.5'||origin==='7.4.6')?[2]:[2,3,4,5,6,7];
// Exercise two optional detours not taken on the fast route. Start from
// the old build’s own saves at the bench and at the oak, activate its map,
// examine the same cross, then upgrade while the legacy panel is still open.
function trails75(base,records,g){
 const old=vm.createContext({persist:()=>true});
 base.runInContext(old);
 for(const [area,flag,who] of [['gola','c07s1','fionn'],['fuga','c08s0','einar']]){
   const raw=[...records.values()].find(s=>JSON.parse(s).talk?.step74===flag);
   assert(raw&&old.boot(raw),area+' missing dialogue');
   old.play();old.advance(true);old.frame(440);
   assert(old.exploreOpen6(),area+' missing 7.5 panel');
   const previous=old.S.explore6.paths[area];
   if(previous.at!==3)old.exploreTap6('x6to:3');
   old.exploreTap6('x6find');
   assert.equal(previous.at,3);assert.equal(previous.authors[3],who);
   const saved=old.save();
   assert(g.boot(saved));g.play();g.frame(550);
   const live=g.world8.current();
   assert(live&&live.a.id===area&&live.d.at===3);
   for(const k of ['visited','seen','authors','solved'])assert.equal(json(live.d[k]),json(previous[k]),area+' '+k);
   assert(!g.S.explore6.active&&g.U.panel!=='explore6'&&!g.world8.extra().toldII);
   if(area==='gola')assert(!g.has('itemc07s0')&&!g.has('itemc07s2'));
   assert(g.boot(g.save()));g.play();g.frame(350);
   assert.equal(g.world8.current().d.at,3,area+' second reload');
 }
}
// Continue each open regatta or messenger checkpoint through visible targets.
// In particular, resuming after the turn must not ask for a second turn.
function complete742(g,t){
 function tap(id){
  g.paint();
  const p=g.targets.find(q=>q.id===id);
  assert(p,t.id+' missing '+id);
  const x=p.x+p.w/2,y=p.y+p.h/2;
  assert.equal(g.at(x,y),id);
  for(const kind of ['down','up'])g.event(kind,1,x,y,g.T+55);
 }
 const race=t.puzzles?.race;
 if(race?.open){
  assert.equal(g.U.panel,'puzzle');assert.equal(g.U.puzzle,'race');
  assert.equal(json(g.S.puzzles.race),json(race));
  for(let i=race.data.phase||0;i<2;i++)tap('pz:wait');
  if(!race.data.turn)tap('pz:turn');
  tap('pz:continue');
  assert(g.f('c01s1')&&g.S.puzzles.race.done&&!g.S.puzzles.race.open);
  return 'race';
 }
 const p=t.trials6?.c02s0;
 if(p?.open){
  assert.equal(g.U.panel,'trial6');assert.equal(g.U.trial6,'c02s0');
  assert.equal(json(g.S.trials6.c02s0),json(p));
  const pages=[['letter','cloak'],['p0','p1','p2'],['rein','left']];
  for(let j=p.index;j<pages.length;j++){
   const state=g.S.trials6.c02s0;
   assert.equal(state.index,j);
   pages[j].forEach((action,i)=>{
    const done=j===2&&i===1?state.focus===0:state.seen&(1<<i);
    if(!done)tap('t6:'+action);
   });
   tap('t6:ok');
  }
  assert(g.f('c02s0')&&g.S.trials6.c02s0.done&&!g.S.trials6.c02s0.open);
  return 'messenger';
 }
}
for(const folder of fs.readdirSync(before).filter(f=>f.endsWith('.swiftpm')).sort()){
 const load=dir=>new vm.Script(fs.readFileSync(path.join(dir,folder,'Resources','gioco.js'),'utf8'));
 const base=load(before),probe=vm.createContext({});base.runInContext(probe);
 const v=probe.book.volume;
 if(!expected.includes(v))continue;
 assert.equal(probe.book.revision,from75?legacy(v):origin);
 const candidate=load(after),g=vm.createContext({persist:()=>true});
 candidate.runInContext(g);
 if(from75||g.book.beta===8)assert.equal(g.book.revision,'8.0.1');
 else assert.equal(g.book.revision,legacy(v));
 assert.equal(g.book.id,probe.book.id);assert.equal(g.book.storage,probe.book.storage);
 if((from75||origin==='8.0')&&v===1){
   // Volume I has a different journal, inventory and choice schema.
   require('node:child_process').execFileSync(process.execPath,
    [path.resolve(__dirname,'../books/01-house-of-tides/qa/migrate75.js'),before,traces,after],{stdio:'inherit'});
   actual.push(v);continue;
 }
 const focused=v===2&&['7.5','7.4.2','7.4.3','7.4.4','7.4.5','7.4.6'].includes(origin);
 for(const lang of ['it','en'])for(const guide of [0,1]){
  const id=v+lang+guide,slots=new Map(),records=new Map(),seen=new Set();let auto='';
  const a=vm.createContext({persist(s){
    auto=s;if(!a.S.started)return true;
    const t=a.S,r=t.resume||{},d=t.talk,b=t.trials6&&t.trials6[a.U.trial6];
    const race=focused&&t.puzzles?.race?.open?t.puzzles.race.data:null;
    const key=[t.id,d?.lines[0][1],d?.index,r.choice?.title,r.walk?.id,r.reach?.id,r.selected,Object.keys(t.flags).length,t.won,b?json(b):'',race?json(race):''].join('|');
    records.set(key,s);return true;
  },readSlot:i=>slots.get(i)||'',writeSlot(i,s){slots.set(i,s);return true;}});
  base.runInContext(a);a.boot('');a.frame(0);
  for(const e of JSON.parse(fs.readFileSync(path.join(traces,id+'.json')))){
   if(!e){assert(a.boot(auto));a.frame(0);}
   else if(e.length===3){a.frame(e[0]);assert.equal(a.S.id,e[1]);assert.equal(a.U.mode,e[2]);}
   else a.event(e[1],e[2],e[3],e[4],e[0]);
  }
  assert(a.S.won&&a.U.mode==='end',id);
  let choices=0,trials=0,dialogues=0,arrivals=0;
  const completed={race:0,messenger:0};
  for(const [key,raw] of records){
    const t=JSON.parse(raw);assert(g.boot(raw),id+' '+key+' '+g.loadIssue);g.play();g.frame(0);
    seen.add(t.id);
    for(const k of ['id','lang','won','flags'])assert.equal(json(g.S[k]),json(t[k]),id+' '+key+' '+k);
    // Fionn's open piece was on the bench *and* in the bag in 7.5.
    // The slip lives inside it until c07s2. Keep all other items unchanged.
    const open=g.book.beta===8&&v===2&&t.id==='c07'&&t.flags.c07s1&&!t.flags.c07s2;
    assert.equal(json(g.S.bag),json(open?t.bag.filter(k=>k!=='itemc07s0'):t.bag),id+' '+key+' bag');
    if(t.talk){assert.equal(g.U.talk?.index,t.talk.index,key);dialogues++;}
    if(origin==='8.0'&&t.resume?.choice?.source.kind==='objects'&&!g.U.choices){
      // A close-up now hides the former foreground person. No arbitrary
      // answer is taken. The actual scene action is still visible and live.
      assert([6,7].includes(v)&&['c02','c13','c14','c16'].includes(t.id));
      const hits=g.hits(...t.resume.choice.anchor);
      assert.equal(hits.length,1,id+' changed overlap '+key);
      assert(t.resume.choice.options.some(o=>o[0]===hits[0].title));
      assert(!g.U.walk&&!g.U.talk&&!g.S.flags[g.currentStep().flag]);
    }else if(t.resume?.choice){
      assert(g.U.choices,id+' lost '+key);
      if(v===4&&origin==='8.0'&&t.id==='c08'&&t.resume.choice.source.kind==='objects'){
        assert.equal(json(g.U.choices.options),json(t.resume.choice.options).replace('Due cucchiai','Righello di Lin Wei'));
      }else if(v===4&&origin==='8.0'&&['c15','c19'].includes(t.id)&&t.resume.choice.source.kind==='action'){
        const revised=t.resume.choice.options.map(([s,k])=>[s.replace('Cerchio aperto.','Cerchio vuoto.').replace('del jarl.','dello jarl.'),k]);
        assert.equal(json(g.U.choices.options),json(revised),id+' translated wording');
        assert.equal(g.U.choices.title,t.resume.choice.title);
      }else
      if(v===2&&t.id==='c08'&&t.resume.choice.title==='Posso tornare per Ketil!'){
        const step=g.storyData[8].steps[4];
        assert(g.f('c08s3')&&!g.f('c08s4'));
        assert.equal(g.U.choices.title,step.question);
        assert.equal(json(g.U.choices.options),json(step.options.map((o,i)=>[o,String(i)])));
      }else if(v===3&&t.id==='c09'&&t.resume.choice.title==='Quale tumulo segni?'){
        const step=g.storyData[9].steps[4];
        assert(g.f('c09s3')&&!g.f('c09s4'));
        assert.equal(g.U.choices.title,step.question);
        assert.equal(json(g.U.choices.options),json(step.options.map((o,i)=>[o,String(i)])));
      }else{
        assert.equal(json(g.U.choices.options),json(t.resume.choice.options),id+' changed options');
        assert.equal(g.U.choices.title,t.resume.choice.title,id+' changed title');
      }
      choices++;
    }
    if(g.U.panel==='trial6')trials++;
    const out=g.save();assert(g.boot(out));assert.equal(g.S.id,t.id);
    // In 7.4.4 Arni overlapped the sails at the mast. A second save
    // must keep the menu, but both walks should use the current deck.
    if(from75&&v===5&&t.id==='c19'&&t.resume?.choice?.source.kind==='objects'&&
       json(t.resume.choice.options.map(x=>x[0]))===json(['Arni','Conta le vele a nord','Lascia stare'])){
      for(const [i,target] of ['arni','c19s1',''].entries()){
        assert(g.boot(out));g.play();g.frame(0);
        assert.equal(json(g.U.choices?.options),json(t.resume.choice.options));
        const live=g.places().find(o=>o.id===target);
        g.decision(i);
        const obj=g.U.walk?.obj||g.U.reach?.obj;
        assert.equal(obj?.id||'',target);assert.equal(obj?.mx,live?.mx);
        for(let n=0;g.U.walk||g.U.reach;n++){assert(n<100);g.tick(g.T+100);}
        assert.equal(g.f('c19s1'),i===1);assert.equal(!!g.U.talk,i===1);
        if(i===0)assert.match(g.U.notice,/Arni/);
      }
      console.log('PASS',id,'c19 old overlap, both live destinations and cancel');
    }
    if(focused&&(t.puzzles?.race?.open||t.trials6?.c02s0?.open)){
      g.play();g.frame(0);
      completed[complete742(g,t)]++;
      assert.equal(json(g.S.bag),json(t.bag),id+' changed inventory');
    }else if(focused&&(t.id==='c01'||t.id==='c02')){
      // Old approach coordinates can be outside the redrawn room. The
      // original interaction must still fire after the new path settles.
      const target=(t.resume?.walk||t.resume?.reach)?.id;
      if(target){
        g.play();g.frame(0);
        assert.equal((g.U.walk||g.U.reach)?.obj?.id,target,id+' lost '+target);
        for(let i=0;i<180&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
        assert(!g.U.walk&&!g.U.reach&&(g.U.panel||g.U.choices||g.U.talk),id+' stalled at '+target);
        arrivals++;
      }
    }
  }
  assert.equal(seen.size,20);
  if(v===2&&g.book.beta===8&&(from75||origin==='7.4.6'))trails75(base,records,g);
  if(focused)assert.deepEqual(completed,{race:4,messenger:10},id+' missing saved cursors');
  const extra=focused?[{...completed,arrivals}]:[];
  console.log('PASS',id,records.size,'saves,',choices,'choices,',dialogues,'dialogues,',trials,'trial states',...extra);
 }
 actual.push(v);
}
assert.deepEqual(actual.sort(),expected.sort());
