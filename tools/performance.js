#!/usr/bin/env node
// Run after tools/build.py all. Verify the actual frames rendered, including
// the projected hit boxes and all dialogue crops, without changing game files.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..','dist');
const seen=new Set(),moods=new Set(),poses=new Set(),stages=new Set();
let scenes=0,roles=0,samples=0,portraits=0,plates=0,plateLines=0;
// In volume I some scenes use the engine's neutral direction. Pin those IDs
// so dropping a directed scene cannot silently turn it into another fallback.
const neutral=new Set((`v10dietro v10fuoco deposizioni15 leva18 crollo18 eco18
 sbarco cena6 tracce0 cortile2 colpo2 lavatoio scorte banco6 orzo stipite3 lampo3
 chiave3 polsi4 risveglio4 misura4 esterno4 reperti5 confronto5 v6capo v6bianco
 v6parete v6baia v6riva v6alto v6pietra v6ritorno v6porto v7panche v7stalle
 v8via v8campi v8muro v8cappella v8scafo v7sguardo v9luce i_mappa i_reti
 i_costa i_rimessa i_imbarco`).split(/\s+/));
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
// The 7.4 direction changes the live shot, not the album entry. Lock
// every override to the corresponding line, including all three witnesses.
const staged74={
 '2 c16s2':Array(3).fill('offerta_f745'),
 '2 c16s3':Array(2).fill('rifiuto_f745'),
 '2 c08s3':['varco745','cintura745','ordine745'],
 '2 c08s4':['lotta745','addio745',null,'dolore745','dolore745','luttoCasa745',['guaina745','pedone_v745']],
 '2 c13s3':['famiglia74','famiglia74'],
 '2 c13s4':['famiglia74','romano74','romano74'],
 '3 c15s2':['patto74','lembo74'],
 '4 c00s0':[null,'lin74'],
 '4 c13s2':[null,'lotta_2_744'],
 '4 c13s4':[null,'indizi74'],
 '5 c09s3':Array(5).fill('birsay74'),
 '5 c19s1':[['poppa744',...Array(8).fill('utensili744')]],
 '5 c10s3':[null,'birsay74'],
 '6 c03s3':[['mantelli74','mantelli74','mantelli74'],'tomas744'],
 '6 c06s4':[null,null,null,'isole74'],
 '7 c12s5':Array(4).fill('giuramento74')
};
function checkPlates(g,dir){
 const encountered=new Set();
 assert.equal(g.plates6.length,5);
 const keys=new Set(g.plates6.flatMap(p=>p.at));
 for(const [j,p] of g.plates6.entries()){
  const [w,h]=dimensions(path.join(dir,'scena6_'+j+'.webp'));
  assert.equal(w,2*h,'illustration aspect ratio '+j);
  assert(p.at.length&&p.title.length===2&&p.note.length===2);
 }
 // Use the real opening lines and responses. Some illustrations switch
 // between two lines of the same exchange.
 for(const key of keys){
  const id=key.slice(0,3),ref=g.book.volume+' '+key;
  g.boot('');g.U.mode='play';g.S.guida=false;g.enter(id);
  if(key!==id){
   const step=g.episode().steps.concat(g.episode().extras).find(s=>s.flag===key);
   assert(step,ref+' absent dialogue trigger');
   g.say(g.caseLine(step),'',key);
  }
  assert(g.U.talk,ref+' missing dialogue');
  for(let i=0;g.U.talk;i++,g.advance(false)){
   const expected=g.plates6.findIndex(p=>p.at.includes(key)&&i>=(p.from??0)&&i<=(p.to??Infinity));
   assert.equal(g.currentPlate6(g.U.talk),expected,ref+' line '+i);
   if(expected<0)continue;
   encountered.add(expected);
   assert(g.S.album6.includes(expected),ref+' missing in album');
   assert.equal(new Set(g.S.album6).size,g.S.album6.length,ref+' duplicate');
   const snap=g.save();
   for(const lang of ['it','en']){
    assert(g.boot(snap),ref+' reload');g.play();g.S.lang=lang;g.paint();
    assert.equal(g.U.talk.index,i,ref+' restored dialogue');
    const shots=g.commands.filter(op=>op[0]==='img');
    const wanted=staged74[ref]?.[i]||'scena6_'+expected;
    assert.deepEqual(Array.from(shots,op=>op[1]),[wanted].flat(),ref+' wrong frame '+i);
    assert(g.targets.some(t=>t.id==='next'),ref+' no way to continue');
    plateLines++;
   }
  }
 }
 assert.equal(encountered.size,g.plates6.length,'unreachable story illustration');
 plates+=encountered.size;
}
for(const folder of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
 const dir=path.join(root,folder,'Resources');
 const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
 let saved='';
 const g=vm.createContext({persist:s=>{saved=s;return true;}});
 vm.runInContext(read('gioco.js'),g);
 const book=g.book.volume;
 seen.add(book);
 assert.equal(g.buildList.length,book===1?107:20,folder);
 assert.equal(new Set(g.buildList).size,g.buildList.length,folder);
 if(book===1){
  assert.deepEqual(Object.keys(g.directionData).sort(),Array.from(g.buildList).filter(id=>!neutral.has(id)).sort(),folder);
  assert.equal(Object.keys(g.directionData).length,60,folder);
 }else{
  assert.deepEqual(Object.keys(g.directionData),Array.from(g.buildList),folder);
  checkPlates(g,dir);
 }
 const sheets=new Map();
 for(const [name,player] of Object.entries(g.players)){
  // Niall has one new, book-local portrait. Do not silently substitute
  // Lucius's shared mood sheets when a line changes tone.
  const merchant75=book===3&&name==='niall';
  for(const field of ['still','steady','sad','warm']){
   assert(player[field],name+' missing '+field+' '+folder);
   const [key,x,y,w,h=w]=player[field];
   if(merchant75){
    const crop=field==='still'?[125,4,236,506]:[214,2,100];
    assert.deepEqual(Array.from(player[field]),['niall75',...crop]);
    assert.notEqual(key,g.players.lucius[field][0]);
   }else assert(g.book.sheets.includes(key)&&g.book.assets.includes(key),key);
   if(!sheets.has(key))sheets.set(key,dimensions(path.join(dir,key+'.webp')));
   const [W,H]=sheets.get(key);
   assert(x>=0&&y>=0&&w>85&&h>85&&x+w<=W&&y+h<=H,JSON.stringify([folder,name,field,player[field],W,H]));
  }
  if(merchant75){
   assert.deepEqual(sheets.get('niall75'),[512,512]);
   assert.deepEqual(g.cast.niall,player.still);
   assert.equal(g.walkAtlas74.niall.sheet,'niall75');
  }else{
   assert.notDeepEqual(player.sad,player.warm);
   assert.notEqual(player.still[0],g.cast[name]?.[0]);
  }
 }
 for(const id of g.buildList){
  g.boot('');g.U.mode='play';g.enter(id);g.U.talk=null;g.S.talk=null;g.U.entered=-2000;
  const hero=g.heroId(),cue=g.direction(),where=book+' '+id;
  if(book===1&&neutral.has(id))assert.deepEqual({...cue},{mood:'intent',stage:'near'},where);
  else assert.equal(cue,g.directionData[id],where);
  scenes++;stages.add(cue.stage);moods.add(cue.mood);
  const rowing=book===2&&id==='c01'&&!g.f('c01s3');
  const merchant=book===2&&id==='c07'&&!g.f('c07s0');
  const actors=()=>g.places().filter(p=>p.actor);
  const initial=actors();
  const cast=rowing?['einar','sigurd','yrsa','fionn','aila']:[hero,...initial.map(q=>q.actor)];
  for(const who of cast){
   assert(g.players[who],where+' '+who);
   const back=g.actorHeight(who,g.floorY()),front=g.actorHeight(who,940);
   const office=book===2&&id==='c00'&&!g.f('c00s0')&&['lucio','decimus'].includes(who);
   // The steward and the family are painted in the near foreground.
   // Aila and Sigurd share that scale, rather than the old distant road.
   const farm=book===2&&id==='c06';
   const sceneBand=book===2?{c09:[510,546],c14:[602,612],c15:[520,601],c18:[552,608],c19:[609,618]}[id]:
     book===3&&who==='einar'&&{c01:[611,612],c12:[650,651]}[id];
   const scale=sceneBand?front>=sceneBand[0]&&front<=sceneBand[1]:office?front>=604&&front<=640:farm?front>=720&&front<=756:front<540;
   if(farm){
     const reference=who==='sigurd'?607:575;
     assert.equal(back,reference,where+' road horizon');
     assert(Math.abs(front-reference-147.6)<.01,where+' road foreground');
   }
   assert(front>back*1.14&&back>150&&scale,where+' '+who+' '+back+' '+front);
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
  roles+=rowing?cast.length-1:initial.length;
  let stationary;
  for(const time of [0,500,1300,2200,3800,5100,6700]){
   g.U.stage=g.U.perform=time;
   const places=g.places(),group=places.filter(q=>q.actor);
   if(rowing){
    // The five seated figures belong to the painted boat. Adding any
    // standing sprite or foot shadow here would put it on the water.
    for(const who of cast)assert(places.some(p=>p.id===who&&p.overlay72),where+' missing '+who);
    g.paint();
    const art=g.commands.filter(op=>op[0]==='img');
    assert(art.some(op=>op[1]==='regata743'),where+' missing boat');
    assert(!art.some(op=>['nave','age2','act2','actgiovani'].includes(op[1])),where+' duplicate crew');
    assert(!g.commands.some(op=>op[0]==='oval'&&op[5]==='#030d17a6'),where+' feet on water');
    samples++;
    continue;
   }
   if(merchant){
    // The piece sits on the board, away from the merchant’s hand.
    const piece=places.find(q=>q.id==='c07s0');
    assert(piece?.overlay72&&g.hits(826,685).some(q=>q.id===piece.id),where+' missing piece');
    assert.equal(group.length,0);
    g.paint();
    const images=g.commands.filter(op=>op[0]==='img');
    assert.deepEqual(Array.from(images,op=>op[1]),['scacchiera_v745','pedone_v745','oggetti']);
    assert.deepEqual(Array.from(images[0].slice(2)),[0,0,1500,1000]);
    assert.deepEqual(Array.from(images[2].slice(6)),[740,12,328,347],where+' only inventory bag');
    assert(!g.commands.some(op=>op[0]==='oval'&&op[5]==='#030d17a6'),where+' feet on table');
    samples++;
    continue;
   }
   const together=book===1&&id==='nome';
   for(const q of group){
    if(together&&q.actor==='sigurd')assert.deepEqual([q.mx,q.foot,q.w,q.ht],[662,884,150,223]);
    else assert.equal(q.ht,g.actorHeight(q.actor,q.foot),where);
    assert(Math.abs(q.my+q.ht*.52-q.foot)<1e-6);
    assert(g.hits(q.mx,q.my).some(p=>p.id===q.id),where);
    assert(q.foot<990&&q.foot-q.ht>110,where);
   }
   // The seated pair is painted together. Check the joint crop and both
   // occupants below, and retain all three standing actors in depth checks.
   const layout=together?group.filter(q=>q.actor!=='sigurd'):[...group,{mx:g.S.x,foot:g.S.y,actor:hero}];
   if(book===3&&id==='c04')layout.push({actor:'yrsa',mx:423,foot:625});
   for(const q of places.filter(q=>q.entry?.take||q.pickup)){
    for(const a of layout){
     if(Math.abs(q.mx-a.mx)<75&&q.my<=a.foot&&q.my>a.foot-235)
       throw Error(where+' pickup '+q.id+' hidden by '+a.actor);
    }
   }
   g.paint();
   if(together){
    assert.equal(hero,'einar');
    assert(group.some(q=>q.actor==='sigurd'));
    assert.equal(layout.length,3,where);
    const pair=g.commands.filter(op=>op[0]==='img'&&op[1]==='actors74');
    assert.equal(pair.length,1,where);
    const [, ,x,y,w,h,...crop]=pair[0];
    assert.deepEqual(crop,[800,110,670,418]);
    assert.deepEqual([x+w/2,y+h,h],[562,902,272]);
    for(const a of [g.S.x,662])assert(a>x&&a<x+w,where+' seated pair');
   }
   if(book===3&&id==='c04'){
    assert(g.commands.some(op=>op[0]==='img'&&op[5]===288&&
      JSON.stringify(op.slice(6))===JSON.stringify(g.players.yrsa.still.slice(1))),where+' Yrsa by the harp');
   }
   if(book===3&&id==='c12'){
    assert(g.commands.some(op=>op[0]==='img'&&op[1]==='malattia744'),where);
    assert(!group.some(q=>q.actor==='haldor')&&g.hits(482,289).some(q=>q.id==='haldor'),where+' seated Haldor');
   }
   const depth=g.commands.filter(op=>op[0]==='move'&&layout.some(p=>p.mx===op[1]&&p.foot===op[2])).map(op=>op[2]);
   if(g.book.closeups.includes(g.S.room)||book===1&&id==='reperti5'){
    // The evidence board is a close-up inside the otherwise walkable archive.
    assert.equal(depth.length,0,where+' actor on illustration');
   }else{
    assert.equal(depth.length,layout.length,where);
    assert.deepEqual(depth,depth.slice().sort((a,b)=>a-b),where+' paint order');
    // The first game's walk sheet uses a three-pixel shadow offset.
    const feet=g.commands.filter(op=>op[0]==='oval'&&(op[5]==='#030d17a6'||book===1&&op[5]==='#03111fb3'));
    const visitors=book===4?{c03:[452,847],c10:[399,841],c14:[452,916],c17:[416,831]}[id]:null;
    const visitor=visitors&&feet.some(op=>op[1]===visitors[0]&&op[2]===visitors[1]-2);
    assert.equal(feet.length,layout.length+Number(!!visitor),where+' contact shadows');
    for(const a of layout)assert(feet.some(op=>op[1]===a.mx&&op[2]===a.foot-(op[5]==='#03111fb3'?3:2)),where+' '+a.actor+' feet');
    // Compare the entire resting body, including orientation and the crop,
    // so a wobbling sprite cannot pass with an identical shadow.
    const signature=JSON.stringify(feet.map(op=>{
     const from=g.commands.indexOf(op),end=g.commands.findIndex((q,i)=>i>from&&q[0]==='restore');
     assert(end>from&&g.commands[from+1][0]==='save',where+' missing actor transform');
     const body=g.commands.slice(from,end);
     assert(body.some(q=>q[0]==='img'),where+' missing actor image');
     return body;
    }));
    if(stationary)assert.equal(signature,stationary,where+' idle movement');
    stationary=signature;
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
   if(rowing){
    // Crew dialogue uses the full illustrated scene with a named caption.
    assert(g.commands.some(c=>c[0]==='img'&&c[1]==='regata743'),where+' missing crew');
    for(const text of [g.names[who],'Una voce.'])
     assert(g.commands.some(c=>c[0]==='txt'&&c[1]===text),where+' missing '+text);
   }else assert(g.commands.some(c=>c[0]==='img'&&c[1]===expression[0]&&c[6]===expression[1]&&c[7]===expression[2]&&c[8]===expression[3]),where+' '+who+' missing close-up');
   const group=actors();g.orientCast(group);
   for(const q of group)poses.add(g.poseFor(q.actor,q.walking,q.voice,false));
   if(who!==hero&&!rowing){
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
   if(!rowing)portraits++;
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
assert.equal(seen.size,7);assert.equal(scenes,227);assert.equal(plates,30);
assert(stages.size===5&&moods.size===7&&poses.size===10);
console.log({scenes,roles,samples,portraits,plates,plateLines,poses:[...poses],moods:[...moods]});
