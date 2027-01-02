#!/usr/bin/env node
// Run with node tools/art801.js [dist]. Use the same chapter checkpoints
// as the review player. Plate probes below also cover cropped film frames.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
let tested=0;
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const res=path.join(root,name,'Resources');
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(res,'gioco.js'),'utf8'),g);
  const v=g.book.volume;
  if(v===1)continue;
  const hasImage=n=>g.commands.some(c=>c[0]==='img'&&c[1]===n);
  const noExits=()=>assert(!g.targets.some(t=>/^w8:go:/.test(t.id)),g.S.id+' road sign');
  function start(c){
    const id='c'+String(c).padStart(2,'0');
    g.boot('');g.play();assert(g.boot(JSON.stringify(g.reviewStart73(id))),id);g.play();
    while(g.U.talk)g.advance(true);
    g.tick(g.T+1100);g.paint();assert.equal(g.S.id,id);
  }
  function tap(id){
    const p=g.targets.find(p=>p.id===id);assert(p,id);
    g.click(id,p.x+p.w/2,p.y+p.h/2);
    for(let i=0;i<200&&(g.U.walk||g.U.reach);i++)g.tick(g.T+72);
    g.paint();
    if(g.U.finding8)tap('w8:done');
  }
  function home(){
    const r=g.world8.current();
    if(r?.away)for(const to of g.world8.route(r,r.home,false).slice(1))tap('w8:go:'+to);
  }
  function action(){
    home();
    const step=g.currentStep();g.performStep(step,step.need||'');
    while(g.U.talk)g.advance(true);
    g.tick(g.T+400);g.paint();
  }
  const glyphs=[],variants=[];
  const old=g.marks801.glyph;
  g.marks801.glyph=function(...args){glyphs.push(args[0]);variants.push(args[6]||'');return old(...args);};
  function plate(k){
    g.commands=[];glyphs.length=variants.length=0;g.scenePic(k);
    let depth=0;
    for(const cmd of g.commands){
      if(cmd[0]==='img')assert(fs.existsSync(path.join(res,cmd[1]+'.webp')),cmd[1]);
      if(cmd[0]==='save')depth++;
      if(cmd[0]==='restore')depth--;
      assert(depth>=0);
    }
    assert.equal(depth,0);
  }
  if(v===2||v===3){
    start(19);plate(v===2?'carta744':'oriente744');
    assert.deepEqual(glyphs,[1,2,3,4,5,6,7,8,9,'slant'],'Nine Marks and eastern relative');
  }
  if(v===2){
    start(2);plate('stanza');assert(hasImage('cappella801')&&!hasImage('stanza'));
    start(3);plate('stanza');assert(hasImage('stanza')&&!hasImage('cappella801'));
    const knife=['lama','eco','attese','inventario'],hearth=['braci','ciotola','racconti','scavo'];
    const art=n=>fs.readFileSync(path.join(res,n+'745.webp'));
    for(const n of knife)for(const m of hearth)assert(!art(n).equals(art(m)),n+' repeats '+m);
    start(14);noExits();
    start(12);plate('appunti744');
    assert(g.commands.some(c=>c[0]==='txt'&&c[1]==='Caithness'));
    assert.equal(g.commands.filter(c=>c[0]==='txt').length,4);
  }
  if(v===3){
    start(17);noExits();start(18);
    assert.match(g.expeditions6.areas[0].sites[1][0],/New dormitory/);
    for(const i of [2,4]){
      const tab=g.targets.find(t=>t.id==='w8:go:'+i);
      assert(tab&&tab.x+tab.w>=1499,'North gate and pantry use edge tabs');
    }
    start(2);
    // Inspect the output of the Echo and the water test, including the loupe.
    for(const key of ['c02s2','c02s4']){
      const q=g.trialsByStep6[key].pages[0];g.commands=[];
      if(key==='c02s2')q.art();else q.draw({seen:true,focus:1},()=>{});
      const stone=g.commands.filter(c=>c[0]==='img'&&c[1]==='incisioni744');
      assert(stone.length&&stone.every(c=>Math.abs(c[4]/c[5]-c[8]/c[9])<.01),key+' stretched');
    }
    for(const [ch,key,x,y] of [[2,'solchi',965,307],[6,'lettere',1017,363],
      [8,'custodia',1110,404],[9,'direzioni',583,329],[16,'fili',836,397]]){
      start(ch);home();
      if(ch===6){
        assert(hasImage('conti744')&&!hasImage('stanza'),'Accounts room');
        assert.equal(g.expeditions6.areas[0].room(6,6),'conti744','Map thumbnail');
      }
      if(ch===16){action();action();}
      const state=JSON.stringify([g.S.flags,g.S.bag,g.S.id]);
      for(let j=25;j<185&&g.U.panel!=='desk801';j+=15){
        for(let i=25;i<284;i+=15){
          if(!g.hits(i+x,j+y).length&&!g.at(i+x,j+y)){
            g.inspect(i+x,j+y);break;
          }
        }
      }
      assert.equal(g.U.panel,'desk801',ch+' table');
      g.paint();assert(hasImage(key+'744'));noExits();
      tap('desk801:back');assert(!g.U.panel);
      assert.equal(JSON.stringify([g.S.flags,g.S.bag,g.S.id]),state);
    }
  }
  if(v===4){
    start(0);
    for(const key of ['echi_0','echi_1','inizio_2','inizio_3','svolte_0','svolte_3',
       'mani_0','mani_1','mani_2','prove_0','prove_3','studio_3','viaggio_3','scena6_2']){
      const id=key==='scena6_2'?key:key+'_744';
      plate(id);
      // The sky belongs to the source plate. No rectangles copied from
      // elsewhere in the image may be painted back over the skyline.
      assert(hasImage(id)&&!g.commands.some(c=>c[0]==='img'&&c[1]===id&&c.length===10),id);
    }
    plate('carte_2_744');
    assert.deepEqual(glyphs,[1,3,4,6,7,1,3,4,6,7]);
    assert.deepEqual(variants,['','','','','','','added','','east','turned']);
    plate('mercanti_3_744');assert(hasImage('tools'));
    for(const key of ['inizio_0','studio_1','carte_1','carte_3']){
      plate(key+'_744');assert(hasImage('tools'),key);
    }
    start(8);assert.match(g.storyData[8].steps[2].label,/Lin Wei/);
    g.commands=[];g.icon('itemc08s2',350,510,200);assert(hasImage('oggetti_0_744'));
    const ticks=g.commands.filter(c=>c[0]==='poly'&&c[3]==='#201106').map(c=>c[1][0]);
    assert.equal(ticks.length,7);assert(ticks[3]-ticks[2]>ticks[4]-ticks[3]);
  }
  if(v===5){
    start(14);noExits();start(10);assert.match(g.world8.current().a.sites[0][0],/Cliff path/);
  }
  if(v>=6){
    const p=g.stagePlan801;
    const shots=v===6?['quote','stanza','alba','cucina','offerte','wick','rimessa']:
      ['corrieri','pietruzze','sigillaio','fumo','mugnaio'];
    for(const key of shots){
      assert(p.scales[key]>=1.5,key+' camera scale');
      assert(p.cast[key][0]>=110&&p.cast[key][0]<=1390,key+' actor position');
    }
    if(v===6){
      const names=new Set();
      for(const ch of [2,5,8]){start(ch);names.add(g.world8.current().a.sites[4][0]);}
      assert.equal(names.size,3);
      start(3);action();assert(g.fixedShot744());assert(hasImage('ferito744'));noExits();
      action();assert(g.fixedShot744());
      assert(g.hits(893,749).some(q=>q.id==='aila'),'cloth belongs at Aila’s hands');
      assert(!g.places().some(q=>q.actor));noExits();
      start(15);action();assert(hasImage('isole744'));noExits();
    }else{
      start(3);action();assert(hasImage('bordo744'));noExits();
      for(const key of ['merluzzo','bordo','peso']){
        plate(key+'744');assert.deepEqual(glyphs,[5,5],key);
      }
    }
  }
  console.log('PASS',v,'scene art, wayfinding and continuity');
  tested++;
}
assert.equal(tested,6);
