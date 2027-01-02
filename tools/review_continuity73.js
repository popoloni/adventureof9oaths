// Replay the ordinary touch paths in the scaled play area while reviewing.
//   node tools/review_continuity73.js TRACES [dist] [--english]
// No game state is injected. Only the editor, file system and exporter are hosts.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2).filter(s=>s!=='--english');
assert(traces,'Supply the touch traces directory');
const langs=process.argv.includes('--english')?['it','en']:['it'];
let paths=0,notes=0;
function replay(source,lang){
  let accesses=0,journal='',output='',editor=false;
  const g=vm.createContext({
    persist(){accesses++;return true;},readSlot(){accesses++;return '';},writeSlot(){accesses++;return true;},
    reviewRead73(){return journal;},reviewWrite73(raw){journal=raw;return true;},
    reviewEditor73(title,detail,initial,locale){editor=!!title&&!!detail&&!initial&&locale===lang;return editor;},
    reviewExport73(filename,content,locale){output=content;return filename.endsWith('.txt')&&locale===lang;}
  });
  source.runInContext(g);
  const volume=g.book.volume,name=volume+lang+'0';
  const route=JSON.parse(fs.readFileSync(path.join(traces,name+'.json'),'utf8'));
  const visits=new Set(),samples=new Set();
  let time=0,base=0,parked,baseline,review=false,resuming=false,returns=0;
  const frame=()=>g.frame(time);
  function tap(id){
    const b=g.targets.find(q=>q.id==='r73-'+id);
    assert(b,name+' missing '+id+' in '+g.S.id);
    for(const action of ['down','up'])g.event(action,99,b.x+b.w/2,b.y+b.h/2,time);
    frame();
  }
  function enable(){
    parked=JSON.stringify(g.S);baseline=accesses;
    g.event('down',99,340,170,time);
    base+=2100;time+=2100;frame();
    g.event('up',99,340,170,time);frame();
    tap('enable');
    assert(g.reviewSession73&&!g.S.started);
    review=true;
  }
  function comment(kind){
    if(!kind||samples.has(kind)||g.hand)return;
    // Take the trial note only after at least one move, with a choice,
    // a visited point or a token in hand that the editor must preserve.
    const trial=kind==='trial6'&&g.S.trials6[g.U.trial6];
    if(trial&&JSON.stringify(trial)===JSON.stringify(g.trialFresh6()))return;
    const before=JSON.stringify(g.S),id=g.S.id;
    tap('note');assert(editor,name+' editor in '+kind);
    const frozen=g.T;
    base+=3700;time+=3700;frame();
    assert.equal(g.T,frozen);assert.equal(JSON.stringify(g.S),before);
    const text='[test '+name+' '+kind+']';
    assert(g.reviewSubmit73(text));editor=false;frame();
    const saved=JSON.parse(journal).notes.at(-1);
    assert.equal(saved.text,text);assert(saved.context.includes(id+'   /   '+g.S.room));
    if(trial)assert(saved.context.includes(g.U.trial6)&&saved.context.includes(JSON.stringify(trial)));
    if(kind==='dialogue')assert(saved.context.includes(g.tr(g.U.talk.lines[g.U.talk.index][1])));
    samples.add(kind);
  }

  assert(g.boot(''));frame();
  for(const a of route){
    // The standard route cold-loads a save here. In review, use Title and
    // Resume: there must not be a persistent game save to reload.
    if(!a){tap('home');assert.equal(g.U.mode,'title');returns++;resuming=true;continue;}
    time=base+a[0];
    if(a.length===3){
      frame();assert.equal(g.S.id,a[1],name+' scene at '+a[0]);assert.equal(g.U.mode,a[2]);
      if(review&&g.U.mode!=='title'){
        visits.add(g.S.id);
        comment(g.U.panel||(g.U.talk?'dialogue':g.U.choices?'choice':g.U.mode==='end'?'end':''));
      }
      continue;
    }
    const [,type,finger,x,y]=a;
    if(!review&&type==='down'&&g.at(x,y)==='play'){enable();resuming=true;}
    if(resuming){
      if(type==='up'){tap('continue');resuming=false;}
      continue;
    }
    if(review)g.event(type,finger,70.5+.906*x,.906*y,time);
    else g.event(type,finger,x,y,time);
  }
  assert(g.S.won&&g.U.mode==='end'&&!g.S.guida&&g.S.lang===lang,name);
  // Each sequel cold-loads its expanded question as well as its first
  // decision. The Roman route has a separate world interaction to restore.
  const expanded=volume>1&&g.storyData.some(ch=>ch.steps.some(a=>a.options?.length===3));
  assert.equal(returns,1+Number(expanded)+Number(volume===2&&g.book.beta===8),name+' review resumes');
  assert.equal(visits.size,volume===1?105:20);
  assert(samples.has('dialogue')&&samples.has('menu'));
  assert(samples.has(volume===1?'puzzle':'trial6'));
  tap('home');tap('export');
  for(const kind of samples)assert(output.includes('[test '+name+' '+kind+']'));
  assert.equal(JSON.parse(journal).notes.length,samples.size);
  tap('off');assert(!g.reviewSession73);assert.equal(JSON.stringify(g.S),parked);
  assert.equal(accesses,baseline,name+' accessed a normal save in review');
  paths++;notes+=samples.size;
  console.log('PASS',name,visits.size,'scenes, comments in',[...samples].join(', '));
}
for(const pkg of fs.readdirSync(dist).filter(p=>p.endsWith('.swiftpm')).sort()){
  const source=new vm.Script(fs.readFileSync(path.join(dist,pkg,'Resources','gioco.js'),'utf8'));
  for(const lang of langs)replay(source,lang);
}
assert.equal(paths,7*langs.length);
console.log('PASS',paths,'review paths,',notes,'comments exported');
