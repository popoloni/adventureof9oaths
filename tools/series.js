#!/usr/bin/env node
// Run node tools/series.js after building volumes 2–7. Only in-memory game saves.
// Each playthrough starts at the title. No step is completed by injecting flags.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const dist = path.resolve(__dirname, '../dist');
const read = file => fs.readFileSync(file, 'utf8');
const json = JSON.stringify;
const only = process.argv.slice(2).map(Number);
const ids = new Set(), stores = new Set();
const totals = {it:Object.create(null), en:Object.create(null)};
// Book II changes set within a chapter. Keep a second, explicit record
// of the expected painting at each action, including returns and exits.
const setsII = {
  c03: ['rimessa'], c04: ['camera75'],
  c05: ['timone','timone','timone','sosta','incontro'],
  c06: ['carro','carro','carro','muirenn','lettera','lettera'],
  c07: ['scacchiera_v745','stalla','stalla','stalla'],
  c08: ['bivio','croce','bivio','varco','luogo6a'],
  c09: ['cenere','rovine','angolo','angolo','angolo','angolo'],
  c10: ['presidio','presidio','presidio','presidio','cortesera75','cortesera75'],
  c11: ['archivio','allagato','allagato','allagato','allagato','allagato'],
  c12: ['appunti'], c13: ['sigilli','sigilli','sigilli','pozzo75','pozzo75','sigilli'],
  c14: ['banco'], c15: ['reliquie745'],
  c16: ['archivio','torre','torre','torre','torre'],
  c17: ['aldred','aldred','aldred','aldred','archivio','archivio'],
  c18: ['magazzino','magazzino','magazzino','magazzino','torrealba75','corte'],
  c19: ['rosso','rosso','scalo_f745','scalo_f745','carta']
};
// Touch samples from the displayed artwork, not the generated controls.
// In particular check the actual helm, the steward and the earth below
// the watercourse. Actor positions, Aila's belt and Fionn's purse move
// with the cast.
const landmarksII = {
  c03s0:[1259,560], c03s1:[1244,612], c03s2:[935,791],
  c04s0:[1275,662], c04s2:[1283,512], c04s3:[203,449],
  c05s1:[304,391], c05s2:[303,392], c05s3:[1156,314],
  c06s2:[715,365], c06s3:[1198,620], c06s4:[1320,497],
  c07s0:[826,685], c07s1:[1345,505], c07s2:[1358,500], c07s3:[1303,686],
  c08s1:[1128,354], c08s2:[278,481], c08s3:[990,496],
  c09s0:[748,585], c09s2:[1189,442], c09s3:[662,689], c09s4:[1175,435], c09s5:[657,713],
  c10s2:[345,624], c10s4:[1095,747],
  c11s0:[188,493], c11s1:[592,761], c11s3:[1237,432],
  c12s1:[1076,548], c12s3:[842,563], c13s0:[862,632], c13s1:[839,602], c13s3:[1296,701],
  c14s1:[219,731], c14s2:[726,658], c14s3:[1151,609],
  c15s0:[1146,457], c15s1:[672,535], c15s3:[1139,422], c15s4:[1130,475],
  c16s0:[1148,618], c16s2:[1062,553], c16s3:[658,837], c16s4:[422,619],
  c17s4:[1183,595],
  c18s0:[722,373], c18s1:[917,607], c18s3:[1280,433], c18s5:[234,499],
  c19s0:[1383,672], c19s1:[641,450], c19s2:[1398,672], c19s3:[1234,616], c19s4:[1011,553]
};

function run(script, assets, lang) {
  let raw = '', writes = 0, context = 'title';
  const skip = lang === 'en', slots = {}, counts = {}, seen = new Set();
  const g = vm.createContext({
    persist(s) { raw = s; writes++; return true; },
    readSlot(i) { return slots[i] || ''; },
    writeSlot(i, s) { slots[i] = s; return true; }
  });
  script.runInContext(g);
  const chapters = g.storyData;
  const count = key => { counts[key] = (counts[key] || 0) + 1; };
  const same = (actual, expected, what) => assert.equal(json(actual), json(expected), what);
  function paint() {
    g.paint();
    assert(g.commands.length > 0);
    for (const op of g.commands) {
      if (op[0] === 'img') assert(assets.has(op[1]), 'missing asset ' + op[1]);
      if (op[0] === 'txt') assert(op[1]?.trim(), 'missing text');
    }
  }
  function text(s) {
    assert(s?.trim(), 'empty text');
    if (skip) {
      assert(g.translations.en[s]?.trim(), 'missing EN string: ' + s);
      assert.equal(g.tr(s), g.translations.en[s]);
    }
  }
  function button(id) {
    paint();
    const p = g.targets.find(t => t.id === id);
    assert(p, 'button not offered: ' + id);
    tap(p.x + p.w / 2, p.y + p.h / 2);
  }
  function tap(x, y) {
    g.event('down', 1, x, y, g.T);
    g.event('up', 1, x, y, g.T + 34);
  }
  function gestures() {
    g.event('down', 1, 770, 370, g.T);
    g.tick(g.T + 550);
    paint();
    assert(g.U.reveal > g.T);
    g.event('up', 1, 770, 370, g.T + 1);
    for (const i of [1,2]) g.event('down', i, 550 + 100*i, 300, g.T);
    g.tick(g.T + 550);
    for (const i of [1,2]) g.event('up', i, 550 + 100*i, 300, g.T);
    assert.equal(g.U.panel, 'log');
    paint();
    if (g.U.logPage) {
      const current = g.U.logPage;
      g.event('down', 1, 620, 400, g.T);
      g.event('move', 1, 860, 400, g.T + 45);
      g.event('up', 1, 860, 400, g.T + 40);
      assert.equal(g.U.logPage, current - 1);
    }
    button('back');
    assert(!g.U.panel && !g.U.walk && !g.U.choices && !g.U.talk);
  }
  function ui() {
    const {mode, talk, choices, selected, walk, reach, stage} = g.U;
    return json({
      mode, talk, selected, stage: stage || 0,
      choices: choices && [choices.title, choices.options, choices.anchor],
      walk: walk && [walk.x, walk.y, walk.obj?.id, walk.item],
      reach: reach && [reach.obj.id, reach.item, reach.at - g.T]
    });
  }
  function load(data) {
    const n = writes;
    assert(g.boot(data));
    g.play();
    assert.equal(writes, n, 'restoring a scene replayed a side effect');
    assert.equal(json(g.S), data, 'loading changed the story');
  }
  function resume() {
    const state = ui(), snapshot = raw;
    assert.equal(json(g.S), snapshot, 'state not autosaved');
    load(snapshot);
    assert.equal(ui(), state, 'lost the pending action on reload');
    count('loads');
  }
  function manual(i) {
    const original = ui(), id = g.S.id, log = json(g.S.log);
    g.click('menu'); g.click('saves'); g.click('save:' + i);
    if (g.U.panel === 'checkSlot') g.click('doSave');
    assert(g.slotRead(i)?.raw);
    g.click('load:' + i);
    assert.equal(g.U.panel, 'checkSlot');
    g.click('doLoad');
    assert.equal(g.S.id, id);
    assert.equal(json(g.S.log), log);
    assert.equal(ui(), original);
    count('slots');
  }
  // Consume one speech only. Its last line may trigger the next chapter.
  function readSpeech(expected) {
    assert(g.U.talk, 'missing speech');
    const words = g.U.talk.lines;
    if (expected) same(words, g.lines(expected), 'unexpected dialogue');
    for (const [who, line] of words) {
      assert(g.names[who] || who === 'n', 'unknown speaker: ' + who);
      text(line);
      count('lines');
    }
    const first = g.S.log.length - 1;
    const index = g.page().ch;
    if (!skip) {
      resume();
      for (let j = 0; j < words.length; j++) {
        assert.equal(g.U.talk.index, j);
        if (j === 1) resume();
        button('next');
      }
    } else {
      paint();
      for (const i of [1,2]) g.event('down', i, 530 + i * 120, 330, g.T);
      for (const i of [1,2]) g.event('move', i, 530 + i * 120, 560, g.T + 10);
      for (const i of [1,2]) g.event('up', i, 530 + i * 120, 560, g.T + 10);
      count('skips');
    }
    assert(g.page().ch !== index || !g.U.talk, 'speech stuck');
    same(g.S.log.slice(first, first + words.length), words.map(([who, line]) => [g.names[who] || who, line]), 'log mismatch');
    count('speech');
  }
  function arrive() {
    if (g.U.walk) {
      if (!skip) resume();
      const stage = g.U.stage || 0;
      for (let j = 0; j < 80 && g.U.walk; j++) g.tick(g.T + 80);
      assert(!g.U.walk, 'walk stalled');
      assert.equal(g.U.stage || 0, stage, 'target moved during approach');
      count('walks');
    }
    if (g.U.reach) {
      if (!skip) resume();
      g.tick(g.T + 1);
      g.tick(g.U.reach.at);
      assert(!g.U.reach, 'gesture stalled');
      count('reaches');
    }
  }
  function spot(id) {
    const p = g.places().filter(q => q.id === id);
    assert.equal(p.length, 1, 'missing or duplicate target: ' + id);
    const q = p[0];
    assert([q.mx,q.my,q.px,q.py,q.w,q.h].every(Number.isFinite));
    assert(q.mx > 0 && q.mx < 1500 && q.my > 0 && q.my < 1000 && q.w > 0 && q.h > 0);
    assert(g.hits(q.mx, q.my).some(v => v.id === id));
    return q;
  }
  function checkSet(chapter,step) {
    const sets = setsII[chapter.id];
    if(g.book.volume!==2 || !sets)return;
    const n=chapter.steps.indexOf(step);
    const room=sets.length===1 ? sets[0] : sets[n];
    const key=room==='luogo6a'||/7(4)?5$/.test(room) ? room : room+'744';
    paint();
    assert(g.commands.some(c=>c[0]==='img'&&c[1]===key&&c[2]===0&&c[3]===0&&c[4]===1500&&c[5]===1000),
      step.flag+' expected '+key);
    const p=g.places();
    // The helm, purse and steward are already there before their turns.
    // The other future objects are elsewhere or have yet to be revealed.
    for (const future of chapter.steps.slice(n+1)) {
      if(future.pos===undefined)continue;
      const onStage=['c05s1','c06s1','c06s2'].includes(future.flag);
      assert.equal(p.some(q=>q.id===future.id),onStage,step.flag+' visibility of '+future.id);
      if(!onStage)count('gated');
    }
    if(step.pos!==undefined)assert.equal(spot(step.id).entry?.flag,step.flag);
    const sample=landmarksII[step.flag];
    if(sample){
      assert(!g.at(...sample),step.flag+' covered at '+sample);
      assert(g.hits(...sample).some(q=>q.id===step.id),step.flag+' misses painted detail at '+sample);
      count('samples');
    }
    count('sets');
  }
  function approach(id, dragged) {
    const q = spot(id);
    const seated = g.book.volume===2 && g.S.id==='c01' && !g.f('c01s3');
    paint();
    assert(!g.at(q.mx, q.my), 'target hidden by control: ' + id);
    let list = g.hits(q.mx, q.my);
    const item = dragged || g.U.selected;
    if (item && list.some(v => v.need === item)) list = list.filter(v => v.need === item);
    if (dragged) {
      button('bag');
      paint();
      const slot = g.targets.find(t => t.id === 'item:' + dragged);
      g.event('down', 1, slot.x + slot.w/2, slot.y + slot.h/2, g.T);
      g.event('move', 1, q.mx, q.my, g.T + 32);
      paint();
      g.event('up', 1, q.mx, q.my, g.T + 32);
      count('drags');
    } else if (skip && !item) {
      // Explore with one finger and release on a target. Starting from another
      // point must not accidentally activate the first hotspot under the hand.
      g.event('down', 1, 770, 250, g.T);
      g.event('move', 1, q.mx, q.my, g.T + 30);
      paint();
      g.event('up', 1, q.mx, q.my, g.T + 10);
      count('scans');
    } else tap(q.mx, q.my);
    if (list.length > 1) {
      assert.equal(g.U.choices?.source?.kind, 'objects');
      resume();
      button('pick:' + list.findIndex(v => v.id === id));
      count('overlaps');
    }
    if (seated) assert(q.overlay72 && !g.U.walk && !g.U.reach, 'walk from rowing bench to '+id);
    arrive();
    require('./puzzle-route.js')(g,button);
  }
  function rejection(runBad) {
    const flags = json(g.S.flags), bag = json(g.S.bag), scene = g.S.id;
    runBad();
    readSpeech();
    assert.equal(g.S.id, scene);
    assert(!g.U.choices && !g.U.talk && !g.U.walk && !g.U.reach);
    assert.equal(json(g.S.flags), flags, 'failed input advanced the story');
    assert.equal(json(g.S.bag), bag, 'failed input changed inventory');
    count('rejected');
  }
  function choose(step) {
    const choices = g.U.choices;
    assert.equal(choices?.source?.kind, 'action');
    assert.equal(choices.title, step.question);
    same(choices.options.map(t => t[0]), step.options);
    assert.notEqual(step.options[0], step.options[1]);
    text(step.question); step.options.forEach(text);
    assert([0,1].includes(step.right));
    resume();
    const snapshot = raw;
    const stale = JSON.parse(snapshot);
    stale.resume.choice.options[0][0] = 'obsolete option';
    load(json(stale));
    assert(!g.U.choices, 'restored an unrecognised response');
    load(snapshot);
    if (!counts.choices) {
      manual(2);
      // Opening the menu, changing language and going home should preserve
      // the question. Localised text is not an identifier of a response.
      g.click('menu'); g.click(skip ? 'it' : 'en'); g.click('home');
      assert.equal(g.U.mode, 'title');
      g.click('play');
      assert.equal(g.U.choices?.title, choices.title);
      paint();
      g.click('menu'); g.click(lang); g.click('back');
      resume();
    }
    button('pick:' + (1 - step.right));
    readSpeech(step.wrong);
    assert(!g.f(step.flag));
    assert.equal(g.task()[0], step.flag);
    count('wrong');
    approach(step.id);
    assert.equal(g.U.choices?.title, choices.title, 'no second chance');
    resume();
    button('pick:' + step.right);
    count('choices');
  }
  function equip(key) {
    assert(g.has(key), 'missing item: ' + key);
    button('bag');
    button('item:' + key);
    assert.equal(g.U.selected, key);
    resume();
    if (!slots[3]) manual(3);
  }
  function craft(step) {
    const [a,b] = step.pair;
    assert(g.has(a) && g.has(b));
    rejection(() => g.combine(a, a));
    if (skip) {
      equip(b);
      if (!g.U.panel) button('bag');
      button('item:' + a);
    } else {
      button('bag');
      paint();
      const center = k => {
        const p = g.targets.find(v => v.id === 'item:' + k);
        return [p.x + p.w / 2, p.y + p.h / 2];
      };
      g.event('down', 1, ...center(a), g.T);
      g.event('move', 1, ...center(b), g.T + 32);
      g.event('up', 1, ...center(b), g.T + 32);
    }
    for(const k of [a,b])assert.equal(g.has(k),step.keep.includes(k));
    count('recipes');
  }
  function perform(step, extra = false) {
    let dragged;
    context = step.flag + ' ' + step.kind + ' ' + step.label;
    assert(!seen.has(step.flag));
    assert(!g.U.talk && !g.U.choices);
    if (!extra) {
      assert.equal(g.task()[0], step.flag);
      text(step.goal); text(step.hint);
      if (step.kind === '!') {
        const q = spot(step.id);
        assert.equal(q.need, step.need);
        const beam = g.book.volume === 2 && step.flag === 'c00s5';
        if (beam) {
          assert.equal(step.need, 'itemc00s4');
          assert(g.has(step.need) && !g.U.selected, 'the rope should be ready after pickup');
        } else rejection(() => approach(step.id));
        // The beam accepts a direct tap in IT. EN still exercises manual use.
        if (!beam || skip) {
          if (skip && q.mx > 640) dragged = step.need;
          else equip(step.need);
        }
        count('uses');
      } else if (step.kind !== '&' && g.S.bag.length && !spot(step.id).need) {
        rejection(() => { equip(g.S.bag[0]); approach(step.id); });
      }
    }
    if (step.kind === '&') craft(step);
    else approach(step.id, dragged);
    if (step.kind === '=') choose(step);
    if (step.need) assert.equal(g.has(step.need),step.keep.includes(step.need),
      'unexpected inventory state for ' + step.need + ' after ' + step.flag);
    if (step.take) {
      assert(g.has(step.take));
      assert(g.labels[step.take]);
      count('items');
    }
    assert.equal(g.S.bag.length, new Set(g.S.bag).size);
    assert(g.S.bag.length <= 4);
    if (!extra) assert(g.f(step.flag), 'missing step flag');
    readSpeech(step.after);
    seen.add(step.flag);
    count(extra ? 'optional' : 'steps');
  }
  function idleMovement() {
    // Find a genuine patch of free ground, avoiding the inventory and the cast.
    g.tick(g.T + 1);
    const initial = g.U.stage || 0;
    const actors = g.places().filter(q => q.actor), moved = new Set();
    for (let i = 0; i < 50; i++) {
      g.tick(g.T + 80);
      if (i % 5 === 4) {
        for (const q of actors) if (Math.abs(spot(q.id).mx - q.mx) > 1) moved.add(q.id);
      }
    }
    assert((g.U.stage || 0) > initial);
    for (const q of actors) {
      assert(q.routine || !moved.has(q.id), 'unscripted idle jitter: ' + q.id);
      count('actors');
    }
    const before = g.U.stage;
    g.click('menu'); g.tick(g.T + 800);
    assert.equal(g.U.stage, before, 'movement during pause');
    g.click('back');
    paint();
    const seated = (g.fixedShot744 && g.fixedShot744()) || g.book.volume===2 && (g.S.id==='c01' && !g.f('c01s3') || g.S.id==='c07' && !g.f('c07s0'));
    for (let x = 1325; x > 200; x -= 100) {
      if (g.hits(x, 908).length || g.at(x, 908) || Math.abs(g.S.x - x) < 160) continue;
      if (seated) {
        const seat=[g.S.x,g.S.y], flags=json(g.S.flags);
        tap(x,908);
        assert(!g.U.walk && !g.U.reach && !g.U.talk, 'walk during a fixed view');
        g.checkpoint();resume();
        same([g.S.x,g.S.y],seat,'restored seat');
        assert.equal(json(g.S.flags),flags,'empty space changed the story');
        return;
      }
      tap(x, 908);
      assert(g.U.walk && !g.U.walk.obj);
      g.tick(g.T + 65);
      g.checkpoint();
      resume();
      arrive();
      assert.equal(g.S.x, g.navClosest(g.navigationMesh().areas,{x,y:908}).x);
      assert(!g.U.talk);
      return;
    }
    assert.fail('No ground available');
  }

  try {
    assert.equal(chapters.length, 20);
    assert.equal(g.buildList.length, chapters.length);
    assert(g.boot(''));
    paint();
    g.click(lang);
    g.click('play');
    assert.equal(g.S.lang, lang);
    manual(1);
    for (const [index, chapter] of chapters.entries()) {
      context = chapter.id;
      assert.equal(g.S.id, chapter.id);
      assert.equal(g.page().ch, index);
      const burial = g.book.volume === 2 && chapter.id === 'c09';
      assert.equal(g.heroId(), burial ? 'yrsa' : chapter.hero);
      assert.equal(g.S.room, chapter.room);
      assert(g.S.memory[index] && g.S.seen[chapter.id]);
      assert(!g.S.won);
      assert.equal(g.S.bag.length, 0);
      readSpeech(chapter.intro);
      if (burial) {
        assert(require('./puzzle-route.js').funeral(g,button));
        assert.equal(g.heroId(), chapter.hero);
        readSpeech();
      }
      idleMovement();
      gestures();
      button('book'); button('hint');
      assert(g.U.hint); paint(); button('back');
      // Inspect a real future hotspot too early. The hint is transient, and
      // neither dialogue nor a quest flag for that step should be revealed.
      const later = chapter.steps.slice(1).find(s => s.pos !== undefined && !g.available(s));
      if (g.book.volume===2 && chapter.id==='c00') {
        // The abandoned store is a different location. Inspect the stone
        // early once we actually get there, never from headquarters.
        for(const flag of ['c00s1','c00s2','c00s4','c00s5'])
          assert(!g.places().some(p=>p.id===flag));
      } else if (g.book.volume===2 && chapter.id==='c02') {
        // The needle, hem and inner door are inside the room, not in the yard.
        for(const flag of ['c02s2','c02s3','c02s5'])
          assert(!g.places().some(p=>p.id===flag));
      } else if (later && g.places().some(p=>p.id===later.id)) {
        const flags = json(g.S.flags), log = g.S.log.length;
        approach(later.id);
        assert(!g.U.talk && !g.U.choices && g.U.notice && g.U.until > g.T);
        assert.equal(json(g.S.flags), flags);
        assert.equal(g.S.log.length, log);
        count('early');
      }
      for (const step of chapter.steps) {
        checkSet(chapter,step);
        for (const extra of chapter.extras) {
          if (seen.has(extra.flag) || extra.id === step.id) continue;
          // Wait until the optional object is in this room. The final
          // assertion below still requires every single extra to be played.
          if (!g.places().some(q=>q.id===extra.id))continue;
          perform(extra, true);
          assert.equal(g.task()[0], step.flag);
        }
        if(g.book.volume===2 && step.flag==='c00s1'){
          const flags=json(g.S.flags), log=g.S.log.length;
          approach('c00s2');
          assert(!g.U.talk && !g.U.choices && g.U.notice && g.U.until>g.T);
          assert.equal(json(g.S.flags),flags);
          assert.equal(g.S.log.length,log);
          count('early');
        }
        if(g.book.volume===2 && step.flag==='c02s1'){
          const flags=json(g.S.flags), log=g.S.log.length;
          approach('c02s2');
          assert(!g.U.talk&&!g.U.choices&&!g.has('itemc02s2')&&g.U.notice);
          assert.equal(json(g.S.flags),flags);
          assert.equal(g.S.log.length,log);
          count('early');
        }
        perform(step);
      }
      for (const extra of chapter.extras) assert(seen.has(extra.flag), 'unreachable optional: ' + extra.flag);
      count('chapters');
    }
    assert(g.S.won);
    assert.equal(g.U.mode, 'end');
    resume();
    paint();
    assert.equal(Object.keys(g.S.memory).length, chapters.length);
    const ending = json({flags:g.S.flags, log:g.S.log, bag:g.S.bag, notes:g.S.notes});
    const auto = raw;
    assert.equal(g.boot('{"rev":1}'), false);
    assert.equal(json(g.S), auto);
    for (let i = chapters.length - 1; i >= 0; i--) {
      const chapter = chapters[i];
      context = 'rewind ' + chapter.id;
      g.click('ch:' + i); g.click('rewind');
      assert.equal(g.S.id, chapter.id);
      assert(!g.S.won && !g.U.choices && !g.U.walk && !g.U.selected);
      assert.equal(g.task()[0], chapter.steps[0].flag);
      same(g.U.talk.lines, g.lines(chapter.intro), 'chapter intro lost');
      assert.equal(Object.keys(g.S.memory).length, chapters.length);
      count('rewinds');
    }
    return {ending, counts};
  } catch (e) {
    console.error(g.book.id, lang, context);
    throw e;
  }
}

for (const name of fs.readdirSync(dist).filter(f => f.endsWith('.swiftpm')).sort()) {
  const dir = path.join(dist, name, 'Resources');
  const book = JSON.parse(read(path.join(dir, 'book.json')));
  if (book.volume === 1 || book.id === '01-house-of-tides') continue;
  if (only.length && !only.includes(book.volume)) continue;
  assert(!ids.has(book.volume) && !stores.has(book.storage), 'duplicate volume or save namespace');
  ids.add(book.volume); stores.add(book.storage);
  const assets = new Set(fs.readdirSync(dir).filter(p => /\.(webp|png)$/.test(p)).map(p => path.parse(p).name));
  const file = path.join(dir,'gioco.js');
  const script = new vm.Script(read(file), {filename:file});
  const it = run(script, assets, 'it');
  const en = run(script, assets, 'en');
  assert(it.ending === en.ending, 'Reading and skipping disagree in ' + name);
  assert.equal(it.counts.lines, en.counts.lines);
  for (const [language, pass] of Object.entries({it, en})) {
    const total = totals[language];
    for (const [k,v] of Object.entries(pass.counts)) total[k] = (total[k] || 0) + v;
  }
  console.log(name, 'IT read / EN skip', json(it.counts));
}
assert.deepEqual([...ids].sort(), (only.length ? only : [2,3,4,5,6,7]).sort(), 'Build the requested volumes first');
console.log('PASS', json(totals));
