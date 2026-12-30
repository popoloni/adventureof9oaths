// Feed real Beta 6 autosaves (including mid-trial and dialogue) into Beta 7.
// Usage: node tools/upgrade7.js /path/to/ab498aa/build/root
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'), crypto=require('node:crypto');
const before=path.resolve(process.argv[2]), after=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(f,'utf8');
const runs=new Map(), samples=new Map();
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
for(const folder of fs.readdirSync(path.join(before,'dist')).filter(f=>f.endsWith('.swiftpm')).sort()){
 const assets=path.join('dist',folder,'Resources');
 const file=path.join(assets,'gioco.js');
 const m=JSON.parse(read(path.join(before,assets,'book.json')));
 const volume=m.volume;
 if(!m.series)continue;
 assert.equal(m.beta,6);
 for(const s of fs.readdirSync(path.join(before,assets)).filter(s=>s.endsWith('.webp'))){
   const f=path.join(assets,s);
   assert.equal(hash(fs.readFileSync(path.join(before,f))),hash(fs.readFileSync(path.join(after,f))),f);
 }
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(read(path.join(after,file)),g);
 assert.equal(g.book.storage,m.storage);
 runs.set(volume,g);
}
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
assert.equal(samples.size,3840);
assert.equal(opened,238);
const id=sig.digest('hex');
assert.equal(id,'c2eac7c454a19ac6b550fa9931d33e02c53f404933e81e5558378f4d85a4d97f');
console.log('Beta 6 sample fingerprint',id);
assert.equal(errors.length,0);
console.log('PASS',samples.size,'Beta 6 snapshots,',opened,'open boards, same illustrations and save keys');
