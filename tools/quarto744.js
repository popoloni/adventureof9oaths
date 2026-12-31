#!/usr/bin/env node
// Run after "python tools/build.py 04-the-map-beyond-the-sea". The reference
// positions are sampled on the artwork, separately from the active areas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js').trials;
const root=path.resolve(__dirname,'../dist/MappaOltreIlMare.swiftpm/Resources');
const code=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
const assets=new Set(fs.readdirSync(root));
const paintings=[
 'inizio_0 lin74 addio74 inizio_0 inizio_0','inizio_1','inizio_2',
 'inizio_3 inizio_3 inizio_3 svolte_0 svolte_0','mercanti_1','mercanti_2',
 'mercanti_3','studio_0','studio_1','studio_2','svolte_1 mani_3 svolte_1 svolte_1 studio_3 studio_3',
 'ritorno_0 ritorno_1 ritorno_1 ritorno_1 ritorno_1','ritorno_2',
 'lotta_0 lotta_0 lotta_1 passi_2 lotta_2 lotta_3','ritorno_3','prove_0',
 'prove_1','adunanza_0','prove_3 prove_3 prove_3 prove_3 prove_3 viaggio_1',
 'adunanza_1 adunanza_1 adunanza_1 adunanza_2 thing_3 thing_3'
];
const marks={
 c00s0:[154,545],c00s1:[906,869],c00s2:[1224,879],c00s3:[1220,517],
 c01s0:[174,578],c01s1:[458,593],c01s4:[1124,175],
 c02s0:[203,299],c02s1:[213,519],c02s3:[1278,455],
 c03s0:[412,332],c03s2:[1314,361],c03s3:[1006,678],c03s4:[301,408],
 c04s1:[864,582],c04s2:[1425,578],
 c05s0:[435,661],c05s1:[821,665],c05s2:[1398,568],c05s3:[779,611],
 c06s0:[199,513],c06s1:[756,625],c06s2:[1117,664],
 c07s1:[1213,195],c07s3:[603,547],c07s4:[1245,418],c07s5:[755,550],
 c08s0:[175,558],c08s1:[1375,406],c08s2:[359,567],c08s3:[1190,483],
 c09s0:[1097,507],c09s1:[1316,518],c09s2:[1250,525],
 c10s1:[905,566],c10s5:[1259,507],c11s0:[1160,533],c11s1:[1356,534],
 c12s0:[1035,516],c12s1:[1201,515],
 c13s0:[1265,542],c13s1:[1368,501],c13s3:[905,241],c13s4:[1366,608],
 c14s1:[150,564],c14s3:[1340,373],c14s4:[314,559],
 c15s0:[1435,556],c15s1:[1134,388],c15s3:[1325,334],
 c16s0:[256,520],c16s1:[219,513],c16s2:[226,509],c16s5:[1225,549],
 c17s0:[141,494],c17s2:[1214,402],c17s3:[1419,505],c17s5:[1426,504],
 c18s0:[154,504],c18s1:[352,496],c19s2:[339,301],c19s3:[1348,409],c19s5:[211,446]
};
const detail=new Set(['c00s1','c00s2','c10s1','c13s3']);
const talk={
 c01s4:'viaggio_0',c02s0:'echi_0',c02s1:'echi_1',c04s3:'passi_3',c05s4_1:'viaggio_3',
 c06s1:'carte_2',c06s2:'carte_0',c07s1:'echi_2',c08s3:'carte_1',c09s0:'echi_3',
 c13s3:'passi_2',c14s3:'ritorno_3',c15s1:'carte_3',c17s3:'mani_2',c18s5_3:'viaggio_2',c19s5:'thing_2'
};
function id(k){return /74$|^luogo6/.test(k)?k:k+'_744';}
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});code.runInContext(g);
 const frames={},seen=new Set();let resumes=0,steps=0,touches=0,beats=0;
 function image(tag,src){
   g.tick(g.T+410);
   g.paint();
   if(process.env.QUARTO_CAPTURE&&lang==='it')frames[tag]=g.commands;
   if(src)assert(g.commands.some(a=>a[0]==='img'&&a[1]===id(src)),tag+' missing '+src);
   for(const a of g.commands){
     if(a[0]==='img'){
       assert(assets.has(a[1]+'.webp'),tag+' missing file '+a[1]);
       seen.add(a[1]);
     }else if(a[0]==='txt')assert(a[1]&&!a[1].includes('~'),tag+' untranslated '+a[1]);
   }
 }
 function resume(){
   const raw=g.save(),before=JSON.stringify([g.S.id,g.S.bag,g.S.flags,g.U.talk?.index,g.U.panel]);
   assert(g.boot(raw),g.loadIssue);g.play();resumes++;
   assert.equal(JSON.stringify([g.S.id,g.S.bag,g.S.flags,g.U.talk?.index,g.U.panel]),before);
 }
 function speak(c,key){
   while(g.U.talk&&g.S.id===c){
     const n=g.U.talk.index,tag=key+(n?'_'+n:'');
     image(tag,talk[tag]);beats++;
     if(talk[tag]){resume();image(tag,talk[tag]);}
     g.advance(false);
   }
 }
 function button(k){
   g.paint();const t=g.targets.find(q=>q.id===k);assert(t,k);
   const x=t.x+t.w/2,y=t.y+t.h/2;assert.equal(g.at(x,y),k);
   for(const event of ['down','up'])g.event(event,1,x,y,g.T+44);
 }
 g.boot('');g.S.lang=lang;g.play();
 for(const [ch,c] of g.storyData.entries()){
   assert.equal(g.S.id,c.id);speak(c.id,c.id);
   for(const [i,s] of c.steps.entries()){
     assert(g.available(s),s.flag);
     const views=paintings[ch].split(' '),src=views[i]||views[0],tag='step-'+s.flag;
     g.tick(g.T+530);image(tag,src);resume();image(tag,src);
     const spots=g.places(),people=spots.filter(p=>p.actor);
     if(ch===0&&!detail.has(s.flag)){
       const desk=i>=3,yue=g.commands.find(a=>a[0]==='img'&&a[1]==='actroles4');
       assert(yue&&yue[5]>=(desk?485:460)&&yue[5]<535,s.flag+' Yue scale');
       assert(g.hits(desk?117:434,780).some(q=>q.id==='c00x0'),s.flag+' bowl under brush');
       if(!desk)assert(!people.length,'Shen has not arrived');
       else{
         const shen=people.find(q=>q.actor==='shen');
         assert(shen&&shen.ht>=600&&shen.foot-shen.ht>232,'Shen scale or guide overlap');
         assert(yue[5]<shen.ht*.87&&g.S.x-shen.mx>=320,'Yue and Shen separation');
         assert(g.hits(572,535).some(q=>q.actor==='shen'),'Shen robe');
         if(s.flag==='c00s4')assert.equal(g.faceSpeaker(people),-1,'Face Shen after writing');
       }
     }
     if(!detail.has(s.flag)){
       const party=people.concat([{mx:g.S.x,foot:g.S.y}]);
       for(const [k,q] of party.entries()){
         assert(g.navigationMesh().areas.some(a=>g.inside(a,q.mx,q.foot)),s.flag+' feet '+[q.mx,q.foot]);
         for(const other of party.slice(k+1))
           assert(Math.abs(q.mx-other.mx)>=148,s.flag+' overlapping actors '+[q.mx,other.mx]);
       }
     }
     if(s.pair)g.combine(...s.pair);
     else{
       const p=spots.find(q=>q.id===s.id);assert(p,s.flag);
       assert.equal(!!p.overlay72,detail.has(s.flag),s.flag+' unexpected close-up');
       const xy=marks[s.flag]||[p.mx,p.my];
       assert(!g.at(...xy),s.flag+' covered by '+g.at(...xy));
       assert(g.hits(...xy).some(q=>q.id===s.id),s.flag+' touch '+xy);touches++;
       if(marks[s.flag]&&!detail.has(s.flag)){
         for(const person of people)assert(!g.inside(person,...xy),s.flag+' covered by '+person.actor);
         assert(Math.abs(xy[0]-g.S.x)>=86||xy[1]<=g.S.y-g.actorHeight(g.heroId(),g.S.y),s.flag+' covered by hero');
       }
       if(s.need)assert(g.has(s.need),s.flag);
       g.U.selected=s.need||'';g.go(p);
       for(let n=0;n<200&&(g.U.walk||g.U.reach);n++)g.tick(g.T+82);
       if(g.U.panel==='trial6'){
         let n=0;
         for(const b of route['4/'+s.flag].split(' ')){
           image('board-'+s.flag+'-'+n);if(n===1)resume();
           button('t6:'+b);n++;
         }
       }
       if(g.U.panel==='puzzle'){
         let n=0;
         require('./puzzle-route.js')(g,b=>{
           image('maps-'+n++,'carte_1');
           assert(g.commands.some(c=>c[0]==='img'&&c[1]==='oggetti_0_744'),'missing painted spoons');
           button(b);
         });
       }
       if(g.U.choices)g.decision(s.right);
     }
     assert(g.f(s.flag),s.flag);steps++;speak(c.id,s.flag);
   }
 }
 assert(g.S.won);
 const paths=[[3,[3,6,7,8]],[7,[5]],[8,[4,5]],[9,[4,5]],[12,[1,4,7]],[13,[6,8]],[15,[5]],[17,[5]],[19,[4,1,2,1,4,5]]];
 for(const [ch,path] of paths){
   g.boot('');g.S.lang=lang;g.play();g.enter(g.storyData[ch].id);g.advance(true);
   assert(g.exploreOpen6());const area=g.walkingAtlas6.area();
   for(const i of [g.S.explore6.paths[area.id].at,...path]){
     const d=g.S.explore6.paths[area.id];
     if(i!==d.at)g.exploreTap6('x6to:'+i);
     assert.equal(d.at,i,'c'+ch+' site '+i);resume();
     const room=area.room(i,ch);image('site-'+ch+'-'+i,room.replace(/_744$/,''));
     const lane=g.expeditions6.views[room],shoe=g.commands.find(op=>op[0]==='oval'&&op[5]==='#030d17a6');
     assert(shoe&&shoe[1]>=lane[0]&&shoe[1]<=lane[1]&&shoe[2]+2===lane[2],room);
   }
   g.exploreTap6('x6exit');
 }
 assert.equal([...seen].filter(k=>/_744$/.test(k)).length,60,'unused or missing plate');
 if(process.env.QUARTO_CAPTURE&&lang==='it')fs.writeFileSync(process.env.QUARTO_CAPTURE,JSON.stringify(frames));
 console.log('IV 7.4.4 '+lang,{steps,touches,beats,resumes,paintings:[...seen].filter(k=>/_744$/.test(k)).length});
}
