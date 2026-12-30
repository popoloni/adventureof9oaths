// Test the exact saved lines, including a real restore at every change of pose.
// Optional frames are native display lists, not modified screenshots.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
const frames={};
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
 const drain=()=>{while(g.U.talk)g.advance(true);};
 function begin(id,keep=false){
  const q=g.reviewStart73(id);q.lang=lang;
  assert(g.boot(JSON.stringify(q)),id);g.play();if(!keep)drain();
 }
 function tap(key,answer,item=''){
  const p=g.places().find(p=>p.id===key);assert(p,g.S.id+'/'+key);
  assert(g.hits(p.mx,p.my).includes(p)||g.hits(p.mx,p.my).some(q=>q.id===key),key+' unreachable');
  g.act(p,item);
  if(answer!==undefined){assert(g.U.choices,key);g.decision(answer);}
 }
 const img=key=>g.commands.filter(q=>q[0]==='img'&&q[1]===key);
 function capture(name,expected){
  const id=g.S.id,i=g.U.talk?.index;
  const raw=g.save();assert(g.boot(raw));g.play();g.frame(800);
  assert.equal(g.S.id,id);assert.equal(g.U.talk?.index,i);
  if(expected)assert(img(expected).length,name+' '+expected);
  if(lang==='it')frames[name]={cmd:JSON.parse(JSON.stringify(g.commands))};
 }
 // Legacy saves on the shore or deck. Test both actor and loose item.
 for(const id of ['v6riva','v6capo','v6ritorno','i_imbarco','v6bianco']){
  begin(id);
  const old=JSON.parse(g.save());old.x=714;old.y=712;
  const key=Object.keys(g.labels).find(k=>!g.has(k)&&k!=='diario'&&k!=='cassa6');
  old.loose=[{key,x:714,y:712}];
  assert(g.boot(JSON.stringify(old)));g.play();
  const floor=g.navigationMesh().areas;
  for(const p of [g.S,g.onGround(key)])assert(floor.some(a=>g.inside(a,p.x,p.y)),id);
 }
 begin('ostaggio');tap('fionn');
 const oldLetter=JSON.parse(g.save());
 oldLetter.resume.choice.options[0][0]='Hai il plico a tre pieghe?';
 assert(g.boot(JSON.stringify(oldLetter)));g.play();
 assert.equal(g.U.choices.options[0][0],'Hai il plico piegato in tre?');
 begin('rientro14');tap('aila');drain();tap('sigurd');capture('01-return','actors74');
 drain();g.paint();assert.equal(img('actors74').length,0);
 for(const answer of [0,1]){
  begin('lutto');tap('muro');capture('02-before');assert.equal(img('actors74').length,0);
  for(let i=0;i<3;i++)g.advance(false);
  capture('03-seated','actors74');drain();tap('sigurd',answer);
  while(g.U.talk){
    assert(!g.places().some(p=>p.id==='leif'),'Leif present during confession');
    g.advance(false);
  }
  capture('04-arrival','actors74');tap('leif');capture('05-blanket','actors74');
  assert(img('actors74')[0][7]>500);drain();
 }
 begin('cucina15',true);capture('06-kitchen');assert.equal(img('clinic74').length,0);
 drain();capture('07-mantle','clinic74');tap('runa',1,'filo');drain();assert(g.has('filo'));
 begin('pace');tap('runa');drain();tap('verbali',1);drain();assert.equal(g.S.id,'pace');
 tap('verbali',0);drain();assert.equal(g.S.id,'deposizioni15');
 begin('sigurd15');tap('sigurd');g.advance(false);g.advance(false);capture('08-father','private74');
 assert(!img('einar').length);drain();capture('09-morning','clinic74');drain();
 for(const target of ['bandiera','haldor']){
   begin('prima16');tap(target);drain();assert.equal(g.S.id,'prima16');assert.equal(!!g.f('p16Sguardo'),target==='haldor');
   tap('sigurd');capture('10-race');g.advance(false);capture('11-smile','moodadulti');g.advance(false);capture('12-fall');g.advance(false);
   capture('13-ground','actors74');assert(g.hits(788,707).some(q=>q.id==='halli'));
 }
 begin('infermeria16');capture('14-bed','clinic74');
 assert(g.hits(576,501).some(q=>q.id==='halli'));tap('halli');drain();tap('sigurd');capture('15-sorry','clinic74');
 assert(img('clinic74')[0][6]>700);
 for(const a of [1,2]){
  begin('fratelli17');tap('sigurd',a);drain();tap('sigurd');capture('16-stone');
  const index=g.commands.findIndex(c=>c[0]==='img'&&c[1]==='oggetti'&&c[2]===851);
  assert(index>=0&&index<g.commands.findIndex(c=>c[0]==='img'&&c[1]==='act1'));
  assert(!img('oggetti').some(c=>c[2]===725.5));
  drain();tap('sigurd',undefined,'fardello');drain();assert(g.f('p17Custode')&&g.has('fardello'));
 }
 begin('occidente');capture('17-quay','merchants74');assert.equal(img('merchants74').length,2);
 tap('rossa',undefined,'rapporto');drain();tap('ocra',undefined,'lettera');drain();
 tap('cima',0);drain();capture('18-hesitate','ovest');
 tap('cima',1);capture('19-first','red74');g.advance(false);g.advance(false);capture('20-second','sailed74');drain();g.paint();
 assert(g.S.won&&img('sailed74').length&&!img('ovest').length);
 console.log('PASS',lang,'illustrated beats, both confidences, report, race paths, stone, custody and departure');
}
if(process.env.STAGING74)fs.writeFileSync(process.env.STAGING74,JSON.stringify(frames));
