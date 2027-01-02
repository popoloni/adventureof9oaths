// The text corrections of 7.5.1, read from the lines both players receive.
'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8');
const script=new vm.Script(source);
// A first and a second touch of the same person or object. The last column is
// the cue of the line that has to follow the second time, and every time after.
const twice=[
 ['ritorno','crepa','La lastra è tornata'],['assenza','finestra','I tre uomini aspettano'],
 ['stivali','yrsa','Yrsa aveva già convinto'],['stivali','fionn','Che hai lì?'],['stivali','aila','Aila tornò alla tavoletta'],
 ['cena6','haldor','Mangiate.'],['candela','tacche','Adesso sono dodici'],
 ['arco','lampada','La luce non passa più'],['arco','chiodo','La M è ancora lì'],['risveglio4','chiodo','La M è ancora lì'],
 ['domanda','candela','Ha esitato.'],['confronto5','candela','Ha esitato.'],
 ['cortile14','yrsa','Verso le stalle. Con un secchio.'],['cucina15','lifolf','Non dirgli che ne abbiamo parlato.'],
 ['prima16','haldor','Haldor non aveva ancora ripreso'],['corsa','torsten','Torsten strinse la mascella.'],['notte17','sigurd','Ho una coperta.'],['notte17','cofano','Ho una coperta.']
];
// Questions whose title or answers changed wording: scene, person or object,
// the flags to change first, then the label an older save carries.
const asked=[
 ['i_riparo','fionn',{i_fuga:true,i_nascosto:false},'fionn>Fra i massi ci vedrà solo se si gira.'],
 ['ostaggio','fionn',{},'Conosco quel sigillo. Puoi tenerla.'],
 ['rientro14','salita',{p14Taglio:true,p14Padre:true},'Sul muro a nord.'],
 ['uscita18','runa',{p18Nome:false,p18Madre:false,p18Paura:true},'Quel nome è tuo. Ho sentito solo una parte.']
];
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
 assert.equal(g.book.revision,'8.0.1');
 const english=g.translations.en;
 const drain=()=>{while(g.S.leaf801||g.U.talk){if(g.S.leaf801)solveLeaf801(g);else g.advance(true);}};
 const lines=()=>(g.U.talk?g.U.talk.lines:[]).map(l=>l[0]+'>'+l[1]);
 const spot=key=>g.places().find(p=>p.id===key||p.actor===key);
 function load(raw){assert(g.boot(typeof raw==='string'?raw:JSON.stringify(raw)),g.loadIssue);g.play();g.frame(900);}
 function begin(id){const q=g.reviewStart73(id);q.lang=lang;load(q);}
 function touch(key,item=''){const p=spot(key);assert(p,g.S.id+'/'+key);g.act(p,item);g.paint();return lines();}

 // 1 · The narrator never says I or we, except when quoting someone.
 const told=new Set();
 for(const m of source.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g))
  for(const part of (m[1]??m[2]).split('|'))if(/^n>./.test(part))told.add(part.slice(2));
 assert(told.size>280,'narrator lines '+told.size);
 const motto=/Noi resteremo era una decisione|“?We will remain”? was a decision/;
 for(const line of told){
  const said=(lang==='it'?line:english[line]||assert.fail('no English: '+line)).replace(/«[^»]*»|“[^”]*”/g,'');
  const self=lang==='it'?/(?<![\p{L}’])(io|mi|me|mio|mia|miei|mie|noi|nostr[oaie]|m’|avevo|ero|avrei|sentii|vidi|presi|eravamo|avevamo)(?!\p{L})/iu:
   /\b(I|me|my|mine|we|us|our|ours)\b/;
  assert(!self.test(said)||motto.test(line)||motto.test(english[line]),'narrator in the first person: '+said);
 }

 // 2 · What has already been told is not told again.
 for(const [id,key,cue] of twice){
  begin(id);drain();
  const first=touch(key);drain();assert.equal(g.S.id,id);
  const second=touch(key);drain();
  assert(second.some(l=>l.slice(l.indexOf('>')+1).startsWith(cue)),id+'/'+key+' '+second);
  if(id!=='ritorno')assert(first.length>second.length||first[0]!==second[0],id+'/'+key+' repeats itself');
  load(g.save());assert.deepEqual(touch(key),second,id+'/'+key+' after a reload');
  for(const l of second)assert(english[l.slice(l.indexOf('>')+1)],l);
 }

 // 3 · Nobody greets Einar with the words that have just opened the scene.
 let heard=0;
 for(const id of g.buildList){
  begin(id);
  if(g.S.id!==id)continue;
  g.U.talk=null;g.enter(id);
  const opening=new Set(lines().filter(l=>l.split(' ').length>3));
  drain();if(g.S.id!==id||g.U.choices)continue;
  const start=g.save();
  for(const who of g.places().filter(p=>p.actor).map(p=>p.id)){
   load(start);const said=touch(who);heard++;
   // At sea the wind is read again on purpose: it is the clue to the route.
   for(const l of said)assert(!opening.has(l)||id==='v6bianco',id+'/'+who+' repeats the opening: '+l);
  }
 }
 assert(heard>150,'people '+heard);

 // 4 · Old wording stays readable in the log, and an open question survives.
 const old=Object.entries(g.reworded75);assert(old.length>20);
 for(const [before,after] of old){
  assert(english[after],'no English: '+after);assert.equal(english[before],english[after]);
  assert.notEqual(before,after);
 }
 for(const [id,key,flags,label] of asked){
  begin(id);drain();Object.assign(g.S.flags,flags);
  for(let i=0;i<3&&!g.U.choices;i++){touch(key);drain();}
  assert(g.U.choices,id+' asks nothing');
  const title=g.U.choices.title,options=JSON.stringify(g.U.choices.options),now=g.reworded75[label];
  const save=JSON.parse(g.save()),c=save.resume.choice,row=c.options.find(o=>o[0]===now);
  if(row)row[0]=label;else{assert.equal(title,now);c.title=label;}
  load(save);assert(g.U.choices,id+' lost its question');
  assert.equal(g.U.choices.title,title);assert.equal(JSON.stringify(g.U.choices.options),options);
  c.title='Another question';load(save);assert(!g.U.choices,id+' opened a stranger');
 }

 // 5 · The letters can be made out before the lamp grazes them.
 begin('camera');drain();g.paint();
 const wall=()=>{let alpha=1;const out=[];for(const c of g.commands){if(c[0]==='alpha')alpha=c[1];if(c[0]==='restore')alpha=1;if(c[0]==='txt'&&c[1]==='ROMA NON REDIBIT.')out.push(alpha);}return out;};
 assert.equal(wall().length,6);assert(wall().every(a=>a>.2&&a<.4),'letters '+wall());
 console.log('PASS',lang,told.size,'narrator lines,',twice.length,'second touches,',heard,'people,',old.length,'reworded lines and the wall');
}
