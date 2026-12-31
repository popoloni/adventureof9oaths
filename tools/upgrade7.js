// Feed the original II–VII autosaves (including mid-trial and dialogue) into 7.2.
// node tools/upgrade7.js /path/to/beta6
// node tools/upgrade7.js /path/to/beta7 7
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'), crypto=require('node:crypto');
const beta=process.argv[3]??'6';
assert(process.argv[2]&&['6','7'].includes(beta),'Expected a build root and source beta (6 or 7)');
const expected={
  6:{size:3840,opened:238,sha256:'c2eac7c454a19ac6b550fa9931d33e02c53f404933e81e5558378f4d85a4d97f'},
  7:{size:4210,opened:608,sha256:'e1c6fc1e8ee0b1851ab3a7e78843315e9a218309242711654f69d802d67d04fe'}
}[beta];
const before=path.resolve(process.argv[2]), after=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(f,'utf8');
const runs=new Map(), samples=new Map();
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const repaired=hash(fs.readFileSync(path.join(after,'art','shared','pontile72.webp')));
let unchanged=0;
for(const folder of fs.readdirSync(path.join(before,'dist')).filter(f=>f.endsWith('.swiftpm')).sort()){
 const assets=path.join('dist',folder,'Resources');
 const file=path.join(assets,'gioco.js');
 const m=JSON.parse(read(path.join(before,assets,'book.json')));
 const volume=m.volume;
 if(volume===1)continue;
 assert(m.series&&!runs.has(volume),folder);
 assert.equal(m.beta,Number(beta),folder);
 const old=fs.readdirSync(path.join(before,assets)).filter(s=>s.endsWith('.webp'));
 const current=fs.readdirSync(path.join(after,assets)).filter(s=>s.endsWith('.webp'));
 assert(old.includes('passerella.webp')&&!old.includes('pontile72.webp'),folder+' original pier');
 assert(!current.includes('passerella.webp')&&current.includes('pontile72.webp'),folder+' repaired pier');
 for(const s of old){
   const original=hash(fs.readFileSync(path.join(before,assets,s)));
   if(s==='passerella.webp'){
     const replacement=hash(fs.readFileSync(path.join(after,assets,'pontile72.webp')));
     assert.notEqual(replacement,original,folder+' still depicts the broken pier');
     assert.equal(replacement,repaired,folder+' differs from art/shared/pontile72.webp');
   }else{
     assert.equal(hash(fs.readFileSync(path.join(after,assets,s))),original,path.join(assets,s));
     unchanged++;
   }
 }
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(read(path.join(after,file)),g);
 assert.equal(g.book.volume,volume);
 assert.equal(g.book.revision,volume===2?'7.4.5':'7.4');
 assert.equal(g.book.storage,m.storage);
 runs.set(volume,g);
}
assert.deepEqual([...runs.keys()].sort(),[2,3,4,5,6,7]);
assert.equal(unchanged,246);
// Reuse the frozen title-to-ending driver. Observe writes, never edit saves.
const harness=path.join(before,'tools','series.js');
const src=read(harness).replace('raw = s; writes++;','record(g,s);raw = s; writes++;');
assert(src.includes('record(g,s)'));
const record=(g,s)=>{
 const q=g.S,step=g.U.trial6;
 const board=step&&q.trials6&&q.trials6[step];
 const key=[g.book.volume,q.lang,q.id,Object.keys(q.flags).length,board&&board.open?JSON.stringify(board):g.U.choices?'choice':g.U.talk?'talk':'world'].join('/');
 if(!samples.has(key))samples.set(key,s);
};
vm.runInNewContext(src,{require:require('node:module').createRequire(harness),__dirname:path.dirname(harness),
 process:{argv:['node',harness]},record,console:{log(){},error:console.error}});
let opened=0,errors=[];
const sig=crypto.createHash('sha256');
for(const [key,s] of samples){
 const g=runs.get(+key[0]),prior=JSON.parse(s);
 sig.update(key).update(s);
 try{
  assert(g.boot(s),g.loadIssue);
  assert.equal(g.S.id,prior.id);
  assert.equal(g.S.lang,prior.lang);
  assert.equal(g.S.won,prior.won);
  for(const k of Object.keys(prior.flags))if(prior.flags[k])assert(g.S.flags[k],k);
  g.play();g.paint();
  if(Object.values(prior.trials6||{}).some(p=>p.open)){
   assert.equal(g.U.panel,'trial6');opened++;
  }
  const next=g.save();
  assert(g.boot(next),'reopen');
  g.play();g.paint();
 }catch(e){if(errors.length<8)console.error(key.slice(0,100),e.message.slice(0,105));errors.push(key);}
}
assert.equal(samples.size,expected.size);
assert.equal(opened,expected.opened);
const id=sig.digest('hex');
assert.equal(id,expected.sha256);
console.log('Beta',beta,'sample fingerprint',id);
assert.equal(errors.length,0);
console.log('PASS',samples.size,'Beta',beta,'snapshots,',opened,'open boards,',unchanged,
 'unchanged WebPs, six repaired piers and unchanged save keys');
