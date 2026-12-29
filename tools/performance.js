#!/usr/bin/env node
// Run after tools/build.py all. Verify the actual frames rendered, including
// the projected hit boxes and all dialogue crops, without changing game files.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..','dist');
const seen=new Set(),moods=new Set(),poses=new Set(),stages=new Set();
let scenes=0,roles=0,samples=0,portraits=0;
function dimensions(file){
 const b=fs.readFileSync(file);
 assert.equal(b.toString('ascii',8,12),'WEBP');
 switch(b.toString('ascii',12,16)){
  case 'VP8X':return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
  case 'VP8 ':return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
  case 'VP8L':return [1+(b.readUInt32LE(21)&16383),1+((b.readUInt32LE(21)>>14)&16383)];
  default:throw Error(file);
 }
}
for(const folder of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
 const dir=path.join(root,folder,'Resources');
 const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
 let saved='';
 const g=vm.createContext({persist:s=>{saved=s;return true;}});
 vm.runInContext(read('gioco.js'),g);
 const book=g.book.volume;
 seen.add(book);
 assert.deepEqual(Object.keys(g.directionData),Array.from(g.buildList),folder);
 const sheets=new Map();
 for(const [name,player] of Object.entries(g.players)){
  for(const field of ['still','steady','sad','warm']){
   assert(player[field],name+' missing '+field+' '+folder);
   const [key,x,y,w,h=w]=player[field];
   assert(g.book.sheets.includes(key)&&g.book.assets.includes(key),key);
   if(!sheets.has(key))sheets.set(key,dimensions(path.join(dir,key+'.webp')));
   const [W,H]=sheets.get(key);
   assert(x>=0&&y>=0&&w>85&&h>85&&x+w<=W&&y+h<=H,JSON.stringify([folder,name,field,player[field],W,H]));
  }
  assert.notDeepEqual(player.sad,player.warm);
  assert.notEqual(player.still[0],g.cast[name]?.[0]);
 }
 for(const id of g.buildList){
  g.boot('');g.U.mode='play';g.enter(id);g.U.talk=null;g.S.talk=null;g.U.entered=-2000;
  const hero=g.heroId(),cue=g.direction(),where=book+' '+id;
  scenes++;stages.add(cue.stage);moods.add(cue.mood);
  const actors=()=>g.places().filter(p=>p.actor);
  const initial=actors();
  const cast=[hero,...initial.map(q=>q.actor)];
  for(const who of cast){
   assert(g.players[who],where+' '+who);
   const back=g.actorHeight(who,g.floorY()),front=g.actorHeight(who,940);
   assert(front>back*1.14&&back>150&&front<540,where+' '+who+' '+back+' '+front);
   for(const z of [0,.25,.5,.75,1]){
    const h=g.actorHeight(who,g.floorY()+(940-g.floorY())*z);
    assert(h>=back&&h<=front,where);
   }
   for(const [moving,speaking,reaching] of [[false,false,false],[true,false,false],[false,true,false],[false,false,true]]){
    const pose=g.poseFor(who,moving,speaking,reaching);
    poses.add(pose);
    if(moving)assert.equal(pose,'step');
    if(reaching)assert.equal(pose,'reach');
   }
  }
  roles+=initial.length;
  for(const time of [0,500,1300,2200,3800,5100,6700]){
   g.U.stage=g.U.perform=time;
   const places=g.places(),group=places.filter(q=>q.actor);
   for(const q of group){
    assert.equal(q.ht,g.actorHeight(q.actor,q.foot),where);
    assert(Math.abs(q.my+q.ht*.52-q.foot)<1e-6);
    assert(g.hits(q.mx,q.my).some(p=>p.id===q.id),where);
    assert(q.foot<990&&q.foot-q.ht>110,where);
   }
   const layout=[...group,{mx:g.S.x,foot:g.S.y,actor:hero}];
   for(const q of places.filter(q=>q.entry?.take||q.pickup)){
    for(const a of layout){
     if(Math.abs(q.mx-a.mx)<75&&q.my<=a.foot&&q.my>a.foot-235)
       throw Error(where+' pickup '+q.id+' hidden by '+a.actor);
    }
   }
   g.paint();
   const depth=g.commands.filter(op=>op[0]==='move'&&layout.some(p=>p.mx===op[1]&&p.foot===op[2])).map(op=>op[2]);
   if(!g.book.closeups.includes(g.S.room)){
    assert.equal(depth.length,layout.length,where);
    assert.deepEqual(depth,depth.slice().sort((a,b)=>a-b),where+' paint order');
   }
   samples++;
  }
  for(const who of cast){
   assert(g.players[who]);
   const key=who+'>Una voce.';
   g.say(key);
   g.paint();
   const expression=g.faceState(who);
   assert(expression,where+' '+who);
   assert(g.commands.some(c=>c[0]==='img'&&c[1]===expression[0]&&c[6]===expression[1]&&c[7]===expression[2]&&c[8]===expression[3]),where+' '+who+' missing close-up');
   const group=actors();g.orientCast(group);
   for(const q of group)poses.add(g.poseFor(q.actor,q.walking,q.voice,false));
   if(who!==hero){
    const speaker=group.find(q=>q.actor===who);
    assert(speaker.voice&&g.faceSpeaker(group)===Math.sign(speaker.mx-g.S.x));
    for(const q of group.filter(q=>q!==speaker))assert.equal(q.direction,Math.sign(speaker.mx-q.mx));
   }
   const before=JSON.stringify(expression);
   g.S.lang='en';assert.equal(JSON.stringify(g.faceState(who)),before);
   const time=g.U.perform,stage=g.U.stage;
   const snap=saved;
   assert(g.boot(snap));g.play();
   assert.equal(g.U.perform,time,where+' animation phase');
   assert.equal(g.U.stage,stage,where+' gait phase');
   assert.equal(JSON.stringify(g.faceState(who)),before,where+' restore expression');
   g.U.talk=null;g.S.talk=null;
   portraits++;
  }
  for(const [flag,feeling] of Object.entries(cue.after||{})){
   if(g.storyData)assert(g.storyData[g.page().ch].steps.some(step=>step.flag===flag),where+' missing cue '+flag);
   g.S.flags[flag]=true;
   assert.equal(g.emotion(hero),feeling,where+' '+flag);
  }
  if(book===1&&id==='lutto')assert.equal(g.emotion('sigurd'),'grief');
 }
 console.log(folder, Object.keys(g.players).length,'actor sets,',sheets.size,'pose/portrait sheets');
}
assert.equal(seen.size,7);assert.equal(scenes,153);
assert(stages.size===5&&moods.size===7&&poses.size===10);
console.log({scenes,roles,samples,portraits,poses:[...poses],moods:[...moods]});
