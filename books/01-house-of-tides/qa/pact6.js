// Canonical touch route for the book-I audience, oath, chamber and epilogue.
module.exports = [
 ["rientro14","aila","",null],
 ["rientro14","sigurd","",null],
 ["rientro14","salita","",1],
 ["cortile14","yrsa","",null],
 ["cortile14","muro","",null],
 ["muro14","stalle","",null],
 ["lutto","muro","",null],
 ["lutto","sigurd","",1],
 ["lutto","leif","",null],
 ["lutto","porta","",null],
 ["cucina15","runa","filo",1],
 ["pace","runa","",null],
 ["pace","verbali","",0],
 ["deposizioni15","ys7","",1],
 ["deposizioni15","fn7","",0],
 ["deposizioni15","ai7","",2],
 ["deposizioni15","aila","",null],
 ["deposizioni15","disegno","",1],
 ["deposizioni15","conto","",2],
 ["consiglio15","leif","",null],
 ["consiglio15","haldor","",1],
 ["udienza15","haldor","",null],
 ["sigurd15","sigurd","",null],
 ["prima16","sigurd","",null],
 ["corsa","orme","",1],
 ["corsa","vuoto","",2],
 ["corsa","torsten","",0],
 ["corsa","sigurd","",null],
 ["infermeria16","halli","",null],
 ["infermeria16","sigurd","",null],
 ["infermeria16","uscita","",null],
 ["parapetto16","varco","",1],
 ["parapetto16","halli","",null],
 ["notte17","cofano","",null],
 ["notte17","porta","",null],
 ["patto","nota7","",1],
 ["patto","aila","",1],
 ["patto","fionn","",null],
 ["patto","yrsa","",1],
 ["patto","aila","",null],
 ["patto","sigurd","",0],
 ["patto","coperta","sasso",null],
 ["cinque","pegni","",null],
 ["fratelli17","sigurd","",2],
 ["fratelli17","sigurd","fardello",null],
 ["fratelli17","spiaggia","",null],
 ["fuori","otryg","",null],
 ["fuori","ovest","corda",null],
 ["fuori","porta","",null],
 ["giunto","arco","misura",0],
 ["giunto","yrsa","",null],
 ["giunto","base","",null],
 ["leva18","leva","",1],
 ["leva18","leva","",1],
 ["leva18","detriti","",null],
 ["leva18","leva","",null],
 ["crollo18","lume","",null],
 ["crollo18","varco","",null],
 ["camera","lume","",null],
 ["camera","luce0","lume",null],
 ["camera","luce1","lume",null],
 ["camera","luce2","lume",null],
 ["camera","tagli","",1],
 ["camera","aila","",0],
 ["camera","lettere","fardello",null],
 ["eco18","eco","",null],
 ["eco18","mano","",null],
 ["nome","mano","",null],
 ["nome","aila","",2],
 ["uscita18","runa","",null],
 ["uscita18","runa","",1],
 ["conti18","carta","",null],
 ["scrivano","pergamena","",1],
 ["scrivano","pergamena","",0],
 ["scrivano","pergamena","",1],
 ["scrivano","lettera","",null],
 ["scrivano","porta","",null],
 ["occidente","rossa","rapporto",null],
 ["occidente","ocra","lettera",null],
 ["occidente","cima","",1]
];

if (require.main === module) {
 const solveLeaf801=require('../../../tools/solve801').unit;
 const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs'), path=require('node:path');
 const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
 const route=require('./rotta.json'), tail=route.findIndex(r=>r[0]==='rientro14');
 assert.deepEqual(route.slice(tail),module.exports);
 for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});script.runInContext(g);
  let checks=0,stops=0;
  function drain(){while(g.S.leaf801||g.U.talk){if(g.S.leaf801)solveLeaf801(g);else g.advance(true);}}
  function resume(raw){
   assert(g.boot(raw));g.play();assert.equal(g.S.lang,lang);g.frame(310);checks++;
  }
  function doStep([scene,id,item='',choice=null]){
   assert.equal(g.S.id,scene,id);
   if(id==='+')g.combine(item,choice);
   else {
    const target=g.places().find(p=>p.id===id);assert(target,id);
    g.act(target,item);
    if(choice!==null){assert(g.U.choices,id);g.decision(choice);}
   }
   assert(!g.U.choices,id);drain();
  }
  function hold(row,flag){
   doStep(row);assert.equal(g.S.id,row[0]);assert(!g.f(flag));stops++;
  }
  g.boot('');g.S.lang=lang;g.play();drain();
  for(const row of route.slice(0,tail))doStep(row);
  const beginning=g.save();
  for(let n=0;n<6;n++){
   resume(beginning);
   for(const base of module.exports){
    let [scene,id,item,answer]=base;
    if(scene==='corsa'&&id==='torsten')answer=n%2;
    if(scene==='patto'){
     if(id!=='coperta')hold([scene,'coperta','sasso'],'pegno');
     assert(g.has('sasso'));
     if(id==='aila'&&answer!==null)answer=n%3;
     if(id==='yrsa'||id==='sigurd')answer=n%2;
     if(id==='coperta'){
      assert(g.f('p17Dado')&&g.f('p17Spilla')&&g.f('p17Carbone')&&g.f('p17Moneta'));
      hold([scene,'coperta','fardello'],'pegno');
     }
    }
    if(scene==='fratelli17'&&answer!==null){
     hold([scene,'spiaggia'],'p17Promessa');
     hold([scene,'sigurd','',0],'p17Scuse');
     answer=1+n%2;
    }
    if(scene==='camera'&&id==='aila'){
     hold([scene,'lettere','fardello'],'patto');
     answer=n%3;
    }
    if(scene==='eco18'&&id==='eco'&&n%2)continue;
    if(scene==='nome'&&id==='aila'){
     hold([scene,id,'',0],'voce');
     answer=1+n%2;
    }
    doStep([scene,id,item,answer]);
    if(!g.S.won){
     const key=g.S.id,flags=JSON.stringify(g.S.flags);resume(g.save());
     assert.equal(g.S.id,key);assert.equal(JSON.stringify(g.S.flags),flags);
    }
   }
   assert(g.S.won&&g.f('insieme')&&g.f('p17Promessa')&&g.f('p18Pallore'));
   assert(g.f(['p17Madre','p17Canto','p17Fuoco'][n%3]));
   assert(g.f(['p18Nome','p18Madre','p18Paura'][n%3]));
   assert(g.f(n%2?'p18Lacuna':'p18Lucius'));
  }
  console.log('PASS',lang,'6 oath variants,',checks,'loads,',stops,'premature actions stopped');
 }
}
