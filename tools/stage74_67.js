#!/usr/bin/env node
// Run with dist or a directory containing the extracted VI and VII projects.
// Start each focal sequence in its own chapter and replay all intervening
// actions. Compare the actual painting after booting a fresh VM on each line.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),route=require('./puzzle-route.js').trials;
const root=process.argv[2]||path.resolve(__dirname,'../dist');
for(const [v,game] of [[6,'MartireDelleIsole'],[7,'UltimoGiuramento']]){
 const code=new vm.Script(fs.readFileSync(path.join(root,game+'.swiftpm/Resources/gioco.js'),'utf8'));
 for(const lang of ['it','en']){
  let g,loads=0;
  function boot(raw=''){
    g=vm.createContext({persist:()=>true});code.runInContext(g);
    assert(g.boot(raw),g.loadIssue);if(!raw)g.S.lang=lang;
    g.play();assert.equal(g.S.lang,lang);g.paint();if(raw)loads++;
  }
  function chapter(n){boot();g.enter('c'+String(n).padStart(2,'0'));g.advance(true);}
  function step(j,manual){
    if(g.U.talk)g.advance(true);
    const s=g.episode().steps[j];
    if(s.pair)g.combine(...s.pair);else g.performStep(s,s.need||'');
    if(!manual){
      if(g.U.trial6)tap(route[v+'/'+s.flag]);
      if(g.U.choices)g.decision(s.right);
      assert(g.f(s.flag),s.flag);
    }
    g.paint();
  }
  function before(n,j){chapter(n);for(let i=0;i<j;i++)step(i);g.advance(true);g.paint();}
  function tap(ids){
    for(const id of ids.split(' ')){
      g.paint();const t=g.targets.find(t=>t.id==='t6:'+id);assert(t,id+' at '+g.U.trial6);
      assert.equal(g.at(t.x+t.w/2,t.y+t.h/2),t.id);g.click(t.id);g.paint();
    }
  }
  function shot(name){
    g.paint();
    const images=g.commands.filter(op=>op[0]==='img');
    const key=g.U.trial6||g.U.talk?.step74||'',line=g.U.talk?.index;
    boot(g.save());
    assert.equal(g.U.trial6||g.U.talk?.step74||'',key);
    assert.equal(g.U.talk?.index,line);
    assert.equal(JSON.stringify(g.commands.filter(op=>op[0]==='img')),JSON.stringify(images),name);
    return images;
  }
  function has(asset){return g.commands.some(op=>op[0]==='img'&&op[1]===asset);}
  function words(){return g.commands.filter(op=>op[0]==='txt').map(op=>op[1]).join(' ');}
  function frame(n){
    const sheet=v===6?'isole74':'giuramento74',q=g.commands.find(op=>op[0]==='img'&&op[1]===sheet);
    assert(q,'No '+sheet+' at '+g.S.id);
    assert.equal(3*Math.floor(q[7]/271.5)+Math.floor(q[6]/482),n);
  }
  function ships(){return g.commands.filter(op=>op[1]==='indizi74'&&op[6]===71).length;}
  function next(){g.advance(false);g.paint();}
  function legacy(){
    const save=JSON.parse(g.save());delete save.talk.step74;boot(JSON.stringify(save));
  }
  if(v===6){
    chapter(0);step(0);shot('agreement');assert.match(words(),/Cinque navi|Five ships/);
    step(1);
    for(const count of [5,6,8]){shot('ships'+count);assert.equal(ships(),count);next();}
    step(2);shot('signal');assert.match(words(),/Pericolo|danger/);
    next();shot('denial');assert.match(words(),/Sigurd/);
    chapter(0);g.say('n>Cinque. Una sesta vela, poi due ancora. Tutte coi colori della Casa.');shot('oldCount');assert.equal(ships(),8);
    chapter(1);step(0);next();next();shot('stationary');assert.equal(ships(),8);
    step(1);assert(!has('isole74'));step(2);shot('banner');legacy();frame(1);
    step(3);step(4);shot('belts');frame(2);next();shot('copies');frame(3);
    chapter(3);step(0);shot('fall');frame(4);g.advance(true);g.paint();assert(has('ferito744'));
    step(1);shot('cloth');frame(5);g.advance(true);shot('basket');assert(has('ferito744'));
    step(2);shot('aid');assert(has('scena6_0'));g.advance(true);shot('spear');assert(has('indizi74'));
    assert(g.exploreOpen6());g.paint();assert(has('fonte74'));g.exploreTap6('x6find');
    assert.match(g.U.explore6.say,/cesta è scoperta|basket is uncovered/);g.exploreTap6('x6exit');
    step(3,true);
    for(const [j,k] of [[0,2],[1,0],[2,1]]){
      tap('l'+j);const images=shot('witness'+j);
      assert(images.some(op=>op[1]==='mantelli74'&&op[6]===456*j+2&&op[4]>200));
      tap('r'+k);
    }
    tap('ok');shot('cloaks');assert(has('mantelli74'));
    for(const old of [false,true])for(const skip of [false,true]){
      before(6,4);step(4);
      if(old){
        const save=JSON.parse(g.save());delete save.talk.step74;
        save.talk.lines.splice(1,2,['n','Einar spalancò la porta. Il colpo cadde.']);boot(JSON.stringify(save));
      }
      const last=g.U.talk.lines.length-1;
      for(let j=0;j<=last;j++){
        shot((old?'old':'new')+'Blow'+j);
        if(!j)frame(6);
        else if(j===last-1)frame(7);
        else if(j===last){assert.equal(g.heroId(),'einar');assert(!has('scena6_2'));assert(g.caseListeners().includes('sigurd'));}
        else assert(has('scena6_'+(old?2:j)));
        if(skip){g.advance(true);break;}
        next();
      }
      assert.equal(g.S.log.filter(l=>l[1].includes('Il colpo cadde')).length,1);
    }
    for(const side of ['svan','window']){
      before(9,4);step(4,true);tap(side);shot(side);assert(has('finestra74'));
      tap('outside');shot('outside');assert(has('finestra74'));tap('speak ok');shot('cook');frame(8);
    }
    chapter(14);step(0);shot('domnall');frame(9);assert.doesNotMatch(words(),/di chiedere|to request/i);
    step(1);shot('letter');assert.match(words(),/di chiedere|to request/i);
    step(2);shot('review');assert.match(words(),/riesame|a review/);
    step(3);shot('hallvard');frame(10);assert.match(words(),/Einar/);
    step(4);shot('captain');frame(11);
  }else{
    const dock=()=>g.expeditions6.areas.find(a=>a.id==='evacuazione');
    chapter(11);step(0);shot('strips');assert(has('indizi74'));
    step(1,true);tap('tip care tail kin');const strips=shot('doors');
    for(const sx of [294,1058])assert(strips.some(op=>op[1]==='indizi74'&&op[6]===sx));
    tap('ok');shot('family');frame(0);step(2);shot('register');assert.match(words(),/Wyre/);
    step(3);assert.equal(dock().icon7(6),'legno');step(4,true);tap('go6');shot('guide');tap('go7 ok');shot('chain');assert(has('catena744'));
    assert.notEqual(dock().icon7(6),'legno');step(5);g.advance(true);step(0);step(1,true);
    for(const [j,id,total] of [[0,'unload',60],[1,'unload',60],[2,'pair',62],[3,'pair',64]]){
      tap(id);shot('load'+j);assert.equal(dock().passengerCount(),total);
      assert(g.fieldNotes6().some(n=>n.body.includes(total+' / 64')));
      tap('back');const backdrop=shot('quay'+j);
      assert(has('pontile72')&&has('carico72'));assert.match(words(),new RegExp(total+' / 64'));
      // On the main stage the four people must actually change sides, while
      // the same two chest tags travel from the ship to the boarding planks.
      const passengers=g.commands.filter(c=>c[0]==='img'&&['roles2','roles4'].includes(c[1])&&c[8]===512);
      assert.equal(passengers.length,4);
      const placements=passengers.map(c=>g.commands[g.commands.indexOf(c)-2]);
      assert(placements.every(c=>c[0]==='move'));
      assert.equal(placements.filter(c=>c[2]>420).length,64-total);
      const chests=backdrop.filter(c=>c[1]==='cofano72');
      assert.equal(chests.length,2);
      assert.equal(chests.filter(c=>c[3]+c[5]>420).length,Math.min(2,j+1));
      assert.equal(g.commands.filter(c=>c[0]==='txt'&&/^(I|II)$/.test(c[1])).length,2);
      assert(g.exploreOpen6());g.paint();assert(has('carico72'));assert.match(words(),new RegExp(total+' / 64'));
      g.exploreTap6('x6exit');step(1,true);
    }
    tap('ok');g.decision(g.episode().steps[1].right);shot('pots');frame(1);
    step(2);shot('buckets');frame(2);step(3);step(4);step(5,true);
    tap('child');shot('boy');tap('shield stay');shot('shield');
    assert(g.commands.some(op=>op[0]==='scale'&&op[1]===-1));tap('ok');
    for(let i=0;i<9;i++){
      shot('svan'+i);
      if(i<3)frame(3);else if(i===3)frame(4);else assert(has('scena6_1'));
      next();
    }
    before(13,2);shot('chest');assert.match(words(),/IV/);step(2);shot('wall2');assert(has('scena6_2'));assert.match(words(),/IV/);
    step(3);shot('wall3');assert(has('scena6_2'));assert.match(words(),/IV/);
    step(4,true);
    tap('out bar');shot('beam');assert.match(words(),/IV/);tap('ok');shot('shen');frame(5);assert.match(words(),/IV/);
    g.advance(true);assert(!g.exploreAvailable6());shot('street');assert.match(words(),/IV/);
    chapter(14);step(0);shot('ledger');assert.match(words(),/XVII/);assert.doesNotMatch(words(),/XVIII/);
    before(14,5);assert(!g.caseListeners().includes('lucius'));step(5,true);
    shot('cloak');frame(6);tap('fold');shot('note');frame(7);tap('ok');shot('grave');frame(8);
    before(18,3);step(3);shot('children');frame(9);step(4);next();shot('knife');frame(10);
    step(5);shot('shed');frame(11);
    for(const way of ['look','other']){
      chapter(19);step(0);shot('miscount');assert(!ships());assert(has('muretto74'));
      step(1);step(2);shot('eight');legacy();assert.equal(ships(),8);
      step(3,true);shot('listen');assert(!has('carbone74'));
      if(way==='look'){
        tap('look');shot('marks');assert(has('carbone74'));
        assert.equal(g.commands.filter(op=>op[0]==='scale'&&op[1]===-1).length,2);
        tap('ok');
      }else tap('other');
      shot('choice'+way);assert.equal(has('carbone74'),way==='look');
      step(4);shot('final'+way);assert.equal(has('muretto74'),way==='other');g.advance(true);assert(g.S.won);
    }
  }
  console.log('Volume',v,lang,'PASS 7.4 · six sequences,',loads,'fresh VM loads');
 }
}
