// Check every requested source rectangle against the actual image in the
// unzipped Swift project. Replays recorded touches and saves, including walks.
//   node tools/frames72.js traces [dist]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2);
assert(traces,'Supply the directory with all 28 traces');
function size(file) {
 const b=Buffer.alloc(32),fd=fs.openSync(file,'r');
 try {assert.equal(fs.readSync(fd,b),b.length);}finally{fs.closeSync(fd);}
 assert.equal(b.toString('ascii',8,12),'WEBP');
 switch(b.toString('ascii',12,16)){
  case 'VP8X':return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
  case 'VP8 ':return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
  case 'VP8L':{const v=b.readUInt32LE(21);return [(v&16383)+1,((v>>>14)&16383)+1];}
  default:throw Error(file);
 }
}
let images=0,frames=0,crops=0,runs=0;
for(const name of fs.readdirSync(dist).filter(x=>x.endsWith('.swiftpm')).sort()){
 const root=path.join(dist,name,'Resources');
 const dims=new Map(fs.readdirSync(root).filter(x=>x.endsWith('.webp')).map(x=>[x.slice(0,-5),size(path.join(root,x))]));
 const game=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
 for(const lang of ['it','en'])for(const guide of [0,1]){
  const slots=new Map();
  let save='';
  const g=vm.createContext({persist(s){save=s;return true;},readSlot(i){return slots.get(i)||'';},writeSlot(i,s){slots.set(i,s);return true;}});
  game.runInContext(g);
  const id=g.book.volume+lang+guide;
  function paint(time){
   g.frame(time);frames++;
   for(const a of g.commands){
    if(a[0]!=='img')continue;
    images++;
    const [op,key,px,py,w,h,x,y,sw,sh]=a,sz=dims.get(key);
    if(!sz||!(w>0&&h>0)||!a.slice(2).every(Number.isFinite))throw Error(id+' '+g.S.id+' '+a);
    if(a.length===6)continue;
    crops++;
    if(!(a.length===10&&x>=0&&y>=0&&sw>0&&sh>0&&x+sw<=sz[0]&&y+sh<=sz[1]))
     throw Error(id+' '+g.S.id+' '+time+' '+a+' exceeds '+sz);
   }
  }
  g.boot('');paint(0);
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,id+'.json'),'utf8'))){
   if(!a){assert(save&&g.boot(save));paint(0);continue;}
   if(a.length===3){paint(a[0]);assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);}
   else g.event(a[1],a[2],a[3],a[4],a[0]);
  }
  assert(g.S.won&&g.U.mode==='end'&&g.S.lang===lang&&Number(g.S.guida)===guide);
  runs++;
 }
 console.log(name,frames,'frames checked so far');
}
assert.equal(runs,28);
console.log('PASS',JSON.stringify({runs,frames,images,crops}));
