#!/usr/bin/env node
// node tools/prologo741.js <extracted directory>
// Only the Roman prologue. Exercise the shared offline engine from title
// through the first line at sea using touch events and genuine autosaves.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const dist=process.argv[2];
assert(dist,'Supply the directory containing the extracted Volume II game');
const res=path.join(dist,'UltimoRomano.swiftpm','Resources');
const source=fs.readFileSync(path.join(res,'gioco.js'),'utf8');
const html=fs.readFileSync(path.join(dist,'02_UltimoRomano.html'),'utf8');
assert(html.includes(source.trim()),'offline HTML and Swift must contain the same game');
for(const name of [...'abcdefghi'].map(k=>'vallo741'+k).concat('world0','varco_i745','lampada_i745','nodo_i745','cortina_i745')){
  const image=fs.readFileSync(path.join(res,name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
  assert(html.includes('"'+name+'":"'+image.toString('base64')+'"'),'missing or different HTML image '+name);
}
const game=new vm.Script(source,{filename:'gioco.js'});
const lamp='itemc00s1',rope='itemc00s4';
function play(lang,guided){
  let auto='',loads=0,taps=0;
  const g=vm.createContext({persist(s){auto=s;return true;}});
  game.runInContext(g);
  assert.equal(g.book.volume,2);
  assert.equal(g.book.revision,'7.4.5');
  const steps=g.storyData[0].steps;
  function tap(x,y){
    g.event('down',1,x,y,g.T+1);g.event('up',1,x,y,g.T+45);
    g.frame(g.T+20);taps++;
  }
  function button(id){
    const p=g.targets.find(t=>t.id===id);
    assert(p,'missing control '+id+' among '+g.targets.map(t=>t.id));
    tap(p.x+p.w/2,p.y+p.h/2);
  }
  function restore(){
    const before=auto;
    assert(before&&g.boot(before),'invalid autosave');
    g.frame(0);button('play');
    assert.equal(g.S.lang,lang);assert.equal(g.S.guida,guided);
    assert.equal(auto,before,'reloading should not replay an action');
    loads++;
  }
  function touch(id,shot=''){
    const p=g.places().find(q=>q.id===id);
    assert(p,'missing hotspot '+id);
    assert(!g.at(p.mx,p.my),'control covers '+id);
    tap(p.mx,p.my);
    for(let i=0;g.U.walk;i++){
      assert(i<100,'walk stalled at '+id);g.frame(g.T+80);
    }
    assert.equal(g.U.reach?.obj.id,id,'touch failed at '+id);
    assert.equal(g.activeShot(),shot,'unexpected animation at '+id);
    g.frame(g.U.reach.at);
    assert(!g.U.reach,'reach stalled at '+id);
  }
  function select(key){
    assert(g.has(key));button('bag');button('item:'+key);
    assert.equal(g.U.selected,key);
  }
  function pictures(expected,where){
    // Include the backing room when the stone close-up is superimposed.
    // Exact order detects later scenes leaking into the current frame.
    const visible=[];
    for(const c of g.commands){
      if(c[0]!=='img'||!/^(world0|vallo741[a-i]|[a-z]+_i745)$/.test(c[1]))continue;
      assert(c[4]>0&&c[5]>0,'empty illustration '+c[1]);
      if(!visible.includes(c[1]))visible.push(c[1]);
    }
    assert.deepEqual(visible,expected==='lampada_i745'?['vallo741b',expected]:expected.endsWith('_i745')?[expected]:Array.from(expected,k=>k==='0'?'world0':'vallo741'+k),where);
    if(['i','b','bf','d','lampada_i745'].includes(expected)){
      // Each carving has a local origin, scale and rotation. Count origins,
      // not strokes: the eighth mark has two strokes, each with a shadow.
      const positions=[],cmd=g.commands;
      for(let i=0;i<cmd.length;i++){
        if(cmd[i][0]==='move'&&cmd[i+1]?.[0]==='scale'&&Math.abs(cmd[i+1][1])===1&&
           cmd[i+2]?.[0]==='turn'&&cmd[i+5]?.[0]==='poly')positions.push(cmd[i][1]);
      }
      assert.equal(positions.length,9,where+' missing or repeated carving');
      assert.equal(new Set(positions).size,9,where+' overlapping carvings');
    }
  }
  const words=()=>g.commands.filter(c=>c[0]==='txt').map(c=>c[1]).join(' ').replace(/\s+/g,' ');
  function staging(office){
    const dec=g.places().find(p=>p.actor==='decimus');
    const ht=g.actorHeight('lucio',g.S.y);
    for(const [x,y] of [[g.S.x,g.S.y],[dec.mx,dec.foot]]){
      assert(g.navigationMesh().areas.some(a=>g.inside(a,x,y)),'actor outside walkable floor');
      assert(g.commands.some(c=>c[0]==='move'&&c[1]===x&&c[2]===y),'painted position differs from feet');
    }
    if(office){
      assert(g.S.x>=875&&dec.mx-g.S.x>=350,'both figures must be to the right of the table');
      assert(ht>=580&&dec.ht>=580,'command room scale');
      assert(g.S.facing<0&&dec.direction<0,'both should face the pay chest');
      assert(g.hits(213,593).some(q=>q.id==='c00s0'));
      assert(g.hits(489,650).some(q=>q.id==='c00x0'));
    }else{
      assert(g.S.y>=897&&Math.abs(g.S.y-dec.foot)<=16,'Lucius and Decimus must be on the near side');
      assert(Math.abs(ht-dec.ht)<14&&ht>=470,'Lucius must match Decimus at the beam');
      assert(g.S.x<610&&dec.mx>1050,'keep the middle of the beam clear');
    }
  }
  function speech(flag,plates){
    const count=g.U.talk?.lines.length;
    assert(count,'missing dialogue '+flag);
    assert.equal(count,plates.length,'unexpected line count '+flag);
    for(let j=0;j<count;j++){
      const where=(flag||'intro')+' line '+(j+1);
      const d=g.U.talk,line=d.lines[j][1];
      if(lang==='en')assert(g.translations.en[line],'missing English '+where);
      const text=g.tr(line);
      if(flag==='c00s0'&&j===1)assert.match(text,lang==='it'?/neanche una moneta/i:/not a single coin/i);
      if(flag==='c00s2'&&!j)assert.match(text,lang==='it'?/nove segni/i:/nine .*marks/i);
      const log=JSON.stringify(g.S.log);
      for(const loaded of [false,true]){
        if(loaded)restore();
        assert.equal(g.S.id,'c00');assert.equal(g.U.talk.step74,flag,where);
        assert.equal(g.U.talk.index,j,where);
        assert.equal(JSON.stringify(g.S.log),log,'duplicated log at '+where);
        pictures(plates[j],where);
        if(!flag&&plates[j]==='a')staging(true);
        if(plates[j]==='c')staging(false);
        assert(words().includes(text),where+' missing caption '+text);
      }
      button('next');
    }
  }
  function room(step,art){
    assert.equal(g.S.id,'c00');
    assert(!g.U.talk&&!g.U.choices&&!g.U.panel);
    assert.equal(g.task()[0],steps[step].flag);
    pictures(art,'before '+steps[step].flag);
    const active=g.places().filter(p=>p.entry).map(p=>p.id);
    const expected=[['c00s0','c00x0'],['c00s1','c00s2'],['c00s2'],[],['c00s4','c00s5'],['c00s5']];
    assert.deepEqual([...active].sort(),expected[step],'wrong room objects before '+steps[step].flag);
  }
  assert(g.boot(''));g.frame(0);button(lang);
  if(!guided)button('guide');
  button('play');
  speech(undefined,['a']);
  staging(true);
  room(0,'a');touch('c00x0');speech('c00x0',['a','a']);
  room(0,'a');touch('c00s0');speech('c00s0',['e','e','e','varco_i745']);
  room(1,'i');touch('c00s1');assert(g.has(lamp));speech('c00s1',['b','b']);
  room(2,'b');select(lamp);touch('c00s2','lamp');assert(!g.has(lamp));
  speech('c00s2',['lampada_i745','bf','bf']);
  const q=steps[3];
  for(const answer of [1-q.right,q.right]){
    room(3,'b');touch('decimus');
    assert.equal(g.U.choices?.title,q.question);restore();
    assert.equal(g.U.choices?.options[answer][0],q.options[answer]);
    button('pick:'+answer);
    if(answer!==q.right){
      assert(!g.f(q.flag)&&!g.has(rope));
      speech(undefined,['b']);
    }
  }
  speech('c00s3',['d','h','h','h']);
  room(4,'c');assert(!g.has(rope));staging(false);restore();staging(false);
  touch('c00s5');assert(!g.f('c00s5')&&!g.has(rope));room(4,'c');
  touch('c00s4');assert(g.has(rope)&&!g.f('c00s5'));
  assert.notEqual(g.sceneCue(),'line','Decimus must wait for the beam');
  speech('c00s4',['c']);
  room(5,'c');restore();room(5,'c');staging(false);
  assert(g.has(rope)&&!g.U.selected);
  if(guided){
    assert(!words().includes(g.tr('Apri la borsa in basso a sinistra.')),'stale inventory tutorial');
    assert(words().includes(g.tr(steps[5].goal)),'missing beam instruction');
  }else select(rope);
  touch('c00s5','line');assert(g.f('c00s5')&&!g.has(rope));
  speech('c00s5',['g','nodo_i745','nodo_i745','nodo_i745','g','g','d','h','cortina_i745']);
  assert.equal(g.S.id,'c01');assert.equal(g.heroId(),'einar');
  assert.equal(g.U.talk.index,0);assert(!g.has(rope));
  console.log('PASS prologue',lang,guided?'guided tap':'manual rope',{loads,taps});
  return JSON.stringify(g.S.log);
}
for(const lang of ['it','en'])assert.equal(play(lang,true),play(lang,false),'different logs for '+lang);
