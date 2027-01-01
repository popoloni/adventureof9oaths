// Chapter 13 · Exercise the playable shore, the shoulder cut and the skiff.
// Use the actual target centres and reload while each handoff is pending.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en'])for(const still of [false,true]){
 const g=vm.createContext({persist:()=>true});
 script.runInContext(g);g.boot('');
 const q=g.reviewStart73('tempesta');q.lang=lang;q.still6=still;
 let now=0;
 function load(raw){assert(g.boot(raw));g.play();g.frame(now+=500);}
 function reload(){load(g.save());}
 function drain(){while(g.U.talk)g.advance(true);}
 function pic(key){return g.commands.filter(c=>c[0]==='img'&&c[1]===key);}
 function spot(id){return g.places().find(p=>p.id===id);}
 function hit(x,y,id){assert.deepEqual(Array.from(g.hits(x,y),p=>p.id),[id]);}
 function visit(id,item){
   const p=spot(id);assert(p,id);hit(p.mx,p.my,id);
   g.U.selected=item||'';g.inspect(p.mx,p.my);
   if(g.aboard752())assert(!g.U.walk&&!g.U.reach,'walked on the sea');
   for(let i=0;i<120&&(g.U.walk||g.U.reach);i++)g.tick(now+=75);
   assert(!g.U.walk&&!g.U.reach);
   if(lang==='en'&&g.U.talk)for(const l of g.U.talk.lines)assert(g.translations.en[l[1]],l[1]);
 }
 function crew(){
   assert.deepEqual(Array.from(g.places().filter(p=>p.actor),p=>p.id).sort(),['aila','fionn','sigurd','yrsa']);
   g.paint();assert.equal(pic('sigurd752').length,1);assert(!pic('canale752').length);
   for(const id of ['yrsa','aila','fionn']){
     const p=spot(id);assert(p.mx<455&&p.y+p.h<spot('barca').y,id+' must stay behind the gunwale');
   }
   hit(1120,626,'sigurd');hit(212,548,'barca');
 }
 function aboard(){
   g.paint();assert.equal(pic('canale752').length,1);
   for(const key of ['sigurd752','arvid','tempesta','act1','isola74libera','einar'])assert(!pic(key).length,key);
   assert(!spot('rocce')&&!spot('inseguitori')&&!spot('cima'));
   for(const [x,y,id] of [[152,427,'yrsa'],[344,371,'fionn'],[526,392,'aila'],[741,411,'sigurd'],[1282,554,'canale'],[399,757,'barca']])hit(x,y,id);
 }
 load(JSON.stringify(q));drain();visit('inseguitori');g.decision(1);drain();
 visit('rocce','esca');drain();visit('istante');drain();visit('fibbia');g.decision(0);drain();
 crew();visit('aila');drain();visit('aila');assert(g.U.talk.lines[0][1].includes('prua'));drain();
 for(const id of ['fionn','yrsa']){visit(id);drain();}
 visit('cima');drain();visit('barca');assert(g.f('i_vuoto'));reload();crew();drain();
 for(const id of ['fionn','yrsa','aila']){visit(id);drain();}
 visit('sigurd');reload();g.decision(0);drain();crew();
 visit('sigurd');g.decision(1);reload();assert(pic('arvid').length);drain();reload();aboard();
 for(const id of ['fionn','yrsa','aila','sigurd','barca']){visit(id);drain();}
 g.inspect(1452,833);assert(!g.U.walk);
 visit('canale');reload();assert(g.U.choices);assert(g.targets.filter(o=>o.id.startsWith('pick:')).every(o=>o.y>=620));
 g.decision(0);drain();aboard();visit('canale');g.decision(1);drain();reload();aboard();
 visit('barca');drain();assert.equal(g.S.id,'rientro14');
 console.log('PASS',lang,still?'still':'motion','the three friends, Sigurd on shore, boarding, restore, channel and home');
}
