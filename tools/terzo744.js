#!/usr/bin/env node
// Run after "python tools/build.py 03-the-ninth-oath". The samples below
// come from the painted objects, independently of the interaction rectangles.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const res=path.resolve(__dirname,'../dist/NonoGiuramento.swiftpm/Resources');
const script=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
const pictures=new Set(fs.readdirSync(res).filter(k=>k.endsWith('744.webp')).map(k=>k.slice(0,-5)));
const sets={
  c00s0:'scriptorio744',c01s0:'lezioni744',c02s0:'protocollo744',
  c03s0:'reggenza744',c03s1:'westray744',c04s0:'sala',c05s0:'conti744',
  c06s0:'conti744',c07s0:'sala',c07s3:'camerata744',c08s0:'reggenza744',
  c09s0:'archivio',c10s0:'nicchia744',c11s0:'archivio',c12s0:'malattia744',
  c13s0:'mercato744',c13s1:'luogo6d',c13s3:'deposito744',c13s4:'dublino744',
  c14s0:'incendio744',c14s3:'chiusa744',c14s4:'libera744',c14s5:'porta74',
  c15s0:'vedetta744',c15s3:'lembo74',c15s4:'alba744',c15s5:'verbale744',
  c16s0:'rogo744',c17s0:'thing744',c18s0:'ricostruzione744',
  c18s1:'aperture744',c18s4:'irlandese744',c19s0:'pacco744'
};
const touch={
  c00x0:[250,692],c00s1:[1247,441],c00s2:[1217,442],c00s3:[1398,501],c00s4:[1329,424],
  c01s0:[822,254],c01s1:[1338,505],c01s3:[267,357],
  c02s0:[1185,453],c02s2:[1235,466],c02s3:[1394,512],
  c03s1:[1317,481],c03s3:[1010,182],c03s4:[1243,639],
  c04s0:[1257,549],c04s3:[1346,563],c04s4:[1206,534],c04s5:[1195,528],
  c05s2:[1325,468],c05s3:[1306,450],c05s4:[1150,452],
  c06s0:[1285,546],c06s1:[1089,474],c06s2:[1250,381],c06s3:[1386,422],
  c07s3:[1390,529],c07s4:[1297,421],c07s5:[953,342],
  c08s0:[1387,466],c08s2:[1411,446],c09s0:[1217,478],c09s1:[1375,493],
  c09s3:[784,437],c09s4:[720,464],c10s0:[168,721],c10s1:[151,268],c10s3:[733,737],
  c10s4:[1276,594],c10s5:[1273,463],c11s0:[749,439],c11s1:[758,457],c11s2:[1252,507],
  c12s0:[1352,463],c12s2:[1377,472],c12s4:[1118,424],
  c13s0:[1160,456],c13s3:[1287,549],c13s4:[[1020,603],[1310,434]],
  c14s1:[565,555],c14s2:[556,546],c14s3:[[135,433],[212,609],[282,793]],
  c14s4:[[1149,453],[1407,455]],c15s1:[328,444],c15s4:[[1005,347],[1045,727]],c15s5:[1385,506],
  c16s0:[1325,502],c16s1:[1101,524],c16s2:[960,489],c16s3:[1295,500],
  c17s0:[1355,423],c17s2:[1360,418],c17s4:[1337,429],c18s0:[211,548],
  c18s1:[[423,338],[1091,352]],c18s3:[107,620],c18s4:[1269,364],
  c19s2:[1217,397],c19s3:[1083,443],c19s4:[1425,363]
};
const visits={
  c02s0:{2:'nord744',4:'dispensa744',7:'chiusa744'},c09s4:{0:'sbarco744',1:'crocevia744',3:'crinale744',4:'calcare744'},
  c10s0:{5:'nicchia744'},c13s0:{0:'dublino744',1:'mercato744',2:'luogo6d',3:'deposito744',4:'retro744',5:'cambista744'},
  c14s3:{7:'chiusa744'},c14s4:{7:'libera744'},c14s5:{7:'porta74'},
  c15s3:{0:'vedetta744',1:'incendio744',4:'lembo74'},c16s0:{6:'rogo744'},c18s1:{1:'ricostruzione744'}
};
const stats={actions:0,samples:0,walks:0,loads:0,visits:0,dialogues:0};
for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true}),drawn=new Set();
  script.runInContext(g);
  function paint(){
    g.paint();
    for(const c of g.commands)if(c[0]==='img')drawn.add(c[1]);
  }
  function frame(name){
    paint();
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===name&&c[4]===1500&&c[5]===1000),'background '+name);
  }
  function tap(x,y){
    g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+63);
  }
  function button(id){
    paint();
    const t=g.targets.find(q=>q.id===id);assert(t,id);
    tap(t.x+t.w/2,t.y+t.h/2);
  }
  function talk(id){
    while((g.U.talk||g.S.leaf801)&&g.S.id===id){
      if(g.S.leaf801){require('./solve801.js').unit(g);continue;}
      const d=g.U.talk;paint();stats.dialogues++;
      const line=d.lines[d.index][1];
      assert(!g.tr(line).includes('~'),line);
      g.advance(false);
    }
  }
  function restore(){
    const at=[g.S.id,g.S.x,g.S.y];assert(g.boot(g.save()),at+' '+g.loadIssue);g.play();g.tick(120);stats.loads++;
    assert.deepEqual([g.S.id,g.S.x,g.S.y],at);
  }
  function walk(id){
    button(id);
    for(let n=0;n<200&&(g.U.walk||g.U.reach);n++)g.tick(g.T+80);
    assert(!g.U.walk&&!g.U.reach,id);
    if(g.U.finding8)button('w8:done');
    paint();
  }
  function visit(to){
    paint();
    const r=g.world8.current(),route=g.world8.route(r,to,false);
    assert(route,g.S.id+' no route '+r.d.at+' to '+to);
    for(const j of route.slice(1)){
      walk('w8:go:'+j);assert.equal(g.world8.current().d.at,j);
    }
  }
  function atlas(rooms){
    if(g.book.beta===8){
      const same=()=>JSON.stringify([g.S.id,g.S.flags,g.S.bag]),before=same();
      const home=g.world8.current().home;
      for(const [index,name] of Object.entries(rooms)){
        const j=Number(index);
        visit(j);
        // At the active site the chart stays on the archive lectern
        // and the new openings have already replaced the intact wall.
        const active={c09s4:'archivio',c18s1:'aperture744'}[g.currentStep().flag];
        frame(j===home&&active?active:name);
        assert.equal(g.world8.current().d.at,j);
        assert(!g.S.explore6.active&&g.U.panel!=='explore6');
        stats.visits++;
      }
      visit(home);assert.equal(same(),before);return;
    }
    const same=()=>JSON.stringify([g.S.id,g.S.flags,g.S.bag,g.S.x,g.S.y]),before=same();
    assert(g.exploreOpen6());
    const a=g.walkingAtlas6.area(),d=g.S.explore6.paths[a.id];
    // Isolate every painting, including alternate states of the same doorway.
    // tools/explore6.js independently walks legal paths to the same sites.
    for(const [index,name] of Object.entries(rooms)){
      d.at=Number(index);if(!d.visited.includes(d.at))d.visited.push(d.at);d.x=588;d.map=false;
      frame(name);assert(g.targets.some(q=>q.id==='x6find'));
      const h=g.commands.find(q=>q[0]==='oval'&&q[5]==='#030d17a6');
      assert.equal(!!h,g.S.id!=='c09',name+' reconstruction');
      stats.visits++;
    }
    g.exploreTap6('x6exit');assert.equal(same(),before);
  }
  for(const id of g.buildList){
    g.boot('');g.S.lang=lang;g.play();g.S.guida=false;g.enter(id);g.tick(0);g.tick(240);talk(id);
    for(const a of g.episode().steps){
      const key=a.flag;assert.equal(g.currentStep().flag,key);
      if(g.book.beta===8){
        paint();
        if(key==='c15s3'){
          // The rescue route must be walked before reaching the gate.
          for(const j of [0,1,4,5]){
            visit(j);
            if(visits[key][j]){frame(visits[key][j]);stats.visits++;}
          }
          walk('w8:see:5');
          assert(g.world8.extra().six&&!g.f(key));
        }
        const r=g.world8.current();
        if(r?.away)visit(r.home);
      }
      if(sets[key]){restore();frame(g.book.beta===8&&key==='c15s3'?'nord744':sets[key]);}
      if(visits[key]&&!(g.book.beta===8&&key==='c15s3'))atlas(visits[key]);
      if(a.pair){g.combine(...a.pair);talk(id);assert(g.f(key));stats.actions++;continue;}
      g.tick(g.T+427);paint();
      const p=g.places(),q=p.find(z=>z.id===a.id);assert(q,key);
      const party=p.filter(o=>o.actor).concat({mx:g.S.x,foot:g.S.y,ht:g.actorHeight(g.heroId(),g.S.y)});
      for(const actor of party){
        assert(g.navigationMesh().areas.some(r=>g.inside(r,actor.mx,actor.foot)),key+' contact '+actor.mx+','+actor.foot);
        if(q.entry)assert(Math.abs(q.mx-actor.mx)>75||q.my<actor.foot-actor.ht||q.my>actor.foot+15,key+' covered by '+actor.mx);
      }
      const spot=touch[key]||[q.mx,q.my],samples=Array.isArray(spot[0])?spot:[spot];
      for(const pt of samples){
        assert(g.hits(...pt).some(t=>t.id===q.id),key+' off the painting '+pt);
        assert(!g.at(...pt),key+' behind control '+pt);stats.samples++;
      }
      if(a.need)assert(g.has(a.need),key);
      g.U.selected=a.need||'';tap(...samples[lang==='it'?0:samples.length-1]);
      if(g.U.choices?.source?.kind==='objects')g.decision(g.U.choices.options.findIndex(o=>o[0]===q.title));
      assert(g.U.walk,key+' missing path');stats.walks++;
      for(let n=0;n<200&&(g.U.walk||g.U.reach);n++)g.tick(g.T+80);
      paint();
      require('./puzzle-route.js')(g,button);
      require('./solve801.js').unit(g);
      if(g.U.choices)g.decision(a.right);
      assert(g.f(key),key);stats.actions++;talk(id);
      if(g.S.id!==id)break;
    }
  }
  assert.deepEqual([...pictures].filter(k=>!drawn.has(k)),[],'unused III artwork');
}
assert.equal(stats.actions,228);
console.log('PASS III • IT + EN',pictures.size,'new assets',stats);
