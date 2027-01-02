#!/usr/bin/env node
// II, field notes 66–75 and 86–96. Use the compiled iPad script, both
// translations, saved walks and actual hotspot coordinates. No flag injection.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js');
const res=path.resolve(__dirname,'../dist/UltimoRomano.swiftpm/Resources');
const code=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const capture=process.env.VALLO_CAPTURE,frames={},meta={};
const inserts={
 'c10-0':'cappucci','c10-2':'pane','c11-0':'accesso','c11s0-5':'trave','c11s5-2':'pagine',
 'c12s4-5':'fossato','c12s4-6':'fossato','c12s4-7':'fossato',
 'c13s5-3':'lettera','c13s5-4':'lettera','c13s5-5':'piega',
 'c16-0':'fibbia','c16s0-0':'avvolge','c16s0-1':'torre',
 'c16x0-0':'sosta','c16s2-0':'offerta','c16s2-1':'offerta','c16s2-2':'offerta',
 'c16s3-0':'rifiuto','c16s3-1':'rifiuto','c18s3-2':'yrsa',
 'c18s4-6':'mara','c18s4-7':'mara','c18s4-8':'svan','c18s5-0':'saluto',
 'c19s1-0':'argento','c19s1-1':'consegna','c19s1-2':'marinaio75','c19s1-3':'einar',
 'c19s1-5':'scalo','c19s4-1':'glossa'
};
const samples={
 c10s4:[1103,732],c11s0:[182,484],c12s3:[836,560],c16s1:[1243,570],
 c16s2:[1036,509],c16s3:[658,838],c16s4:[424,612],c16x0:[1430,566],
 c18s0:[729,380],c18s1:[918,608],c18s3:[1287,448],c18s5:[248,491],
 c19s0:[1394,666],c19s1:[646,462],c19s2:[1386,680],c19s3:[1230,620],c19s4:[1051,513]
};
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});code.runInContext(g);
 let loads=0,steps=0,taps=0,details=0,illustrations=0;
 const has=id=>g.commands.some(c=>c[0]==='img'&&c[1]===id);
 function draw(key,point){
   g.paint();
   for(const c of g.commands){
     if(c[0]==='img')assert(fs.existsSync(path.join(res,c[1]+'.webp')),key+' '+c[1]);
     if(c[0]==='txt')assert(!c[1].includes('~'),key+' bilingual text leaked');
     for(const n of c)if(typeof n==='number')assert(Number.isFinite(n),key);
   }
   if(capture&&lang==='it'){frames[key]=g.commands;meta[key]={point};}
 }
 function reload(){
   const data=g.save(),idx=g.U.talk?.index,feet=[g.S.x,g.S.y],flag=g.currentStep().flag;
   assert(g.boot(data),flag+' load');g.play();loads++;
   assert.equal(g.U.talk?.index,idx);
   assert.deepEqual([g.S.x,g.S.y],feet,flag+' moved on reload');
 }
 function tap(key){
   const trial=g.U.trial6;
   g.paint();
   const q=g.targets.find(p=>p.id===key);
   assert(q,'missing '+key);
   const x=q.x+q.w/2,y=q.y+q.h/2;
   assert.equal(g.at(x,y),key);
   for(const e of ['down','up'])g.event(e,1,x,y,g.T+65);
   taps++;
   if(trial&&g.U.panel==='trial6'){
     draw('t-'+trial+'-'+key);
     if(trial==='c16s2'&&key==='t6:slow'){reload();assert.equal(g.U.trial6,trial);}
   }
 }
 function read(flag){
   while(g.U.talk){
     const idx=g.U.talk.index,key=flag+'-'+idx;
     if(!idx||inserts[key]||idx===g.U.talk.lines.length-1){reload();g.tick(g.T+410);}
     draw('d-'+key);
     if(inserts[key]){
       const id=/75$/.test(inserts[key])?inserts[key]:inserts[key]+'_f745';assert(has(id),key+' '+id);
       illustrations++;
     }
     if(key==='c19s3-0')assert(has('scelte742'),'keep the original sewing scene');
     if(key==='c19s4-0')assert(has('carta744'),'examine the chart before writing');
     if(key==='c12s3-2')assert(has('appunti744')&&g.commands.some(c=>c[0]==='move'&&c[1]===789),key);
     const exit=g.U.talk.next;
     if(exit&&idx===g.U.talk.lines.length-1){g.advance();break;}
     g.advance();
   }
   g.tick(g.T+410);
 }
 function stage(a){
   const k=a.flag,group=g.places();
   const q=group.find(p=>p.entry===a||p.dialogue===a);
   if(a.pair)return;
   assert(q,k+' missing hotspot');
   const xy=samples[k]||[q.mx,q.my];if(samples[k])details++;
   draw('s-'+k,xy);
   assert(!g.at(...xy),k+' blocked by a control');
   assert(g.hits(...xy).some(p=>p.id===q.id),k+' miss at '+xy);
   if(samples[k])assert.equal(g.hits(...xy).length,1,k+' overlapping hit');
   if(k==='c10s4'||k==='c10s5'){
     // Correction 69 keeps both splash centres from 7.4.4. Only the
     // top of the stream should move, down to the underside of the eave.
     const drops=g.commands.filter(c=>c[0]==='poly'&&c[3]==='#e1f4ffce');
     const ripples=g.commands.filter(c=>c[0]==='oval'&&c[6]==='#e1f4ffac');
     assert.equal(drops.length,5);assert.equal(ripples.length,2);
     assert(drops.every(c=>c[1][0]===1010&&c[1][1]>=338));
     assert(Math.min(...drops.map(c=>c[1][1]))<358);
     assert(ripples.every(c=>c[1]===1010&&c[2]===(k==='c10s4'?804:702)));
   }
   if(k==='c11s0'){
     const p=group.find(p=>p.actor==='lucius');assert(p.mx>400&&p.foot>857,k+' on lectern');
   }
   if(k==='c11s4')assert(Math.abs(q.mx-g.S.x)>260,'hidden parchment recipient');
   if(k==='c12s4')assert(Math.abs(q.mx-g.S.x)>280,'hands cross the other face');
   if(k==='c16s1'||k==='c16s4')assert(has('riposo_f745'),k);
   if(k==='c16s2'||k==='c16s3'){
     assert(has('seduto_f745'),k);assert(1196-g.S.x>=360,k+' Sigurd too close');
   }
   if(k==='c19s2'||k==='c19s3')assert(has('scalo_f745')&&g.S.x<820,k);
   if(k==='c19s0'||k==='c19s1')assert(g.actorHeight('anna',g.S.y)>562,k);
   if(k==='c18s0')assert(g.actorHeight('einar',g.S.y)>500,k);
   return q;
 }
 function step(a){
   const k=a.flag,q=stage(a);
   if(a.pair){assert(a.pair.every(k=>g.has(k)));g.combine(...a.pair);}
   else{
     if(a.need){assert(g.has(a.need),k+' missing prerequisite');g.U.selected=a.need;}
     if(samples[k])g.inspect(...samples[k]);else g.go(q);
     if(g.U.walk)reload();
     for(let i=0;(g.U.walk||g.U.reach)&&i<240;i++)g.tick(g.T+85);
   }
   if(g.U.panel==='trial6')draw('t-'+k);
   if(k==='c16s2'){
     tap('t6:hurry');tap('t6:near');assert.equal(g.U.panel,'trial6');
     assert.equal(g.S.trials6[k].focus,0,'must wait before stepping closer');
   }
   route(g,tap);
   if(g.U.choices)g.decision(a.right);
   assert(g.f(k),k+' failed');
   read(k);steps++;
 }
 for(const ch of [10,11,12,13,16,18,19]){
   const id='c'+ch;
   g.boot('');g.S.lang=lang;g.play();g.enter(id);read(id);
   for(const a of g.episode().steps){
     assert.equal(g.currentStep().flag,a.flag);
     if(a.flag==='c16s1')step(g.episode().extras.find(p=>p.flag==='c16x0'));
     step(a);
   }
 }
 assert.equal(illustrations,Object.keys(inserts).length);
 assert.equal(details,Object.keys(samples).length);
 console.log('II 7.5 Wall and ports',lang,{steps,details,loads,illustrations,taps});
}
if(capture){
 fs.writeFileSync(path.join(capture,'frames.json'),JSON.stringify(frames));
 fs.writeFileSync(path.join(capture,'meta.json'),JSON.stringify(meta));
}
