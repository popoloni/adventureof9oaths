'use strict';
// Run with node tools/isole744.js <traces> [unpacked ZIP directory].
// Replay input, including cancelled actions and real save reloads. Independent
// landmarks in stage coordinates identify the required painted feature.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const [traces,root='dist']=process.argv.slice(2);
const checks={
  6:{
   c00s0:['poppa744',1270,633],c00s2:['poppa744',1205,152],
   c01s1:['approdo744',1094,495],c01s4:['sagrato744',902,436],
   c02s1:['quote744',1022,619],c03s0:['via744',1250,525],
   c03s1:['ferito744',1373,686],c03s3:['fonte74',721,884],
   c04s0:['stanza744',1324,531],c04s3:['piolo744',884,441],
   c05s2:['imposta744',602,344],c06s4:['alba744',402,302],
   c07s0:['cucina744',1266,561],c07s4:['imbarco744',1220,533],
   c08s1:['deposizioni744',964,462],c09s4:['fiato744',699,482],
   c10s0:['tomba744',842,551],c11s2:['offerte744',1326,534],
   c12s2:['proposta744',371,611],c12s3:['proposta744',825,524],c12s0:['pali744',1103,623],c13s3:['pagnotta744',1387,373],
   c14s0:['wick744',248,628],c14s3:['salpare744',1215,513],
   c14s4:['hallvard744',1295,547],c15s1:['isole744',707,459],
   c16s0:['rimessa744',452,370],c17s2:['cava744',772,737],
   c17s5:['trincea744',722,671],c18s3:['abside744',1168,593],
   c19s0:['dispacci744',889,442],c19s4:['copie744',1202,547]
  },
  7:{
   c00s0:['corrieri744',228,641],c01s5:['kirkwall744',195,511],c01s3:['coro744',1247,702],
   c02s1:['pietruzze744',1170,428],c03s0:['merluzzo744',1234,458],
   c03s2:['bordo744',772,571],c04s0:['uscio744',217,479],
   c04s4:['borsa744',647,677],c05s1:['bozzello744',843,430],
   c06s1:['lettera744',1027,591],c07s0:['sigillaio744',580,431],
   c08s2:['liste744',742,620],c09s0:['mercato744',92,402],
   c10s3:['turni744',1261,495],c11s0:['grano744',1246,271],
   c11s1:['camere744',779,501],c11s2:['infermeria744',1375,289],
   c11s4:['depositi744',802,474],c12s1:['pontile72',739,399],
   c13s0:['fumo744',253,730],c13s3:['fumo744',1339,437],
   c14s5:['mantello744',759,522],c15s3:['pozza744',1167,365],
   c16s2:['assemblea744',1175,467],c17s0:['tavolo744',749,556],
   c18s1:['difesa744',1074,661],c18s4:['cucina744',759,536],
   c19s0:['otryg744',754,530]
  }
};
for(const v of [6,7]){
 const dir=path.join(root,(v===6?'MartireDelleIsole':'UltimoGiuramento')+'.swiftpm','Resources');
 const engine=new vm.Script(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'));
 for(const lang of ['it','en']){
  const id=v+lang+'1',slots=new Map(),assets=new Set(),marks=new Set(),seen=new Set(),sets=new Set();
  let save='',resumes=0;
  const g=vm.createContext({persist(s){save=s;return true;},readSlot:i=>slots.get(i)||'',writeSlot(i,s){slots.set(i,s);return true;}});
  engine.runInContext(g);g.boot('');g.frame(0);
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,id+'.json')))){
   if(!a){assert(save&&g.boot(save));g.frame(0);resumes++;continue;}
   if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
   g.frame(a[0]);assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);
   for(const c of g.commands)if(c[0]==='img')assets.add(c[1]);
   if(v===7&&g.U.talk&&!g.U.panel){
    const talk=g.U.talk, line=(talk.step74||talk.storyKey6)+':'+talk.index;
    const required={'c10s5:1':'ritiro744','c10s5:2':'telo744','c14s4:1':'acqua744','c17s2:0':'legami744'}[line];
    if(required)assert(g.commands.some(c=>c[0]==='img'&&c[1]===required),id+' '+line+' '+required);
   }
   if(g.U.mode!=='play'||g.U.panel||g.U.walk||g.U.reach||g.U.talk||g.U.choices||g.U.trial6)continue;
   const step=g.currentStep(),k=step.flag,stage=g.stageName744();
   if(stage)sets.add(stage);
   if(seen.has(k))continue;
   seen.add(k);
   const p=g.places(),q=p.find(x=>x.id===step.id);
   assert(q||step.pair,id+' missing '+k);
   if(g.fixedShot744()){
     assert(!p.some(q=>q.actor),id+' floating cast '+k);
   }else{
     const people=p.filter(q=>q.actor);
     for(const actor of people){
       if(v===7&&g.S.id==='c19'&&g.f('c19s0')){
         // The boy is painted sitting ON the wall, above the walkable path.
         assert.equal(actor.actor,'ragazzo');
         assert(g.commands.some(c=>c[0]==='img'&&c[1]==='muretto74'));
         assert(g.hits(1183,346).some(h=>h.id===actor.id));
         assert.equal(actor.foot,676);
       }else assert(g.navigationMesh().areas.some(r=>g.inside(r,actor.mx,actor.foot)),k+' floor '+actor.id);
       assert(g.hits(actor.mx,actor.my).some(h=>h.id===actor.id));
     }
   }
   if(!checks[v][k])continue;
   const [pic,x,y]=checks[v][k];
   assert(g.commands.some(c=>c[0]==='img'&&c[1]===pic),id+' '+k+' expected '+pic);
   assert(g.hits(x,y).some(h=>h.id===step.id),id+' '+k+' missed '+[x,y]);
   assert(!g.at(x,y),id+' '+k+' covered by '+g.at(x,y));
   marks.add(k);
  }
  assert(g.S.won&&g.U.mode==='end');
  for(const pic of assets)assert(fs.existsSync(path.join(dir,pic+'.webp')),pic);
  assert.deepEqual(Object.keys(checks[v]).filter(k=>!marks.has(k)),[]);
  assert.equal(seen.size,v===6?110:116);assert(sets.size>=32);
  console.log('PASS',id,{landmarks:marks.size,steps:seen.size,sets:sets.size,resumes});
 }
}
