// The long route checks overshoot, counter-steering, a failed forecast,
// missed tide and a return via a different path. No flags are pre-seeded.
module.exports = [
 ['prova','palo','',1],['prova','alghe','',null],['prova','boa','',null],
 ['prova','faraglioni','',null],['prova','scafo','zavorra',1],['prova','salpa','',null],
 ['v6capo','costa','',null],['v6capo','ordini','',0],
 ['v6bianco','ordini','',1],['v6bianco','ordini','',1],['v6bianco','ordini','',1],
 ['v6bianco','ordini','',0],['v6bianco','ordini','',2],
 ['v6parete','varco','',null],['v6parete','crepa','',null],['v6parete','crepa','',null],
 ['v6parete','traccia','',0],['v6parete','ordini','',null],
 ['v6parete','traccia','',2],['v6parete','ordini','',null],
 ['v6baia','spiaggia','',null],['v6riva','piatto','',null],['v6riva','pietra','',null],
 ['v6pietra','segna','',null],['v6pietra','cornice','',null],['v6alto','approdo','',null],
 ['v6baia','riparti','',null],['v6ritorno','ordini','',1],
 ['v6ritorno','ordini','',0],['v6ritorno','ordini','',1],['v6porto','torsten','',0],
 ['v7panche','panche','',null],['v7panche','seggio','',null],['canto','sigurd','',null],
 ['canto','haldor','',null],['v7sguardo','sala','',null],['canto','sigurd','',null],
 ['canto','svan','',1],['canto','yrsa','',0],['v8via','muro','',null],
 ['v8muro','tracce','',null],['v8muro','cappella','',null],['v8cappella','leif','',null],
 ['v8cappella','cantiere','',null],['riparazione','prua','',null],['riparazione','sigurd','',null],
 ['riparazione','prua','',null],['v8scafo','asse0','sasso',null],['v8scafo','asse1','sasso',null],
 ['v8scafo','asse1','',0],['riparazione','prua','',0],['riparazione','leif','fardello',null],
 ['carte','aila','',null],['carte','rotoli','',null],['carte','finestra','',null],
 ['v9luce','lato','',null],['v9luce','confronto','',null],['v9luce','leggio','',null],
 ['carte','leggio','',2],['carte','sigillo','',1],['ostaggio','haldor','',null],
 ['ostaggio','runa','',null],['ostaggio','fionn','',1],['ostaggio','porta','',null],
 ['v10dietro','fionn','',1],['v10dietro','fionn','',0],['v10dietro','ala','',null],
 ['v10fuoco','bozza','',null],['v10fuoco','braci','',null]
];

// Run independently after building volume I to exercise both approaches,
// the optional shore pebble, two conflicting accounts and the letter choice.
if (require.main === module) {
 const assert=require('node:assert/strict');
 const vm=require('node:vm');
 const js=process.argv[2]||require('node:path').resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js');
 const script=new vm.Script(require('node:fs').readFileSync(js,'utf8'));
 const other=[
 ['prova','palo','',0],['prova','palo','',1],['prova','alghe','',null],
 ['prova','scafo','zavorra',0],['prova','scafo','zavorra',1],['prova','salpa','',null],
 ['v6capo','ordini','',1],
 ['v6bianco','ordini','',2],['v6bianco','ordini','',0],['v6bianco','ordini','',0],
 ['v6bianco','voce','',0],['v6bianco','ordini','',1],['v6bianco','ordini','',2],
 ['v6parete','varco','',null],['v6parete','traccia','',2],['v6parete','ordini','',null],
 ['v6baia','cornice','',null],['v6alto','pietra','',null],['v6pietra','segna','',null],['v6pietra','spiaggia','',null],
 ['v6riva','approdo','',null],['v6baia','riparti','',null],
 ['v6ritorno','ordini','',0],['v6ritorno','ordini','',0],['v6ritorno','ordini','',0],
 ['v6ritorno','ordini','',0],['v6ritorno','ordini','',1],['v6porto','torsten','',1],
 ['v7panche','seggio','',null],['canto','stalle','',null],['v7stalle','fionn','',null],['v7stalle','sala','',null],
 ['canto','yrsa','',1],['canto','haldor','',null],['v7sguardo','sala','',null],['canto','sigurd','',null],
 ['canto','svan','',0],['canto','yrsa','',1],['v8via','campi','',null],
 ['v8campi','leif','',null],['v8campi','cappella','',null],['v8cappella','croce','',null],['v8cappella','leif','',null],
 ['v8cappella','cantiere','',null],['riparazione','prua','',null],['riparazione','sigurd','',null],
 ['riparazione','prua','',null],['v8scafo','asse0','',0],['v8scafo','asse2','sasso',null],
 ['v8scafo','asse1','',0],['riparazione','prua','',0],['riparazione','leif','fardello',null],
 ['carte','aila','',null],['carte','rotoli','',null],['carte','finestra','',null],
 ['v9luce','fronte','',null],['v9luce','confronto','',null],['v9luce','lato','',null],['v9luce','confronto','',null],['v9luce','leggio','',null],
 ['carte','leggio','',0],['carte','sigillo','',0],['carte','sigillo','',0],
 ['ostaggio','fionn','',2],['ostaggio','porta','',null],
 ['v10dietro','sedile','',1],['v10dietro','fionn','',0],['v10dietro','ala','',null],
 ['v10fuoco','cera','',null],['v10fuoco','bozza','',null],['v10fuoco','braci','',null]
];

 function playRoute(steps,lang){
  const g=vm.createContext({persist:()=>true});
  script.runInContext(g);
  g.boot('');g.U.mode='play';g.S.lang=lang;
  g.enter('prova');
  function resume(){
   const scene=g.S.id,question=g.U.choices?.title;
   assert(g.boot(g.save()),'save rejected in '+scene);
   g.play();
   assert.equal(g.S.id,scene);
   assert.equal(g.U.choices?.title,question);
   g.frame(g.T+400);
  }
  function skip(){while(g.U.talk){resume();g.advance(true);}}
  skip();
  for(const [scene,key,item,answer] of steps){
   assert.equal(g.S.id,scene);
   const p=g.places().find(p=>p.id===key);
   assert(p,scene+'/'+key);
   if(item)assert(g.has(item)&&item===p.need,scene+'/'+key+'/'+item);
   g.act(p,item);
   resume();
   if(answer!==null){
    assert(g.U.choices?.options[answer],scene+'/'+key+'/'+answer);
    g.decision(answer);
   }
   assert(!g.U.choices);skip();
  }
  assert.equal(g.S.id,'partenza');
  for(const key of ['v7Private','v10Respect','v6Wide','v9H'])assert.equal(!!g.f(key),steps===module.exports,key);
  for(const key of ['v7Public','v9Guess','v9Opened','v6Voice'])assert.equal(!!g.f(key),steps===other,key);
  for(const key of ['v7Bench','v8Reuse','v10Burn','v6Stone'])assert(g.f(key),key);
  for(let ch=10;ch>=6;ch--){
   g.rewind(ch);resume();assert.equal(g.page().ch,ch);
   if(ch===8)assert(g.has('sasso')&&!g.has('zavorra'));
   if(ch===6)assert(!g.has('sasso')&&!g.has('zavorra'));
  }
  console.log('PASS',lang,steps.length,'steps, chapters 6-10');
 }
 for(const lang of ['it','en'])for(const steps of [module.exports,other])playRoute(steps,lang);

 // The visual checks also exercise the approach paths that act() omits.
 function checkStage(lang){
  const g=vm.createContext({persist:()=>true});
  script.runInContext(g);
  function scene(key,showIntro=false){
   g.boot('');g.U.mode='play';g.S.lang=lang;g.enter(key);
   if(!showIntro)g.advance(true);
   g.frame(g.T+500);
  }
  function reload(){assert(g.boot(g.save()));g.play();g.frame(g.T+500);}
  function spot(key){return g.places().find(p=>p.id===key);}
  function go(key){
   const q=spot(key);assert(q,g.S.id+'/'+key);g.go(q);
   for(let i=0;i<240&&(g.U.walk||g.U.reach);i++)g.frame(g.T+60);
   assert(!(g.U.walk||g.U.reach),'unreachable '+g.S.id+'/'+key);
  }
  function tiles(sheet,...expected){
   g.paint();
   const found=Array.from(g.commands.filter(c=>c[0]==='img'&&c[1]==='mare74'+sheet),c=>c[6]);
   assert.deepEqual(found.sort(),expected.sort(),g.S.id+'/'+sheet);
  }
  function cuts(){
   tiles('Pose',1040);
   return g.commands.filter(c=>c[0]==='poly'&&c[3]==='#533c2a').length;
  }
  scene('prova');assert(spot('aila'));
  for(const id of ['v6capo','v6ritorno','v6bianco','i_imbarco']){
   scene(id);assert(g.S.y>=843);assert(g.places().filter(q=>q.actor).every(q=>q.foot>=843));
  }
  scene('v6riva');assert(g.S.y<560&&spot('sigurd').foot<560);
  go('piatto');assert(g.has('sasso')&&g.S.y>762);reload();assert(!spot('piatto'));
  g.advance(true);go('sigurd');assert(g.S.y<560&&g.U.talk);
  scene('v6pietra');assert.equal(cuts(),3);go('segna');reload();assert.equal(cuts(),4);
  scene('v6ritorno');
  for(const phase of [0,1,2]){
   g.S.flags.v6Phase=phase;g.paint();
   const view=g.commands.find(c=>c[0]==='img'&&c[1]==='mare74Porto');
   assert(view[2]<=0&&view[2]+view[4]>=1500);
   assert.equal(view[2]+1068===750,phase===1);
  }
  scene('canto');tiles('Pose',78,596);
  for(const path of ['campi','muro']){
   scene('v8via',true);assert(spot('leif'));
   g.advance(false);g.advance(false);reload();assert(spot('leif').mx>1100);
   g.advance(true);assert(!spot('leif'));go(path);assert(spot('leif'));
   go('via');assert(!spot('leif'));go(path==='campi'?'muro':'campi');reload();assert(!spot('leif'));
  }
  scene('ostaggio');tiles('Pose',1037);
  scene('v10dietro');tiles('Pose',589);go('sedile');g.decision(1);reload();tiles('Pose',589,85);
  g.advance(true);go('fionn');tiles('Pose',589,85);
  scene('v10fuoco');tiles('Segni',26,515);go('bozza');reload();tiles('Segni',26,29);
  g.advance(true);go('braci');tiles('Segni',26,29);g.advance(false);reload();tiles('Segni',26,533,1027);
  g.advance(true);assert.equal(g.S.id,'partenza');
  console.log('PASS',lang,'7.4 stage checks, chapters 6-10 and boarding');
 }
 for(const lang of ['it','en'])checkStage(lang);
}
