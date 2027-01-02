// Canonical low trail, comparison on Aila's map, escape via the upper trail.
// Kept as ordinary touch actions for use in the full bilingual replay.
module.exports = [
 ['partenza','fionn','',2],['partenza','via_i_costa','',null],
 ['i_costa','yrsa','',null],['i_costa','via_i_rimessa','',null],
 ['i_rimessa','pezza','',null],['i_rimessa','via_i_reti','',null],
 ['i_reti','pietra','',null],['i_reti','+','pezza','pietra'],['i_reti','via_i_rimessa','',null],
 ['i_rimessa','leif','',1],['i_rimessa','via_i_reti','',null],['i_reti','barca','',null],
 ['i_imbarco','prua','',null],['isola','scafo','',1],
 ['i_conca','via_i_muro','',null],['i_muro','nicchia','',null],
 ['i_muro','aila','filo',1],['i_muro','buche','',1],['i_muro','via_i_cappella','',null],
 ['i_cappella','croce','',null],['i_cappella','pianta','',null],
 ['i_mappa','ruota7','',null],['i_mappa','segna_i_muro','',null],['i_mappa','torna','',null],
 ['i_cappella','via_i_riparo','',null],['i_riparo','fionn','',1],
 ['i_riparo','via_i_gradoni','',null],['i_gradoni','vedetta','',null],['i_gradoni','solco','',null],
 ['i_gradoni','via_i_soglia','',null],['i_soglia','fibra','',null],
 ['i_soglia','tumulo','',null],['sotto','marchi','',1],['i_eco','mano','',null],
 ['sotto','sigurd','',1],['sotto','lume','',0],['sotto','giunto','lume',1],
 ['sotto','giunto','filo',null],['sotto','aila','fardello',null],['sotto','varco','',1],
 ['i_soglia','via_i_cappella','',null],['i_cappella','via_i_riparo','',null],['i_riparo','fionn','',1],
 ['i_riparo','via_i_conca','',null],['i_conca','scafo','',null],['i_mare','cala','',null],
 ['i_cala','via_i_affiora','',null],['i_affiora','guarda','',null],['i_affiora','via_i_cala','',null],
 ['i_cala','via_i_canale','',null],
 ['i_canale','guarda','',null],['i_canale','via_i_cala','',null],['i_cala','scafo','',null],
 ['tempesta','inseguitori','',1],['tempesta','rocce','esca',null],
 ['i_lama','istante','',null],['i_silenzio','fibbia','',1],
 ['tempesta','cima','',null],['tempesta','barca','',null],['tempesta','sigurd','',1],
 ['tempesta','canale','',1],['tempesta','barca','',null]
];

// An intentional detour. The player goes straight to the tomb, turns
// back, corrects the attribution on the ground, misses Fionn's rehearsal,
// takes another way out and rejects the buckle only after reaching for it.
if(require.main===module){
 const solveLeaf801=require('../../../tools/solve801').unit;
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const assert=require('node:assert/strict');
 const src=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8');
 const low=module.exports;
 const high=[
   ['partenza','pietra','',null],['partenza','via_i_rimessa','',null],
   ['i_rimessa','pezza','',null],['i_rimessa','+','pietra','pezza'],['i_rimessa','leif','',null],
   ['i_rimessa','via_i_reti','',null],['i_reti','fionn','',2],['i_reti','barca','',null],
   ['i_reti','via_i_rimessa','',null],['i_rimessa','leif','',1],['i_rimessa','via_i_reti','',null],
   ['i_reti','barca','',null],
   ['i_imbarco','prua','',null],['isola','scafo','',0],['isola','scafo','',1],
   ['i_conca','via_i_riparo','',null],['i_riparo','via_i_gradoni','',null],
   ['i_gradoni','via_i_soglia','',null],['i_soglia','via_sotto','',null],
   ['sotto','marchi','',null],['sotto','varco','',null],['i_soglia','via_i_muro','',null],
   ['i_muro','nicchia','',null],['i_muro','pianta','',null],['i_mappa','segna_i_soglia','',null],
   ['i_mappa','torna','',null],['i_muro','via_i_conca','',null],['i_conca','via_i_muro','',null],
   ['i_muro','via_i_cappella','',null],['i_cappella','croce','',null],['i_cappella','profilo','',1],
   ['i_cappella','aila','filo',0],['i_cappella','aila','filo',1],['i_cappella','via_i_soglia','',null],
   ['i_soglia','via_sotto','',null],['sotto','marchi','',0],['i_soglia','via_sotto','',null],
   ['sotto','marchi','',1],['i_eco','voce','',null],['sotto','sigurd','',1],
   ['sotto','lume','',0],['sotto','giunto','lume',0],['sotto','giunto','lume',1],
   ['sotto','giunto','filo',null],['sotto','aila','fardello',null],['sotto','varco','',1],
   ['i_soglia','via_i_muro','',null],['i_muro','via_i_soglia','',null],['i_soglia','via_i_gradoni','',null],
   ['i_gradoni','via_i_riparo','',null],['i_riparo','via_i_conca','',null],['i_riparo','fionn','',1],
   ['i_riparo','via_i_conca','',null],['i_conca','scafo','',null],['i_mare','cala','',null],
   ['i_cala','scafo','',null],['tempesta','inseguitori','',2],
   ['tempesta','spruzzi','esca',null],['tempesta','scoglio','esca',null],['tempesta','rocce','esca',null],
   ['i_lama','istante','',null],['i_silenzio','fibbia','',0],
   ['tempesta','cima','',null],['tempesta','barca','',null],['tempesta','sigurd','',0],
   ['tempesta','sigurd','',1],['tempesta','canale','',0],['tempesta','canale','',1],
   ['tempesta','barca','',null]
 ];
 function play(route,lang){
   let raw,count=0;
   const g=vm.createContext({persist(s){raw=s;}});
   vm.runInContext(src,g);
   function reload(){
     assert(g.validStory(g.S));assert(g.boot(raw));g.play();g.paint();count++;
   }
   function drain(){
     while(g.U.talk||g.S.leaf801){if(g.S.leaf801){reload();solveLeaf801(g);continue;}g.frame(g.T+130);reload();g.advance(lang==='en');}
     g.paint();
   }
   g.boot('');g.U.mode='play';g.S.lang=lang;g.enter('partenza');drain();
   for(let [scene,id,key,choice] of route){
     assert.equal(g.S.id,scene);assert(!g.U.talk&&!g.U.choices);
     if(key)assert(g.has(key),key);
     if(g.f('i_fuga')&&['i_conca','i_muro'].includes(scene)){
       const forbidden=scene==='i_conca'?'via_i_muro':'via_i_conca';
       assert(!g.places().some(p=>p.id===forbidden),'La via bassa dovrebbe essere sommersa.');
     }
     if(id==='+'){assert(g.has(choice));g.combine(key,choice);}
     else {
       const q=g.places().find(p=>p.id===id);assert(q,id);
       assert.equal(g.at(q.mx,q.my),'',scene+'/'+id+' coperto');
       assert.deepEqual(Array.from(g.hits(q.mx,q.my),p=>p.id),[id],scene+'/'+id+' ambiguo');
       g.act(q,key);
       assert.equal(!!g.U.choices,choice!==null,scene+'/'+id);
       if(g.U.choices){reload();assert(g.U.choices,'Scelta non ripristinata');g.decision(choice);}
     }
     drain();reload();
   }
   assert.equal(g.S.id,'rientro14');
   for(const flag of ['i_origine','i_eco','i_qui','i_taglio','i_gancio','i_fuga','i_varco','i_vuoto','i_spalla','i_morto','i_onda'])assert(g.f(flag),flag);
   for(const flag of ['i_guardia','i_misura','i_profondo','i_rinuncia','i_parata'])assert.equal(g.f(flag),route===low,flag);
   for(const flag of ['i_alto','i_tentazione','i_errore','i_fibbia'])assert.equal(g.f(flag),route===high,flag);
   assert(!g.has('esca'));assert(g.has('sasso'));assert(g.has('filo'));
   g.rewind(12);drain();
   assert.equal(g.S.id,'isola');assert(!g.f('i_fuga'));assert(g.has('esca'));assert(!g.has('filo'));
   console.log(lang,route===low?'via bassa':'via alta',route.length,'azioni',count,'riprese');
 }
 for(const lang of ['it','en']){play(low,lang);play(high,lang);}
 // Beta 7.4. Check the original tap positions and the order in which the
 // paintings change. A successful play-through alone missed these issues.
 function pictures(lang){
   let saved;
   const g=vm.createContext({persist(s){saved=s;}});
   vm.runInContext(src,g);g.boot('');g.U.mode='play';g.S.lang=lang;
   function shown(key){g.paint();return g.commands.some(c=>c[0]==='img'&&c[1]===key);}
   function target(id){const q=g.places().find(p=>p.id===id);assert(q,id);return q;}
   function hit(x,y,id){assert.deepEqual(Array.from(g.hits(x,y),q=>q.id),[id]);}
   function tap(id){g.act(target(id),'');}
   function resume(){g.save();assert(g.boot(saved));g.play();g.paint();}
   g.enter('partenza');g.advance(true);
   assert(shown('isola74nodo'));
   assert(!g.places().some(q=>['leif','pezza'].includes(q.id)));
   assert.deepEqual(Array.from(g.places().filter(q=>q.actor),q=>q.id).sort(),['aila','fionn','sigurd','yrsa']);
   assert(!g.hits(1183,522).some(q=>q.id==='barca'));
   tap('barca');assert(!g.U.talk.next);g.advance(true);
   tap('via_i_rimessa');assert(shown('isola74rimessa'));target('leif');target('pezza');
   g.enter('i_cappella');g.advance(true);g.mark('i_nicchia');
   hit(281,277,'profilo');g.inspect(281,277);assert(g.U.choices&&shown('isola74vista'));
   resume();assert(g.U.choices&&shown('isola74vista'));g.decision(0);assert(!g.f('i_origine'));
   g.advance(true);tap('profilo');g.decision(1);assert(g.f('i_origine'));
   g.advance(true);g.enter('i_muro');g.advance(true);
   assert.equal(target('yrsa').foot,820);
   for(const trail of [[],['scogli'],['corrente'],['corrente','scogli']]){
     g.enter('i_cala');
     assert(shown('isola74libera'));
     for(const id of trail){tap(id);tap('guarda');g.advance(true);tap('via_i_cala');resume();}
     tap('scafo');assert.equal(g.f('i_parata'),trail.length===2);
     g.advance(true);assert(shown('isola74sbarco'));resume();assert(shown('isola74sbarco'));
     g.advance(true);
     for(const key of ['i_distanza','i_corrente','i_parata'])delete g.S.flags[key];
   }
   g.mark('i_domanda');g.give('esca');g.act(target('rocce'),'esca');
   while(g.U.talk.index<4)g.advance(false);
   assert(shown('isola74presa'));resume();assert(shown('isola74presa'));
   g.advance(true);tap('istante');g.advance(true);tap('fibbia');g.decision(1);g.advance(true);
   hit(611,553,'cima');assert(!shown('isola74libera'));tap('cima');
   assert(shown('isola74libera'));resume();assert(shown('isola74libera'));
   g.advance(true);assert(!g.places().some(q=>q.id==='cima'));
   console.log(lang,'island paintings, original touches, 0/1/2 clues and restores OK');
 }
 ['it','en'].forEach(pictures);
}
