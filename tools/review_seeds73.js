// Generate independent review starts from successful, unassisted touch routes.
//   node tools/review_seeds73.js TRACES [dist] [--check]
// --check compares the committed data, tests decoding and leaves it untouched.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2).filter(a=>a!=='--check');
assert(traces,'Supply the touch traces directory');
const check=process.argv.includes('--check');
const decoder=fs.readFileSync('engine/compatibility/review-seeds73.js','utf8');
const read=f=>fs.readFileSync(f,'utf8');
const json=JSON.stringify,clone=v=>JSON.parse(json(v));
function changes(before,after){
  if(json(before)===json(after))return undefined;
  if(Array.isArray(after)){
    if(Array.isArray(before)&&before.length&&after.length>before.length&&
        json(before)===json(after.slice(0,before.length)))return {'+':after.slice(before.length)};
    return after;
  }
  if(!after||typeof after!=='object')return after;
  const prev=before&&typeof before==='object'&&!Array.isArray(before)?before:{};
  const patch={};
  for(const key of Object.keys(prev))if(!Object.hasOwn(after,key))patch[key]={'-':1};
  for(const key of Object.keys(after)){
    assert(!['+','-','__proto__','constructor','prototype'].includes(key));
    const part=changes(prev[key],after[key]);
    if(part!==undefined)patch[key]=part;
  }
  return patch;
}

function record(source){
  const first=new Map(),slots=new Map();
  let save='';
  const g=vm.createContext({
    persist(s){
      save=s;
      if(g.S.started&&!g.S.won&&!first.has(g.S.id))first.set(g.S.id,JSON.parse(s));
      return true;
    },
    readSlot(i){return slots.get(i)||'';},
    writeSlot(i,s){slots.set(i,s);return true;}
  });
  vm.runInContext(source,g);
  const trace=JSON.parse(read(path.join(traces,g.book.volume+'it0.json')));
  g.boot('');g.frame(0);
  for(const a of trace){
    if(!a){assert(save&&g.boot(save));g.frame(0);continue;}
    if(a.length===3){g.frame(a[0]);assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);}
    else g.event(a[1],a[2],a[3],a[4],a[0]);
  }
  assert(g.S.won&&g.U.mode==='end'&&g.S.lang==='it'&&!g.S.guida);

  // The main route passes two optional exits. Take each one from its actual
  // parent save and insert it next to that scene, without changing the route.
  const order=[...first.keys()];
  if(g.book.volume===1){
    for(const [parent,exit,id] of [['canto','stalle','v7stalle'],['v8via','campi','v8campi']]){
      if(first.has(id))continue;
      let t=0;
      function frame(){g.frame(t+=160);}
      function tap(x,y){
        g.event('down',1,x,y,t+=36);g.event('up',1,x,y,t+=36);frame();
      }
      assert(g.boot(json(first.get(parent))));g.play();frame();frame();
      for(let i=0;g.U.talk&&i<12;i++){
        const next=g.targets.find(p=>p.id==='next');
        assert(next);tap(next.x+next.w/2,next.y+next.h/2);
      }
      const target=g.places().find(p=>p.id===exit);
      assert(target);tap(target.mx,target.my);
      for(let i=0;g.S.id!==id&&i<100;i++)frame();
      assert.equal(g.S.id,id);assert(first.has(id));
      order.splice(order.indexOf(parent)+1,0,id);
    }
  }
  assert.deepEqual(order.slice().sort(),Array.from(g.buildList).sort());
  return {g,first,order};
}

function encode(g,first,order){
  const data={};
  let previous={},memory={},last=-1;
  for(const id of order){
    const q=first.get(id),ch=g.scenes[id].ch;
    assert.equal(q.id,id);assert(g.validStory(q)&&!q.resume&&q.started&&!q.won,id);
    const {memory:history,...state}=q;
    data[id]=[changes(previous,state)];
    if(ch!==last){
      assert.equal(ch,last+1);
      const snapshot=JSON.parse(history[ch]);
      assert.equal(snapshot.id,id);
      data[id].push(changes(memory,snapshot),Object.keys(snapshot));
      last=ch;memory=snapshot;
    }
    previous=state;
  }
  assert.equal(last,19);
  return data;
}

function validate(g,first,order,data){
  vm.runInContext('var reviewSeeds73='+json(data)+';\n'+decoder,g);
  assert.equal(g.reviewStart73('missing'),null);
  for(const id of order){
    const raw=first.get(id);
    for(const lang of ['it','en']){
      const q=g.reviewStart73(id);
      assert.deepEqual(clone(q),raw,id+' differs from the original save');
      assert(g.validStory(q),id);
      q.lang=lang;
      assert(g.boot(json(q)),id);g.play();g.frame(310);
      assert.equal(g.S.id,id);assert.equal(g.S.lang,lang);
      assert(g.commands.length&&g.U.mode==='play');
      assert.equal(json(g.S.flags),json(raw.flags));
      assert.equal(json(g.S.bag),json(raw.bag));
      if(g.U.talk)assert.equal(g.U.talk.index,0);
      // Exercise aliasing between the decoded game and its source.
      q.flags.corrupt=true;q.notes.push('test');q.log[0][1]='test';
    }
    assert.deepEqual(clone(g.reviewStart73(id)),raw);
  }
}

// Book I 7.5.2 rewrote one sentence of the log. Its debug start for rientro14
// still carries the wording of 7.5.1, and both have their English. The archive
// of Book I stays as released, so accept that row until its next edition.
const released=text=>text.replace('Sigurd salì per ultimo. Einar gli passò un remo. Soltanto allora si accorse di piangere.',
  'Sigurd era salito per ultimo. Nel passargli il remo, Einar si era accorto di piangere.');
let scenes=0,books=0;
for(const name of fs.readdirSync(dist).filter(x=>x.endsWith('.swiftpm')).sort()){
  const source=read(path.join(dist,name,'Resources','gioco.js'));
  const {g,first,order}=record(source);
  const derived=g.book.volume===2&&['7.4.1','7.4.2','7.4.3','7.4.4','7.4.5','7.4.6','7.5'].includes(g.book.revision);
  const compiled=derived&&clone(g.reviewSeeds73);
  const data=encode(g,first,order);
  validate(g,first,order,data);
  const file=path.join('books',g.book.id,'review73.json');
  const out='{\n'+Object.entries(data).map(([k,v])=>json(k)+':'+json(v)).join(',\n')+'\n}\n';
  // II builds its opening transcript from the story, independent of user saves.
  if(derived&&check)assert.deepEqual(compiled,clone(data),'Stale compiled Volume II checkpoints');
  else if(check)assert((g.book.volume===1?released(read(file)):read(file))===out,'Stale seeds in '+file);
  else fs.writeFileSync(file,out);
  console.log(file,order.length,'scenes,',Buffer.byteLength(out),'bytes');
  scenes+=order.length;books++;
}
assert.equal(books,7);assert.equal(scenes,227);
console.log('PASS',scenes,'review starts in Italian and English');
