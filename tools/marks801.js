'use strict';
// node tools/marks801.js dist [temporary screenshot inputs]
// Synthetic unit fixtures exercise each new page independently, including
// a save and reload after each tap. The full route is tested separately.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),solve=require('./marks801-solve');
const dist=process.argv[2]||'dist',out=process.argv[3];
if(out)fs.mkdirSync(out,{recursive:true});
let books=0,steps=0;
for(const folder of fs.readdirSync(dist).filter(f=>f.endsWith('.swiftpm'))){
 const root=path.join(dist,folder,'Resources');
 const g=vm.createContext({persist:()=>true,readSlot:()=>'',writeSlot:()=>true});
 new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8')).runInContext(g);
 const v=g.book.volume,M=g.marks801;
 assert(M);books++;
 function start(lang,id){
   g.boot('');g.S.lang=lang;g.S.started=true;g.S.guida=false;
   g.S.id=id;g.S.room=g.scenes[id].room;g.U.mode='play';g.T=950;
 }
 function point(id){
   const b=g.targets.find(t=>t.id===id);
   assert(b,[v,g.S.id,id,JSON.stringify(g.targets)].join(' '));
   let x=b.x+b.w/2,y=b.y+b.h/2;
   assert.equal(g.at(x,y),id);assert(x>=0&&x<=1500&&y>=0&&y<=1000);
   return [x,y];
 }
 function tap(id,id2){
   g.paint();const a=point(id),b=id2?point(id2):a;
   g.event('down',1,...a,g.T+20);
   if(id2)g.event('move',1,...b,g.T+85);
   g.event('up',1,...b,g.T+40);g.frame(g.T+100);steps++;
 }
 function fixture(name,actions=[]){
   if(!out)return;
   fs.writeFileSync(path.join(out,v+'-'+g.S.lang+'-'+name+'.json'),JSON.stringify({name,save:g.save(),actions}));
 }
 function reload(){
   const w=JSON.stringify(g.S.leaf801);
   assert(g.boot(g.save()));g.play();assert.equal(JSON.stringify(g.S.leaf801),w);
   g.frame(360);assert.equal(g.U.panel,'work801');
   for(const c of g.commands)if(c[0]==='txt')assert(typeof c[1]==='string'&&c[1].length,c);
 }
 for(const lang of ['it','en']){
   start(lang,g.book.opening);
   for(let n=1;n<10;n++){
     assert.equal(M.sightings(n).length>0,v>1);
     assert(M.sightings(n).every(t=>t[0]<v));
   }
   for(const [step,id] of Object.entries(v===1?{i_cappella:'cross',sotto:'tomb'}:M.events)){
     start(lang,v===1?step:step.slice(0,3));
     if(v===1)g.start801(id);
     else{
       g.S.flags[step]=true;
       g.say('n>Prova','',step);g.U.talk.step74=step;g.advance(true);
     }
     if(['copies','roads'].includes(id)){
       assert.equal(g.S.leaf801.art,'');
       tap('o801:take');reload();tap('o801:to');reload();tap('o801:go');
     }
     assert.equal(g.S.leaf801?.art,id);reload();
     if(id==='cross'){
       fixture('cross-clean');
       tap('m801:trace00','m801:trace01');assert.equal(g.S.leaf801.state.bits,1);reload();
       tap('m801:trace10');tap('m801:trace21');assert(g.S.leaf801.state.miss);
     }
     const invalid={copies:'copy17',slab:'cut4',roads:'road0',sheet:'match8',date:'origin',strangers:'count6'};
     if(invalid[id]){
       fixture(id+'-clean');
       tap('m801:'+invalid[id]);assert(id==='slab'?g.S.leaf801.state.choice===4:g.S.leaf801.state.retry,id);reload();
     }
     if(id==='catalogue'){
       M.tapActivity(id,g.S.leaf801.state,'m801:enter');assert(!g.S.leaf801.state.done);
       for(let mask=0;mask<2048;mask++){
          const s={};
          if(M.desk.count(mask)!==9)continue;
          for(let index=0;index<11;index++)if(mask&(1<<index))M.tapActivity(id,s,'m801:keep'+index);
          M.tapActivity(id,s,'m801:enter');assert(s.done);assert.equal(g.S.flags.m801Catalogue,mask);
       }
     }
     for(let i=0;i<32&&g.S.leaf801?.art===id;i++){
       let s=g.S.leaf801.state;
       if(i===0||s.done||s.turned||s.found||s.page||s.bits===7||s.bits===31||s.bits===511)
         fixture(id+'-'+i);
       tap(solve(g,id,s));
       if(g.S.leaf801?.art===id)reload();
     }
     assert.notEqual(g.S.leaf801?.art,id);
     if(id==='tomb')assert(g.f('i_eco'));
     if(id==='cross')assert(g.f('i_croce'));
   }
   start(lang,g.book.opening);
   if(v>=2&&v<=4){
     g.panel('book','menu');g.paint();
     assert(!g.targets.some(a=>['o801:list','o801:marks'].includes(a.id)));
     start(lang,'c01');
   }
   if(v===1){
     M.open();g.paint();assert(!g.targets.some(a=>a.id.startsWith('m801:cell')));
     g.S.flags.copia=true;g.paint();assert.equal(g.targets.filter(a=>a.id.startsWith('m801:cell')).length,3);
     g.click('m801:back');
   }
   for(const k of Object.keys(M.events))g.S.flags[k]=true;
   if(v===1)Object.assign(g.S.flags,{latino:true,i_croce:true,i_eco:true,nove:true,copia:true,esame:true,p8asse:true,p18Vallo:true});
   g.panel('book','menu');g.U.page=1;g.paint();tap('o801:marks');
   assert.equal(g.U.panel,'marks801');
   for(let n=1;n<=9;n++){
     tap('m801:cell'+n);
     assert(M.sightings(n).length>0);
     if(M.sightings(n).length>6){tap('m801:older');tap('m801:newer');}
   }
   if(v>=3){
     tap('m801:variants');
     assert(g.commands.some(c=>c[0]==='txt'&&/lacuna|gap filled/.test(c[1])));
   }
   if(v===7){
     g.S.flags.m801Catalogue=2044;
     g.paint();tap('m801:catalogue');
     assert(g.commands.some(c=>c[0]==='txt'&&/scelto|shapes I chose/.test(c[1])));
   }
   tap('m801:back');assert.equal(g.U.panel,'book');assert.equal(g.U.page,1);
   if(v===1){
     start(lang,'camera');g.S.flags.latino=true;g.S.flags.fiammella=true;
     g.act(g.places().find(p=>p.id==='tagli'),'');fixture('chamber');
     start(lang,'riparazione');Object.assign(g.S.flags,{p8perno:true,p8pece:true,p8asse:true});
     g.act(g.places().find(p=>p.id==='prua'),'');fixture('boat');
     g.U.choices=null;M.open();g.paint();
     assert(!g.commands.some(c=>c[0]==='txt'&&/Curva e punto|Curve and point/.test(c[1])));
   }
   console.log(v,lang,'ok');
 }
}
assert.equal(books,7);console.log(steps,'touches, including reloads. All 55 catalogues accepted.');
