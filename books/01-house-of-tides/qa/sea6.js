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
}
