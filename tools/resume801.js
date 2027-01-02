#!/usr/bin/env node
// Replay the original 8.0.1 touch routes in their own engine. Every save
// comes from its real persistence adapter. Neither bundle is modified.
// node tools/resume801.js OLD_DIST OLD_TRACES NEW_DIST [1 2 ...]
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const solve=require('./solve801');
const [before,traces,after,...only]=process.argv.slice(2);
assert(before&&traces&&after,'Provide both dist folders and the original traces');
const read=f=>fs.readFileSync(f,'utf8');
const expected=only.length?only.map(Number):[1,2,3,4,5,6,7];
const tested=[],failed=new Set();
let total=0;
function session(script,persist){
  const slots=new Map();
  const g=vm.createContext({persist,readSlot:n=>slots.get(n)||'',
    writeSlot(n,s){slots.set(n,s);return true;}});
  script.runInContext(g);
  return g;
}
function replay(script,id){
  const records=new Map();
  let save='';
  const g=session(script,s=>{
    save=s;
    if(!g.S.started)return true;
    const w=g.S.leaf801,d=g.U.talk,c=g.U.choices;
    const key=g.S.id+'/';
    function keep(label){if(!records.has(key+label))records.set(key+label,s);}
    if(g.S.won)keep('end');
    else if(w)keep('leaf/'+JSON.stringify(w));
    else if(c?.source?.kind==='action')keep('choice/'+c.title);
    else if(d)keep('line/'+(d.step74||d.storyKey6||'')+'/'+d.index+'/'+d.lines[d.index][1]);
    else keep('scene');
    return true;
  });
  assert(g.boot(''));g.frame(0);
  for(const a of JSON.parse(read(path.join(traces,id+'.json')))){
    if(!a){assert(g.boot(save));g.frame(0);}
    else if(a.length===3){
      g.frame(a[0]);
      assert.equal(g.S.id,a[1],id+' old route diverged');
      assert.equal(g.U.mode,a[2],id+' old mode diverged');
    }else g.event(a[1],a[2],a[3],a[4],a[0]);
  }
  assert(g.S.won,id+' incomplete reference route');
  return records;
}
function verify(g,raw,counts){
  const old=JSON.parse(raw);
  assert(g.boot(raw),'decode failed: '+g.loadIssue);
  assert.equal(g.S.id,old.id);
  assert.equal(g.S.lang,old.lang);
  assert.equal(g.S.guida,old.guida);
  assert.equal(g.S.won,old.won);
  assert(g.validStory(g.S),'invalid after upgrade');
  if(old.won){counts.ending++;return;}
  g.play();g.frame(120);
  if(old.leaf801){
    counts.leaf++;
    if(g.S.leaf801){
      // Checkpoint the imported page once in the new format, close it,
      // and follow its real continuation (dialogue, chapter, or ending).
      assert.equal(g.U.panel,'work801');
      assert(g.boot(g.save()),'imported leaf does not reload');
      g.play();g.frame(120);
      solve.unit(g);
      assert(!g.S.leaf801,'unresolved page');
    }
    if(old.leaf801.next)assert(old.leaf801.next==='fin'?g.S.won:g.S.id===old.leaf801.next,'lost exit');
  }else if(old.resume?.choice?.source.kind==='action'){
    counts.choice++;
    const c=old.resume.choice;
    assert.equal(g.U.choices?.title,c.title);
    assert.deepEqual(JSON.parse(JSON.stringify(g.U.choices.options)),c.options);
  }else if(old.talk){
    counts.line++;
    assert(g.U.talk,'lost line');
    assert.equal(g.U.talk.index,old.talk.index);
  }else counts.scene++;
}
for(const folder of fs.readdirSync(before).filter(n=>n.endsWith('.swiftpm')).sort()){
  const dir=path.join(folder,'Resources');
  const v=JSON.parse(read(path.join(before,dir,'book.json'))).volume;
  if(!expected.includes(v))continue;
  const script=root=>new vm.Script(read(path.join(root,dir,'gioco.js')));
  const old=script(before),current=script(after);
  const counts={leaf:0,choice:0,line:0,scene:0,ending:0};
  for(const lang of ['it','en'])for(const guide of [1,0]){
    const id=v+lang+guide,g=session(current,()=>true),records=replay(old,id);
    for(const [key,raw] of records){
      try{verify(g,raw,counts);}
      catch(e){
        const issue=id+' '+key.slice(0,116)+' '+e.message.slice(0,180);
        if(!failed.has(issue)&&failed.size<40)console.error('FAIL',issue);
        failed.add(issue);
      }
    }
    total+=records.size;
  }
  assert(counts.leaf&&counts.choice&&counts.line&&counts.ending===4,'Missing coverage in '+v);
  console.log('Volume',v,counts);
  tested.push(v);
}
assert.deepEqual(tested.sort(),expected.sort());
assert.equal(failed.size,0,'One or more 8.0.1 saves did not resume');
console.log('PASS',total,'original saves in',tested.length*4,'touch routes');
