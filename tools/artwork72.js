// Regression checks on the actual drawing commands consumed by HTML and Swift.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..','dist');
let books=new Set(),n=0;
for(const folder of fs.readdirSync(root).filter(f=>f.endsWith('.swiftpm'))){
 const dir=path.join(root,folder,'Resources'),g=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync(path.join(dir,'gioco.js'),'utf8'),g);
 const meta=JSON.parse(fs.readFileSync(path.join(dir,'book.json'),'utf8'));
 assert.equal(meta.revision,meta.volume===2?'7.4.6':meta.volume===3?'7.5':meta.volume>=4?'7.4.4':'7.5.2');
 g.boot('');g.play();books.add(meta.volume);
 const images=key=>g.commands.filter(c=>c[0]==='img'&&c[1]===key);
 function render(fn){
   g.commands=[];fn();n++;
   let depth=0;
   for(const c of g.commands){
     if(c[0]==='save')depth++;
     if(c[0]==='restore')assert(--depth>=0);
     if(c[0]!=='img')continue;
     const file=path.join(dir,c[1]+'.webp');
     assert(fs.existsSync(file),file);
     assert(c.slice(2).every(Number.isFinite),String(c));
     assert(c[4]>0&&c[5]>0,String(c));
   }
   assert.equal(depth,0);
 }
 function page(key,focus,seen=0){
   const p={...g.trialFresh6(),focus,seen};
   render(()=>g.trialsByStep6[key].pages[0].draw(p,()=>{}));
   return p;
 }
 function deck(id,broken){
   g.S.id=id;render(()=>g.scenePic('passerella'));
   assert.equal(images('passerella').length,Number(broken));
   assert.equal(images('pontile72').length,Number(!broken));
 }
 if(meta.volume===1){
   deck('prima16',true);deck('corsa',true);deck('parapetto16',true);
   g.S.flags.ripara=true;deck('parapetto16',false);deck('patto',false);
 }else{
   deck('c12',false);
   assert(!fs.existsSync(path.join(dir,'passerella.webp')));
 }
 if(meta.volume===3){
   g.S.id='c15';
   for(const j of [1,5,8,2]){
    page('c15s3',j,j===1?2:32|(1<<j));
    const sprites=images('soccorso72');
    assert.equal(sprites.length,j===1?2:8);
    assert.equal(new Set(sprites.map(c=>c.slice(6).join())).size,sprites.length);
    if(j===5)assert.equal(images('cucine72').length,1);
   }
 }
 if(meta.volume===5){
   g.S.id='c09';
   page('c09s1',0);const jamb=images('vicoloMercato744')[0][6];
   page('c09s1',1);assert.notEqual(images('vicoloMercato744')[0][6],jamb);
 }
 if(meta.volume===6){
   g.S.id='c09';
   page('c09s1',0);assert.equal(images('intagli72').length,2);
   let frames=new Set();
   for(const j of [-1,0,1,2]){
     page('c09s2',j);let frame=images(j===0||j===2?'navata72':'scena6_4');
     assert.equal(frame.length,1);frames.add(frame[0].join());
   }
   assert.equal(frames.size,4);
 }
 if(meta.volume===7){
   g.S.id='c12';
   const dock=g.expeditions6.areas.find(a=>a.id==='evacuazione');
   function state(j){
     const x=images('cofano72');assert.equal(x.length,2);
     assert.equal(x.filter(c=>c[2]>560).length,Math.min(2,j+1));
     assert.equal(images('banchina72').length,1);
     assert.equal(images('roles2').length+images('roles4').length,4);
     const y=images('carico72')[0][3];
     assert.equal(y,[322,308,294,304,314][j+1]);
     assert(y+256>=550,'Hull floats clear of the water');
     const wavelets=images('carico72').filter(c=>c.length===10);
     assert.equal(wavelets.length,6);
     for(const c of wavelets){
       assert(c[6]>=0&&c[7]>=0&&c[6]+c[8]<=2172&&c[7]+c[9]<=724,'Wavelet outside ship texture');
     }
     const count=[60,60,60,62,64][j+1];
     assert(g.commands.some(c=>c[0]==='txt'&&c[1]===count+' / 64'));
     assert(!g.commands.some(c=>c.includes('#b2351c')));
     return g.commands.filter(c=>c[0]==='img').map(c=>c.join()).join('|');
   }
   for(const j of [-1,0,1,2,3]){
     const p=page('c12s1',j);
     const image=state(j);
     g.S.trials6={c12s1:p};render(()=>dock.paint(7,12));
     assert.equal(state(j),image);
     const count=g.commands.find(c=>c[0]==='txt'&&c[1].endsWith(' / 64'));
     assert(count[3]-31>211&&count[2]+100<800,'Goal or inspection tooltip hides the count');
   }
   g.S.flags.c12s1=true;g.S.trials6={};
   render(()=>dock.paint(7,12));state(3);
 }
}
assert.equal(books.size,7);
console.log('PASS',books.size,'games,',n,'render checks. Jetty, rescue, reflection, carved planks, nave and draught.');
