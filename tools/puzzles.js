#!/usr/bin/env node
// Run against the packaged JS, in both languages. Fixtures enter a scene at
// the previous story beat; every game-board action uses real pointer events.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const routes=require('./puzzle-route.js').routes;
const seaRoute=require('../books/01-house-of-tides/qa/sea6.js');
const root=path.join(__dirname,'..','dist');
const wrong={
  drift:['boat','east'],outer:['rope','k4'],inner:['rope','k7'],
  stone:['cell0','cell3','mark'],race:['turn','wait','turn','wait','wait'],
  maps:['spoon0','town1','spoon1','town0','pair','town2','same'],
  cipher:['n2','n3','south','north','pin','mouth'],verse:['phrase0','gap'],
  council:Array.from({length:6},(_,i)=>['rock'+i,'crew']).flat().concat('count'),
  wax:['copy','die','edge0'],date:['matrix','copy']
};
const paired=/^(boat|rope|spoon[01]|pair|rock[0-5]|phrase[0-2]|pin|copy)$/;
const visited=new Set(),j=JSON.stringify;
let wins=0,moves=0,loads=0,drags=0,slots=0,panels=0,hints=0,crossings=0;
function play(code,lang,dragging){
  const mem={};let auto='';
  const g=vm.createContext({
    persist(s){auto=s;return true;},readSlot(i){return mem[i]||'';},
    writeSlot(i,s){mem[i]=s;return true;}
  });
  code.runInContext(g);
  const cases=Object.keys(g.puzzleBoards).filter(k=>g.puzzleBoards[k].volume===g.book.volume);
  function paint(){
    const snapshot=j(g.S);
    g.paint();assert.equal(j(g.S),snapshot,'render changed save');
    assert(g.targets.length);
    let saves=0;
    for(const c of g.commands){
      if(c[0]==='save')saves++;
      if(c[0]==='restore')assert(--saves>=0);
      if(c[0]==='txt')assert(c[1]&&c[4]>=1&&c[8]>0,'empty caption');
      if(c[0]==='poly')assert(c[1].every(Number.isFinite));
      for(const field of c)if(typeof field==='number')assert(Number.isFinite(field));
    }
    assert.equal(saves,0);
    if(g.U.panel==='puzzle'){
      panels++;
      for(const t of g.targets){
        assert(t.x>=0&&t.y>=0&&t.x+t.w<=1500&&t.y+t.h<=1000);
        assert(t.w>=68&&t.h>=68,'small target '+t.id);
      }
    }
  }
  function point(id){
    const t=g.targets.find(v=>v.id===id);
    assert(t,'no '+id+' in '+g.targets.map(v=>v.id));
    const a=[t.x+t.w/2,t.y+t.h/2];
    assert.equal(g.at(...a),id,'overlap: '+id);return a;
  }
  function touch(type,p){g.event(type,1,p[0],p[1],g.T+45);}
  function tap(id){const p=point(id);touch('down',p);touch('up',p);paint();}
  function drag(from,to,cancel){
    const a=point(from),b=point(to);b[0]+=19;b[1]-=15;
    assert.equal(g.at(...b),to,'snap radius too small');
    touch('down',a);touch('move',b);paint();touch(cancel?'cancel':'up',b);paint();
    if(!cancel)drags++;
  }
  function actions(route,key){
    for(let i=0;i<route.length;i++){
      const n=route[i];
      if(dragging&&paired.test(n)&&key!=='date'){
        const t=route[++i],before=j(g.S);
        drag('pz:'+n,'pz:'+t,true);assert.equal(j(g.S),before,'cancelled move applied');
        drag('pz:'+n,'pz:'+t,false);
      }else tap('pz:'+n);
      moves++;
    }
  }
  function reload(key){
    const data=j(g.S);
    g.checkpoint();
    assert(g.boot(auto));g.play();paint();
    assert.equal(j(g.S),data);
    assert.equal(g.U.panel,'puzzle');assert.equal(g.U.puzzle,key);loads++;
  }
  // The Beta 6 tide trial now continues on the boat. Play the departure,
  // fog, observations, failed course and correction via the actual hotspots.
  function crossing(){
    assert(g.boot(''));g.S.lang=lang;g.S.guida=false;g.U.mode='play';g.enter('prova');
    function read(){while(g.U.talk)g.advance(true);paint();}
    const attempts=[];
    read();assert(g.resumeSpot('salpa')&&!g.resumeSpot('remo'));
    for(const [scene,id,item,answer] of seaRoute){
      if(scene==='v6baia')break;
      assert.equal(g.S.id,scene);
      const q=g.resumeSpot(id);assert(q,scene+'/'+id);
      const p=[q.mx,q.my];assert(!g.at(...p),id);
      if(item){assert(g.has(item));tap('bag');}
      if(item&&dragging){
        touch('down',point('item:'+item));touch('move',p);g.paint();
        assert(!g.targets.length&&g.hand.item===item);touch('up',p);
      }else{
        if(item)tap('item:'+item);
        touch('down',p);touch('up',p);
      }
      paint();
      if(g.U.choices?.source?.kind==='objects'){
        const chosen=g.U.choices.options.find(o=>o[0]===q.title);assert(chosen);
        tap('pick:'+chosen[1]);
      }
      for(let t=0;t<120&&(g.U.reach||g.U.walk);t++)g.tick(g.T+79);
      paint();assert(!g.U.panel&&!g.U.walk&&!g.U.reach);
      if(answer!==null){assert(g.U.choices);tap('pick:'+answer);}
      read();
      if(id==='salpa')assert.equal(g.S.room,'ponte');
      if(scene==='v6parete'&&id==='ordini'){
        assert(g.f('v6Fix')&&g.f('v6Drift'));attempts.push(g.f('v6Tried'));
        assert.equal(g.S.id,g.f('v6Tried')===1?'v6parete':'v6baia');
        const snap=g.save();assert(g.boot(snap));g.play();paint();
        assert.equal(j(g.S),snap);loads++;
      }
    }
    assert.equal(g.S.id,'v6baia');assert.deepEqual(attempts,[1,3]);
    assert(!g.S.puzzles?.drift);crossings++;
  }
  if(g.book.volume===1)crossing();
  function fixture(key,b){
    assert(g.boot(''));g.S.lang=lang;g.S.music=false;g.S.guida=false;
    if(g.S.mix)g.S.mix=[0,0,0,0];
    g.U.mode='play';g.enter(b.scene);g.U.talk=g.S.talk=null;
    if(b.volume===1){
      for(const flag of {drift:['p6acqua','p6costa','p6varo'],outer:['nodi'],inner:['esterno'],stone:['spessore']}[key])g.mark(flag);
      if(key==='drift'){
        // New departures use salpa. The chart board is still playable from
        // a Beta 5 save, which recreates the old remo hotspot and its cursor.
        assert(g.resumeSpot('salpa')&&!g.resumeSpot('remo'));
        const legacy=JSON.parse(g.save());
        legacy.puzzles={drift:{scene:'prova',spot:'remo',item:'',data:{},open:true,done:false}};
        assert(g.boot(j(legacy)));g.play();paint();
        assert.equal(g.U.puzzle,key);assert(g.resumeSpot('remo')&&!g.resumeSpot('salpa'));
        tap('back');assert(!g.U.panel);
      }
      if(key==='outer')g.give('corda');
      if(key==='inner')g.give('misura');
    }else{
      const c=g.episode(),before=c.steps.findIndex(a=>a.id===b.spot);
      assert(before>=0);
      c.steps.slice(0,before).forEach(a=>g.mark(a.flag));
      if(c.steps[before].need)g.give(c.steps[before].need);
    }
    const spot=g.resumeSpot(b.spot);
    assert(spot,b.scene+'/'+b.spot);g.U.selected=spot.need||'';
    const start=()=>{
      g.go(g.resumeSpot(b.spot));
      for(let t=0;t<120&&(g.U.reach||g.U.walk);t++)g.tick(g.T+79);
      paint();assert.equal(g.U.puzzle,key);assert.equal(g.U.panel,'puzzle');
    };
    start();return start;
  }
  for(const key of cases){
    try{
      visited.add(key);
      const b=g.puzzleBoards[key],start=fixture(key,b),flags=j(g.S.flags),bag=j(g.S.bag);
      const txts=g.commands.filter(c=>c[0]==='txt').map(c=>c[1]);
      assert(txts.includes(b.title[lang==='en'?1:0]));
      if(key==='maps'&&dragging){
        // The finger can end on B or off both towns while the *left spoon*
        // is exactly on A. The final placement must agree with the preview.
        for(const [a,b] of [[[471,448],[1018,448]],[[613,399],[1160,399]]]){
          actions(routes.maps.slice(0,4),key);
          assert.equal(g.at(...a),'pz:pair');
          assert.notEqual(g.at(...b),'pz:town2');
          touch('down',a);touch('move',b);paint();
          assert(g.commands.some(c=>c[0]==='oval'&&c[1]===877&&c[2]===399&&c[3]===21));
          touch('up',b);paint();
          assert.equal(g.openPuzzle().data.transfer,1);
          tap('pz:reset');
        }
      }
      actions(wrong[key],key);
      assert(!g.targets.some(t=>t.id==='pz:continue'),'accepted wrong answer');
      assert.equal(j(g.S.flags),flags);assert.equal(j(g.S.bag),bag);
      reload(key);
      const cache=j(g.openPuzzle().data);
      tap('back');assert(!g.U.panel);start();assert.equal(j(g.openPuzzle().data),cache);
      tap('pz:reset');assert.equal(j(g.openPuzzle().data),'{}');
      const route=routes[key];
      // Interrupt mid-gesture selection, preserving the pending source.
      if(route.length>1)tap('pz:'+route[0]);
      const state=j(g.openPuzzle().data);
      tap('pz:pause');assert.equal(g.U.panel,'menu');
      g.tick(g.T+200000);
      tap('book');
      for(const mode of ['adventure','classic','story']){
        assert.equal(g.S.assist,mode);
        const levels=mode==='story'?[3]:[1,2,3];
        for(const level of levels){
          tap('hint');
          assert.equal(g.U.hintLevel,level);
          const tip=g.puzzleAdvice(level);
          assert.equal(g.advice(level),tip);
          const lines=g.wrap(tip,57);
          assert(lines.length<=3);
          for(const t of lines)assert(g.commands.some(op=>op[0]==='txt'&&op[1]===t),'unpainted clue '+t);
          hints++;
        }
        tap('assist');
      }
      tap('back');
      assert.equal(g.U.panel,'menu');
      tap('saves');tap('save:1');
      if(g.U.panel==='checkSlot')tap('doSave');
      tap('back');tap('back');assert.equal(g.U.panel,'puzzle');
      assert.equal(j(g.openPuzzle().data),state);
      tap('pz:reset');tap('pz:pause');tap('saves');tap('load:1');tap('doLoad');
      assert.equal(g.U.panel,'puzzle');
      assert.equal(j(g.openPuzzle().data),state);slots++;
      if(dragging)tap('pz:reset');
      actions(!dragging&&route.length>1?route.slice(1):route,key);
      assert(g.targets.some(t=>t.id==='pz:continue'),'cannot confirm');
      reload(key);tap('pz:continue');
      assert(g.S.puzzles[key].done&&!g.S.puzzles[key].open);
      assert(!g.U.panel&&(g.U.talk||g.U.choices));
      assert(g.validStory(g.S));
      const malformed=JSON.parse(j(g.S));malformed.puzzles[key].data.unknown=12;
      assert(!g.validStory(malformed));
      wins++;
    }catch(error){console.error(g.book.id,key,lang,dragging?'drag':'tap',g.U.panel,g.openPuzzle());throw error;}
  }
}
for(const pkg of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const code=new vm.Script(fs.readFileSync(path.join(root,pkg,'Resources/gioco.js'),'utf8'));
  for(const lang of ['it','en'])for(const drag of [false,true])play(code,lang,drag);
}
assert.deepEqual([...visited].sort(),Object.keys(routes).sort());
assert.equal(wins,Object.keys(routes).length*4);
assert.equal(crossings,4);
console.log({boards:visited.size,wins,moves,drags,loads,slots,panels,hints,crossings});
