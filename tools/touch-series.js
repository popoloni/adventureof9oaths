/*
 * End-to-end regression for the episodic books, using the JS bundled in
 * the iPad projects. Run after building: node tools/touch-series.js [2 3 ...]
 * Reads the story as a route. All input goes through event(), never the
 * engine's click(), act(), decision(), enter() or direct state mutation.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

function play(source, files, volume, lang, guided) {
  const trace=[];
  let auto = '', now = 0, events = 0, actions = 0, questions = 0, overlaps = 0, frames = 0;
  let stage = 'cover', restored = false, dragged = false, exercise = false;
  const slots = new Map();
  const g = vm.createContext({
    persist(s) { auto = s; return true; },
    readSlot(i) { return slots.get(i) || ''; },
    writeSlot(i, s) { slots.set(i, s); return true; }
  });
  source.runInContext(g);

  function frame(dt = 38) {
    now += dt;
    const raw = g.frame(now);
    if(process.env.TRACES)trace.push([now,g.S.id,g.U.mode]);
    frames++;
    assert(raw && raw !== '[]', 'Empty frame');
    // Inspect the commands already emitted by the renderer instead of parsing
    // a large frame of animation a second time for each walking tick.
    let depth = 0;
    for (const op of g.commands) {
      if (op[0] === 'save') depth++;
      if (op[0] === 'restore') assert(--depth >= 0);
      if (op[0] === 'img') {
        assert(files.has(op[1]), 'Missing illustration ' + op[1]);
        assert(op[4] > 0 && op[5] > 0, 'Image with invalid size: ' + op[1]);
      }
      if (op[0] === 'txt') assert(op[1] && op[4] > 0 && op[8] > 0, 'Bad text ' + JSON.stringify(op));
    }
    assert.equal(depth, 0, 'Unbalanced graphic state');
  }
  function send(type, x, y, id = 1) {
    assert(x >= 0 && x <= 1500 && y >= 0 && y <= 1000, 'Out of bounds ' + [x, y]);
    g.event(type, id, x, y, now);
    if(process.env.TRACES)trace.push([now,type,id,x,y]);
    events++;
  }
  function point(id) {
    const t = g.targets.find(o => o.id === id);
    assert(t, 'Missing button ' + id + ' in ' + g.targets.map(o => o.id).join(', '));
    return [t.x + t.w/2, t.y + t.h/2];
  }
  function tap(x, y) {
    send('down', x, y);
    now += 60;
    send('up', x, y);
    frame();
  }
  function button(id) { tap(...point(id)); }
  function slide(x, y, ex, ey) {
    send('down', x, y);
    for (let i = 1; i <= 4; i++) {
      send('move', x + (ex - x) * i/4, y + (ey - y) * i/4);
      frame();
    }
    send('up', ex, ey);
    frame();
  }
  function twoFingers(skip) {
    send('down', 610, 305);
    send('down', 820, 305, 2);
    const y = skip ? 590 : 305;
    if (skip) {
      now += 65;
      send('move', 610, y);
      send('move', 820, y, 2);
    } else frame(550);
    send('up', 610, y);
    send('up', 820, y, 2);
    frame();
  }
  function read() {
    require('./solve801')(g,button,Number(!guided));
    for (let i = 0; g.U.talk; i++) {
      assert(i < 48, 'Dialogue loop');
      const d = g.U.talk;
      const j = d.index;
      const text = d.lines[j][1];
      if (lang === 'en') assert(g.translations.en[text], 'Untranslated dialogue: ' + text);
      if (guided) button('next');
      else twoFingers(true);
      assert(g.U.talk !== d || d.index > j, 'Dialogue did not advance');
      require('./puzzle-route.js').funeral(g,button);
      require('./solve801')(g,button,Number(!guided));
    }
  }
  function arrive() {
    for (let i = 0; (g.U.walk || g.U.reach) && i < 80; i++) frame(85);
    assert(!g.U.walk && !g.U.reach, 'Walk did not finish');
  }
  function equip(item) {
    assert(g.S.bag.includes(item), 'Not in bag: ' + item);
    if (g.U.selected !== item) {
      assert(!g.U.selected, 'Unexpected previous selection ' + g.U.selected);
      if (!g.U.panel) button('bag');
      button('item:' + item);
    }
    if (g.U.panel === 'bag') button('back');
    assert.equal(g.U.selected, item, 'Could not select item');
  }
  function combine(step) {
    const [a, b] = step.pair;
    assert(g.S.bag.includes(a) && g.S.bag.includes(b), 'Missing ingredients');
    if (lang === 'it') {
      button('bag');
      slide(...point('item:' + a), ...point('item:' + b));
    } else {
      equip(b);
      button('bag');
      button('item:' + a);
    }
    for(const key of [a,b])assert.equal(g.S.bag.includes(key),step.keep.includes(key),'Reusable tool or material');
  }
  function overlapPoint(obj) {
    // NPCs move while idle. Look for an actual intersection of the live
    // hit boxes, away from HUD buttons, so we can exercise the object picker.
    for (const other of g.places()) {
      if (obj.id === other.id) continue;
      const x0 = Math.max(obj.x, other.x), x1 = Math.min(obj.x+obj.w, other.x+other.w);
      const y0 = Math.max(obj.y, other.y), y1 = Math.min(obj.y+obj.h, other.y+other.h);
      if (x1-x0 < 5 || y1-y0 < 5) continue;
      const xy = [(x0+x1)/2, (y0+y1)/2];
      if (!g.at(...xy) && g.hits(...xy).length>1 && g.hits(...xy).some(q=>q.id===obj.id)) return xy;
    }
    return null;
  }
  function navigate(step) {
    for(let n=0;n<15;n++){
      const r=g.world8?.current();
      if(!r?.away)return;
      const path=g.world8.route(r,r.home,false);
      assert(path?.length>1,'No route '+r.a.id+': '+r.d.at+' to '+r.home);
      button('w8:go:'+path[1]); arrive();
      assert.equal(r.d.at,path[1],'Blocked route '+step.flag);
      if(g.U.finding8)button('w8:done');
      if(g.U.talk) read();
    }
    assert.fail('Navigation loop '+step.flag);
  }
  function world(step) {
    const obj = g.places().find(p => p.id === step.id);
    assert(obj, 'No hotspot ' + step.id);
    if (step.need) assert.equal(obj.need, step.need);
    const shared = !guided && lang === 'en' && !step.need && overlapPoint(obj);
    const to = shared || [obj.mx, obj.my];
    // One playthrough uses a direct drag from inventory when the target
    // is outside the bag. Others always select first, then tap the world.
    if (!guided && lang === 'it' && step.need && !g.U.selected && g.overStage(...to)) {
      button('bag');
      slide(...point('item:' + step.need), ...to);
    } else {
      if (step.need) equip(step.need);
      assert.equal(g.U.selected, step.need || '');
      assert.equal(g.at(...to), '', 'A control hides the centre of ' + obj.title);
      if (!dragged && !step.need) {
        slide(730, 275, ...to);
        dragged = true;
      } else tap(...to);
    }
    if (shared) assert.equal(g.U.choices?.source?.kind, 'objects', 'Picker did not open');
    if (g.U.choices?.source?.kind === 'objects') {
      const row = g.U.choices.options.find(o => o[0] === obj.title);
      assert(row, 'Hotspot not listed among overlapping objects');
      button('pick:' + row[1]);
      overlaps++;
    }
    arrive();
    require('./puzzle-route.js')(g,button);
  }
  // Check a two-answer save in its own session. An open question retains
  // the old wording and indices until the player tries again.
  function legacyPair() {
    const old=JSON.parse(auto), c=old.resume.choice;
    assert.equal(c.source.kind,'action');
    assert.equal(c.options.length,3);
    c.options.pop();
    const h=vm.createContext({persist:()=>true});
    source.runInContext(h);
    assert(h.boot(JSON.stringify(old)));
    h.frame(0);
    h.play();
    assert.equal(h.U.choices?.title,c.title);
    assert.deepEqual(JSON.parse(JSON.stringify(h.U.choices.options)),c.options);
  }
  function saveAndReload() {
    const before = JSON.parse(auto);
    const choice = g.U.choices?.title;
    trace.push(null);
    assert(g.boot(auto), 'Autosave rejected');
    frame();
    button('play');
    assert.equal(g.S.id, before.id);
    assert.equal(g.S.lang, lang);
    assert.equal(g.S.guida, guided);
    assert.deepEqual([...g.S.bag], before.bag);
    assert.equal(g.U.choices?.title, choice, 'Active question was lost');
    restored = true;
  }
  function gestures() {
    // A cancelled gesture must neither start a walk nor select a target.
    const target = g.places()[0];
    send('down', target.mx, target.my);
    send('cancel', target.mx, target.my);
    frame();
    assert(!g.hand && !g.U.walk && !g.U.choices && !g.U.talk);
    // Look for a free patch of walkable ground in this chapter.
    for (let x = 1190; x > 320; x -= 110) {
      if (g.hits(x, 917).length || !g.navigationMesh().areas.some(a => g.inside(a, x, 917))) continue;
      tap(x, 917);
      arrive();
      assert.equal(g.S.x, x);
      assert.equal(g.S.y, 917);
      exercise = true;
      break;
    }
    send('down', 830, 344);
    frame(550);
    send('up', 830, 344);
    frame();
    assert(g.U.reveal > now && !g.U.walk, 'Hold failed to show hotspots');
    twoFingers(false);
    assert.equal(g.U.panel, 'log');
    button('back');
    button('bag');
    button('item:diario');
    button('hint');
    assert(g.U.hint);
    slide(1090, 511, 350, 511);
    assert.equal(g.U.page, 1);
    button('back');
    button('back');
    assert(!g.U.panel);
  }

  try {
    assert.equal(g.storyData.length, 20);
    assert(g.boot(''));
    frame();
    button(lang);
    if (!guided) button('guide');
    assert.equal(g.S.guida, guided);
    button('help');
    slide(635, 723, 635, 243);
    assert.equal(g.U.page, 1);
    slide(635, 243, 635, 723);
    assert.equal(g.U.page, 0);
    button('back');
    assert(!g.targets.some(t=>t.id==='pilot7'));
    button('play');
    assert.equal(g.S.id,g.book.opening);
    assert(g.U.talk);
    const opening = g.U.talk;
    button('menu');
    if (!guided) button('speed');
    button('saves');
    button('save:1');
    assert.equal(JSON.parse(slots.get(1)).id, g.book.opening);
    button('back');
    button('back');
    assert.equal(g.U.talk, opening, 'Pause lost the opening dialogue');
    read();
    gestures();

    for (const chapter of g.storyData) {
      stage = chapter.id;
      assert.equal(g.S.id, chapter.id);
      assert.equal(g.S.lang, lang);
      assert.equal(g.heroId(), chapter.hero);
      assert(g.S.seen[chapter.id]);
      for (const step of chapter.steps) {
        stage = chapter.id + ' ' + step.flag + ' ' + step.kind + step.id;
        assert.equal(g.S.id, chapter.id);
        assert.equal(g.U.mode, 'play');
        assert(!g.U.panel && !g.U.choices && !g.U.talk);
        assert(!g.S.flags[step.flag]);
        assert(g.S.bag.length <= 4, 'Bag capacity exceeded');
        if (+volume===4 && step.flag==='c13s4'){
          button('w8:see:6'); arrive(); if(g.U.finding8)button('w8:done');
        }
        if (+volume===3 && step.flag==='c15s3'){
          for(const j of [1,4,5]){
            button('w8:go:'+j); arrive();
          }
          button('w8:see:5'); arrive(); button('w8:done');
          assert(g.world8.extra().six && !g.S.flags.c15s3);
        }
        navigate(step);
        if (step.kind === '&') combine(step);
        else world(step);
        if (+volume===6 && step.flag==='c17s4'||+volume===4 && step.flag==='c13s1')world(step);
        if (+volume===4 && step.flag==='c13s4'){world(step);world(step);}
        if (+volume===2 && ['c08s2','c07s3'].includes(step.flag) && g.U.choices && step.kind!=='='){
          saveAndReload();
          button('pick:0');
        }
        if (step.kind === '=') {
          assert.equal(g.U.choices?.title, step.question);
          const extended = ['','','c15s5','c16s5','c15s3','c07s3','c02s4','c07s5'][+volume] === step.flag;
          assert.equal(step.options.length, extended ? 3 : 2);
          if (extended) legacyPair();
          if (!restored || extended) saveAndReload();
          assert.deepEqual(Array.from(g.U.choices.options, o => o[0]), Array.from(step.options));
          if (!guided) {
            const replies = new Set();
            for (let i=0; i<step.options.length; i++) {
              if (i===step.right) continue;
              button('pick:' + i);
              assert(!g.S.flags[step.flag], 'Wrong answer advanced the story');
              assert(g.U.talk, 'No response for wrong answer');
              const line=g.U.talk.lines[0];
              assert.equal(line.join('>'), step.wrongByOption?.[i] || step.wrong);
              assert(!replies.has(line[1]), 'Two wrong answers got the same reply');
              replies.add(line[1]);
              read();
              assert.equal(g.S.id, chapter.id);
              if (!g.U.choices) world(step);
              assert.equal(g.U.choices?.title, step.question, 'Failed to retry');
              assert.equal(g.U.choices.options.length,step.options.length);
            }
          }
          button('pick:' + step.right);
          questions++;
        }
        assert(!g.U.choices);
        assert(g.S.flags[step.flag], 'Action not recorded');
        if (step.take) assert(g.S.bag.includes(step.take), 'Missing reward');
        if (step.need) assert.equal(g.S.bag.includes(step.need),step.keep.includes(step.need),'Wrong use of item');
        read();
        actions++;
      }
    }
    if(process.env.TRACES)fs.writeFileSync(path.join(process.env.TRACES,volume+lang+Number(guided)+'.json'),JSON.stringify(trace));
    stage = 'ending';
    assert(exercise && dragged && restored);
    assert.equal(Object.keys(g.S.seen).length, 20);
    assert.equal(Object.keys(g.S.memory).length, 20);
    assert.equal(g.U.mode, 'end');
    assert(g.S.won && JSON.parse(auto).won);
    button('chapters');
    slide(350, 497, 1095, 497);
    button('ch:12');
    button('rewind');
    assert.equal(g.S.id, g.storyData[12].id);
    assert(!g.S.won && g.U.talk);
    assert.equal(Object.keys(g.S.memory).length, 20);
    button('menu');
    button('saves');
    button('load:1');
    button('doLoad');
    assert.equal(g.S.id, g.book.opening);
    assert(g.U.talk && !g.S.won);
    assert.equal(g.S.lang, lang);
    console.log('Book', volume, lang, guided ? 'guided' : 'free', 20, 'chapters,',
      actions, 'actions,', questions, 'choices,', overlaps, 'overlaps,', events, 'events,', frames, 'frames');
  } catch (e) {
    console.error('Book', volume, lang, guided ? 'guided' : 'free', stage,
      {scene:g.S?.id, panel:g.U?.panel, selected:g.U?.selected, question:g.U?.choices?.title, log:g.S?.log.slice(-2)});
    throw e;
  }
}

const root = path.resolve(__dirname, '../dist');
const requested = process.argv.slice(2).map(Number);
const packages = [];
for (const name of fs.readdirSync(root).filter(n => n.endsWith('.swiftpm'))) {
  const dir = path.join(root, name, 'Resources');
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'book.json'), 'utf8'));
  // The original book predates the explicit volume field.
  if (meta.volume === 1 || meta.id === '01-house-of-tides' ||
      (requested.length && !requested.includes(meta.volume))) continue;
  packages.push({dir, volume:meta.volume});
}
assert(packages.length, 'Build the requested episode packages first');
for (const {dir, volume} of packages.sort((a,b) => a.volume - b.volume)) {
  const game = new vm.Script(fs.readFileSync(path.join(dir, 'gioco.js'), 'utf8'), {filename:'gioco.js'});
  const files = new Set(fs.readdirSync(dir).filter(n => /\.(webp|png)$/i.test(n)).map(n => path.parse(n).name));
  for (const lang of ['it','en']) for (const guide of [true,false]) play(game, files, volume, lang, guide);
}
assert.deepEqual(packages.map(p => p.volume), (requested.length ? requested : [2,3,4,5,6,7]).sort((a,b) => a-b),
  'Missing or duplicate volume in dist');
