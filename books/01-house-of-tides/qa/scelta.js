#!/usr/bin/env node
// Ricarica ogni scelta del percorso e confronta gli effetti di tutte le risposte.
// node qa/scelta.js [Maree.swiftpm/Resources/gioco.js]
'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../../../dist'), dir = path.join(root,'engine');
const read = p => fs.readFileSync(p,'utf8');
const readJSON = p => JSON.parse(read(p));
const copy = o => JSON.parse(JSON.stringify(o));
const route = readJSON(path.join(__dirname,'rotta.json'));
const bundle = process.argv[2] || (!fs.existsSync(dir) && path.join(root,'Maree.swiftpm/Resources/gioco.js'));
const script = new vm.Script(bundle ? read(bundle) : fs.readdirSync(dir).filter(p=>p.endsWith('.js')).sort()
  .map(p=>read(path.join(dir,p))).join('\n'));
function game() {
  const meter = {writes:0};
  const g = vm.createContext({persist: raw=>{meter.writes++;meter.raw=raw;return true;},meter});
  if (!bundle) {
    for (const id of ['cast','props']) g[id]=readJSON(path.join(root,id+'.json'));
    g.translations={};
    g.titles=Array.from({length:20},(_,i)=>['Capitolo '+i,'']);
  }
  script.runInContext(g);
  assert(g.boot(''));
  return g;
}
function drain(g) { while(g.S.leaf801||g.U.talk){if(g.S.leaf801)solveLeaf801(g);else g.advance(true);} }
function menu(g) {
  const c=g.U.choices;
  return c && copy([c.title,c.options,c.anchor]);
}
function reload(g,raw) {
  const writes=g.meter.writes;
  assert(g.boot(raw));
  g.play();
  assert.equal(g.meter.writes,writes,'La ripresa non deve generare salvataggi');
  assert.deepEqual(copy(g.S),JSON.parse(raw),'La lettura non deve modificare la storia');
}
const main=game(), restored=game(), reference=game();
let choices=0, alternatives=0, withItem=0;
main.play();
drain(main);
for(const [id,point,item,index] of route){
  assert.equal(main.S.id,id);
  const before=main.meter.raw;
  if(point==='+')main.combine(item,index);
  else{
    const act=g=>g.act(g.places().find(p=>p.id===point),item);
    act(main);
    if(index!==null){
      assert(main.U.choices,id+'/'+point);
      const raw=main.meter.raw;
      assert(JSON.parse(raw).resume.choice);
      ++choices;
      if(item)++withItem;
      for(let j=0;j<main.U.choices.options.length;j++){
        reload(reference,before);
        act(reference);
        reload(restored,raw);
        assert.deepEqual(menu(restored),menu(main));
        assert.equal(restored.save(),raw,'Salvataggio ripetuto diverso');
        restored.decision(j);
        reference.decision(j);
        assert.deepEqual(copy(restored.S),copy(reference.S),id+'/'+point+' · '+j);
        assert.equal(restored.U.selected,reference.U.selected);
        assert.deepEqual(menu(restored),menu(reference));
        ++alternatives;
      }
      main.decision(index);
    }
  }
  drain(main);
}
assert(main.S.won);
reload(restored,main.meter.raw);
assert.equal(restored.U.mode,'end');
assert(withItem>0);

// Sono davvero sovrapposti la lampada e il coltello della prima stanza.
const g=game();
g.play();drain(g);
g.S.extra={edizione:2};
g.inspect(1082,471);
assert(g.U.choices && g.U.choices.options.length>=3);
const overlap=g.meter.raw, labels=menu(g);
g.boot(overlap);
g.S.lang='en';
g.save();
reload(g,g.meter.raw);
assert.deepEqual(menu(g),labels);
g.decision(g.U.choices.options.length-1);
assert(!g.U.choices&&!g.U.walk);
reload(g,overlap);
g.decision(0);
assert.equal(g.U.walk.obj.id,'lume');
g.tick(10);g.tick(83);
g.panel('menu');
const x=g.S.x,y=g.S.y;
const walking=g.save();
g.tick(4000);
reload(g,walking);
assert.equal(g.S.x,x);
assert.equal(g.S.y,y);
assert.equal(g.U.walk.obj.id,'lume');
for(let i=0;i<80&&g.U.walk;i++)g.tick(4250+i*50);
assert(g.U.reach);
g.tick(g.T+26);
g.panel('menu');
const remaining=g.U.reach.at-g.T;
g.tick(g.T+6000);
const reaching=g.save();
reload(g,reaching);
g.tick(83000);
assert.equal(g.U.reach.at-g.T,remaining);
g.tick(83000+remaining);
assert(g.has('lume')&&g.U.talk);
assert.equal(g.S.extra.edizione,2);
drain(g);
g.selectItem('lume');
reload(g,g.meter.raw);
assert.equal(g.U.selected,'lume');
g.click('clear');
reload(g,g.meter.raw);
assert.equal(g.U.selected,'');
g.depart(800,825);
reload(g,g.meter.raw);
assert.equal(g.U.walk.obj,null);
assert.equal(g.U.walk.x,800);

// Le azioni pregresse non possono né essere ripetute né alterare le risposte.
vm.runInContext(`
scene('provaScelta',1,'nave',450,'',[['','G','I']],function(){
  if(!f('presa'))h('scambio','Scambia',500,455,200,200,function(k){
    if(!k)return;
    drop(k);give('disco');mark('presa','Prima della domanda');
    ask('Ora?',[['Sì',function(){mark('dopo');say('Risposta.');}],['No',answer('Riprova.')]]);
  },'lume');
},['lume']);
`,g);
g.enter('provaScelta');
g.act(g.places()[0],'lume');
const choice=g.meter.raw;
for(let i=0;i<3;i++){
  reload(g,choice);
  assert(g.U.choices);
  assert.deepEqual([...g.S.bag],['disco']);
  assert.equal(g.save(),choice);
}
g.decision(0);
assert(g.f('dopo'));
assert.equal(g.S.notes.filter(n=>n==='Prima della domanda').length,1);
assert.equal(g.S.log.filter(l=>l[1]==='Risposta.').length,1);
const kept=g.meter.raw;
for(const bad of ['{','null','{}',JSON.stringify({...g.S,id:'constructor'}),JSON.stringify({...g.S,talk:{index:99}})]){
  assert.equal(g.boot(bad),false);
  assert.deepEqual(copy(g.S),JSON.parse(kept));
}
const legacy=JSON.parse(kept);
delete legacy.resume;
delete legacy.gesti;
delete legacy.guida;
reload(g,JSON.stringify(legacy));
g.persist=()=>false;
assert(g.save()&&g.autoFailed);
g.persist=()=>{throw new Error('archivio pieno');};
assert(g.save()&&g.autoFailed);
g.persist=()=>true;
assert(g.save()&&!g.autoFailed);
console.log(choices+' scelte ricaricate, '+withItem+' con oggetto, '+alternatives+
 ' risposte verificate. Sovrapposizioni, cammino, pausa, inventario, effetti singoli, dati precedenti ed errori di scrittura OK.');
