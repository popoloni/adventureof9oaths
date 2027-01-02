// III, notes 12–13. Verify what an actual tap does, including manual reload
// during the handoff from the two copies in the archive to the jarl's bed.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/NonoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en'])for(const skip of [false,true]){
 const g=vm.createContext({persist:()=>true});
 script.runInContext(g);g.boot('');
 const {walk}=require('./cammino8')(g);
 function resume(raw=g.save()){
   assert(g.boot(raw),g.loadIssue);g.play();g.frame(800);
 }
 const start=g.reviewStart73('c11');start.lang=lang;start.still6=skip;resume(JSON.stringify(start));
 function drain(){
   while(g.U.talk||g.S.leaf801){
     if(g.S.leaf801)require('../../../tools/solve801').unit(g);
     else g.advance(true);
   }
   g.frame(g.T+330);
 }
 function act(i,x,y){
   const a=g.episode().steps[i],p=g.places().find(p=>p.id===a.id);
   assert.equal(g.currentStep().flag,a.flag);assert(p,a.flag);
   x??=p.mx;y??=p.my;
   assert(g.hits(x,y).some(t=>t.id===p.id));assert(!g.at(x,y));
   g.U.selected=a.need||'';
   g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+45);
   for(let j=0;j<110&&(g.U.walk||g.U.reach);j++)g.tick(g.T+65);
   if(g.U.choices?.source?.kind==='objects')g.decision(g.U.choices.options.findIndex(o=>o[0]===p.title));
   if(g.U.choices)g.decision(a.right);
   require('../../../tools/solve801').unit(g);
   assert(g.f(a.flag),a.flag);g.frame(g.T+310);
 }
 function picture(name){g.paint();return g.commands.filter(c=>c[0]==='img'&&c[1]===name);}
 function words(){return g.U.talk.lines.map(a=>g.tr(a[1])).join(' ');}
 drain();walk(0,3,6);act(0);assert(words().includes('Wulfgar')&&words().includes(lang==='it'?'Non perché':'Not why'));drain();
 act(1);drain();act(2);resume();
 assert(words().includes(lang==='it'?'quanti patti':'how many agreements'));
 assert(g.places().find(p=>p.actor==='runa'));drain();act(3);
 assert(words().includes(lang==='it'?'testimoni':'witnesses'));drain();act(4);
 for(let i=0;i<2;i++){
   if(skip&&i)break;
   resume();assert.equal(g.U.talk.index,i);
   assert.equal(picture('giuramento75').length,1);assert(!picture('malattia744').length);
   g.advance(skip);
 }
 assert.equal(g.S.id,'c12');drain();walk(6,3);resume();
 assert(picture('malattia744').length===1);
 assert(!g.places().some(p=>p.actor==='haldor'),'standing double');
 assert(g.hits(482,289).some(p=>p.id==='haldor'));
 assert(g.hits(96,588).some(p=>p.id==='c12x0'));
 act(0,1350,445);drain();act(1,476,433);resume();
 assert(picture('giuramento75').some(c=>c[6]===319&&c[7]===118),'older portrait');
 assert.equal(g.S.facing,-1);assert(g.S.x>710);
 drain();act(2);drain();act(3,474,360);drain();act(4);drain();act(5,553,489);drain();
 assert.equal(g.S.id,'c13');
 console.log('PASS III',lang,skip?'skip':'read','archive, seated jarl and the order, chapters 11–12');
}
