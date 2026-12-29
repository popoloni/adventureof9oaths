// Feed every save along the original Beta 5 route to Beta 6, without
// touching a player's local data or storing the contents of any save.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../../..');
const base='4b3d159aa377f7d8f3537e294a521b201ba689b0';
const route=JSON.parse(execFileSync('git',['show',base+':books/01-house-of-tides/qa/rotta.json'],{cwd:root}));
function game(file){
 const g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync(file,'utf8'),g);
 g.boot('');g.U.mode='play';return g;
}
if(!process.argv[2])throw Error('Provide Beta 5 Maree.swiftpm/Resources/gioco.js');
const old=game(process.argv[2]),next=game(process.argv[3]||path.join(root,'dist/Maree.swiftpm/Resources/gioco.js'));
let tested=0,pending=0,changed=[];
function attempt(){
 const raw=old.save();
 assert(next.boot(raw));next.play();next.frame(100);
 assert.equal(next.S.id,old.S.id);
 if(old.U.talk)assert(next.U.talk);
 if(old.U.choices){
  pending++;
  if(!next.U.choices)changed.push(old.S.id);
 }
 tested++;
}
function drain(){while(old.U.talk){attempt();old.advance(false);}attempt();}
old.enter('sveglia');drain();
for(const [id,point,item,choice] of route){
 assert.equal(old.S.id,id);
 if(point==='+')old.combine(item,choice);
 else{
  old.act(old.places().find(p=>p.id===point),item);attempt();
  if(choice!==null)old.decision(choice);
 }
 drain();
}
assert(old.S.won&&next.S.won);
assert.equal(tested,1083);
assert.equal(pending,40);
assert(changed.length<=15);
console.log(tested,'snapshots,',pending,'questions,',changed.length,'need reopening',changed.join(' '));
