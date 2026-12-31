#!/usr/bin/env node
// Replay real caption transitions. A line must show the place it describes
// even when the interactive set has already moved to the next chapter beat.
// node tools/racconto744.js TRACES [unpacked ZIP directory]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2);
assert(traces,'Supply guided Italian and English touch traces');
const src=fs.readFileSync(path.join(dist,'UltimoRomano.swiftpm/Resources/gioco.js'),'utf8');
const game=new vm.Script(src);
const plan={
 'c01s3:1':'sbarco','c03:3':'rimessa','c03s3:2':'tavolo',
 'c04s3:9':'salpa','c04s3:10':'salpa',
 'c05:0':'timone','c05s2:1':'sosta','c05s3:0':'timone','c05s3:6':'incontro',
 'c06:0':'carro','c06s2:2':'carro','c06s2:4':'cappella','c06s4:0':'lettera',
 'c07:0':'stalla','c07:1':'locanda','c07s0:0':'oste','c07s0:1':'stalla',
 'c08:1':'bivio','c08s0:1':'croce','c08s4:5':'rifugio',
 'c09:0':'rovine','c09s3:0':'angolo','c09s5:4':'cenere',
 'c10s3:4':'presidio','c10s3:6':'corte',
 'c11:0':'magazzino','c11:2':'canale','c11s0:2':'archivio',
 'c11s0:5':'allagato','c11s5:0':'grata','c11s5:1':'deflusso','c11s5:2':'archivio',
 'c12:1':'appunti','c12s4:5':'canale',
 'c13s0:0':'impronta','c13s0:1':'cere','c13s2:2':'sigilli','c13s2:5':'pozzo',
 'c14s1:1':'banco','c15:0':'reliquie','c15s1:0':'manico','c15s5:1':'corte',
 'c16s0:0':'archivio','c16s0:1':'torre','c16s2:0':'offerta','c16s4:1':'pozzo',
 'c17s2:2':'aldred','c17s3:0':'spilla','c17s4:0':'nodi',
 'c18s3:2':'magazzino','c18s3:6':'torre','c18s4:7':'corte','c18s5:5':'campo',
 'c19s1:0':'rosso','c19s1:1':'consegna','c19s1:2':'levante','c19s1:3':'carta',
 'c19s1:5':'scalo','c19s4:2':'levante'
};
for(const lang of ['it','en']){
  const name='2'+lang+'1',slots=new Map(),seen=new Set();let auto='';
  const g=vm.createContext({
    persist(s){auto=s;return true;},readSlot(i){return slots.get(i)||'';},
    writeSlot(i,s){slots.set(i,s);return true;}
  });
  game.runInContext(g);g.boot('');g.frame(0);
  const old=g.actBody,cast=[];
  g.actBody=function(id,...args){cast.push(id);return old(id,...args);};
  function verify(ctx,key){
    const layers=ctx.commands.filter(c=>c[0]==='img');
    assert.equal(layers[0]?.[1],plan[key]+'744',name+' '+key+' first layer');
    assert(!layers.some(c=>['porto','passerella','nave','archivio','stalle','cortile','focolare','stanza'].includes(c[1])&&c[4]>=1499),
      key+' inherited a different room');
  }
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,name+'.json')))){
    if(!a){assert(auto&&g.boot(auto));g.frame(0);continue;}
    if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
    cast.length=0;g.frame(a[0]);
    assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);
    const d=g.U.talk;
    if(!d||g.U.mode!=='play'||g.U.panel)continue;
    const k=(d.step74||d.storyKey6||g.S.id)+':'+d.index;
    if(!(k in plan)||seen.has(k))continue;
    verify(g,k);
    if(k==='c04s3:9')assert.deepEqual([...cast].sort(),['aila','einar','fionn','ketil','sigurd','svan','yrsa']);
    if(k==='c01s3:1')assert.deepEqual([...cast].sort(),['runa','sigurd']);
    const restored=vm.createContext({persist:()=>true});
    game.runInContext(restored);
    assert(restored.boot(g.save()));restored.play();restored.frame(850);
    assert.equal(restored.U.talk.index,d.index);
    assert.equal(restored.S.lang,lang);verify(restored,k);seen.add(k);
  }
  assert(g.S.won&&g.U.mode==='end');
  assert.deepEqual(Object.keys(plan).filter(k=>!seen.has(k)),[]);
  console.log('PASS',name,seen.size,'story beats and reloads, crew, landing, no inherited full-screen sets');
}
