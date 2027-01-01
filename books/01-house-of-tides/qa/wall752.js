// Follow actual exits to the sea wall. Artwork can change, the saved room cannot.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/Maree.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
 let raw='',now=0;
 const g=vm.createContext({persist:()=>true,readSlot:()=>raw});
 script.runInContext(g);
 function settle(){
   for(let i=0;g.U.talk&&i<20;i++)g.advance(true);
   assert(!g.U.talk);g.frame(now+=1200);
 }
 function begin(id){
   g.boot('');const state=g.reviewStart73(id);state.lang=lang;
   assert(g.boot(JSON.stringify(state)));g.play();settle();
 }
 function check(id,picture){
   assert.equal(g.S.id,id);assert.equal(g.S.room,'muro');
   const walls=g.commands.filter(c=>c[0]==='img'&&c[1].startsWith('muro'));
   assert.deepEqual(Array.from(walls,c=>c[1]),[picture],id);
   if(picture==='muroUmido752'){
     assert(g.hits(720,591).some(p=>p.id==='coperta'),id);
     assert(!g.hits(720,591).some(p=>p.id==='orizzonte'));
   }else if(picture!=='muro')assert(!g.places().some(p=>p.id==='coperta'));
 }
 function visit(id,picture,walk=true){
   begin(id);
   if(walk){
     const queue=[[g.here6(),[]]],seen=new Set([g.here6()]);
     for(const [room,route] of queue)for(const next of g.pathsFrom6(room)){
       if(!seen.has(next)){seen.add(next);queue.push([next,route.concat(next)]);}
     }
     const path=queue.find(([room])=>room==='muro');assert(path,id);
     for(const next of path[1]){g.visit6(next);settle();assert.equal(g.here6(),next);}
   }
   check(id,picture);
   raw=g.save();assert.equal(JSON.parse(raw).room,'muro');
   g.boot('');const preview=g.slotRead(1);assert.equal(preview.room,picture,id);
   assert(g.boot(preview.raw));g.play();settle();check(id,picture);
 }
 visit('sbarco','muroGiorno752');
 visit('cortile14','muroUmido752');
 visit('muro14','muroUmido752',false);
 visit('notte17','muroNotte752');
 visit('patto','muro',false);
 visit('fratelli17','muro',false);
 visit('uscita18','muroGiorno752');
 console.log('PASS',lang,'sea wall, 7 visits, hotspot, thumbnails and reloads');
}
