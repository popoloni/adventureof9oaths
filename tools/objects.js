#!/usr/bin/env node
// Run after "python3 tools/build.py all". Follow the story in each volume,
// interrupting every acquisition to test the touch controls and the saves.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(p, 'utf8');
const bookOne = JSON.parse(read(path.join(root, 'books/01-house-of-tides/qa/rotta.json')));
const json = JSON.stringify;
const solveBoard = require('./puzzle-route.js');

// Physical samples within each painted item (1500 x 1000). Independent
// of the hitboxes, so a misplaced hotspot will fail even on the right set.
const illustratedII = {
  c07s0: ['scacchiera_v745', [[826,641],[818,682],[834,728]]],
  c11s3: ['allagato744', [[1191,439],[1246,419],[1306,426]]],
  c14s1: ['banco744', [[146,730],[205,692],[267,731]]],
  c15s3: ['reliquie745', [[1092,411],[1159,454],[1217,509]]],
  c18s0: ['magazzino744', [[702,346],[722,387],[746,408]]],
  c18s1: ['magazzino744', [[869,573],[933,612],[984,650]]]
};

const illustratedIII = {
  c14s3: ['chiusa744', [[141,433],[206,607],[272,790]]],
  c18s0: ['ricostruzione744', [[168,537],[223,544],[263,545]]],
  c19s2: ['pacco744', [[1166,407],[1240,389],[1307,401]]]
};

const illustratedIV = {
  c01s0: ['inizio_1_744', [[116,600],[230,584]]],
  c01s1: ['inizio_1_744', [[445,571],[510,612]]],
  c03s3: ['svolte_0_744', [[964,683],[1005,679]]],
  c04s1: ['mercanti_1_744', [[857,581]]],
  c05s0: ['mercanti_2_744', [[422,650],[503,667]]],
  c05s2: ['mercanti_2_744', [[1386,591],[1430,412]]],
  c06s0: ['mercanti_3_744', [[188,524],[256,515]]],
  c12s1: ['ritorno_2_744', [[1204,514]]],
  c10s1: ['mani_3_744', [[853,553],[925,613]]],
  c13s3: ['passi_2_744', [[901,232],[849,305]]],
  c14s4: ['ritorno_3_744', [[341,552]]],
  c15s0: ['prove_0_744', [[1433,555]]],
  c16s0: ['prove_1_744', [[237,523]]],
  c18s0: ['prove_3_744', [[130,509]]],
  c18s1: ['prove_3_744', [[359,499]]]
};

const illustratedVI={
  c01s1:['approdo744',[[1099,461],[1104,564]]],c02s2:['quote744',[[223,646]]],
  c04s1:['piolo744',[[296,711]]],
  c05s4:['imposta744',[[1291,615]]],c07s0:['cucina744',[[1210,547],[1321,579]]],
  c12s2:['proposta744',[[257,431],[397,634],[496,801]]],
  c11s0:['offerte744',[[1299,714]]],c13s0:['razioni744',[[926,565]]],
  c14s0:['wick744',[[269,617]]],c15s0:['consiglio744',[[432,526]]],
  c16s2:['chiodi744',[[1042,651]]],c17s2:['cava744',[[690,731],[842,767]]],
  c18s3:['abside744',[[1169,607]]],c19s1:['copie744',[[764,594]]]
};
const illustratedVII={
  c02s1:['pietruzze744',[[1056,433],[1265,433]]],
  c03s1:['bordo744',[[1198,285]]],c05s3:['goccia744',[[962,743]]],
  c06s1:['lettera744',[[1037,570]]],c07s0:['sigillaio744',[[564,426]]],
  c07s1:['sigillaio744',[[855,447]]],c09s0:['mercato744',[[96,394]]],
  c10s0:['turni744',[[618,507]]],c10s1:['turni744',[[883,507]]],
  c11s0:['grano744',[[1125,290],[1364,291]]],c11s3:['infermeria744',[[1230,249]]],
  c14s0:['mugnaio744',[[1250,520]]],c16s0:['assemblea744',[[363,404]]],
  c17s0:['tavolo744',[[434,561],[889,581]]],c17s1:['tavolo744',[[1260,563]]]
};

function test(program, lang, assetsHere) {
  let raw = '', pickups = 0, drops = 0, combinations = 0, reloads = 0;
  const slots = {}, trials = new Set();
  const g = vm.createContext({
    persist(s) {raw = s; return true;},
    writeSlot(i, s) {slots[i] = s; return true;},
    readSlot(i) {return slots[i] || '';}
  });
  program.runInContext(g);
  g.boot('');
  g.click(lang);
  g.play();
  const route = g.storyData ? g.storyData.flatMap(c => c.steps.map(s =>
    s.pair ? [c.id, '+', ...s.pair] : [c.id, s.id, s.need, s.kind === '=' ? s.right : null]
  )) : bookOne;

  function done() {while (g.U.talk) {g.advance(true);solveBoard.funeral(g,button);}}
  function tap(x,y) {
    g.event('down', 1, x, y, g.T + 1);
    g.event('up', 1, x, y, g.T + 26);
  }
  function button(id) {
    g.paint();
    const p = g.targets.find(t => t.id === id);
    assert(p, 'missing control ' + id);
    tap(p.x + p.w/2, p.y + p.h/2);
  }
  function resume(s = raw) {
    assert(g.boot(s));
    g.play();
    assert.equal(json(g.S), s, 'save changed while restoring');
    reloads++;
  }
  function arrive(id) {
    assert.equal(g.U.walk?.obj?.id, id);
    resume();
    assert.equal(g.U.walk?.obj?.id, id);
    for (let i=0; i<80 && g.U.walk; i++) g.tick(g.T+80);
    assert.equal(g.U.reach?.obj.id, id);
    resume();
    assert.equal(g.U.reach?.obj.id, id);
    g.tick(g.T+1);
    g.tick(g.U.reach.at);
    assert(!g.U.reach && !g.U.walk);
  }
  function check(k, location) {
    const inv = g.S.bag.filter(v => v===k);
    const ground = (g.S.loose || []).filter(p => p.key===k);
    const spots = g.places().filter(q => q.pickup===k || q.entry?.take===k || q.loose===k);
    assert.equal(inv.length, Number(location==='bag'), k + ' in bag');
    assert.equal(ground.length, Number(location==='ground'), k + ' on ground');
    assert.equal(spots.length, Number(location==='ground' || location==='scene'), k + ' world target');
    if (location==='ground') assert.equal(spots[0].loose, k);
  }
  // Inspect the draw list, not just flags. Icons can be composed of several
  // sprite regions, e.g. the unlit lamp. Look for each region near the target.
  function visible(k,x,y,expected,source) {
    const region=({2:illustratedII,3:illustratedIII,4:illustratedIV,6:illustratedVI,7:illustratedVII}[g.book.volume]||{})[source];
    if(region){
      const [room,points]=region;
      g.paint();
      if(!expected){
        // Inspect the playable set, beneath any dialogue illustration.
        g.commands=[];g.scenery();g.worldItems();
      }
      const full=g.commands.find(c=>c[0]==='img'&&c[1]===room&&c[2]===0&&c[3]===0&&c[4]===1500&&c[5]===1000);
      if(expected){
        assert(full,source+' missing painting '+room);
        assert(assetsHere.has(room),source+' missing file '+room);
      }
      for(const [px,py] of points){
        const q=g.hits(px,py).filter(p=>p.entry?.take===k&&p.entry.flag===source);
        assert.equal(q.length,Number(expected),source+' pickup at '+[px,py]);
        if(expected)assert(!g.at(px,py),source+' control in front of object');
      }
      assert.equal(!!g.f(source),!expected,source+' pickup flag');
      if(g.book.volume===2&&!expected&&source==='c07s0')assert(!full,'the gaming piece was still in the merchant’s hand');
      const cover=g.book.volume===2&&{c15s3:'tools',c18s0:room,c18s1:'cassa6'}[source];
      if(cover){
        const replaced=g.commands.some(c=>c[0]==='img'&&c[1]===cover&&c!==full&&
          c[2]<x&&c[2]+c[4]>x&&c[3]<y&&c[3]+c[5]>y);
        assert.equal(replaced,!expected,source+' replacement at '+[x,y]);
      }
      return;
    }
    g.commands = [];
    // At the Wall Fionn retrieves his old piece from a closed pouch.
    // The carried icon is still the piece when he drops it on the ground.
    g.icon(g.book.volume===2&&source==='c14s3'?'sacca':k,0,0,80);
    const art = g.commands.filter(c=>c[0]==='img');
    assert(art.length, 'missing icon ' + k);
    g.paint();
    if(g.book.volume===4 && k==='itemc00s2' && x===1210 && y===873) {
      // The map is painted into the loose-board close-up. Requiring a
      // generic map icon here would reveal it before lifting the plank.
      const close=g.commands.find(c=>c[0]==='img'&&c[1]==='addio74'&&c[6]===82&&c[7]===516);
      assert.equal(!!close,expected,'loose board before acquiring the map');
      if(expected){
        assert(x>=close[2]&&x<close[2]+close[4]&&y>=close[3]&&y<close[3]+close[5]);
        assert(g.hits(x,y).some(p=>p.entry?.take===k));
      }
      return;
    }
    if(g.book.volume===5 && k==='itemc02s0' && g.U.talk?.step74==='c02s0'){
      // An enlarged, non-interactive count covers the desk at pickup.
      // Inspect the actual room beneath it without advancing the dialogue.
      assert(g.commands.filter(c=>c[0]==='img'&&c[1]===art[0][1]&&
        json(c.slice(6))===json(art[0].slice(6))).length===25);
      g.commands=[];g.scenery();g.worldItems();
    }
    // Evaluate the same affine stack as the two renderers. In Book V,
    // the seventeen individually rotated tallies are local to the counter.
    let m=[1,0,0,1,0,0],stack=[],near=[];
    for(const c of g.commands){
      const [a,b,u,d,tx,ty]=m;
      if(c[0]==='save')stack.push(m);
      if(c[0]==='restore')m=stack.pop();
      if(c[0]==='move')m=[a,b,u,d,tx+a*c[1]+u*c[2],ty+b*c[1]+d*c[2]];
      if(c[0]==='scale')m=[a*c[1],b*c[1],u*(c[2]??c[1]),d*(c[2]??c[1]),tx,ty];
      if(c[0]==='turn'){
        const t=Math.cos(c[1]),s=Math.sin(c[1]);
        m=[a*t+u*s,b*t+d*s,u*t-a*s,d*t-b*s,tx,ty];
      }
      if(c[0]!=='img')continue;
      const X=c[2]+c[4]/2,Y=c[3]+c[5]/2;
      if(Math.abs(a*X+u*Y+tx-x)<70&&Math.abs(b*X+d*Y+ty-y)<70)near.push(c);
    }
    for (const part of art) {
      const match = near.findIndex(c => c[1]===part[1]&&json(c.slice(6))===json(part.slice(6)));
      assert.equal(match>=0, expected, k + ' rendered near ' + [x,y]);
      if(match>=0)near.splice(match,1);
    }
  }
  // In the bay and on the hill paths, the old fixed point is occupied by
  // an exit or lies off the trail. Keep the exact-coordinate assertion by
  // finding an empty, unmasked position before sending either gesture.
  function emptyFloor(preferred=835) {
    g.paint();
    for(const y of [922,847,812,889,778,933]){
      for(const x of [preferred,690,1150,995,1270,749,859,911]){
        const p=g.depositSite(x,y);
        if(p.x===x && p.y===y && g.overStage(x,y) && !g.at(x,y) &&
           !g.hits(x,y).length && g.canLeave(x,y))return [x,y];
      }
    }
    assert.fail('No empty floor for '+g.S.id);
  }
  function putDown(k, drag, preferred) {
    const [x,y]=emptyFloor(preferred);
    assert(!g.hits(x,y).length, 'test requires empty floor');
    button('bag');
    const r = g.itemSlot(g.S.bag.indexOf(k)+1);
    if (drag) {
      g.event('down', 1, r.x+80, r.y+65, g.T+5);
      g.event('move', 1, x,y,g.T+32);
      g.paint();
      assert(g.commands.some(c=>c[0]==='txt' && c[1]===g.tr('Lascia a terra')));
      g.event('up', 1, x,y,g.T+12);
    } else {
      button('item:'+k);
      if (g.U.panel==='bag') button('back');
      assert.equal(g.U.selected,k);
      tap(x,y);
    }
    check(k,'bag');
    arrive('place:'+k+':'+x+':'+y);
    if (g.guided()) {
      g.paint();
      const tip = g.tr('Tocca l’oggetto a terra per riprenderlo.');
      assert.equal(g.commands.filter(c=>c[0]==='txt' && c[1]===tip).length,1);
    }
    resume();
    check(k,'ground');
    visible(k,x,y,true);
    assert.equal(json(g.onGround(k)),json({key:k,x,y}));
    drops++;
  }
  function takeBack(k) {
    const p = g.onGround(k);
    const match = g.hits(p.x,p.y).findIndex(q=>q.loose===k);
    assert(match>=0);
    tap(p.x,p.y);
    if (g.U.choices) {resume(); button('pick:'+match);}
    arrive('loose:'+k);
    resume();
    check(k,'bag');
    visible(k,p.x,p.y,false);
  }
  function manual(k) {
    const before = json(g.S.loose);
    button('menu'); button('saves'); button('save:1');
    assert.equal(json(JSON.parse(slots[1]).loose), before);
    g.rewind(g.page().ch);
    assert.equal(g.S.loose.length,0);
    button('menu'); button('saves'); button('load:1'); button('doLoad');
    assert.equal(json(g.S.loose), before);
    check(k,'ground');
    for (const invalid of [{key:k,x:0,y:0},{key:'unknown',x:800,y:800},g.onGround(k)]) {
      const save = JSON.parse(raw);
      save.loose.push(invalid);
      assert.equal(g.boot(json(save)),false);
    }
    const duplicate = JSON.parse(raw);
    duplicate.bag.push(k);
    assert.equal(g.boot(json(duplicate)),false);
    const invalidRewind = JSON.parse(raw), chapter = g.page().ch;
    const snap = JSON.parse(invalidRewind.memory[chapter]);
    snap.bag.push(k,k);
    invalidRewind.memory[chapter] = json(snap);
    assert.equal(g.boot(json(invalidRewind)),false);
    check(k,'ground');
  }
  // Einar's chest belongs to one named house room, even after returning
  // to the pier. The same hotspot switches from pickup to quick set-down.
  function chestRoundTrip(){
    const before=json([g.S.flags,g.S.notes,g.S.bag]),log=g.S.log.length;
    button('bag');
    g.paint();
    const item=g.targets.find(t=>t.id==='item:cassa6');
    assert(item);assert(g.commands.some(c=>c[0]==='img'&&c[1]==='cassa6'));
    if(lang==='it'){
      g.event('down',1,item.x+80,item.y+65,g.T+5);
      g.event('move',1,1090,820,g.T+32);
      g.event('up',1,1090,820,g.T+12);
    }else{
      button('item:cassa6');assert.equal(g.U.selected,'cassa6');tap(1090,820);
    }
    arrive('place:cassa6:1090:820');done();resume();
    assert.equal(g.chestAt6(),'porto');assert.deepEqual([...g.f('cassaPunto6')],[1090,748]);
    check('cassa6','scene');visible('cassa6',1090,748,true);drops++;
    tap(1090,748);arrive('cassa6');resume();
    check('cassa6','bag');visible('cassa6',1090,748,false);
    assert.equal(json([g.S.flags,g.S.notes,g.S.bag]),before);
    assert.equal(g.S.log.length,log+1,'only the set-down line belongs in the log');
  }
  function roundTrip(k) {
    if(k==='cassa6')return chestRoundTrip();
    const prior = json([g.S.flags,g.S.notes,g.S.log]);
    if (!drops) {
      // A Beta 1 save has no 'loose' field. Reading it must be side-effect free.
      const legacy = JSON.parse(raw);
      delete legacy.loose;
      resume(json(legacy));
      button('bag'); button('item:'+k);
      if (g.U.panel==='bag') button('back');
      tap(...emptyFloor());
      button('clear');
      assert(!g.U.walk && !g.U.reach && !g.U.selected);
      check(k,'bag');
    }
    putDown(k, (drops%2===0)===(lang==='it'));
    if (drops===1) manual(k);
    takeBack(k);
    assert.equal(json([g.S.flags,g.S.notes,g.S.log]), prior, 'replayed a story reward');
  }

  done();
  for (const [scene,id,key,choice] of route) {
    try {
      assert.equal(g.S.id,scene);
      assert(!g.U.choices && !g.U.talk && !g.S.won);
      if (key) check(key,'bag');
      const prior = g.S.bag.slice();
      if (id==='+') {
        check(choice,'bag');
        putDown(key,true,950);
        putDown(choice,false,1310);
        takeBack(choice);
        takeBack(key);
        g.combine(key,choice);
        for(const k of [key,choice])check(k,g.S.properties?.[k]==='reusable'?'bag':'used');
        combinations++;
      } else {
        const q = g.places().find(p=>p.id===id);
        assert(q,'missing target '+id);
        const item = q.pickup || q.entry?.take;
        // The first two readings correct distinct lines of the same report.
        // Fionn only pockets the parchment after the third decision.
        const reading=scene==='scrivano'&&id==='pergamena'&&!g.f('p19Metallo')?
          (g.f('p19Sigurd')?'p19Metallo':'p19Sigurd'):null;
        if (item) {check(item,'scene'); visible(item,q.mx,q.my,true,q.entry?.flag);}
        g.act(q,key);
        if(g.U.panel==='trial6')trials.add(g.book.volume+'/'+g.U.trial6);
        solveBoard(g,button);
        if(scene==='sbarco'&&id==='lettoOvest'&&key==='cassa6'){
          check('cassa6','used');assert(g.f('letto6'));assert.equal(g.chestAt6(),'ala');
          visible('cassa6',513,641,true);
        }
        if (choice!==null) {assert(g.U.choices); g.decision(choice);}
        // Check the open sheet on the lectern after the reading shot.
        // Even the last answer only puts it away after the fold.
        if(scene==='scrivano'&&id==='pergamena'&&g.U.talk?.cue?.id?.startsWith('p19')){
          check('rapporto','scene');
          assert.equal(g.U.talk.cue.id,reading?'p19Read':'p19Fold');
          done();
        }
        if(reading){
          assert.equal(item,'rapporto');assert(g.f(reading));assert(!g.f('cancella'));
          check(item,'scene');visible(item,q.mx,q.my,true);
        }else if (item) {
          check(item,'bag');
          visible(item,q.mx,q.my,false,q.entry?.flag);
          if(item==='cassa6'){
            const action=g.places().find(p=>p.id===id);
            assert(action&&!action.pickup&&action.need===item);
            assert(!g.hits(q.mx,q.my).some(p=>p.id===id),'chest still at original point');
          }else assert(!g.places().some(p=>p.id===id), 'pickup still interactive');
          pickups++;
        }
        if (key && !g.has(key)) check(key,'used');
      }
      done();
      if (g.S.won) break;
      for (const k of g.S.bag.slice()) {
        if (!prior.includes(k) && !g.book.closeups.includes(g.S.room)) roundTrip(k);
      }
      // The linear story never makes an essential object unreachable.
      if (scene==='sveglia' && id==='lume') putDown('lume',true);
      if (scene==='sveglia' && id==='porta') {
        assert.equal(g.S.loose.length,0);
        check('lume','bag');
      }
    } catch (e) {
      console.error(g.book.id, lang, scene, id, key, g.S.bag, g.S.loose);
      throw e;
    }
  }
  assert(g.S.won && g.U.mode==='end');
  assert.equal(pickups, g.storyData ? g.storyData.flatMap(c=>c.steps).filter(a=>a.kind==='+').length : 13);
  const expected=Object.keys(solveBoard.trials).filter(k=>k.startsWith(g.book.volume+'/'));
  assert.deepEqual([...trials].sort(),expected.sort());
  console.log(g.book.volume, lang, {pickups, drops, combinations, reloads, trials:trials.size});
}

const books = fs.readdirSync(path.join(root, 'books')).filter(d=>/^0[1-7]-/.test(d)).sort();
assert.equal(books.length,7);
for (const d of books) {
  const pkg = JSON.parse(read(path.join(root,'books',d,'book.json'))).package;
  const resources=path.join(root,'dist',pkg+'.swiftpm/Resources');
  const program = new vm.Script(read(path.join(resources,'gioco.js')));
  const assets=new Set(fs.readdirSync(resources).filter(p=>/\.(webp|png)$/.test(p)).map(p=>path.parse(p).name));
  for (const lang of ['it','en']) test(program,lang,assets);
}
