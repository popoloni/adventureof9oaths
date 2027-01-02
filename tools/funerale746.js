// node tools/funerale746.js [dist] [path/to/7.4.5/dist]
// Use shipped engines, chapter starts and actual taps. No injected puzzle flags.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
function compiled(dir){
  const filename=path.join(dir,'UltimoRomano.swiftpm','Resources','gioco.js');
  return new vm.Script(fs.readFileSync(filename,'utf8'),{filename});
}
const current=compiled(process.argv[2]||'dist'),old=process.argv[3]&&compiled(process.argv[3]);
let loads=0,imports=0,comments=0;
function game(source,lang){
  let time=0,journal='',editor;
  const g=vm.createContext({
    persist:()=>true,reviewRead73:()=>journal,reviewWrite73(raw){journal=raw;return true;},
    reviewEditor73(title,subtitle,initial,locale){editor={title,subtitle,initial,locale};return true;}
  });
  source.runInContext(g);
  assert.equal(g.book.volume,2);
  assert.equal(g.book.revision,source===current?'7.5':'7.4.5');
  assert(g.boot(''));
  const frame=(ms=55)=>g.frame(time+=ms);
  function load(raw){
    assert(g.boot(raw),g.loadIssue);g.play();time=0;frame(0);
    assert.equal(g.S.id,'c09');assert.equal(g.S.lang,lang);loads++;
  }
  function start(){
    const snap=g.reviewStart73('c09');snap.lang=lang;
    load(JSON.stringify(snap));
  }
  const trial=()=>g.S.trials6?.c09s0;
  function resume(){
    const before=JSON.stringify(trial()),line=g.U.talk?.index;
    load(g.save());
    assert.equal(JSON.stringify(trial()),before);assert.equal(g.U.talk?.index,line);
  }
  function press(x,y,hold=45){
    g.event('down',1,x,y,time+=55);g.event('up',1,x,y,time+=hold);
  }
  function tap(id){
    frame(450);
    const target=g.targets.find(t=>t.id===id);
    assert(target,id+' missing from '+g.targets.map(t=>t.id));
    const x=target.x+target.w/2,y=target.y+target.h/2;
    assert.equal(g.at(x,y),id);press(x,y);frame();
  }
  function read(){
    for(let i=0;g.U.talk;i++){assert(i<10,'dialogue loop');tap('next');}
  }
  function settle(){
    for(let i=0;g.U.walk||g.U.reach;i++){assert(i<180,'stalled approach');frame(45);}
  }
  function stone(){
    frame(500);assert(!g.U.talk&&!g.U.panel);
    assert.equal(g.at(794,597),'');
    assert(g.hits(794,597).some(q=>q.id==='c09s0'));
    press(794,597);
  }
  const has=key=>g.commands.some(c=>c[0]==='img'&&c[1]===key);
  const words=()=>g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ');
  function harp(){
    frame();
    assert.equal(g.U.panel,'trial6');assert.equal(trial().index,0);assert(!g.f('c09s0'));
    assert(has('corde72')&&(has('tomba75')||has('tomba745')||has('ricordo745')));
    assert.match(words(),lang==='it'?/Nessun canto/:/No song/);
    assert.doesNotMatch(words(),/focolare|hearthstone|Ieri · La tomba|Yesterday · Ketil|Einar’s memory|Il ricordo di Einar/i);
    assert.match(g.tr(g.task()[1]),/Yrsa.*Ketil/);
    assert(!g.targets.some(t=>/^t6:p[012]$/.test(t.id)));
  }
  function echo(){
    frame();
    assert.equal(g.U.panel,'trial6');assert.equal(trial().index,1);assert(!g.f('c09s0'));
    assert(has('braci745')&&has('ciotola745')&&has('racconti745'));
    assert(!has('corde72')&&!has('tomba75')&&!has('tomba745'));
    assert.match(words(),lang==='it'?/Chi sedeva al fuoco/:/Who sat at the fire/);
    assert(!g.targets.some(t=>['t6:wrap','t6:strings'].includes(t.id)));
  }
  function finish(){
    echo();
    for(const i of [2,0,1])if(!(trial().seen&(1<<i)))tap('t6:p'+i);
    tap('t6:ok');assert(g.f('c09s0')&&trial().done);resume();read();
    assert.equal(g.currentStep().flag,'c09s1');
  }
  function debug(){
    g.S.lang=lang;frame();press(360,170,2100);tap('r73-enable');tap('r73-ch-9');read();
    harp();tap('r73-note');
    assert.equal(editor.locale,lang);
    assert.equal(editor.subtitle,g.tr(g.task()[1]));
    assert.doesNotMatch(editor.subtitle,/focolare|hearthstone/i);
    assert(g.reviewSubmit73('Yrsa'));
    const note=JSON.parse(journal).notes[0];
    assert.equal(note.text,'Yrsa');assert(note.context.includes(editor.subtitle));
    assert.match(note.context,/Nessun canto|No song/);comments++;
    tap('r73-home');tap('r73-continue');harp();
  }
  return {g,start,frame,load,resume,tap,read,settle,stone,trial,harp,echo,finish,has,words,debug};
}

function visit(lang,wrap){
  const {g,start,resume,tap,read,settle,stone,trial,harp,echo,finish,has,words}=game(current,lang);
  start();resume();
  assert(g.U.talk);assert.doesNotMatch(words(),/focolare|hearth|Vallo|the Wall/i);
  assert.match(words(),/Ketil/);
  if(wrap)g.advance(true);else read();
  harp();resume();harp();
  assert(!g.targets.some(t=>t.id==='t6:ok'));
  if(wrap){
    tap('t6:wrap');resume();assert.equal(trial().choice,1);
    assert(!g.targets.some(t=>t.id==='t6:ok'));
    tap('t6:back');assert(g.U.talk);resume();read();harp();
    tap('t6:knife');assert(has('ricordo745'));
  }else{
    tap('t6:wrap');tap('t6:reset');assert.equal(trial().choice,-1);
    tap('t6:strings');
  }
  resume();harp();tap('t6:ok');
  assert(g.U.talk&&!g.U.panel&&!g.f('c09s0'));
  assert(has('soglia745'));assert.match(words(),lang==='it'?/Vallo/:/Wall/);
  resume();tap('next');resume();
  assert.match(words(),lang==='it'?/incisioni/:/carvings/);read();
  assert(has('cenere744'));assert(!has('corde72'));
  assert.match(g.tr(g.task()[1]),lang==='it'?/focolare/:/hearthstone/);
  assert.equal(trial().choice,Number(wrap));assert.equal(trial().index,1);
  stone();assert(g.U.walk);resume();settle();echo();
  tap('t6:p2');resume();tap('t6:back');resume();
  stone();settle();echo();assert.equal(trial().seen,4);
  finish();assert.equal(trial().choice,Number(wrap));
  g.rewind(9);read();harp();assert.equal(trial().choice,-1);
}

// Save to disk format with the previous engine and resume in the new one.
// Old arrivals at the Wall must not be sent back to an unplayed funeral.
function migration(lang){
  const a=game(old,lang),b=game(current,lang);
  function transfer(){
    const raw=a.g.save(),before=JSON.parse(raw);
    b.load(raw);imports++;
    for(const k of ['flags','bag','notes'])assert.equal(JSON.stringify(b.g.S[k]),JSON.stringify(before[k]),k);
    if(before.resume?.walk||before.resume?.reach)
      assert.deepEqual([b.g.S.x,b.g.S.y],[before.x,before.y]);
  }
  function atWall(){
    transfer();b.read();b.settle();
    if(!b.g.U.panel){b.stone();b.settle();}
    b.echo();assert.equal(b.trial().choice,2);b.finish();
  }
  a.start();
  for(let i=0;a.g.U.talk;i++){
    assert(i<5);atWall();a.tap('next');
  }
  atWall();a.stone();
  assert(a.g.U.walk);atWall();
  for(let i=0;a.g.U.walk;i++){assert(i<60);a.frame(45);}
  assert(a.g.U.reach);atWall();a.settle();
  const initial=a.g.save();
  a.tap('t6:back');atWall();
  function atHarp(){
    transfer();b.read();b.harp();
    assert.equal(b.trial().choice,a.trial().choice);assert.equal(b.trial().focus,a.trial().focus);
    if(b.trial().choice===-1)b.tap('t6:strings');
    if(b.trial().choice===1&&b.trial().focus<0)b.tap('t6:knife');
    b.tap('t6:ok');b.read();b.stone();b.settle();b.finish();
  }
  a.load(initial);atHarp();a.tap('t6:strings');atHarp();
  a.load(initial);a.tap('t6:wrap');atHarp();
  a.tap('t6:back');atHarp();a.stone();a.settle();a.tap('t6:knife');atHarp();
  a.tap('t6:ok');
  function atEcho(){
    transfer();
    if(!a.trial().open){b.stone();b.settle();}
    b.echo();assert.equal(JSON.stringify(b.trial()),JSON.stringify({...a.trial(),open:true}));
    b.finish();assert.equal(b.trial().choice,1);
  }
  atEcho();a.tap('t6:p2');a.tap('t6:hint');atEcho();a.tap('t6:back');atEcho();
  a.stone();a.settle();a.tap('t6:p0');a.tap('t6:p1');atEcho();a.tap('t6:ok');
  transfer();b.read();assert.equal(b.g.currentStep().flag,'c09s1');assert(b.trial().done);
}

for(const lang of ['it','en']){
  visit(lang,false);visit(lang,true);game(current,lang).debug();
  if(old)migration(lang);
}
console.log('PASS II 7.4.6 IT/EN · funeral, harp, arrival, hearth Echo and review',{loads,imports,comments});
